import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const akzidenz = localFont({
  src: "../../public/sites/www-finely-crafted-com-fb52261e/root-8a5edab2/fonts/akzidenzgrotesk-regular-webfont.woff2",
  variable: "--font-fc-akzidenz",
  weight: "400",
});

const jasper = localFont({
  src: "../../public/sites/www-finely-crafted-com-fb52261e/root-8a5edab2/fonts/jasperstandard-webfont.woff2",
  variable: "--font-fc-jasper",
  weight: "400",
});

const knockout = localFont({
  src: "../../public/sites/www-finely-crafted-com-fb52261e/root-8a5edab2/fonts/knockout_htf48-featherweight_regular-webfont.woff2",
  variable: "--font-fc-knockout",
  weight: "400",
});

const motlow = localFont({
  src: "../../public/sites/www-finely-crafted-com-fb52261e/root-8a5edab2/fonts/motlow-caps-normal-webfont.woff2",
  variable: "--font-fc-motlow",
  weight: "400",
});

const faviconDir = "/sites/www-finely-crafted-com-fb52261e/root-8a5edab2/favicon";

export const metadata: Metadata = {
  title: "Finely Crafted - Jack Daniel’s x Shoe Surgeon Sneaker Collab & Studio",
  description:
    "The Shoe Surgeon & Jack Daniel’s have partnered for an exclusive sneaker collaboration. Enjoy a virtual tour of his studio, exclusive BTS of the shoe & more.",
  icons: {
    icon: [
      { url: `${faviconDir}/favicon-16x16.png`, sizes: "16x16" },
      { url: `${faviconDir}/favicon-32x32.png`, sizes: "32x32" },
      { url: `${faviconDir}/favicon-48x48.png`, sizes: "48x48" },
    ],
    shortcut: `${faviconDir}/favicon.ico`,
    apple: `${faviconDir}/apple-touch-icon-76x76.png`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${akzidenz.variable} ${jasper.variable} ${knockout.variable} ${motlow.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
