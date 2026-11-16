DROP POLICY IF EXISTS "Anyone can send support messages" ON public.support_messages;
CREATE POLICY "Anyone can send valid support messages" ON public.support_messages
FOR INSERT TO anon, authenticated
WITH CHECK (
  length(btrim(name)) BETWEEN 1 AND 100
  AND length(email) BETWEEN 3 AND 255
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND length(btrim(message)) BETWEEN 1 AND 5000
);