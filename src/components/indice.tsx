import Image from "next/image";
import Link from "next/link";
import { porArea, type Item } from "@/conteudo/catalogo";
import { ORGAO_DA_AREA } from "@/conteudo/orgaos";

const MAXIMO_NO_RESUMO = 5;

/** Ferramentas em quadros por área. No resumo da página inicial, só os nomes. */
export default function Indice({ itens, resumido = false }: { itens: Item[]; resumido?: boolean }) {
  const areas = porArea(itens);
  return (
    <div
      className={`grid gap-3.5 sm:gap-5 ${
        resumido ? "md:grid-cols-2 lg:grid-cols-3" : areas.length > 1 ? "items-start lg:grid-cols-2" : ""
      }`}
    >
      {areas.map(([area, lista]) => {
        const cortar = resumido && lista.length > MAXIMO_NO_RESUMO;
        const visiveis = cortar ? lista.slice(0, MAXIMO_NO_RESUMO - 1) : lista;
        return (
          <section key={area} className="relative min-h-[14.5rem] overflow-hidden rounded-xl bg-painel px-6 py-5">
            <Image
              src={ORGAO_DA_AREA[area]}
              alt=""
              sizes="240px"
              className={
                area === "Mama"
                  ? "pointer-events-none absolute right-0 top-0 h-full w-56 object-cover [mask-image:linear-gradient(to_right,#000_55%,transparent)]"
                  : "pointer-events-none absolute bottom-3.5 right-3.5 h-[11.5rem] w-40 object-contain object-right-bottom"
              }
            />
            <h2 className="font-serif text-2xl font-medium tracking-tight">{area}</h2>
            <ul className="relative mt-2 max-w-[56%]">
              {visiveis.map((i) => (
                <li key={i.href}>
                  <Link href={i.href} className={`group block ${resumido ? "py-1" : "py-2"}`}>
                    <span className={`leading-snug group-hover:text-marca ${resumido ? "text-[0.9375rem]" : "font-medium"}`}>
                      {i.nome}
                    </span>
                    {!resumido && <span className="mt-0.5 block text-sm leading-snug text-suave">{i.resumo}</span>}
                  </Link>
                </li>
              ))}
              {cortar && (
                <li>
                  <Link href="/ferramentas" className="block py-1 text-[0.9375rem] text-marca hover:underline">
                    Mais {lista.length - visiveis.length}
                    <span className="sr-only"> em {area}</span>
                  </Link>
                </li>
              )}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
