import './globals.css'

export const metadata = {
  title: 'Movie App',
  description: 'Galería de películas y series',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}