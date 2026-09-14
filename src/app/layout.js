import { Oswald, Inter } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata = {
  title: "Vitória Souza — Portfólio",
  description:
    "Portfólio de Vitória Souza, desenvolvedora front-end especializada em React, Next.js e TypeScript.",
  openGraph: {
    title: "Vitória Souza — Portfólio",
    description:
      "Portfólio de Vitória Souza, desenvolvedora front-end especializada em React, Next.js e TypeScript.",
    images: ["/perfil.png"],
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <body
        className={`${oswald.variable} ${inter.variable} antialiased text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
