// calculadora.js — custo do tempo gasto em planilha. A MESMA função roda no navegador, no build (resultado inicial
// já no HTML) e no teste.mjs (valores fixos). Dinheiro sempre em centavos inteiros; nada de número inventado:
// a conta usa só o que o visitante digita.

export const LIMITES = {
  pessoas: { min: 1, max: 500 },
  horasSemana: { min: 0, max: 80 },
  custoHoraCentavos: { min: 100, max: 100000 }, // R$ 1,00 a R$ 1.000,00
};
const SEMANAS_ANO = 52;

// Retorna { ok, mensalCentavos, anualCentavos, horasMes } ou { ok:false, erro } — nunca NaN.
export function custoPlanilha({ pessoas, horasSemana, custoHoraCentavos }) {
  const v = { pessoas, horasSemana, custoHoraCentavos };
  for (const [k, lim] of Object.entries(LIMITES)) {
    const n = v[k];
    if (typeof n !== "number" || !Number.isFinite(n)) return { ok: false, erro: "Preencha os três campos com números." };
    if (n < lim.min || n > lim.max) return { ok: false, erro: "Algum número ficou fora do esperado. Confira os campos." };
  }
  const anualCentavos = Math.round(pessoas * horasSemana * custoHoraCentavos * SEMANAS_ANO);
  const mensalCentavos = Math.round(anualCentavos / 12);
  const horasMes = Math.round((pessoas * horasSemana * SEMANAS_ANO) / 12);
  return { ok: true, mensalCentavos, anualCentavos, horasMes };
}

export function formatarReais(centavos) {
  return (centavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 2 }).replace(/\u00a0/g, " ");
}

// "25,50" / "25.50" / "25" → 2550 centavos; vazio ou inválido → NaN (a função acima transforma em mensagem)
export function lerReais(texto) {
  const t = String(texto ?? "").trim().replace(/[R$\s]/g, "");
  if (!t) return NaN;
  const normal = t.includes(",") ? t.replace(/\./g, "").replace(",", ".") : t;
  if (!/^\d+(\.\d{1,2})?$/.test(normal)) return NaN;
  return Math.round(Number(normal) * 100);
}

export function lerInteiro(texto) {
  const t = String(texto ?? "").trim();
  return /^\d+$/.test(t) ? Number(t) : NaN;
}

// Liga o formulário da página (só no navegador)
if (typeof document !== "undefined") {
  const form = document.querySelector("[data-calc]");
  if (form) {
    const saida = form.querySelector("[data-calc-saida]");
    const atualizar = () => {
      const r = custoPlanilha({
        pessoas: lerInteiro(form.pessoas.value),
        horasSemana: lerInteiro(form.horas.value),
        custoHoraCentavos: lerReais(form.custo.value),
      });
      if (!r.ok) {
        saida.innerHTML = `<p class="calc-erro">${r.erro}</p>`;
        return;
      }
      saida.innerHTML =
        `<p class="calc-rotulo">Por mês</p><p class="calc-valor" data-calc-mensal>${formatarReais(r.mensalCentavos)}</p>` +
        `<p class="calc-linha">${formatarReais(r.anualCentavos)} por ano · cerca de ${r.horasMes} horas por mês</p>`;
    };
    form.addEventListener("input", atualizar);
    form.addEventListener("submit", (e) => e.preventDefault());
    let contou = false;
    form.addEventListener("input", () => {
      if (!contou && window.conteraEventos) { window.conteraEventos.push({ evento: "calc_uso", em: Date.now() }); contou = true; }
    });
  }
}
