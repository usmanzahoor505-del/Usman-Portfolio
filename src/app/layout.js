import './globals.css'

export const metadata = {
  title: 'Usman Zahoor — Full Stack Developer',
  description:
    'Usman Zahoor — Full Stack Developer. React, Next.js, Node.js, Flutter, C#/ASP.NET. Building web, mobile and AI automation systems.',
  openGraph: {
    title: 'Usman Zahoor — Full Stack Developer',
    description: 'Full Stack Developer — Web, Mobile & AI Automation.',
    type: 'website',
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#05060f',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
