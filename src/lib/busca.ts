/** Valor de ?q= na barra de endereço. */
export const textoDaBusca = (q: string | string[] | undefined) => (Array.isArray(q) ? q[0] : q)?.trim().slice(0, 100) ?? "";
