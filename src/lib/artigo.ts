export type Artigo = {
  id: string;
  titulo: string;
  trecho: string;
  /** Verdadeiro quando o trecho é a conclusão do resumo. */
  conclusao: boolean;
  revista: string;
  temas: string[];
  tipo: string | null;
  /** AAAA-MM-DD */
  data: string;
  link: string;
  pubmed: string;
};
