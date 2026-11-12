/// <reference types="npm:@types/react@18.3.1" />

import * as React from 'npm:react@18.3.1'
import {
  Body, Button, Container, Head, Heading, Html, Link, Preview, Section, Text,
} from 'npm:@react-email/components@0.0.22'
import { main, container, brandBar, brand, h1, text, link, button, footer } from './_styles.ts'

interface SignupEmailProps {
  siteName: string
  siteUrl: string
  recipient: string
  confirmationUrl: string
}

export const SignupEmail = ({ siteName, siteUrl, recipient, confirmationUrl }: SignupEmailProps) => (
  <Html lang="it" dir="ltr">
    <Head />
    <Preview>Conferma la tua email per iniziare a sfogarti su {siteName} 🔥</Preview>
    <Body style={main}>
      <Container style={container}>
        <Section style={brandBar} />
        <Text style={brand}>{siteName}</Text>
        <Heading style={h1}>Benvenuto nel caos 🔥</Heading>
        <Text style={text}>
          Ciao! Grazie per esserti iscritto a{' '}
          <Link href={siteUrl} style={link}><strong>{siteName}</strong></Link>.
          Conferma la tua email <strong>{recipient}</strong> per scatenare la tua prima sessione di sfogo.
        </Text>
        <Button style={button} href={confirmationUrl}>Conferma email</Button>
        <Text style={footer}>
          Non sei stato tu a registrarti? Ignora pure questa email — non succederà nulla.
          <br />Per qualsiasi domanda scrivici a stressroom@mailcripty.com
        </Text>
      </Container>
    </Body>
  </Html>
)

export default SignupEmail
