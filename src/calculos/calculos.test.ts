import test from "node:test"
import assert from "node:assert/strict"
import type { Resultado } from "./base.ts"
import { numero, positivo } from "./base.ts"
import { lungRads, type EntradaLungRads } from "./lung-rads.ts"
import { fleischner, type EntradaFleischner } from "./fleischner.ts"
import { lirads, type EntradaLirads } from "./lirads.ts"
import { oradsUs, type EntradaOradsUs } from "./orads-us.ts"
import { oradsMri, type EntradaOradsMri } from "./orads-mri.ts"
import { pirads, type EntradaPirads } from "./pirads.ts"
import { OPCOES, tirads, type EntradaTirads } from "./tirads.ts"
import { pancreas } from "./pancreas.ts"
import { massaRenal, type EntradaMassaRenal } from "./massa-renal.ts"
import { bosniak, type EntradaBosniak } from "./bosniak.ts"
import { adrenalRm, adrenalTc, type EntradaAdrenalTc } from "./adrenal.ts"
import { aastBaco, aastFigado, aastRim, type EntradaBaco, type EntradaFigado, type EntradaRim } from "./aast.ts"
import { achadoVazio, faltamBirads, fraseBirads, sugerirBirads, type AchadoMama } from "./birads.ts"
import { fraseCervical, razaoCL } from "./linfonodos.ts"
import { doseContraste, egfr, volumeElipsoide } from "./medidas.ts"

// Estes testes fixam o que o site faz hoje. Regra clínica só muda com aprovação e referência.

const LUNG: EntradaLungRads = { tipo: "", diametro: "", solido: "", novo: false, cresceu: false }
const FLEI: EntradaFleischner = { tipo: "", diametro: "", solido: "", altoRisco: false }
const LI: EntradaLirads = { tamanho: "", aphe: false, washout: false, capsula: false, crescimento: false, benigno: false, targetoide: false, tiv: false }
const OUS: EntradaOradsUs = { tipo: "", papilas: "", solido: false, ascite: false, color: "", tamanho: "", bilateral: false }
const OMR: EntradaOradsMri = { morf: "", restricao: false, tic: "", tamanho: "", papilas: "", muralEnh: false }
const PI: EntradaPirads = { zona: "", t2: "", dwi: "", dce: false, tamanho: "", local: "" }
const TI: EntradaTirads = { composicao: null, ecogenicidade: null, margens: null, forma: null, focos: {}, tamanho: "", lobo: "", istmo: "", observacao: "" }
const REN: EntradaMassaRenal = { tipo: "", realce: "", tamanho: "", trombose: false, metastatico: false }
const BOS: EntradaBosniak = { realce: "", septo: false, numeroSeptos: "", espesso: false, nodulo: false, calcGrossa: false, tamanho: "" }
const ADR: EntradaAdrenalTc = { diametro: "", semContraste: "", homogeneo: "", pico: "", tardio: "" }
const BACO: EntradaBaco = { hematoma: "nenhum", hematomaExpansivo: false, laceracao: "nenhuma", extravasamento: false, segmentar: false, hilar: false, destroco: false }
const FIG: EntradaFigado = { hematoma: "nenhum", laceracao: "nenhuma", extravasamento: false, disrupcao: "nenhuma", lesaoVascular: false }
const RIM: EntradaRim = { hematoma: "nenhum", hematomaExpansivo: false, laceracao: false, profundidade: "", extravasamento: false, coletor: false, segmentar: false, hilar: false, destroco: false }

/** Primeiro rótulo, ou "falta: ..." quando a calculadora não sugere nada. */
const ver = (r: Resultado) => {
  if (r.faltam.length) assert.deepEqual([r.rotulos, r.laudo], [[], ""])
  else assert.doesNotMatch(r.laudo, /NaN|undefined|null| 0\.0 /)
  return r.faltam.length ? `falta: ${r.faltam.length}` : r.rotulos[0]
}
function casos<E>(fn: (e: E) => Resultado, vazio: E, lista: [Partial<E>, string][]) {
  for (const [parte, esperado] of lista) assert.equal(ver(fn({ ...vazio, ...parte })), esperado, JSON.stringify(parte))
}

test("números: vazio e texto não viram zero", () => {
  assert.deepEqual(["", "  ", "8mm", "7,5", "0", "-5"].map(numero), [null, null, null, 7.5, 0, -5])
  assert.deepEqual(["", "0", "-5", "7.5"].map(positivo), [null, null, null, 7.5])
})

test("Lung-RADS", () => {
  casos(lungRads, LUNG, [
    [{}, "falta: 2"],
    [{ tipo: "vidro-fosco" }, "falta: 1"],
    [{ tipo: "solido", novo: true }, "falta: 1"],
    [{ tipo: "part-solido", diametro: "10" }, "falta: 1"],
    [{ tipo: "part-solido", diametro: "5", solido: "8" }, "falta: 1"],
    [{ tipo: "solido", diametro: "5,9" }, "Lung-RADS 2"],
    [{ tipo: "solido", diametro: "6" }, "Lung-RADS 3"],
    [{ tipo: "solido", diametro: "8" }, "Lung-RADS 4A"],
    [{ tipo: "solido", diametro: "15" }, "Lung-RADS 4B"],
    [{ tipo: "solido", diametro: "5", novo: true }, "Lung-RADS 3"],
    [{ tipo: "solido", diametro: "7", cresceu: true }, "Lung-RADS 4A"],
    [{ tipo: "solido", diametro: "8", cresceu: true }, "Lung-RADS 4B"],
    [{ tipo: "part-solido", diametro: "10", solido: "3" }, "Lung-RADS 3"],
    [{ tipo: "part-solido", diametro: "10", solido: "4" }, "Lung-RADS 4A"],
    [{ tipo: "part-solido", diametro: "10", solido: "6" }, "Lung-RADS 4B"],
    [{ tipo: "vidro-fosco", diametro: "29" }, "Lung-RADS 2"],
    [{ tipo: "vidro-fosco", diametro: "30" }, "Lung-RADS 3"],
  ])
})

test("Fleischner", () => {
  casos(fleischner, FLEI, [
    [{}, "falta: 2"],
    [{ tipo: "solido", diametro: "0" }, "falta: 1"],
    [{ tipo: "solido", diametro: "5" }, "Sólido <6 mm"],
    [{ tipo: "solido", diametro: "8" }, "Sólido 6–8 mm"],
    [{ tipo: "solido", diametro: "9" }, "Sólido >8 mm"],
    [{ tipo: "vidro-fosco", diametro: "6" }, "GGO ≥6 mm"],
    [{ tipo: "part-solido", diametro: "5" }, "Part-sólido <6 mm"],
    [{ tipo: "part-solido", diametro: "8" }, "falta: 1"],
    [{ tipo: "part-solido", diametro: "8", solido: "3" }, "Part-sólido, componente sólido <6 mm"],
    [{ tipo: "part-solido", diametro: "8", solido: "7" }, "Part-sólido c/ sólido ≥6 mm"],
  ])
  const alto = fleischner({ ...FLEI, tipo: "solido", diametro: "7", altoRisco: true })
  assert.equal(alto.rotulos[1], "Conduta: TC em 6–12 e 18–24 meses.")
})

test("LI-RADS", () => {
  casos(lirads, LI, [
    [{}, "falta: 1"],
    [{ aphe: true, washout: true }, "falta: 1"],
    [{ benigno: true }, "Categoria: LR-1/2"],
    [{ tiv: true, targetoide: true }, "Categoria: LR-TIV"],
    [{ targetoide: true }, "Categoria: LR-M"],
    [{ tamanho: "9", aphe: true, washout: true }, "Categoria: LR-3"],
    [{ tamanho: "15" }, "Categoria: LR-3"],
    [{ tamanho: "15", aphe: true, capsula: true }, "Categoria: LR-4"],
    [{ tamanho: "15", aphe: true, washout: true }, "Categoria: LR-4"],
    [{ tamanho: "15", aphe: true, washout: true, capsula: true }, "Categoria: LR-5"],
    [{ tamanho: "20", aphe: true }, "Categoria: LR-4"],
    [{ tamanho: "20", aphe: true, capsula: true }, "Categoria: LR-5"],
    [{ tamanho: "20", washout: true, capsula: true }, "Categoria: LR-3"],
  ])
})

test("O-RADS US", () => {
  const cisto = { tipo: "simples", papilas: "0", color: "1" } as const
  casos(oradsUs, OUS, [
    [{}, "falta: 4"],
    [cisto, "falta: 1"],
    [{ ...cisto, papilas: "", tamanho: "5" }, "falta: 1"],
    [{ ...cisto, tamanho: "5" }, "O-RADS 2"],
    [{ ...cisto, tamanho: "10" }, "O-RADS 3"],
    [{ ...cisto, tipo: "multilocular", tamanho: "9" }, "O-RADS 3"],
    [{ ...cisto, tipo: "multilocular", tamanho: "10" }, "O-RADS 4"],
    [{ ...cisto, solido: true }, "O-RADS 4"],
    [{ ...cisto, papilas: "4" }, "O-RADS 5"],
    [{ ...cisto, ascite: true }, "O-RADS 5"],
    [{ ...cisto, color: "4" }, "O-RADS 5"],
  ])
})

test("O-RADS RM", () => {
  casos(oradsMri, OMR, [
    [{}, "falta: 1"],
    [{ morf: "mural" }, "falta: 2"],
    [{ morf: "solido_enh", tic: "2" }, "falta: 1"],
    [{ morf: "cisto_simples" }, "O-RADS MRI 2"],
    [{ morf: "endometrioma" }, "O-RADS MRI 3"],
    [{ morf: "mural", tic: "1", papilas: "0" }, "O-RADS MRI 4"],
    [{ morf: "solido_enh", tic: "2", papilas: "0" }, "O-RADS MRI 4"],
    [{ morf: "solido_enh", tic: "3", papilas: "0" }, "O-RADS MRI 5"],
    [{ morf: "mural", tic: "3", papilas: "0", restricao: true }, "O-RADS MRI 5"],
  ])
})

test("PI-RADS", () => {
  casos(pirads, PI, [
    [{}, "falta: 3"],
    [{ zona: "periferica", t2: "3" }, "falta: 1"],
    [{ zona: "periferica", t2: "4", dwi: "4" }, "falta: 1"],
    [{ zona: "periferica", t2: "5", dwi: "2" }, "PI-RADS 2"],
    [{ zona: "periferica", t2: "3", dwi: "3" }, "PI-RADS 3"],
    [{ zona: "periferica", t2: "3", dwi: "3", dce: true, tamanho: "8" }, "PI-RADS 4"],
    [{ zona: "periferica", t2: "4", dwi: "4", tamanho: "15" }, "PI-RADS 5"],
    [{ zona: "transicional", t2: "3", dwi: "3" }, "PI-RADS 3"],
    [{ zona: "transicional", t2: "2", dwi: "4", tamanho: "8" }, "PI-RADS 4"],
    [{ zona: "transicional", t2: "3", dwi: "5" }, "PI-RADS 5"],
  ])
})

test("TI-RADS", () => {
  const [composicao, ecogenicidade, margens, forma] = [OPCOES.composicao[3], OPCOES.ecogenicidade[2], OPCOES.margens[0], OPCOES.forma[0]]
  const tr4 = { composicao, ecogenicidade, margens, forma }
  const ver2 = (p: Partial<EntradaTirads>) => tirads({ ...TI, ...p }).rotulos.slice(1, 3)
  assert.equal(tirads(TI).faltam.length, 4)
  assert.deepEqual(tirads({ ...TI, ...tr4, forma: null }).faltam, ["forma"])
  assert.deepEqual(ver2(tr4), ["Categoria: TR4", "Informe o tamanho para ver a conduta"])
  assert.deepEqual(ver2({ ...tr4, tamanho: "0,9" }), ["Categoria: TR4", "Conduta: Sem seguimento rotineiro"])
  assert.deepEqual(ver2({ ...tr4, tamanho: "1,0" }), ["Categoria: TR4", "Conduta: Seguimento por ultrassom"])
  assert.deepEqual(ver2({ ...tr4, tamanho: "1,5" }), ["Categoria: TR4", "Conduta: PAAF recomendada"])
  assert.deepEqual(ver2({ ...tr4, focos: { micro: true }, tamanho: "1" }), ["Categoria: TR5", "Conduta: PAAF recomendada"])
  assert.deepEqual(ver2({ ...tr4, ecogenicidade: OPCOES.ecogenicidade[1], tamanho: "2" }), ["Categoria: TR3", "Conduta: Seguimento por ultrassom"])
  const cisto = { ...tr4, composicao: OPCOES.composicao[0], ecogenicidade: OPCOES.ecogenicidade[0] }
  assert.deepEqual(ver2(cisto), ["Categoria: TR1", "Conduta: Sem seguimento rotineiro"])
})

test("cisto pancreático", () => {
  casos(pancreas, { diametro: "", multiplas: false, alarme: false }, [
    [{}, "falta: 1"],
    [{ diametro: "1,4" }, "<1,5 cm sem sinais"],
    [{ diametro: "1,5" }, "1,5–2,4 cm sem sinais"],
    [{ diametro: "2,5" }, "2,5–2,9 cm sem sinais"],
    [{ diametro: "3" }, "≥3,0 cm sem sinais"],
    [{ diametro: "1", alarme: true }, "Sinais de alto/alerta"],
  ])
})

test("massa renal", () => {
  casos(massaRenal, REN, [
    [{}, "falta: 2"],
    [{ tipo: "cisto" }, "falta: 1"],
    [{ tipo: "solido", realce: "sim" }, "falta: 1"],
    [{ tipo: "cisto", realce: "nao" }, "Cisto simples"],
    [{ tipo: "indeterminado", realce: "nao" }, "Indeterminado"],
    [{ tipo: "solido", realce: "sim", tamanho: "0,9" }, "Sólido <1 cm"],
    [{ tipo: "solido", realce: "sim", tamanho: "2" }, "Sólido 1–2 cm"],
    [{ tipo: "solido", realce: "sim", tamanho: "4" }, "Sólido 2–4 cm"],
    [{ tipo: "solido", realce: "sim", tamanho: "4,1" }, "Sólido >4 cm"],
    [{ tipo: "solido", realce: "sim", trombose: true }, "Achado suspeito"],
  ])
})

test("Bosniak", () => {
  casos(bosniak, BOS, [
    [{}, "falta: 1"],
    [{ realce: "nao" }, "falta: 1"],
    [{ realce: "sim", septo: true }, "falta: 1"],
    [{ realce: "nao", tamanho: "3" }, "Bosniak I"],
    [{ realce: "nao", tamanho: "3,1" }, "Bosniak II"],
    [{ realce: "sim", septo: true, numeroSeptos: "3" }, "Bosniak II"],
    [{ realce: "sim", septo: true, numeroSeptos: "4" }, "Bosniak IIF"],
    [{ realce: "sim", septo: true, numeroSeptos: "2", espesso: true }, "Bosniak III"],
    [{ realce: "sim", nodulo: true }, "Bosniak IV"],
    [{ realce: "sim", espesso: true, calcGrossa: true }, "Bosniak II"],
  ])
})

test("adrenal em TC", () => {
  const tc = (p: Partial<EntradaAdrenalTc>) => adrenalTc({ ...ADR, ...p })
  assert.equal(tc({}).laudo, "")
  assert.equal(tc({}).inicial, "Informe a atenuação sem contraste.")
  assert.equal(tc({ semContraste: "5" }).laudo, "")
  assert.match(tc({ semContraste: "0", homogeneo: "sim" }).laudo, /rico em lipídios/)
  assert.match(tc({ semContraste: "-8", homogeneo: "sim" }).laudo, /rico em lipídios/)
  assert.equal(tc({ semContraste: "5", homogeneo: "nao" }).laudo, "")
  assert.match(tc({ semContraste: "15" }).laudo, /requer caracterização/)
  const alto = tc({ semContraste: "20", pico: "100", tardio: "50" })
  assert.deepEqual([alto.apw, alto.rpw], [62.5, 50])
  assert.match(alto.laudo, /washout alto/)
  assert.match(tc({ semContraste: "20", pico: "100", tardio: "80" }).laudo, /indeterminada/)
  assert.equal(tc({ pico: "100" }).rpw, null)
  // Pico menor que o pré dava "100% de washout".
  assert.equal(tc({ semContraste: "30", pico: "20", tardio: "30" }).laudo, "")
})

test("adrenal em RM", () => {
  const rm = (emFase: string, foraDeFase: string, semContraste = "") => adrenalRm({ emFase, foraDeFase, semContraste })
  assert.deepEqual([rm("", "").queda, rm("", "").tc, rm("", "").laudo], [null, "", ""])
  assert.deepEqual([rm("100", "").queda, rm("100", "").laudo], [null, ""])
  assert.deepEqual([rm("100", "0").queda, rm("100", "-5").queda], [100, null])
  assert.match(rm("100", "80").laudo, /compatível com adenoma/)
  assert.match(rm("100", "85").laudo, /favorece adenoma/)
  assert.match(rm("100", "95").laudo, /indeterminada/)
  assert.match(rm("", "", "0").tc, /≤10/)
})

test("AAST", () => {
  casos(aastBaco, BACO, [
    [{}, "falta: 1"],
    [{ hematomaExpansivo: true }, "falta: 1"],
    [{ laceracao: "<1" }, "AAST I"],
    [{ hematoma: "intraparenquimatoso<5" }, "AAST II"],
    [{ laceracao: ">3" }, "AAST III"],
    [{ extravasamento: true }, "AAST III"],
    [{ segmentar: true }, "AAST IV"],
    [{ destroco: true }, "AAST V"],
  ])
  casos(aastFigado, FIG, [
    [{}, "falta: 1"],
    [{ laceracao: "<1" }, "AAST I"],
    [{ hematoma: "intraparenquimatoso" }, "AAST II"],
    [{ laceracao: ">3" }, "AAST III"],
    [{ disrupcao: "25-75" }, "AAST IV"],
    [{ lesaoVascular: true }, "AAST V/VI"],
  ])
  casos(aastRim, RIM, [
    [{}, "falta: 1"],
    [{ laceracao: true }, "falta: 1"],
    [{ hematoma: "subcapsular" }, "AAST I"],
    [{ hematoma: "perirrenal" }, "AAST II"],
    [{ laceracao: true, profundidade: "<1" }, "AAST II"],
    [{ laceracao: true, profundidade: "1-10" }, "AAST III"],
    [{ laceracao: true, profundidade: "1-10", extravasamento: true }, "AAST IV"],
    [{ laceracao: true, extravasamento: true }, "AAST IV"],
    [{ laceracao: true, hilar: true }, "AAST V"],
    [{ coletor: true }, "AAST IV"],
    [{ hilar: true }, "AAST V"],
  ])
})

test("BI-RADS", () => {
  const nodulo: Partial<AchadoMama> = { forma: "oval", orientacao: "paralela", margens: ["circunscritas"], ecogenicidade: "isoecogênico", acustica: "sem alterações acústicas posteriores", calcificacoes: "sem calcificações" }
  const a = (p: Partial<AchadoMama>) => ({ ...achadoVazio(), ...p })
  assert.equal(faltamBirads(a({})).length, 6)
  assert.equal(sugerirBirads(a({})), "")
  assert.equal(fraseBirads(a({})), "Nódulo na mama.")
  assert.equal(sugerirBirads(a({ ...nodulo, margens: [] })), "")
  assert.equal(sugerirBirads(a(nodulo)), "2")
  assert.equal(sugerirBirads(a({ ...nodulo, ecogenicidade: "hipoecoico" })), "3")
  assert.equal(sugerirBirads(a({ ...nodulo, forma: "irregular", margens: ["espiculadas"], ecogenicidade: "hipoecoico", orientacao: "não paralela" })), "5")
  assert.equal(sugerirBirads(a({ tipo: "cisto", ecogenicidade: "anecoico" })), "2")
  assert.equal(sugerirBirads(a({ tipo: "cisto", ecogenicidade: "complexo" })), "4A")
  assert.match(fraseBirads(a({ birads: "0" })), /BI-RADS 0\.$/)
})

test("linfonodos: só descreve o que foi informado", () => {
  const l = (criterios: Record<string, string>, medidas = ["", "", ""]) => fraseCervical({ tipo: "linfonodo", criterios, medidas })
  assert.equal(l({}), "Linfonodo.")
  assert.equal(l({ hilo_estado: "preservado", nivel: "II", lado: "direito" }, ["1,5", "0,7", ""]), "Linfonodo alongado no nível cervical II direito, hilo ecogênico preservado, medindo 1,5 x 0,7 cm.")
  assert.equal(razaoCL(["1,5", "0,5", ""]), 3)
  assert.equal(fraseCervical({ tipo: "glandula", criterios: {}, medidas: ["", "", ""] }), "Lesão em glândula salivar.")
})

test("medidas e função renal", () => {
  assert.equal(volumeElipsoide(["", "", ""], 0.52), null)
  assert.equal(volumeElipsoide(["2", "3", ""], 0.52), null)
  assert.equal(volumeElipsoide(["2", "3", "4"], 0.5), 12)
  assert.equal(doseContraste("", "1.5"), null)
  assert.equal(doseContraste("70", "1,5"), 105)
  assert.equal(egfr("1", "50", ""), null)
  assert.equal(egfr("", "50", "F"), null)
  // Fórmula CKD-EPI 2021 com creatinina no ponto de corte: 142 × 0,9938^50.
  assert.equal(egfr("0,9", "50", "M")!.toFixed(0), "104")
  assert.equal(egfr("1,0", "50", "F")!.toFixed(0), "69")
})
