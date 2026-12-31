import Link from "next/link";
import Menu from "@/components/menu";

/** Moldura da área aberta. Uma área com login terá a própria pasta e o próprio layout. */
export default function ConsultaLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-5 sm:px-8">
      <header className="flex flex-col gap-x-10 gap-y-2 border-b border-linha pt-5 md:flex-row md:items-center md:justify-between md:py-4">
        <Link href="/" className="self-start font-serif md:self-auto text-2xl font-semibold tracking-tight">
          Radioluzzi
        </Link>
        <Menu />
      </header>

      <main className="flex-1 py-8 sm:py-12">{children}</main>

      <footer className="border-t border-linha py-8 text-sm leading-relaxed text-suave">
        <p>Apoio à decisão para radiologistas. Confira sempre a diretriz original e o contexto clínico.</p>
        <p className="mt-2">&quot;It only takes one win to change your trajectory&quot;</p>
      </footer>
    </div>
  );
}
