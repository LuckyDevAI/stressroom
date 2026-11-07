/// <reference types="npm:@types/react@18.3.1" />

import * as React from 'npm:react@18.3.1'
import {
  Body, Container, Head, Heading, Html, Preview, Section, Text,
} from 'npm:@react-email/components@0.0.22'
import { main, container, brandBar, brand, h1, text, codeStyle, footer } from './_styles.ts'

interface ReauthenticationEmailProps {
  token: string
}

export const ReauthenticationEmail = ({ token }: ReauthenticationEmailProps) => (
  <Html lang="it" dir="ltr">
    <Head />
    <Preview>Il tuo codice di verifica Stress Room</Preview>
    <Body style={main}>
      <Container style={container}>
        <Section style={brandBar} />
        <Text style={brand}>Stress Room</Text>
        <Heading style={h1}>Conferma la tua identità</Heading>
        <Text style={text}>Usa il codice qui sotto per confermare l'operazione:</Text>
        <Text style={codeStyle}>{token}</Text>
        <Text style={footer}>
          Il codice scade a breve. Se non hai richiesto tu questa verifica, ignora pure l'email.
          <br />Per assistenza: stressroom@mailcripty.com
        </Text>
      </Container>
    </Body>
  </Html>
)

export default ReauthenticationEmail
