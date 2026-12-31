import type { Metadata } from "next";
import BuscaFerramentas from "@/components/busca-ferramentas";
import { textoDaBusca } from "@/lib/busca";

export const metadata: Metadata = { title: "Ferramentas" };

export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const inicial = textoDaBusca((await searchParams).q);
  return <BuscaFerramentas key={inicial} inicial={inicial} />;
}
