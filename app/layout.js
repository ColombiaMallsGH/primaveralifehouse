import { Montserrat } from 'next/font/google';
import "./globals.css";

const montserrat = Montserrat({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-montserrat',
});

export const metadata = {
  title: "Primavera Life House | Apartamentos en Alquiler — Armenia, Quindío",
  description:
    "66 apartamentos en alquiler en Armenia, Quindío. 5 tipologías: Urban, Natura, Serenity, Garden y Oasis. Desde 40 m² hasta 112 m². Amenidades premium: Jacuzzi, Turco, Sauna, Gimnasio y más. Sector El Nogal, La Castellana.",
  keywords: [
    "Primavera Life House",
    "apartamentos en alquiler Armenia Quindío",
    "apartaestudios Armenia",
    "tipología Urban Natura Serenity Garden Oasis",
    "alquiler Armenia",
    "La Castellana Armenia",
    "sector El Nogal Armenia",
    "apartamentos con amenidades Armenia",
    "vivienda Armenia Quindío",
  ],
  openGraph: {
    title: "Primavera Life House | Apartamentos en Alquiler",
    description:
      "66 apartamentos en alquiler en Armenia, Quindío. 5 tipologías únicas desde 40 m² hasta 112 m². Amenidades premium.",
    url: "https://house.primaveralife.com.co",
    siteName: "Primavera Life House",
    locale: "es_CO",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={montserrat.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ApartmentComplex",
              name: "Primavera Life House",
              description:
                "Complejo residencial con 66 apartamentos en alquiler en Armenia, Quindío. 5 tipologías: Urban (40 m²), Natura (66 m²), Serenity (68–81 m²), Garden (98–112 m²) y Oasis (94 m²).",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Cra. 13 #16N - 79",
                addressLocality: "Armenia",
                addressRegion: "Quindío",
                addressCountry: "CO",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 4.5426,
                longitude: -75.6706,
              },
              url: "https://house.primaveralife.com.co",
              telephone: "+57-322-5567048",
              numberOfRooms: "1-3",
              amenityFeature: [
                { "@type": "LocationFeatureSpecification", name: "Jacuzzi" },
                { "@type": "LocationFeatureSpecification", name: "Turco" },
                { "@type": "LocationFeatureSpecification", name: "Sauna" },
                { "@type": "LocationFeatureSpecification", name: "Gimnasio" },
                { "@type": "LocationFeatureSpecification", name: "Zona de mascotas" },
                { "@type": "LocationFeatureSpecification", name: "Zona de niños" },
                { "@type": "LocationFeatureSpecification", name: "Zona Social" },
              ],
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
