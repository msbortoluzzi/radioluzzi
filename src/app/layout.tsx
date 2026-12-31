import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Inter, Newsreader } from "next/font/google";

export const metadata: Metadata = {
  title: { default: "Radioluzzi", template: "%s | Radioluzzi" },
  description: "Artigos novos de radiologia, calculadoras, fórmulas e protocolos para radiologistas.",
};

export const viewport: Viewport = { themeColor: "#090b0d" };

const interfaceFont = Inter({ subsets: ["latin"], display: "swap", variable: "--fonte-interface" });
const tituloFont = Newsreader({ subsets: ["latin"], display: "swap", variable: "--fonte-titulo" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${interfaceFont.variable} ${tituloFont.variable}`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
