import type { Metadata } from "next";
import Indice from "@/components/indice";
import Titulo from "@/components/titulo";
import { CATALOGO } from "@/conteudo/catalogo";

export const metadata: Metadata = { title: "Protocolos" };

export default function Page() {
  return (
    <>
      <Titulo nome="Protocolos" resumo="Contraste em TC: doses, fases, alergia e intercorrências." />
      <Indice itens={CATALOGO.filter((i) => i.secao === "protocolos")} />
    </>
  );
}
