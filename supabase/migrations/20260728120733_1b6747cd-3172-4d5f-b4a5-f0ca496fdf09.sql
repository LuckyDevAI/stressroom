DROP POLICY "Anyone can log a service status event" ON public.service_status_events;
REVOKE INSERT ON public.service_status_events FROM anon;

CREATE POLICY "Signed-in users can log known service events"
  ON public.service_status_events FOR INSERT TO authenticated
  WITH CHECK (
    service IN ('roast', 'tts_web', 'tts_mobile', 'stt')
    AND length(provider) <= 60
    AND (model IS NULL OR length(model) <= 80)
    AND (error_message IS NULL OR length(error_message) <= 500)
  );