"use client";

import { useState } from "react";

export default function Page() {
  const textoInicial = `Fui chamado pela técnica de enfermagem __________ para avaliação de intercorrência ocorrida durante exame de tomografia computadorizada, por volta das ___ horas, caracterizada por extravasamento de contraste para as partes moles do antebraço ____. No atendimento, constatado aumento discreto/moderado de volume no local, estimado em cerca de ___ ml de extravasamento, com leve rubor, sem calor. Paciente relatou desconforto leve no momento do extravasamento e encontrava-se, na avaliação, sem dor, sem alterações motoras ou sensitivas, com pulsos distais presentes e preservados.

Foi considerada complicação leve. Foram instituídas medidas conservadoras, incluindo elevação do membro, aplicação de compressas frias e observação local, com orientação da equipe de enfermagem para monitoramento. A paciente foi orientada quanto aos sinais de alerta e liberada do setor (ou encaminhada ao pronto atendimento para acompanhamento, conforme o caso).`;

  const [texto, setTexto] = useState(textoInicial);

  const copiarTexto = () => {
    navigator.clipboard.writeText(texto);
    alert("Texto copiado!");
  };

  return (
    <div className="space-y-4 text-texto">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-wide text-suave">Protocolos</p>
        <h1 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">Extravasamento de contraste</h1>
        <p className="text-sm text-suave">
          Ajuste o texto conforme o caso e copie em formato simples para o prontuário.
        </p>
      </div>

      <div className="bg-painel border border-linha rounded-lg p-4 space-y-3">
        <label className="text-sm font-semibold text-texto" htmlFor="extravasamento">
          Texto do protocolo
        </label>
        <textarea
          id="extravasamento"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          className="w-full h-96 bg-fundo text-texto border border-linha rounded-md p-3 text-base leading-relaxed "
        />

        <div className="flex flex-wrap gap-2 pt-1">
          <button
            onClick={() => setTexto(textoInicial)}
            className="px-4 py-2 bg-linha text-texto rounded-md border border-linha hover:bg-linha transition-colors"
          >
            Restaurar texto inicial
          </button>
          <button
            onClick={copiarTexto}
            className="px-4 py-2 bg-marca text-fundo rounded-md hover:bg-marca/85 transition-colors"
          >
            Copiar texto puro
          </button>
        </div>
      </div>
    </div>
  );
}
