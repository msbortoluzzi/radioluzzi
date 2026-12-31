/**
 * Tudo o que existe na área de consulta. Menu, página inicial, busca e listas saem daqui:
 * para incluir uma ferramenta nova, crie a página dela e acrescente uma linha.
 */
export type Secao = "calculadoras" | "formulas" | "protocolos";

export type Item = {
  href: string;
  nome: string;
  resumo: string;
  area: string;
  secao: Secao;
  /** Palavras que também devem achar este item na busca. */
  busca?: string;
};

export const SECOES: { href: string; nome: string }[] = [
  { href: "/artigos", nome: "Artigos" },
  { href: "/calculadoras", nome: "Calculadoras" },
  { href: "/formulas", nome: "Fórmulas" },
  { href: "/protocolos", nome: "Protocolos" },
  { href: "/links", nome: "Links" },
];

export const AREAS = [
  "Mama",
  "Tórax",
  "Cabeça e pescoço",
  "Abdome",
  "Urologia",
  "Ginecologia",
  "Trauma",
  "Contraste",
  "Medidas gerais",
];

const calc = (slug: string, nome: string, area: string, resumo: string, busca?: string): Item => ({
  href: `/calculadoras/${slug}`, nome, area, resumo, busca, secao: "calculadoras",
});
const formula = (ancora: string, nome: string, area: string, resumo: string, busca?: string): Item => ({
  href: `/formulas${ancora}`, nome, area, resumo, busca, secao: "formulas",
});
const protocolo = (slug: string, nome: string, resumo: string, busca?: string): Item => ({
  href: `/protocolos/${slug}`, nome, area: "Contraste", resumo, busca, secao: "protocolos",
});

export const CATALOGO: Item[] = [
  calc("birads", "BI-RADS", "Mama", "Ultrassom: descrição dos achados e categoria", "mamografia us nódulo"),

  calc("fleischner", "Fleischner", "Tórax", "Nódulo pulmonar incidental", "pulmão tc"),
  calc("lung-rads", "Lung-RADS", "Tórax", "Rastreamento por TC de baixa dose", "pulmão nódulo ldct"),
  formula("#ict", "Índice cardiotorácico", "Tórax", "Diâmetro cardíaco sobre o torácico", "ict coração"),

  calc("tirads", "TI-RADS", "Cabeça e pescoço", "Nódulo tireoidiano no ultrassom", "tireoide us acr"),
  calc("linfonodos", "Linfonodos cervicais", "Cabeça e pescoço", "Frases e critérios de suspeição", "linfadenopatia linfonodomegalia pescoço"),

  calc("lirads", "LI-RADS", "Abdome", "Fígado de risco em TC e RM", "hcc hepatocarcinoma cirrose"),
  calc("incidental-pancreas", "Cisto pancreático incidental", "Abdome", "Conduta por tamanho e sinais de risco", "ipmn pâncreas"),
  formula("/volume-figado", "Volume hepático", "Abdome", "Estimativa por três medidas", "fígado"),

  calc("bosniak-2019", "Bosniak 2019", "Urologia", "Cisto renal em TC e RM", "rim"),
  calc("incidental-renal", "Massa renal incidental", "Urologia", "Algoritmo para achados incidentais", "rim acr"),
  calc("adrenal", "Adrenal em TC", "Urologia", "Incidentaloma: densidade e washout", "suprarrenal hu"),
  calc("adrenal-mri", "Adrenal em RM", "Urologia", "Queda de sinal fora de fase", "suprarrenal csi adenoma chemical shift"),
  calc("pirads", "PI-RADS", "Urologia", "Próstata em RM multiparamétrica", "prostata"),

  calc("orads-us", "O-RADS US", "Ginecologia", "Massa anexial no ultrassom", "ovário"),
  calc("orads-mri", "O-RADS RM", "Ginecologia", "Massa anexial na ressonância", "ovário mri"),
  formula("/volume-testiculo-ovario", "Volume testicular e ovariano", "Ginecologia", "Elipsoide, em mL", "testículo ovário"),

  calc("aast-rim-trauma", "AAST renal", "Trauma", "Graus I a V", "rim lesão"),
  calc("aast-figado-trauma", "AAST hepático", "Trauma", "Graus de lesão do fígado", "fígado"),
  calc("aast-baco-trauma", "AAST esplênico", "Trauma", "Graus I a V", "baço"),

  protocolo("contrastes/dose", "Dose de contraste", "Volume por peso e fator", "ml kg"),
  protocolo("contrastes/gfr", "Função renal (eGFR)", "CKD-EPI 2021, antes do contraste iodado", "creatinina tfg rim nefropatia"),
  protocolo("contrastes/01", "Fases de contraste em TC", "Códigos, fases e indicações", "trifásico portal hematúria enterografia angiográfico protocolo 01"),
  protocolo("contrastes/02", "Protocolos de TC por exame", "Rotina, angio, estadiamento, urotomografia e outros", "tep gástrico retal fístula bexiga hepatopata paratireoide metal pelve protocolo 02"),
  protocolo("dessensibilizacao", "Dessensibilização", "Preparo para alergia a contraste", "alergia corticoide"),
  protocolo("extravasamento", "Extravasamento", "Texto pronto para o prontuário", "contraste punção"),

  formula("#volume", "Volume (elipsoide)", "Medidas gerais", "0,52 × A × L × P"),
  formula("#variacao", "Variação percentual", "Medidas gerais", "De uma a três medidas", "crescimento"),
  formula("#recist", "RECIST 1.1", "Medidas gerais", "Variação da soma das lesões-alvo", "oncologia tumor"),
  formula("#razao", "Razão C/L", "Medidas gerais", "Eixo longo sobre o curto", "comprimento largura"),
  formula("#regra-de-tres", "Regra de três", "Medidas gerais", "Proporção simples"),
  formula("#asc", "Superfície corporal", "Medidas gerais", "Fórmula de Mosteller", "bsa asc"),
  formula("#imc", "IMC", "Medidas gerais", "Índice de massa corporal", "bmi peso altura"),
];

export const LINKS = [
  { href: "https://radiopaedia.org", nome: "Radiopaedia", resumo: "Enciclopédia de radiologia" },
  { href: "https://acr.org", nome: "ACR", resumo: "Colégio Americano de Radiologia" },
];

export const semAcento = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function buscarNoCatalogo(texto: string, itens = CATALOGO): Item[] {
  // Só no começo das palavras: "rim" não pode achar "comprimento".
  const termos = semAcento(texto).split(/\s+/).filter(Boolean)
    .map((t) => new RegExp(`(^|[^a-z0-9])${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`));
  return itens.filter((i) => {
    const alvo = semAcento([i.nome, i.nome.replace(/-/g, ""), i.resumo, i.area, i.busca ?? ""].join(" "));
    return termos.every((t) => t.test(alvo));
  });
}

export function porArea(itens: Item[]): [string, Item[]][] {
  return AREAS.map((area): [string, Item[]] => [area, itens.filter((i) => i.area === area)]).filter(([, l]) => l.length > 0);
}
