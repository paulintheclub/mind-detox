import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'

export const metadata: Metadata = {
    title: "Mind Detox – 14-dňový program pre pokoj a jasnosť mysle",
    description:
        "Transformujte svoju myseľ za 14 dní. Mind Detox je vedecky podložený program, ktorý kombinuje mindfulness, dychové cvičenia a digitálny detox. Znížte stres, zlepšite spánok a nájdite vnútorný pokoj.",
    keywords: [
        "mindfulness",
        "meditácia",
        "dychové cvičenia",
        "digitálny detox",
        "vnútorný pokoj",
        "program na zníženie stresu",
        "Mind Detox",
        "wellness",
        "14-dňový program",
        "vedomé dýchanie",
    ],
    openGraph: {
        title: "Mind Detox – 14-dňový program pre pokoj a jasnosť mysle",
        description:
            "Vyskúšajte overený program na vyčistenie mysle a zníženie stresu. Vedené meditácie, dychové techniky a digitálny detox v jednom.",
        url: "https://mind-detox.space", // замените на актуальный домен
        siteName: "Mind Detox",
        type: "website",
        locale: "sk_SK",
    },
    authors: [{ name: "PawLynx", url: "https://pawlynx.com" }],
    creator: "PawLynx",
    metadataBase: new URL("https://mind-detox.space"),
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body>{children}</body>
    </html>
  )
}
