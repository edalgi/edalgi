import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "kaarito.co | Creaciones Personalizadas con Cricut",
  description:
    "Regalos y decoraciones personalizadas hechos con amor y tecnología Cricut. Bodas, cumpleaños, baby showers y más. Envíos a todo Colombia.",
  keywords:
    "cricut, manualidades, regalos personalizados, decoracion eventos, stickers personalizados, colombia, kaarito",
  openGraph: {
    title: "kaarito.co | Creaciones Personalizadas",
    description: "Regalos únicos hechos con amor y tecnología Cricut",
    url: "https://kaarito.co",
    siteName: "kaarito.co",
    locale: "es_CO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "kaarito.co | Creaciones Personalizadas con Cricut",
    description: "Regalos únicos hechos con amor y tecnología Cricut",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Inter:wght@300;400;500;600;700&family=Dancing+Script:wght@400..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
