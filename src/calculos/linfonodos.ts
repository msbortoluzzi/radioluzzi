import { positivo } from "./base.ts"

export type AchadoCervical = {
  tipo: "linfonodo" | "glandula" | "massa"
  criterios: Record<string, string>
  medidas: string[]
  texto?: string
}

/** Razão entre as duas primeiras medidas (comprimento / largura). */
export function razaoCL(medidas: string[]): number | null {
  const longo = positivo(medidas[0] ?? "")
  const curto = positivo(medidas[1] ?? "")
  return longo === null || curto === null ? null : longo / curto
}

/** Só descreve o que foi marcado: nada de "hilo ausente" quando ninguém informou o hilo. */
export function fraseCervical(a: AchadoCervical): string {
  const c = a.criterios
  const medidas = a.medidas.filter((m) => m.trim())
  const medindo = medidas.length ? `medindo ${medidas.join(" x ")} cm` : ""

  if (a.tipo === "linfonodo") {
    const razao = razaoCL(a.medidas)
    const forma = c.forma === "sim" ? " arredondado" : razao === null ? "" : razao >= 2 ? " alongado" : " oval"
    const local = c.nivel ? ` no nível cervical ${c.nivel}${c.lado ? ` ${c.lado}` : ""}` : c.local === "intraparotideo" ? " intraparotídeo" : ""
    return [
      `Linfonodo${forma}${local}`,
      c.hilo_estado ? `hilo ecogênico ${c.hilo_estado}` : "",
      c.cortical === "sim" ? "cortical espessada" : "",
      c.microcalc === "sim" ? "com microcalcificações" : "",
      c.necrose === "sim" ? "com necrose ou área cística" : "",
      c.margens ? `margens ${c.margens}` : "",
      c.vasc_tipo ? `vascularização ${c.vasc_tipo} ao Doppler` : "",
      medindo,
    ].filter(Boolean).join(", ") + "."
  }
  if (a.tipo === "glandula") {
    const lesao = ["Lesão", c.tipo, c.eco].filter(Boolean).join(" ")
    const glandula = ["na glândula", c.glandula, c.lado].filter(Boolean).join(" ")
    return [`${lesao} ${c.glandula ? glandula : "em glândula salivar"}`, c.margens ? `margens ${c.margens}` : "", medindo].filter(Boolean).join(", ") + "."
  }
  return `Massa/lesão inespecífica${medindo ? `, ${medindo}` : ""}.`
}
