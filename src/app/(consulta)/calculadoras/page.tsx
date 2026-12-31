import type { Metadata } from "next";
import Indice from "@/components/indice";
import Titulo from "@/components/titulo";
import { CATALOGO } from "@/conteudo/catalogo";

export const metadata: Metadata = { title: "Calculadoras" };

export default function Page() {
  return (
    <>
      <Titulo nome="Calculadoras" resumo="Classificações e condutas, separadas por área." />
      <Indice itens={CATALOGO.filter((i) => i.secao === "calculadoras")} />
    </>
  );
}
