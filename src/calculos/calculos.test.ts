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
import { pancreas, type EntradaPancreas } from "./pancreas.ts"
import { massaRenal, type EntradaMassaRenal } from "./massa-renal.ts"
import { bosniak, type EntradaBosniak } from "./bosniak.ts"
import { adrenalRm, adrenalTc, type EntradaAdrenalTc } from "./adrenal.ts"
import { aastBaco, aastFigado, aastRim, type EntradaBaco, type EntradaFigado, type EntradaRim } from "./aast.ts"
import { achadoVazio, faltamBirads, fraseBirads, sugerirBirads, type AchadoMama } from "./birads.ts"
import { fraseCervical, razaoCL } from "./linfonodos.ts"
import { doseContraste, egfr, recist, riscoContraste, volumeElipsoide } from "./medidas.ts"

// Regras aprovadas em 2026-12-31. Regra clínica só muda com aprovação e referência.

const LUNG: EntradaLungRads = { tipo: "", situacao: "", diametro: "", solido: "", suspeito: false }
const FLEI: EntradaFleischner = { tipo: "", diametro: "", solido: "", altoRisco: false }
const LI: EntradaLirads = { tamanho: "", aphe: false, washout: false, capsula: false, crescimento: false, benigno: false, targetoide: false, tiv: false }
const OUS: EntradaOradsUs = { tipo: "", menopausa: "", tamanho: "", color: "", papilas: "", sombra: "", ascite: false, bilateral: false }
const OMR: EntradaOradsMri = { tipo: "", curva: "", tamanho: "", peritonio: false }
const PI: EntradaPirads = { zona: "", t2: "", dwi: "", dce: false, tamanho: "", local: "" }
const TI: EntradaTirads = { composicao: null, ecogenicidade: null, margens: null, forma: null, focos: {}, tamanho: "", lobo: "", istmo: "", observacao: "" }
const REN: EntradaMassaRenal = { tipo: "", realce: "", homogenea: "", uh: "", fase: "", tamanho: "", sintomas: false, trombose: false, metastatico: false }
const BOS: EntradaBosniak = { conteudo: "", septos: "", espessura: "", realce: "", irregular: false, nodulo: false, calcificacao: false, tamanho: "" }
const ADR: EntradaAdrenalTc = { diametro: "", semContraste: "", homogeneo: "", pico: "", tardio: "" }
const BACO: EntradaBaco = { hematoma: "nenhum", hematomaExpansivo: false, laceracao: "nenhuma", sangramento: "nao", segmentar: false, hilar: false, destroco: false }
const FIG: EntradaFigado = { hematoma: "nenhum", laceracao: "nenhuma", sangramento: "nao", disrupcao: "nenhuma", venosa: false }
const RIM: EntradaRim = { hematoma: "nenhum", laceracao: "nenhuma", sangramento: "nao", coletor: false, segmentar: false, hilar: false, destroco: false }
const PAN: EntradaPancreas = { idade: "", diametro: "", ducto: "", multiplas: false, ductoDilatado: false, parede: false, noduloMural: false, solido: false, ictericia: false }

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
    [{}, "falta: 3"],
    [{ tipo: "solido", diametro: "8" }, "falta: 1"],
    [{ tipo: "part-solido", situacao: "basal", diametro: "10" }, "falta: 1"],
    [{ tipo: "part-solido", situacao: "basal", diametro: "5", solido: "8" }, "falta: 1"],
  ])
  type Linha = [EntradaLungRads["situacao"], string, string]
  const tabela = (tipo: EntradaLungRads["tipo"], linhas: Linha[]) =>
    casos(lungRads, LUNG, linhas.map(([situacao, mm, cat]) => {
      const [diametro, solido = ""] = mm.split("/")
      return [{ tipo, situacao, diametro, solido }, `Lung-RADS ${cat}`]
    }))
  tabela("solido", [
    ["basal", "5,9", "2"], ["basal", "6", "3"], ["basal", "8", "4A"], ["basal", "15", "4B"],
    ["novo", "3,9", "2"], ["novo", "4", "3"], ["novo", "6", "4A"], ["novo", "8", "4B"],
    ["cresceu", "7,9", "4A"], ["cresceu", "8", "4B"],
    ["estavel", "7", "2"], ["estavel", "8", "3"], ["estavel", "15", "4B"],
  ])
  tabela("part-solido", [
    ["basal", "5", "2"], ["basal", "10/5", "3"], ["basal", "10/6", "4A"], ["basal", "10/8", "4B"],
    ["novo", "5", "3"], ["novo", "10/3", "4A"], ["novo", "10/4", "4B"], ["cresceu", "10/3", "4A"], ["cresceu", "10/4", "4B"],
  ])
  tabela("vidro-fosco", [["basal", "29", "2"], ["basal", "30", "3"], ["novo", "30", "3"], ["estavel", "30", "2"]])
  casos(lungRads, LUNG, [
    [{ tipo: "solido", situacao: "basal", diametro: "7", suspeito: true }, "Lung-RADS 4X"],
    [{ tipo: "solido", situacao: "basal", diametro: "5", suspeito: true }, "Lung-RADS 2"],
    [{ tipo: "vidro-fosco", situacao: "cresceu", diametro: "30" }, "Lung-RADS: caso fora da tabela"],
    [{ tipo: "vidro-fosco", situacao: "cresceu", diametro: "30", suspeito: true }, "Lung-RADS 4X"],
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
  ])
  // Tabela v2018: tamanho, APHE, critérios adicionais, categoria.
  const w = { washout: true }, c = { capsula: true }, g = { crescimento: true }
  const tabela: [string, boolean, Partial<EntradaLirads>, string][] = [
    ["15", false, {}, "3"], ["15", false, w, "3"], ["15", false, { ...w, ...c }, "4"],
    ["20", false, {}, "3"], ["20", false, c, "4"], ["20", false, { ...w, ...c }, "4"],
    ["9", true, {}, "3"], ["9", true, w, "4"], ["9", true, { ...w, ...c, ...g }, "4"],
    ["10", true, {}, "3"], ["10", true, c, "4"], ["10", true, w, "5"], ["19", true, g, "5"], ["19", true, { ...w, ...c }, "5"],
    ["20", true, {}, "4"], ["20", true, c, "5"],
  ]
  casos(lirads, LI, tabela.map(([tamanho, aphe, resto, cat]) => [{ tamanho, aphe, ...resto }, `Categoria: LR-${cat}`]))
})

test("O-RADS US", () => {
  const pre = { menopausa: "pre", tamanho: "5" } as const
  casos(oradsUs, OUS, [
    [{}, "falta: 1"],
    [{ tipo: "simples" }, "falta: 2"],
    [{ tipo: "multilocular", tamanho: "5" }, "falta: 1"],
    [{ tipo: "solida_lisa", color: "2" }, "falta: 1"],
    [{ ...pre, tipo: "simples", tamanho: "3" }, "O-RADS 1"],
    [{ tipo: "simples", menopausa: "pos", tamanho: "3" }, "O-RADS 2"],
    [{ ...pre, tipo: "simples", tamanho: "10" }, "O-RADS 3"],
    [{ ...pre, tipo: "unilocular" }, "O-RADS 2"],
    [{ ...pre, tipo: "bilocular" }, "O-RADS 2"],
    [{ ...pre, tipo: "bilocular", tamanho: "10" }, "O-RADS 3"],
    [{ tipo: "tipica", tamanho: "9" }, "O-RADS 2"],
    [{ tipo: "tipica", tamanho: "10" }, "O-RADS 3"],
    [{ tipo: "unilocular_irregular" }, "O-RADS 3"],
    [{ tipo: "multilocular", tamanho: "9", color: "3" }, "O-RADS 3"],
    [{ tipo: "multilocular", tamanho: "9", color: "4" }, "O-RADS 4"],
    [{ tipo: "multilocular", tamanho: "10", color: "1" }, "O-RADS 4"],
    [{ tipo: "bilocular_irregular" }, "O-RADS 4"],
    [{ tipo: "multilocular_irregular" }, "O-RADS 4"],
    [{ tipo: "uni_solido", papilas: "0-3" }, "O-RADS 4"],
    [{ tipo: "uni_solido", papilas: "4+" }, "O-RADS 5"],
    [{ tipo: "multi_solido", color: "2" }, "O-RADS 4"],
    [{ tipo: "multi_solido", color: "3" }, "O-RADS 5"],
    [{ tipo: "solida_lisa", color: "1" }, "O-RADS 3"],
    [{ tipo: "solida_lisa", color: "3", sombra: "sim" }, "O-RADS 3"],
    [{ tipo: "solida_lisa", color: "3", sombra: "nao" }, "O-RADS 4"],
    [{ tipo: "solida_lisa", color: "4" }, "O-RADS 5"],
    [{ tipo: "solida_irregular" }, "O-RADS 5"],
    [{ tipo: "simples", ascite: true }, "O-RADS 5"],
  ])
  const conduta = (p: Partial<EntradaOradsUs>) => oradsUs({ ...OUS, ...p }).rotulos[1]
  assert.equal(conduta({ ...pre, tipo: "simples" }), "Conduta: Sem seguimento.")
  assert.equal(conduta({ ...pre, tipo: "simples", menopausa: "pos" }), "Conduta: US em 1 ano.")
  assert.equal(conduta({ ...pre, tipo: "unilocular" }), "Conduta: US em 6 meses.")
})

test("O-RADS RM", () => {
  casos(oradsMri, OMR, [
    [{}, "falta: 1"],
    [{ tipo: "solido" }, "falta: 1"],
    [{ tipo: "fisiologico" }, "O-RADS MRI 1"],
    [{ tipo: "uni_simples" }, "O-RADS MRI 2"],
    [{ tipo: "escuro" }, "O-RADS MRI 2"],
    [{ tipo: "uni_outro" }, "O-RADS MRI 3"],
    [{ tipo: "multilocular" }, "O-RADS MRI 3"],
    [{ tipo: "lipidio_solido" }, "O-RADS MRI 4"],
    [{ tipo: "solido", curva: "baixo" }, "O-RADS MRI 3"],
    [{ tipo: "solido", curva: "intermediario" }, "O-RADS MRI 4"],
    [{ tipo: "solido", curva: "sem_menor" }, "O-RADS MRI 4"],
    [{ tipo: "solido", curva: "alto" }, "O-RADS MRI 5"],
    [{ tipo: "solido", curva: "sem_maior" }, "O-RADS MRI 5"],
    [{ tipo: "solido", peritonio: true }, "O-RADS MRI 5"],
  ])
})

test("PI-RADS", () => {
  const zp = { zona: "periferica" } as const
  const zt = { zona: "transicional" } as const
  casos(pirads, PI, [
    [{}, "falta: 3"],
    [{ ...zp, t2: "3" }, "falta: 1"],
    [{ ...zp, t2: "4", dwi: "4" }, "falta: 1"],
    [{ ...zp, t2: "5", dwi: "2" }, "PI-RADS 2"],
    [{ ...zp, t2: "3", dwi: "3" }, "PI-RADS 3"],
    [{ ...zp, t2: "3", dwi: "3", dce: true, tamanho: "20" }, "PI-RADS 4"],
    [{ ...zp, t2: "4", dwi: "4", tamanho: "14" }, "PI-RADS 4"],
    [{ ...zp, t2: "4", dwi: "4", tamanho: "15" }, "PI-RADS 5"],
    [{ ...zt, t2: "1", dwi: "5" }, "PI-RADS 1"],
    [{ ...zt, t2: "2", dwi: "3" }, "PI-RADS 2"],
    [{ ...zt, t2: "2", dwi: "4" }, "PI-RADS 3"],
    [{ ...zt, t2: "3", dwi: "4" }, "PI-RADS 3"],
    [{ ...zt, t2: "3", dwi: "5", tamanho: "20" }, "PI-RADS 4"],
    [{ ...zt, t2: "5", dwi: "1" }, "PI-RADS 5"],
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
  const espongiforme = { composicao: OPCOES.composicao[1], ecogenicidade: OPCOES.ecogenicidade[2], focos: { macro: true } }
  assert.deepEqual(ver2(espongiforme), ["Categoria: TR1", "Conduta: Sem seguimento rotineiro"])
  assert.match(tirads({ ...TI, ...tr4, focos: { micro: true }, tamanho: "0,6" }).laudo, /todo ano por até 5 anos/)
  assert.deepEqual(ver2(cisto), ["Categoria: TR1", "Conduta: Sem seguimento rotineiro"])
})

test("cisto pancreático", () => {
  casos(pancreas, PAN, [
    [{}, "falta: 2"],
    [{ idade: "50", diametro: "2" }, "falta: 1"],
    [{ idade: "64", diametro: "1,4" }, "<1,5 cm, menos de 65 anos"],
    [{ idade: "65", diametro: "1,4" }, "<1,5 cm, 65 a 79 anos"],
    [{ idade: "50", diametro: "1,5", ducto: "sim" }, "1,5–1,9 cm, comunica com o ducto"],
    [{ idade: "50", diametro: "2,5", ducto: "sim" }, "2,0–2,5 cm, comunica com o ducto"],
    [{ idade: "50", diametro: "2", ducto: "nao" }, "1,5–2,5 cm, sem comunicação definida com o ducto"],
    [{ idade: "50", diametro: "2,6" }, ">2,5 cm, sem sinal de alarme"],
    [{ idade: "80", diametro: "2" }, "80 anos ou mais, ≤2,5 cm"],
    [{ idade: "50", diametro: "1", solido: true }, "Com sinal de alarme"],
  ])
  assert.match(pancreas({ ...PAN, idade: "50", diametro: "3", ductoDilatado: true }).laudo, /punção e avaliação cirúrgica/)
})

test("massa renal", () => {
  const indet = { tipo: "indeterminado", homogenea: "sim", fase: "sem" } as const
  casos(massaRenal, REN, [
    [{}, "falta: 1"],
    [{ tipo: "cisto" }, "falta: 1"],
    [{ tipo: "solido" }, "falta: 1"],
    [{ tipo: "indeterminado" }, "falta: 1"],
    [{ tipo: "indeterminado", homogenea: "sim" }, "falta: 2"],
    [{ tipo: "cisto", realce: "nao" }, "Cisto simples"],
    [{ tipo: "cisto", realce: "sim" }, "Massa cística com realce"],
    [{ tipo: "indeterminado", homogenea: "nao" }, "Indeterminada"],
    [{ ...indet, uh: "-10" }, "Cisto simples"],
    [{ ...indet, uh: "20" }, "Cisto simples"],
    [{ ...indet, uh: "21" }, "Indeterminada"],
    [{ ...indet, uh: "70" }, "Cisto hiperdenso, Bosniak II"],
    [{ ...indet, uh: "70", fase: "com" }, "Indeterminada"],
    [{ ...indet, uh: "-30" }, "Atenuação de gordura"],
    [{ tipo: "solido", tamanho: "0,9" }, "Sólida <1 cm"],
    [{ tipo: "solido", tamanho: "4" }, "Sólida 1–4 cm"],
    [{ tipo: "solido", tamanho: "4,1" }, "Sólida >4 cm"],
    [{ tipo: "solido", trombose: true }, "Achado suspeito"],
    [{ tipo: "gordura", tamanho: "3,9" }, "Angiomiolipoma provável <4 cm"],
    [{ tipo: "gordura", tamanho: "4" }, "Angiomiolipoma provável ≥4 cm"],
  ])
})

test("Bosniak", () => {
  const i = { conteudo: "simples", septos: "0", espessura: "2", realce: "nao" } as const
  casos(bosniak, BOS, [
    [{}, "falta: 4"],
    [i, "Bosniak I"],
    [{ ...i, realce: "sim" }, "Bosniak I"],
    [{ ...i, tamanho: "8" }, "Bosniak I"],
    [{ ...i, septos: "1-3", realce: "sim" }, "Bosniak II"],
    [{ ...i, calcificacao: true }, "Bosniak II"],
    [{ ...i, conteudo: "denso" }, "Bosniak II"],
    [{ ...i, septos: "4+", realce: "sim" }, "Bosniak IIF"],
    [{ ...i, espessura: "3", realce: "sim" }, "Bosniak IIF"],
    [{ ...i, conteudo: "heterogeneo_t1" }, "Bosniak IIF"],
    [{ ...i, espessura: "4", realce: "sim", calcificacao: true }, "Bosniak III"],
    [{ ...i, irregular: true, realce: "sim" }, "Bosniak III"],
    [{ ...i, nodulo: true, realce: "sim" }, "Bosniak IV"],
    [{ ...i, espessura: "4" }, "Bosniak indeterminado"],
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
  assert.equal(tc({ diametro: "5", semContraste: "5", homogeneo: "sim" }).avisoTamanho, "")
  assert.match(tc({ diametro: "5", semContraste: "30" }).avisoTamanho, /risco relevante/)
  assert.match(tc({ diametro: "5", semContraste: "15", homogeneo: "sim" }).avisoTamanho, /individualizada/)
  assert.match(tc({ diametro: "5", semContraste: "15", homogeneo: "nao" }).avisoTamanho, /risco relevante/)
  assert.equal(tc({ pico: "100" }).rpw, null)
  // Pico menor que o pré dava "100% de washout".
  assert.equal(tc({ semContraste: "30", pico: "20", tardio: "30" }).laudo, "")
})

test("adrenal em RM", () => {
  const rm = (emFase: string, foraDeFase: string, semContraste = "") => adrenalRm({ emFase, foraDeFase, semContraste })
  assert.deepEqual([rm("", "").queda, rm("", "").tc, rm("", "").laudo], [null, "", ""])
  assert.deepEqual([rm("100", "").queda, rm("100", "").laudo], [null, ""])
  assert.deepEqual([rm("100", "0").queda, rm("100", "-5").queda], [100, null])
  assert.match(rm("100", "83").laudo, /favorecendo adenoma/)
  assert.match(rm("100", "84").laudo, /indeterminada/)
  assert.match(rm("", "", "0").tc, /≤10/)
})

test("AAST", () => {
  casos(aastBaco, BACO, [
    [{}, "falta: 1"],
    [{ hematomaExpansivo: true }, "falta: 1"],
    [{ laceracao: "<1" }, "AAST I"],
    [{ hematoma: "intraparenquimatoso<5" }, "AAST II"],
    [{ laceracao: ">3" }, "AAST III"],
    [{ laceracao: "<1", sangramento: "contido" }, "AAST IV"],
    [{ segmentar: true }, "AAST IV"],
    [{ sangramento: "peritonio" }, "AAST V"],
    [{ destroco: true }, "AAST V"],
  ])
  const laudoFigado = (hematoma: EntradaFigado["hematoma"]) => aastFigado({ ...FIG, hematoma }).laudo.split(".")[0]
  assert.equal(laudoFigado("subcapsular>50/roto"), "hematoma subcapsular >50% ou roto")
  assert.equal(laudoFigado("intraparenquimatoso<10"), "hematoma intraparenquimatoso <10 cm")
  assert.match(aastBaco({ ...BACO, hematoma: "subcapsular>50/rupto" }).laudo, /^hematoma subcapsular >50% ou roto/)
  casos(aastFigado, FIG, [
    [{}, "falta: 1"],
    [{ laceracao: "<1" }, "AAST I"],
    [{ hematoma: "intraparenquimatoso<10" }, "AAST II"],
    [{ hematoma: "intraparenquimatoso>10" }, "AAST III"],
    [{ laceracao: ">3" }, "AAST III"],
    [{ sangramento: "contido" }, "AAST III"],
    [{ sangramento: "peritonio" }, "AAST IV"],
    [{ disrupcao: "25-75" }, "AAST IV"],
    [{ disrupcao: ">75" }, "AAST V"],
    [{ venosa: true }, "AAST V"],
  ])
  casos(aastRim, RIM, [
    [{}, "falta: 1"],
    [{ hematoma: "subcapsular" }, "AAST I"],
    [{ hematoma: "perirrenal" }, "AAST II"],
    [{ laceracao: "<=1" }, "AAST II"],
    [{ laceracao: ">1" }, "AAST III"],
    [{ laceracao: "<=1", sangramento: "contido" }, "AAST III"],
    [{ sangramento: "alem" }, "AAST IV"],
    [{ coletor: true }, "AAST IV"],
    [{ segmentar: true }, "AAST IV"],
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
  assert.equal(sugerirBirads(a(nodulo)), "3")
  assert.equal(sugerirBirads(a({ ...nodulo, ecogenicidade: "hipoecoico" })), "3")
  // Um achado suspeito basta; a subdivisão fica com o radiologista.
  const suspeitos: Partial<AchadoMama>[] = [{ forma: "irregular" }, { margens: ["circunscritas", "espiculadas"] }, { orientacao: "não paralela" }, { acustica: "atenuação" }, { calcificacoes: "microcalcificações" }, { ecogenicidade: "complexo" }]
  for (const p of suspeitos) assert.equal(sugerirBirads(a({ ...nodulo, ...p })), "4", JSON.stringify(p))
  assert.equal(sugerirBirads(a({ ...nodulo, ecogenicidade: "hiperecogênico" })), "")
  assert.equal(sugerirBirads(a({ tipo: "cisto", ecogenicidade: "anecoico" })), "2")
  assert.equal(sugerirBirads(a({ tipo: "cisto", ecogenicidade: "complexo" })), "4")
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

test("contraste: faixas ACR/NKF", () => {
  assert.deepEqual([45, 44.9, 30, 29.9].map((t) => riscoContraste(t).nivel), ["Quase nulo (eGFR ≥45)", "Baixo (eGFR 30–44)", "Baixo (eGFR 30–44)", "Aumentado (eGFR <30)"])
})

test("RECIST 1.1", () => {
  const r = (b: string, m: string, a: string) => recist(b, m, a)?.resposta.split(" (")[0] ?? null
  assert.deepEqual([r("", "", ""), r("10", "", "8"), r("10", "10", "")], [null, null, null])
  assert.equal(r("10", "10", "7"), "Resposta parcial")
  assert.equal(r("10", "10", "7,1"), "Doença estável")
  assert.equal(r("10", "10", "12"), "Progressão")
  // Progride sobre a menor soma, mesmo ainda menor que o basal.
  assert.equal(r("10", "5", "6"), "Progressão")
  // +20% sem os 5 mm não é progressão.
  assert.equal(r("2", "2", "2,4"), "Doença estável")
  assert.equal(r("3", "2,5", "3"), "Progressão")
  assert.equal(r("10", "4", "0"), "Resposta completa das lesões-alvo")
  assert.equal(r("10", "0", "1"), "Progressão")
})
