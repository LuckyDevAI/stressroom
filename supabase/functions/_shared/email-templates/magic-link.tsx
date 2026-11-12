/// <reference types="npm:@types/react@18.3.1" />

import * as React from 'npm:react@18.3.1'
import {
  Body, Button, Container, Head, Heading, Html, Preview, Section, Text,
} from 'npm:@react-email/components@0.0.22'
import { main, container, brandBar, brand, h1, text, button, footer } from './_styles.ts'

interface MagicLinkEmailProps {
  siteName: string
  confirmationUrl: string
}

export const MagicLinkEmail = ({ siteName, confirmationUrl }: MagicLinkEmailProps) => (
  <Html lang="it" dir="ltr">
    <Head />
    <Preview>Il tuo link di accesso a {siteName} 🔥</Preview>
    <Body style={main}>
      <Container style={container}>
        <Section style={brandBar} />
        <Text style={brand}>{siteName}</Text>
        <Heading style={h1}>Entra in {siteName}</Heading>
        <Text style={text}>
          Clicca il pulsante qui sotto per accedere. Il link è valido solo per pochi minuti.
        </Text>
        <Button style={button} href={confirmationUrl}>Accedi</Button>
        <Text style={footer}>
          Non hai richiesto tu questo link? Puoi ignorare l'email tranquillamente.
          <br />Per assistenza: stressroom@mailcripty.com
        </Text>
      </Container>
    </Body>
  </Html>
)

export default MagicLinkEmail
