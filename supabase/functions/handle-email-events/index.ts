import { createEmailWebhookHandler } from 'npm:@lovable.dev/email-js@0.5.0'
import { createClient } from 'npm:@supabase/supabase-js@2'

const supabase = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)

const REASON = { bounce: 'bounced', complaint: 'complained', unsubscribe: 'suppressed' } as const
const MESSAGE = {
  bounce: 'Permanent bounce — email address is invalid or rejected',
  complaint: 'Spam complaint — recipient marked email as spam',
  unsubscribe: 'Recipient unsubscribed',
} as const

async function record(eventId: string, recipient: string, messageId: string | null, reason: 'bounce' | 'complaint' | 'unsubscribe') {
  const email = recipient.toLowerCase()
  const { error: e1 } = await supabase.from('suppressed_emails')
    .upsert({ email, reason, metadata: null }, { onConflict: 'email' })
  if (e1) { console.error('suppressed_emails write failed', { code: e1.code, message: e1.message, event_id: eventId }); throw e1 }
  const { error: e2 } = await supabase.from('email_send_log').insert({
    message_id: messageId, template_name: 'system', recipient_email: email,
    status: REASON[reason], error_message: MESSAGE[reason], metadata: null,
  })
  if (e2) { console.error('email_send_log write failed', { code: e2.code, message: e2.message, event_id: eventId }); throw e2 }
}

const handler = createEmailWebhookHandler({
  apiKey: Deno.env.get('LOVABLE_API_KEY')!,
  on: {
    'email.bounced': (event) => record(event.event_id, event.data.recipient, event.data.message_id ?? null, 'bounce'),
    'email.complaint': (event) => record(event.event_id, event.data.recipient, event.data.message_id ?? null, 'complaint'),
    'email.unsubscribed': (event) => record(event.event_id, event.data.recipient, event.data.message_id ?? null, 'unsubscribe'),
  },
})

Deno.serve((req) => handler(req))
