CREATE TABLE public.ai_daily_usage (
  user_id uuid NOT NULL,
  day date NOT NULL DEFAULT current_date,
  kind text NOT NULL,
  count integer NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, day, kind)
);
GRANT SELECT ON public.ai_daily_usage TO authenticated;
GRANT ALL ON public.ai_daily_usage TO service_role;
ALTER TABLE public.ai_daily_usage ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own usage" ON public.ai_daily_usage FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.consume_ai_quota(_kind text, _limit integer)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE _uid uuid := auth.uid(); _n integer;
BEGIN
  IF _uid IS NULL THEN RETURN false; END IF;
  IF public.has_role(_uid, 'admin') THEN RETURN true; END IF;
  INSERT INTO public.ai_daily_usage(user_id, day, kind, count) VALUES (_uid, current_date, _kind, 1)
  ON CONFLICT (user_id, day, kind) DO UPDATE SET count = public.ai_daily_usage.count + 1
  RETURNING count INTO _n;
  RETURN _n <= _limit;
END $$;
REVOKE ALL ON FUNCTION public.consume_ai_quota(text, integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.consume_ai_quota(text, integer) TO authenticated;