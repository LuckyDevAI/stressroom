import { createClient } from 'npm:@supabase/supabase-js@2'
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'
import { z } from 'npm:zod@3.23.8'
import { sendTemplateEmail } from '../_shared/transactional-email-templates/send-email.ts'

const Body = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  message: z.string().trim().min(1).max(2000),
})
const json = (b: unknown, status = 200) =>
  new Response(JSON.stringify(b), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  const parsed = Body.safeParse(await req.json().catch(() => null))
  if (!parsed.success) return json({ error: 'Dati non validi' }, 400)
  const data = parsed.data
  const supabase = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)

  const since = new Date(Date.now() - 3600_000).toISOString()
  const { count } = await supabase.from('support_messages').select('id', { count: 'exact', head: true })
    .eq('email', data.email).gte('created_at', since)
  if ((count ?? 0) >= 5) return json({ error: 'Troppi messaggi, riprova più tardi.' }, 429)

  const { data: row, error } = await supabase.from('support_messages').insert(data).select('id').single()
  if (error || !row) { console.error('insert failed', error?.code); return json({ error: 'Invio non riuscito' }, 500) }

  const log = async (status: string, error_message: string | null = null) => {
    const { error: e } = await supabase.from('email_send_log').insert({
      template_name: 'support-contact', recipient_email: 'stressroom@mailcripty.com', status, error_message,
    })
    if (e) console.error('log failed', e.code)
  }
  try {
    const r = await sendTemplateEmail('support-contact', '', {
      templateData: data, idempotencyKey: `support-contact-${row.id}`, replyTo: data.email,
    })
    await log(r.sent ? 'sent' : 'suppressed')
  } catch (e) {
    console.error('send failed', (e as Error).message)
    await log('failed', (e as Error).message)
  }
  return json({ ok: true })
})
