// Styles
import "./globals.css";

// Core
import { Toaster } from "sonner";
import type { Metadata } from "next";
import { Inter } from "next/font/google";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Providers
import { AuthProvider } from "@/lib/auth-context";
import { Providers } from "./providers/providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PickVerso — Pronósticos verificados en Latinoamérica",
  description:
    "El primer marketplace de tipsters verificados para Colombia y Latinoamérica. Estadísticas reales, picks auditados, sin humo.",
  keywords: [
    "tipsters",
    "pronósticos deportivos",
    "apuestas Colombia",
    "picks verificados",
  ],
  openGraph: {
    title: "PickVerso",
    description: "Pronósticos deportivos verificados para Latinoamérica",
    locale: "es_CO",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="min-h-screen bg-bg text-text antialiased">
        <AuthProvider>
          <Providers>
            <Navbar />
            <Toaster position="top-right" richColors />
            {children}
            <Footer />
          </Providers>
        </AuthProvider>
      </body>
    </html>
  );
}
