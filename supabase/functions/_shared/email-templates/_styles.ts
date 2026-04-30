// Shared brand styles for Stress Room auth emails
// Body must always be white per email rendering rules
export const main = { backgroundColor: '#ffffff', fontFamily: '"Nunito", Arial, sans-serif' }
export const container = { padding: '32px 28px', maxWidth: '560px', margin: '0 auto' }
export const brandBar = {
  background: 'linear-gradient(135deg, #f23030 0%, #ff8a1a 50%, #ffd11a 100%)',
  height: '6px',
  borderRadius: '999px',
  margin: '0 0 24px',
}
export const brand = {
  fontFamily: '"Fredoka", "Nunito", Arial, sans-serif',
  fontSize: '14px',
  fontWeight: 'bold' as const,
  letterSpacing: '0.08em',
  textTransform: 'uppercase' as const,
  color: '#f23030',
  margin: '0 0 8px',
}
export const h1 = {
  fontFamily: '"Fredoka", "Nunito", Arial, sans-serif',
  fontSize: '26px',
  fontWeight: 'bold' as const,
  color: '#1a1410',
  margin: '0 0 20px',
  letterSpacing: '-0.01em',
}
export const text = {
  fontSize: '15px',
  color: '#3d3530',
  lineHeight: '1.6',
  margin: '0 0 20px',
}
export const link = { color: '#f23030', textDecoration: 'underline' }
export const button = {
  backgroundColor: '#f23030',
  color: '#ffffff',
  fontSize: '15px',
  fontWeight: 'bold' as const,
  fontFamily: '"Fredoka", "Nunito", Arial, sans-serif',
  borderRadius: '16px',
  padding: '14px 28px',
  textDecoration: 'none',
  display: 'inline-block',
  boxShadow: '0 6px 20px rgba(242, 48, 48, 0.35)',
}
export const codeStyle = {
  fontFamily: '"Courier New", monospace',
  fontSize: '28px',
  fontWeight: 'bold' as const,
  color: '#f23030',
  letterSpacing: '0.3em',
  margin: '8px 0 28px',
  padding: '16px 20px',
  backgroundColor: '#fff5f0',
  border: '2px dashed #f23030',
  borderRadius: '12px',
  textAlign: 'center' as const,
}
export const footer = {
  fontSize: '12px',
  color: '#8a7a70',
  lineHeight: '1.5',
  margin: '32px 0 0',
  borderTop: '1px solid #f0e8e0',
  paddingTop: '16px',
}
