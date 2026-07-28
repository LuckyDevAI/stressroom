CREATE TABLE public.service_status_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  service text NOT NULL,
  provider text NOT NULL,
  model text,
  ok boolean NOT NULL DEFAULT true,
  error_message text,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT ON public.service_status_events TO authenticated;
GRANT INSERT ON public.service_status_events TO anon;
GRANT ALL ON public.service_status_events TO service_role;

ALTER TABLE public.service_status_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can log a service status event"
  ON public.service_status_events FOR INSERT TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Admins can read service status events"
  ON public.service_status_events FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE INDEX idx_service_status_events_service_created
  ON public.service_status_events (service, created_at DESC);