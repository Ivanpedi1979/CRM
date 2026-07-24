import './globals.css'

export const metadata = {
  title: 'Cerrame - CRM',
  description: 'Sistema de gestión de clientes y ventas',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
