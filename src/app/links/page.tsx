import Link from "next/link";
import { createClient } from "@/lib/supabase";

// Busca os links a cada visita, para refletir o que mudar no Supabase.
export const dynamic = "force-dynamic";

type LinkRow = {
  id: string;
  href: string;
  titulo: string;
  descricao: string | null;
  icon: string | null;
  sort_order: number | null;
};

export default async function Page() {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("links")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) {
    return (
      <main className="p-6 space-y-6">
        <h1 className="text-3xl font-bold text-gray-100">Links uteis</h1>
        <p className="text-red-400">Erro ao carregar links: {error.message}</p>
      </main>
    );
  }

  const items = (data ?? []) as LinkRow[];

  return (
    <main className="p-6 space-y-6 max-w-4xl mx-auto">
      <section>
        <h1 className="text-2xl font-semibold text-gray-100">Links uteis</h1>
      </section>

      <section className="space-y-2">
        {items.length === 0 ? (
          <p className="text-center text-gray-400">Nenhum link cadastrado.</p>
        ) : (
          items.map((item) => {
            const isExternal = item.href.startsWith("http");

            const Card = (
              <div className="flex items-start justify-between gap-3 rounded-md border border-[#1f1f1f] bg-[#0d0d0d] p-3">
                <div className="flex-1 min-w-0">
                  <h2 className="text-sm font-semibold text-gray-100 truncate">{item.titulo}</h2>
                  {item.descricao ? <p className="text-xs text-gray-400 truncate">{item.descricao}</p> : null}
                  <span className="text-xs text-gray-500 break-all">{item.href}</span>
                </div>
              </div>
            );

            return isExternal ? (
              <a key={item.id} href={item.href} target="_blank" rel="noopener noreferrer" className="block">
                {Card}
              </a>
            ) : (
              <Link key={item.id} href={item.href} className="block">
                {Card}
              </Link>
            );
          })
        )}
      </section>
    </main>
  );
}
