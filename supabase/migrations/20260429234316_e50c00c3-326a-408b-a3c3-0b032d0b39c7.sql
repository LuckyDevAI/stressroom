-- ============ ROLES ============
CREATE TYPE public.app_role AS ENUM ('admin', 'user');

CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role public.app_role)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role
  )
$$;

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT public.has_role(auth.uid(), 'admin')
$$;

REVOKE EXECUTE ON FUNCTION public.has_role(UUID, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(UUID, public.app_role) TO authenticated, service_role;
REVOKE EXECUTE ON FUNCTION public.is_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated, service_role;

CREATE POLICY "Users view own roles"
  ON public.user_roles FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Admins view all roles"
  ON public.user_roles FOR SELECT
  TO authenticated
  USING (public.is_admin());

CREATE POLICY "Admins manage roles"
  ON public.user_roles FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ============ ADMIN POLICIES ON PROFILES ============
CREATE POLICY "Admins view all profiles"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (public.is_admin());

CREATE POLICY "Admins update all profiles"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Allow admin updates to bypass tampering trigger
CREATE OR REPLACE FUNCTION public.prevent_plan_tampering()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  IF auth.role() = 'authenticated' AND NOT public.is_admin() AND auth.role() != 'service_role' THEN
    NEW.plan_status := OLD.plan_status;
    NEW.trial_started_at := OLD.trial_started_at;
    NEW.purchased_at := OLD.purchased_at;
    NEW.paddle_transaction_id := OLD.paddle_transaction_id;
  END IF;
  RETURN NEW;
END;
$$;

-- ============ PAYMENT EVENTS ============
CREATE TABLE public.payment_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  provider TEXT NOT NULL DEFAULT 'paddle',
  transaction_id TEXT,
  amount_cents INTEGER NOT NULL,
  currency TEXT NOT NULL DEFAULT 'EUR',
  status TEXT NOT NULL DEFAULT 'completed',
  raw_payload JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_payment_events_user ON public.payment_events(user_id);
CREATE INDEX idx_payment_events_created ON public.payment_events(created_at DESC);

ALTER TABLE public.payment_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users view own payments"
  ON public.payment_events FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Admins view all payments"
  ON public.payment_events FOR SELECT
  TO authenticated
  USING (public.is_admin());

-- ============ APP EVENTS (analytics) ============
CREATE TABLE public.app_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  event_type TEXT NOT NULL,
  metadata JSONB,
  country TEXT,
  language TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_app_events_type ON public.app_events(event_type);
CREATE INDEX idx_app_events_created ON public.app_events(created_at DESC);
CREATE INDEX idx_app_events_user ON public.app_events(user_id);

ALTER TABLE public.app_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users insert own events"
  ON public.app_events FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Admins view all events"
  ON public.app_events FOR SELECT
  TO authenticated
  USING (public.is_admin());

-- ============ ADMIN RPC: SET PLAN ============
CREATE OR REPLACE FUNCTION public.admin_set_user_plan(
  _user_id UUID,
  _plan public.plan_status,
  _note TEXT DEFAULT NULL
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'unauthorized';
  END IF;

  UPDATE public.profiles
  SET plan_status = _plan,
      purchased_at = CASE WHEN _plan = 'lifetime' AND purchased_at IS NULL THEN now() ELSE purchased_at END
  WHERE user_id = _user_id;

  INSERT INTO public.app_events(user_id, event_type, metadata)
  VALUES (_user_id, 'admin_plan_change', jsonb_build_object('new_plan', _plan, 'note', _note, 'admin', auth.uid()));
END;
$$;

REVOKE EXECUTE ON FUNCTION public.admin_set_user_plan(UUID, public.plan_status, TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_set_user_plan(UUID, public.plan_status, TEXT) TO authenticated;

-- ============ ADMIN RPC: STATS ============
CREATE OR REPLACE FUNCTION public.admin_get_dashboard_stats()
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  result JSONB;
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'unauthorized';
  END IF;

  SELECT jsonb_build_object(
    'total_users', (SELECT COUNT(*) FROM public.profiles),
    'trial_active', (SELECT COUNT(*) FROM public.profiles WHERE plan_status = 'trial' AND trial_started_at + INTERVAL '10 days' > now()),
    'trial_expired', (SELECT COUNT(*) FROM public.profiles WHERE plan_status = 'expired' OR (plan_status = 'trial' AND trial_started_at + INTERVAL '10 days' <= now())),
    'lifetime_users', (SELECT COUNT(*) FROM public.profiles WHERE plan_status = 'lifetime'),
    'total_revenue_cents', (SELECT COALESCE(SUM(amount_cents), 0) FROM public.payment_events WHERE status = 'completed'),
    'total_payments', (SELECT COUNT(*) FROM public.payment_events WHERE status = 'completed'),
    'signups_last_7d', (SELECT COUNT(*) FROM public.profiles WHERE created_at > now() - INTERVAL '7 days'),
    'signups_last_30d', (SELECT COUNT(*) FROM public.profiles WHERE created_at > now() - INTERVAL '30 days'),
    'revenue_last_30d_cents', (SELECT COALESCE(SUM(amount_cents), 0) FROM public.payment_events WHERE status = 'completed' AND created_at > now() - INTERVAL '30 days'),
    'conversion_rate', (
      SELECT CASE WHEN COUNT(*) > 0
        THEN ROUND(100.0 * SUM(CASE WHEN plan_status = 'lifetime' THEN 1 ELSE 0 END) / COUNT(*), 2)
        ELSE 0 END
      FROM public.profiles
    ),
    'signups_by_day', (
      SELECT COALESCE(jsonb_agg(jsonb_build_object('date', day, 'count', cnt) ORDER BY day), '[]'::jsonb)
      FROM (
        SELECT DATE(created_at) AS day, COUNT(*) AS cnt
        FROM public.profiles
        WHERE created_at > now() - INTERVAL '30 days'
        GROUP BY DATE(created_at)
      ) d
    ),
    'revenue_by_day', (
      SELECT COALESCE(jsonb_agg(jsonb_build_object('date', day, 'cents', cents) ORDER BY day), '[]'::jsonb)
      FROM (
        SELECT DATE(created_at) AS day, SUM(amount_cents) AS cents
        FROM public.payment_events
        WHERE status = 'completed' AND created_at > now() - INTERVAL '30 days'
        GROUP BY DATE(created_at)
      ) r
    ),
    'top_languages', (
      SELECT COALESCE(jsonb_agg(jsonb_build_object('lang', language, 'count', cnt) ORDER BY cnt DESC), '[]'::jsonb)
      FROM (
        SELECT language, COUNT(*) AS cnt
        FROM public.app_events
        WHERE language IS NOT NULL AND created_at > now() - INTERVAL '30 days'
        GROUP BY language
        ORDER BY cnt DESC
        LIMIT 10
      ) l
    )
  ) INTO result;

  RETURN result;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.admin_get_dashboard_stats() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_get_dashboard_stats() TO authenticated;

-- ============ ADMIN RPC: LIST USERS ============
CREATE OR REPLACE FUNCTION public.admin_list_users(
  _search TEXT DEFAULT NULL,
  _plan_filter public.plan_status DEFAULT NULL,
  _limit INTEGER DEFAULT 50,
  _offset INTEGER DEFAULT 0
)
RETURNS TABLE (
  user_id UUID,
  email TEXT,
  display_name TEXT,
  avatar_url TEXT,
  plan_status public.plan_status,
  effective_plan public.plan_status,
  trial_started_at TIMESTAMPTZ,
  purchased_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ,
  last_sign_in_at TIMESTAMPTZ,
  is_admin BOOLEAN,
  total_count BIGINT
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'unauthorized';
  END IF;

  RETURN QUERY
  WITH base AS (
    SELECT
      p.user_id,
      u.email::TEXT AS email,
      p.display_name,
      p.avatar_url,
      p.plan_status,
      public.get_effective_plan(p.user_id) AS effective_plan,
      p.trial_started_at,
      p.purchased_at,
      p.created_at,
      u.last_sign_in_at,
      EXISTS (SELECT 1 FROM public.user_roles ur WHERE ur.user_id = p.user_id AND ur.role = 'admin') AS is_admin
    FROM public.profiles p
    JOIN auth.users u ON u.id = p.user_id
    WHERE
      (_search IS NULL OR u.email ILIKE '%' || _search || '%' OR p.display_name ILIKE '%' || _search || '%')
      AND (_plan_filter IS NULL OR public.get_effective_plan(p.user_id) = _plan_filter)
  ), counted AS (
    SELECT *, COUNT(*) OVER () AS total_count FROM base
  )
  SELECT * FROM counted
  ORDER BY created_at DESC
  LIMIT _limit OFFSET _offset;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.admin_list_users(TEXT, public.plan_status, INTEGER, INTEGER) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_list_users(TEXT, public.plan_status, INTEGER, INTEGER) TO authenticated;

-- ============ AUTO-PROMOTE ADMIN EMAIL ============
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (user_id, display_name, avatar_url)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
    NEW.raw_user_meta_data->>'avatar_url'
  );

  -- Auto-promote configured admin email
  IF LOWER(NEW.email) = 'amministra@toptickets.it' THEN
    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.id, 'admin')
    ON CONFLICT (user_id, role) DO NOTHING;
  END IF;

  RETURN NEW;
END;
$$;

-- Promote admin email if user already exists
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin'::public.app_role FROM auth.users WHERE LOWER(email) = 'amministra@toptickets.it'
ON CONFLICT (user_id, role) DO NOTHING;