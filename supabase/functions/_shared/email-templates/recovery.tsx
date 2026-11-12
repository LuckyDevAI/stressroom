/// <reference types="npm:@types/react@18.3.1" />

import * as React from 'npm:react@18.3.1'
import {
  Body, Button, Container, Head, Heading, Html, Preview, Section, Text,
} from 'npm:@react-email/components@0.0.22'
import { main, container, brandBar, brand, h1, text, button, footer } from './_styles.ts'

interface RecoveryEmailProps {
  siteName: string
  confirmationUrl: string
}

export const RecoveryEmail = ({ siteName, confirmationUrl }: RecoveryEmailProps) => (
  <Html lang="it" dir="ltr">
    <Head />
    <Preview>Reimposta la password per il tuo account {siteName}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Section style={brandBar} />
        <Text style={brand}>{siteName}</Text>
        <Heading style={h1}>Reimposta la tua password</Heading>
        <Text style={text}>
          Abbiamo ricevuto la richiesta di reimpostare la password del tuo account {siteName}.
          Clicca qui sotto per scegliere una nuova password.
        </Text>
        <Button style={button} href={confirmationUrl}>Reimposta password</Button>
        <Text style={footer}>
          Non hai richiesto tu il reset? Puoi ignorare questa email, la tua password resterà invariata.
          <br />Hai bisogno di aiuto? Scrivici a stressroom@mailcripty.com
        </Text>
      </Container>
    </Body>
  </Html>
)

export default RecoveryEmail
