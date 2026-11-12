/// <reference types="npm:@types/react@18.3.1" />

import * as React from 'npm:react@18.3.1'
import {
  Body, Button, Container, Head, Heading, Html, Link, Preview, Section, Text,
} from 'npm:@react-email/components@0.0.22'
import { main, container, brandBar, brand, h1, text, link, button, footer } from './_styles.ts'

interface InviteEmailProps {
  siteName: string
  siteUrl: string
  confirmationUrl: string
}

export const InviteEmail = ({ siteName, siteUrl, confirmationUrl }: InviteEmailProps) => (
  <Html lang="it" dir="ltr">
    <Head />
    <Preview>Sei stato invitato in {siteName} 🔥</Preview>
    <Body style={main}>
      <Container style={container}>
        <Section style={brandBar} />
        <Text style={brand}>{siteName}</Text>
        <Heading style={h1}>Sei stato invitato 🎉</Heading>
        <Text style={text}>
          Sei stato invitato a unirti a{' '}
          <Link href={siteUrl} style={link}><strong>{siteName}</strong></Link>.
          Clicca qui sotto per accettare l'invito e creare il tuo account.
        </Text>
        <Button style={button} href={confirmationUrl}>Accetta invito</Button>
        <Text style={footer}>
          Non aspettavi questo invito? Ignora pure questa email.
          <br />Per qualsiasi dubbio: stressroom@mailcripty.com
        </Text>
      </Container>
    </Body>
  </Html>
)

export default InviteEmail
