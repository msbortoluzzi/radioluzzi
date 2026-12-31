import Link from "next/link";
import BuscaTopo from "@/components/busca-topo";
import DataDeHoje from "@/components/data-de-hoje";
import Menu from "@/components/menu";

/** Moldura da área aberta. Uma área com login terá a própria pasta e o próprio layout. */
export default function ConsultaLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex min-h-screen max-w-[77.5rem] flex-col px-[1.125rem] sm:px-8">
      <header>
        <div className="flex items-end justify-between gap-4 pb-3 pt-[1.125rem] sm:pb-4 sm:pt-6">
          <Link href="/" className="font-serif text-4xl font-medium leading-none tracking-tight sm:text-[2.75rem]">
            Radioluzzi
          </Link>
          <div className="flex items-center gap-1">
            <DataDeHoje />
            <Link href="/ferramentas" aria-label="Buscar" className="-my-2 -mr-2.5 grid h-11 w-11 place-items-center md:hidden">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" />
                <path d="m16 16 4.5 4.5" />
              </svg>
            </Link>
          </div>
        </div>
        <div className="flex items-center justify-between gap-8 border-y border-linha">
          <Menu />
          <BuscaTopo />
        </div>
      </header>

      <main className="flex-1 py-8 sm:py-12">{children}</main>

      <footer className="space-y-2 border-t border-linha py-7 text-sm leading-relaxed text-suave">
        <p>Apoio à decisão para radiologistas. Confira sempre a diretriz original e o contexto clínico.</p>
        <p>&quot;It only takes one win to change your trajectory&quot;</p>
        <p>
          Artigos: PubMed. Imagens anatômicas geradas a partir de modelos 3D:{" "}
          <Fonte href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/">BodyParts3D</Fonte>, © The Database Center for Life
          Science; útero, ovários e mama: <Fonte href="https://humanatlas.io">Human Reference Atlas, HuBMAP</Fonte>. Adaptados de{" "}
          <Fonte href="https://github.com/MervinR07/open-anatomy-3d">open-anatomy-3d</Fonte> e{" "}
          <Fonte href="https://www.npmjs.com/package/abussola-med-models">A Bússola MED</Fonte>, com mudanças de cor, textura e
          enquadramento. Licença <Fonte href="https://creativecommons.org/licenses/by/4.0/deed.pt-br">CC BY 4.0</Fonte>.
        </p>
      </footer>
    </div>
  );
}

function Fonte({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-texto">
      {children}
    </a>
  );
}
