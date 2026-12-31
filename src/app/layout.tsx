import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";

export const metadata: Metadata = {
  title: { default: "Radioluzzi", template: "%s | Radioluzzi" },
  description: "Calculadoras, protocolos, fórmulas e artigos recentes para radiologistas.",
};

export const viewport: Viewport = { themeColor: "#0f1214" };

const interfaceFont = Inter({ subsets: ["latin"], display: "swap", variable: "--fonte-interface" });
const tituloFont = Source_Serif_4({ subsets: ["latin"], display: "swap", variable: "--fonte-titulo" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${interfaceFont.variable} ${tituloFont.variable}`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
