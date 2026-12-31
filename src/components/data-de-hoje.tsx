"use client";

import { useEffect, useState } from "react";

const formato = (opcoes: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("pt-BR", { ...opcoes, timeZone: "America/Sao_Paulo" }).format(new Date());

/** Calculada no navegador: a moldura do site é gerada uma vez só, na publicação. */
export default function DataDeHoje() {
  const [data, setData] = useState({ longa: "", curta: "" });
  useEffect(() => {
    const longa = formato({ weekday: "long", day: "numeric", month: "long", year: "numeric" });
    setData({
      longa: longa.charAt(0).toUpperCase() + longa.slice(1),
      curta: formato({ day: "numeric", month: "long" }),
    });
  }, []);
  return (
    <p className="text-sm text-suave sm:text-[0.9375rem]">
      <span className="sm:hidden">{data.curta}</span>
      <span className="hidden sm:inline">{data.longa}</span>
    </p>
  );
}
