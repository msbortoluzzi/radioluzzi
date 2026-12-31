"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { CATALOGO } from "@/conteudo/catalogo";
import { ORGAO_DA_AREA } from "@/conteudo/orgaos";

/** Em tela larga, mostra o órgão da área ao lado da ferramenta aberta. */
export default function MolduraFerramenta({ children }: { children: React.ReactNode }) {
  const caminho = usePathname();
  const item = CATALOGO.find((i) => i.href === caminho);
  if (!item) return children;
  return (
    <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_13rem] xl:gap-10">
      <div className="min-w-0">{children}</div>
      <aside aria-hidden="true" className="hidden pt-2 xl:block">
        <Image src={ORGAO_DA_AREA[item.area]} alt="" sizes="208px" className="h-64 w-full object-contain object-top" />
      </aside>
    </div>
  );
}
