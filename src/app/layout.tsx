import type { Metadata } from "next";
import { Fraunces, Space_Grotesk } from "next/font/google";
import { ClientShell } from "@/components/ClientShell";
import "./globals.css";

const displayFont = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
});

const bodyFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "New Year Quest",
  description: "Интерактивный новогодний адвент-квест на 24 дня.",
};

const themeScript = `
(() => {
  try {
    const theme = localStorage.getItem("nyq-theme");
    const reduceMotion = localStorage.getItem("nyq-reduce-motion");
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const resolvedTheme = theme || (prefersDark ? "dark" : "light");
    const root = document.documentElement;
    root.classList.toggle("dark", resolvedTheme === "dark");
    root.dataset.theme = resolvedTheme;
    if (reduceMotion === "true" || (!reduceMotion && prefersReduced)) {
      root.classList.add("reduce-motion");
    }
  } catch (err) {
    // no-op
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${displayFont.variable} ${bodyFont.variable} font-sans antialiased`}
      >
        <a className="skip-link" href="#main">
          Перейти к контенту
        </a>
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
