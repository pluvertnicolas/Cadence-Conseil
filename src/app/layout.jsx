export const metadata = {
  title: 'Cadence Conseil | Opérations média, CTV & IA',
  description: 'Nicolas Pluvert, consultant indépendant. IA appliquée aux opérations média, supply CTV et partenariats ad tech pour agences, régies et ad tech. Bordeaux et Paris.',
  openGraph: {
    title: 'Cadence Conseil | Nicolas Pluvert',
    description: 'IA appliquée aux opérations média, supply CTV et partenariats. 10 ans en agence digitale, consultant indépendant entre Bordeaux et Paris.',
    images: ['/nicolas-pluvert.jpg'],
    locale: 'fr_FR',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
