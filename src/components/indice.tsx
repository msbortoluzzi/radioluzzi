import Link from "next/link";
import { porArea, type Item } from "@/conteudo/catalogo";

/** Ferramentas agrupadas por área, como um índice remissivo. */
export default function Indice({ itens }: { itens: Item[] }) {
  return (
    <div className="gap-10 sm:columns-2">
      {porArea(itens).map(([area, lista]) => (
        <section key={area} className="mb-9 break-inside-avoid">
          <h2 className="border-b border-linha pb-2 text-sm font-medium text-suave">{area}</h2>
          <ul>
            {lista.map((i) => (
              <li key={i.href}>
                <Link href={i.href} className="group block py-2.5">
                  <span className="font-medium group-hover:text-marca">{i.nome}</span>
                  <span className="block text-sm leading-relaxed text-suave">{i.resumo}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
