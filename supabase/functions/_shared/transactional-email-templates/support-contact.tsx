/// <reference types="npm:@types/react@18.3.1" />
import * as React from 'npm:react@18.3.1'
import { Body, Container, Head, Heading, Html, Preview, Section, Text } from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

interface Props { name?: string; email?: string; message?: string }

const main = { backgroundColor: '#ffffff', fontFamily: 'Arial, sans-serif' }
const container = { padding: '24px', maxWidth: '560px' }
const text = { fontSize: '14px', color: '#222', lineHeight: '22px', whiteSpace: 'pre-wrap' as const }

const SupportContact = ({ name = 'Utente', email = '-', message = '' }: Props) => (
  <Html lang="it"><Head /><Preview>Nuovo messaggio di supporto da {name}</Preview>
    <Body style={main}><Container style={container}>
      <Section style={{ height: '4px', backgroundColor: '#ff0503' }} />
      <Heading style={{ fontSize: '20px' }}>Nuovo messaggio di supporto</Heading>
      <Text style={text}><strong>Nome:</strong> {name}<br /><strong>Email:</strong> {email}</Text>
      <Text style={text}>{message}</Text>
    </Container></Body>
  </Html>
)

export const template = {
  component: SupportContact,
  subject: (d: Record<string, any>) => `Supporto Stress Room – ${d?.name ?? 'nuovo messaggio'}`,
  displayName: 'Messaggio supporto',
  to: 'stressroom@mailcripty.com',
  previewData: { name: 'Mario', email: 'mario@example.com', message: 'Non riesco ad abbonarmi.' },
} satisfies TemplateEntry
