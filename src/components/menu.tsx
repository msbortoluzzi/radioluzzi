"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SECOES } from "@/conteudo/catalogo";

export default function Menu() {
  const caminho = usePathname();
  return (
    <nav aria-label="Seções" className="-mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
      <ul className="flex gap-3.5 sm:gap-6">
        {SECOES.map((s) => {
          const ativa = caminho === s.href || caminho.startsWith(`${s.href}/`);
          return (
            <li key={s.href}>
              <Link
                href={s.href}
                aria-current={ativa ? "page" : undefined}
                className={`block whitespace-nowrap border-b-2 py-3 text-sm sm:text-[0.9375rem] ${
                  ativa ? "border-marca text-texto" : "border-transparent text-suave hover:text-texto"
                }`}
              >
                {s.nome}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
