import { profile } from "@/data/portfolio";
import "./globals.css";

export const metadata = {
  title: "Vitória Souza — Portfólio",
  description:
    "Portfólio de Vitória Souza, desenvolvedora front-end especializada em React, Next.js e TypeScript.",
  openGraph: {
    title: "Vitória Souza — Portfólio",
    description:
      "Portfólio de Vitória Souza, desenvolvedora front-end especializada em React, Next.js e TypeScript.",
    images: [profile.photo],
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <body>
        {children}
      </body>
    </html>
  );
}
