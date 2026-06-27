import "./globals.css";

import { Inter, Space_Grotesk } from "next/font/google";

import ThemeProvider from "@/providers/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
});

export const metadata = {
  title: "Deepa Pandey | Full Stack Developer",
  description:
    "Portfolio of Deepa Pandey built with Next.js, React and Tailwind CSS.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
    >
      <body
        className={`${inter.variable} ${spaceGrotesk.variable}`}
      >
        <ThemeProvider>

          {children}

        </ThemeProvider>
      </body>
    </html>
  );
}