CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role
  ) AND (
    _user_id = auth.uid()
    OR COALESCE(auth.role(), '') NOT IN ('anon', 'authenticated')
    OR EXISTS (SELECT 1 FROM public.user_roles ur WHERE ur.user_id = auth.uid() AND ur.role = 'admin')
  )
$function$;

CREATE OR REPLACE FUNCTION public.get_effective_plan(_user_id uuid)
 RETURNS public.plan_status
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  _profile public.profiles%ROWTYPE;
BEGIN
  IF NOT (
    _user_id = auth.uid()
    OR COALESCE(auth.role(), '') NOT IN ('anon', 'authenticated')
    OR EXISTS (SELECT 1 FROM public.user_roles ur WHERE ur.user_id = auth.uid() AND ur.role = 'admin')
  ) THEN
    RETURN NULL;
  END IF;
  SELECT * INTO _profile FROM public.profiles WHERE user_id = _user_id;
  IF NOT FOUND THEN RETURN 'expired'; END IF;
  IF _profile.plan_status = 'lifetime' THEN RETURN 'lifetime'; END IF;
  IF _profile.trial_started_at + INTERVAL '10 days' > now() THEN RETURN 'trial'; END IF;
  RETURN 'expired';
END;
$function$;

CREATE OR REPLACE FUNCTION public.has_active_subscription(user_uuid uuid, check_env text DEFAULT 'live'::text)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  select (
    user_uuid = auth.uid()
    or coalesce(auth.role(), '') not in ('anon', 'authenticated')
    or exists (select 1 from public.user_roles ur where ur.user_id = auth.uid() and ur.role = 'admin')
  ) and exists (
    select 1 from public.subscriptions
    where user_id = user_uuid
      and environment = check_env
      and (
        (status in ('active','trialing','past_due') and (current_period_end is null or current_period_end > now()))
        or (status = 'canceled' and current_period_end > now())
      )
  );
$function$;