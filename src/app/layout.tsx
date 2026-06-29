import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Editor de Formato de Publicaciones de LinkedIn - Negrita, Cursiva y más",
  description:
    "Domina cómo formatear y estilizar tus publicaciones de LinkedIn. Aplica Negrita, Cursiva, Subrayado, Tachado y más con vista previa en tiempo real.",
  openGraph: {
    title: "Editor de Formato de Publicaciones de LinkedIn",
    description:
      "Formatea tus publicaciones de LinkedIn con Negrita, Cursiva, Subrayado, Tachado y más. Vista previa en tiempo real.",
  },
  creator: "diego ivan perea montealegre , Diego Ivan Perea Montealegre",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var t = localStorage.getItem('theme');
                if (t === 'dark' || (!t && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                }
              } catch(e) {}
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--background)]">{children}</body>
    </html>
  );
}
