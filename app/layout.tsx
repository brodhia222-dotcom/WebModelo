import type { Metadata } from "next";
import { Inter, DM_Serif_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-serif",
  weight: "400",
});

export const metadata: Metadata = {
  title: "Nombre y Apellido — Psicólogo/a | Ciudad",
  description:
    "Psicólogo/a egresado/a de [Universidad] con orientación en [Enfoque]. Atención virtual para jóvenes y adultos. [Ciudad]. MP XXXXX.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${inter.variable} ${dmSerif.variable} scroll-smooth`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
