export default function Titulo({ nome, resumo }: { nome: string; resumo: string }) {
  return (
    <div className="mb-8">
      <h1 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">{nome}</h1>
      <p className="mt-2 max-w-xl leading-relaxed text-suave">{resumo}</p>
    </div>
  );
}
