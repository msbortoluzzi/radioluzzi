"use client";

export default function Page() {
  return (
    <div className="space-y-6">
      <h1 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">Fases de contraste em TC</h1>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Observação geral (abdome):</h2>
        <p>
          Paciente deve beber 2–4 copos de água momentos antes de entrar na sala.
        </p>

        <h3 className="text-lg font-semibold">1. SEM CONTRASTE</h3>
        <table className="block w-full overflow-x-auto border-collapse text-sm">
          <thead>
            <tr className="bg-painel">
              <th className="border border-linha p-2">Código</th>
              <th className="border border-linha p-2">Descrição</th>
              <th className="border border-linha p-2">Observações</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-linha p-2 align-top">1.S</td>
              <td className="border border-linha p-2 align-top">Sem contraste EV ou VO. Fase única.</td>
              <td className="border border-linha p-2 align-top">
                Pedido médico “sem contraste”<br />Recusa informada do paciente
                ou alergia (técnico justifica no verso)
              </td>
            </tr>
            <tr>
              <td className="border border-linha p-2 align-top">1.A</td>
              <td className="border border-linha p-2 align-top">
                Sem contraste EV ou VO + avaliação
              </td>
              <td className="border border-linha p-2 align-top">
                Fazer aquisição s/c e chamar residente/preceptor para avaliar.
              </td>
            </tr>
            <tr>
              <td className="border border-linha p-2 align-top">1.IE</td>
              <td className="border border-linha p-2 align-top">Sem contraste Insp-Exp</td>
              <td className="border border-linha p-2 align-top">
                • Supina, inspiração máxima<br />
                • Supina, expiração máxima<br />
                • Prona, inspiração máxima (aguardar 10 min)
              </td>
            </tr>
          </tbody>
        </table>

        <h3 className="text-lg font-semibold">
          2. CONTRASTE TRIFÁSICO E VARIANTES
        </h3>
        <table className="block w-full overflow-x-auto border-collapse text-sm">
          <thead>
            <tr className="bg-painel">
              <th className="border border-linha p-2">Código</th>
              <th className="border border-linha p-2">Nome</th>
              <th className="border border-linha p-2">Fases</th>
              <th className="border border-linha p-2">Indicações típicas</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-linha p-2 align-top">2.TRI</td>
              <td className="border border-linha p-2 align-top">Trifásico visceral</td>
              <td className="border border-linha p-2 align-top">
                • Arterial visceral (sup.)<br />• Portal<br />• Tardio (3 min)
              </td>
              <td className="border border-linha p-2 align-top">TC abdome externo “padrão”</td>
            </tr>
            <tr>
              <td className="border border-linha p-2 align-top">2.TRI + SUP</td>
              <td className="border border-linha p-2 align-top">Trifásico visceral total</td>
              <td className="border border-linha p-2 align-top">
                • Arterial visceral (sup. e inf.)<br />• Portal<br />• Tardio (3
                min)
              </td>
              <td className="border border-linha p-2 align-top">TC entero</td>
            </tr>
            <tr>
              <td className="border border-linha p-2 align-top">2.PORTAL</td>
              <td className="border border-linha p-2 align-top">Portal “seco”</td>
              <td className="border border-linha p-2 align-top">• Portal</td>
              <td className="border border-linha p-2 align-top">
                TC abdome total pediátrico, suspeita de apendicite
                (paciente muito pequeno)
              </td>
            </tr>
            <tr>
              <td className="border border-linha p-2 align-top">2.SEM E PORTAL</td>
              <td className="border border-linha p-2 align-top">Sem e Portal</td>
              <td className="border border-linha p-2 align-top">
                • S/C<br />• Portal 1
              </td>
              <td className="border border-linha p-2 align-top">
                TC abdome total pediátrico (quando a s/c não é conclusiva)
              </td>
            </tr>
            <tr>
              <td className="border border-linha p-2 align-top">2.H</td>
              <td className="border border-linha p-2 align-top">Uro – hematúria</td>
              <td className="border border-linha p-2 align-top">
                • Arterial visceral (sup. e inf.)<br />• Portal<br />• Tardio (10
                min)
              </td>
              <td className="border border-linha p-2 align-top">TC abdome total/uro (hematúria)</td>
            </tr>
            <tr>
              <td className="border border-linha p-2 align-top">2.F</td>
              <td className="border border-linha p-2 align-top">Uro – fístula</td>
              <td className="border border-linha p-2 align-top">
                • Arterial visceral<br />• Portal<br />• Tardio (10 min) +
                avaliação
              </td>
              <td className="border border-linha p-2 align-top">TC abdome total/uro (fístula urinária)</td>
            </tr>
            <tr>
              <td className="border border-linha p-2 align-top">TC ENTERO</td>
              <td className="border border-linha p-2 align-top">TC Enterografia</td>
              <td className="border border-linha p-2 align-top">
                • Muvinlax oral (&gt; s/c) – técnico avalia distensão das alças;
                se dúvida, consultar radiologista
              </td>
              <td className="border border-linha p-2 align-top"></td>
            </tr>
          </tbody>
        </table>

        <h3 className="text-lg font-semibold">
          3. CONTRASTE ANGIOGRÁFICO
        </h3>
        <table className="block w-full overflow-x-auto border-collapse text-sm">
          <thead>
            <tr className="bg-painel">
              <th className="border border-linha p-2">Código</th>
              <th className="border border-linha p-2">Nome</th>
              <th className="border border-linha p-2">Fases</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-linha p-2 align-top">3.AA</td>
              <td className="border border-linha p-2 align-top">Angio Arterial</td>
              <td className="border border-linha p-2 align-top">• S/C<br />• Arterial vascular</td>
            </tr>
            <tr>
              <td className="border border-linha p-2 align-top">3.AP</td>
              <td className="border border-linha p-2 align-top">Angio Arterial + Portal</td>
              <td className="border border-linha p-2 align-top">
                • S/C<br />• Arterial vascular<br />• Portal
              </td>
            </tr>
            <tr>
              <td className="border border-linha p-2 align-top">3.V1</td>
              <td className="border border-linha p-2 align-top">Angio Venosa 1 fase</td>
              <td className="border border-linha p-2 align-top">• S/C<br />• Portal 1</td>
            </tr>
            <tr>
              <td className="border border-linha p-2 align-top">3.V2</td>
              <td className="border border-linha p-2 align-top">Angio Venosa “Cocket”</td>
              <td className="border border-linha p-2 align-top">
                • S/C<br />• Portal 1<br />• Portal 2
              </td>
            </tr>
            <tr>
              <td className="border border-linha p-2 align-top">3.TEP</td>
              <td className="border border-linha p-2 align-top">Angio TEP (pulmonar)</td>
              <td className="border border-linha p-2 align-top">
                • S/C<br />• Arterial vascular para artéria pulmonar
              </td>
            </tr>
            <tr>
              <td className="border border-linha p-2 align-top">3.AORTA</td>
              <td className="border border-linha p-2 align-top">Angio Aorta sem ECG</td>
              <td className="border border-linha p-2 align-top">
                • S/C<br />• Arterial vascular para aorta (sem ECG)
              </td>
            </tr>
            <tr>
              <td className="border border-linha p-2 align-top">3.TAVI</td>
              <td className="border border-linha p-2 align-top">Angio TAVI</td>
              <td className="border border-linha p-2 align-top">
                • S/C<br />• Arterial<br />• ECG no tórax<br />• Sem ECG no
                abdome
              </td>
            </tr>
            <tr>
              <td className="border border-linha p-2 align-top">3.ECD</td>
              <td className="border border-linha p-2 align-top">Angio Aorta com ECG</td>
              <td className="border border-linha p-2 align-top">
                • S/C<br />• Arterial vascular para aorta (com ECG)
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* As outras seções permanecem iguais */}
    </div>
  );
}
