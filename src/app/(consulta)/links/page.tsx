import type { Metadata } from "next";
import Titulo from "@/components/titulo";
import { LINKS } from "@/conteudo/catalogo";

export const metadata: Metadata = { title: "Links" };

export default function Page() {
  return (
    <>
      <Titulo nome="Links" resumo="Sites úteis para o dia a dia." />
      <ul className="max-w-2xl border-t border-linha">
        {LINKS.map((l) => (
          <li key={l.href} className="border-b border-linha">
            <a href={l.href} target="_blank" rel="noopener noreferrer" className="group block py-4">
              <span className="font-medium group-hover:text-marca">{l.nome}</span>
              <span className="block text-sm leading-relaxed text-suave">{l.resumo}</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
