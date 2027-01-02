// build.mjs — gera site/dist a partir de marca.config.mjs. Sem dependências (Node 18+).
// Uso: node site/build.mjs [--url https://endereco-da-previa/]
import { createHash } from "node:crypto";
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as C from "./marca.config.mjs";
import { custoPlanilha, formatarReais } from "./src/calculadora.js";

const RAIZ = dirname(fileURLToPath(import.meta.url));
const DIST = join(RAIZ, "dist");
const { CHAVES, MARCA, EMPRESA, CONTATO, SERVICOS, METODO, COMPROMISSOS, SUPORTE, CASES, DEPOIMENTOS, FAQ } = C;

const argUrl = process.argv.indexOf("--url");
// Endereço base: --url na linha de comando > SITE_URL (variável do Cloudflare Pages na prévia) > domínio oficial.
const BASE = (argUrl > -1 ? process.argv[argUrl + 1] : process.env.SITE_URL || MARCA.site).replace(/\/?$/, "/");

// ---------- utilidades ----------
const h = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const hashDe = (txt) => createHash("sha256").update(txt).digest("hex").slice(0, 10);
const ld = (obj) => JSON.stringify(obj).replace(/</g, "\\u003c");

export function linkContato(origem = "site") {
  const texto = CONTATO.mensagem;
  if (CONTATO.whatsapp) {
    return { href: `https://wa.me/${CONTATO.whatsapp}?text=${encodeURIComponent(texto)}`, canal: "WhatsApp", origem };
  }
  const assunto = encodeURIComponent("Diagnóstico — sistema sob medida");
  return { href: `mailto:${EMPRESA.email}?subject=${assunto}&body=${encodeURIComponent(texto)}`, canal: "e-mail", origem };
}

const ICONE_SETA = `<svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18"><path d="M4 10h11m-4-4 4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const ICONE_WA = `<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.66 15l-1.3 4.74 4.86-1.27A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-2.88.75.77-2.8-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.17-.29.19-.53.06a6.7 6.7 0 0 1-3.35-2.93c-.25-.43.25-.4.72-1.34.08-.16.04-.3-.02-.42-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.74 2.74 0 0 0-.86 2.04 4.76 4.76 0 0 0 1 2.53 10.9 10.9 0 0 0 4.18 3.69c1.55.67 2.16.73 2.94.61.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.15-1.17-.06-.1-.22-.16-.47-.28Z"/></svg>`;
const ICONE_EMAIL = `<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path d="M3.5 6.5h17v11h-17z M3.5 7l8.5 6.5L20.5 7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`;

function botaoContato(origem, { classe = "btn btn-primario", rotulo } = {}) {
  const l = linkContato(origem);
  const icone = l.canal === "WhatsApp" ? ICONE_WA : ICONE_EMAIL;
  const txt = rotulo || (l.canal === "WhatsApp" ? "Pedir diagnóstico no WhatsApp" : "Pedir diagnóstico por e-mail");
  const ext = l.canal === "WhatsApp" ? ' target="_blank" rel="noopener"' : "";
  return `<a class="${classe}" href="${h(l.href)}"${ext} data-evento="cta_contato" data-origem="${h(origem)}">${icone}<span>${h(txt)}</span></a>`;
}

const ehRascunho = (x) => x && x.rascunho === true;
const temRascunho = [...CASES, ...DEPOIMENTOS].some(ehRascunho);

// ---------- assets com hash (cache imutável) ----------
// Cores da config sobrescrevem o :root do CSS — a config é a fonte única (o teste mede o contraste dela).
const TOKENS = { obsidian: "obsidian", voltage: "voltage", "voltage-claro": "voltageClaro", carbon: "carbon", mist: "mist", ardosia: "ardosia", frost: "frost", branco: "branco" };
const css =
  readFileSync(join(RAIZ, "src", "estilo.css"), "utf8") +
  `\n/* gerado da marca.config.mjs */\n:root { ${Object.entries(TOKENS).map(([v, k]) => `--${v}: ${C.CORES[k]};`).join(" ")} }\n`;
const js = readFileSync(join(RAIZ, "src", "site.js"), "utf8");
const calcJs = readFileSync(join(RAIZ, "src", "calculadora.js"), "utf8");
const V_CALC = hashDe(calcJs);
const V_CSS = hashDe(css);
const OG = join(RAIZ, "public", "og.png");
const V_OG = existsSync(OG) ? hashDe(readFileSync(OG)) : "0"; // muda o endereço quando a imagem muda (WhatsApp guarda a antiga)
const V_JS = hashDe(js);

// ---------- partes comuns ----------
function head({ titulo, descricao, caminho, jsonld = [] }) {
  const canonical = BASE + caminho.replace(/^\//, "");
  const robots = CHAVES.indexar ? "index, follow" : "noindex, nofollow";
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${h(titulo)}</title>
<meta name="description" content="${h(descricao)}">
<meta name="robots" content="${robots}">
<link rel="canonical" href="${h(canonical)}">
<meta name="theme-color" content="${C.CORES.obsidian}">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="${h(MARCA.nome)}">
<meta property="og:title" content="${h(titulo)}">
<meta property="og:description" content="${h(descricao)}">
<meta property="og:url" content="${h(canonical)}">
<meta property="og:image" content="${h(BASE)}og.png?v=${V_OG}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Logo da Contera com a frase: ${h(MARCA.tagline)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${h(titulo)}">
<meta name="twitter:description" content="${h(descricao)}">
<meta name="twitter:image" content="${h(BASE)}og.png?v=${V_OG}">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/icone-192.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/fonts/Geist-Bold.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/inter-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/estilo.css?v=${V_CSS}">
${jsonld.map((o) => `<script type="application/ld+json">${ld(o)}</script>`).join("\n")}
<script src="/assets/site.js?v=${V_JS}" defer></script>
${caminho === "/" ? `<script type="module" src="/assets/calculadora.js?v=${V_CALC}"></script>` : ""}
</head>`;
}

function cabecalho({ inicial = true } = {}) {
  const p = inicial ? "" : "/";
  return `<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<header class="topo" data-topo>
  <div class="caixa topo-linha">
    <a class="topo-marca" href="/" aria-label="Contera, página inicial"><img src="/marca/contera-escuro.svg" alt="Contera" width="140" height="43"></a>
    <nav class="topo-nav" aria-label="Seções">
      <a href="${p}#cases">Cases</a>
      <a href="${p}#metodo">Como trabalhamos</a>
      <a href="${p}#servicos">O que construímos</a>
      <a href="${p}#duvidas">Dúvidas</a>
    </nav>
    ${botaoContato("topo", { classe: "btn btn-primario btn-pequeno", rotulo: "Pedir diagnóstico" })}
  </div>
</header>`;
}

function rodape() {
  const ano = new Date().toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo", year: "numeric" });
  return `<footer class="rodape">
  <div class="caixa rodape-grade">
    <div class="rodape-marca">
      <img src="/marca/contera-escuro.svg" alt="Contera" width="150" height="46" loading="lazy">
      <p>${h(MARCA.tagline)}</p>
      <p class="rodape-grupo">${h(MARCA.nome)} · ${h(MARCA.grupo)}</p>
    </div>
    <div>
      <p class="rodape-titulo">Contato</p>
      <ul>
        <li><a href="mailto:${h(EMPRESA.email)}">${h(EMPRESA.email)}</a></li>
        ${CONTATO.whatsapp ? `<li><a href="${h(linkContato("rodape").href)}" target="_blank" rel="noopener" data-evento="cta_contato" data-origem="rodape">WhatsApp</a></li>` : ""}
        <li>Atendimento em ${h(CONTATO.horario)}</li>
        <li>${h(EMPRESA.cidade)}/${h(EMPRESA.uf)}</li>
      </ul>
    </div>
    <div>
      <p class="rodape-titulo">Legal</p>
      <ul>
        <li><a href="/termos">Termos de uso</a></li>
        <li><a href="/privacidade">Privacidade e LGPD</a></li>
      </ul>
    </div>
  </div>
  <div class="caixa rodape-legal">
    <p>${h(EMPRESA.razaoSocial)} (${h(EMPRESA.observacao)}) · CNPJ ${h(EMPRESA.cnpj)} · ${h(EMPRESA.endereco)} · ${h(EMPRESA.email)}</p>
    <p>© ${ano} ${h(MARCA.nome)}. Todos os direitos reservados.</p>
  </div>
</footer>`;
}

const faixaPrevia = () =>
  temRascunho || !CHAVES.legaisRevisados
    ? `<div class="faixa-previa" role="note">Prévia — os blocos marcados como “Exemplo de layout” serão trocados por casos reais antes do lançamento.</div>`
    : "";

// ---------- página inicial ----------
function secaoCases() {
  const cards = CASES.map(
    (c, i) => `<article class="case${ehRascunho(c) ? " is-rascunho" : ""}" data-revela>
      ${ehRascunho(c) ? '<span class="etiqueta-rascunho">Exemplo de layout</span>' : ""}
      <p class="case-seg">${h(c.segmento)}</p>
      <h3>${h(c.cliente)}</h3>
      <dl class="case-dl">
        <div><dt>Desafio</dt><dd>${h(c.desafio)}</dd></div>
        <div><dt>O que construímos</dt><dd>${h(c.solucao)}</dd></div>
      </dl>
      <p class="case-num"><strong>${h(c.resultado.numero)}</strong><span>${h(c.resultado.legenda)}</span></p>
    </article>`
  ).join("\n");
  return `<section class="secao secao-clara" id="cases" aria-labelledby="t-cases">
  <div class="caixa">
    <div class="secao-cab">
      <p class="sobretitulo">Cases</p>
      <h2 id="t-cases">Sistemas que já estão rodando em empresas de verdade.</h2>
    </div>
    <div class="cases">${cards}</div>
  </div>
</section>`;
}

function secaoDores() {
  const D = C.DORES, K = C.CALCULADORA, p = K.padrao;
  const r = custoPlanilha(p);
  if (!r.ok) throw new Error("CALCULADORA.padrao inválido: " + r.erro);
  const reais = (c) => (c / 100).toFixed(2).replace(".", ",");
  const itens = D.itens.map((d) => `<li data-revela><h3>${h(d.titulo)}</h3><p>${h(d.texto)}</p></li>`).join("");
  return `<section class="secao secao-clara" id="custo" aria-labelledby="t-dores">
  <div class="caixa dores">
    <div>
      <p class="sobretitulo">O problema</p>
      <h2 id="t-dores">${h(D.titulo)}</h2>
      <ul class="dores-lista">${itens}</ul>
    </div>
    <form class="calc" data-calc aria-labelledby="t-calc" novalidate>
      <h3 id="t-calc">${h(K.titulo)}</h3>
      <div class="calc-campos">
        <label>Pessoas que mexem em planilha<input name="pessoas" inputmode="numeric" autocomplete="off" value="${p.pessoas}" aria-describedby="calc-nota"></label>
        <label>Horas por semana, cada uma<input name="horas" inputmode="numeric" autocomplete="off" value="${p.horasSemana}"></label>
        <label>Custo da hora (R$)<input name="custo" inputmode="decimal" autocomplete="off" value="${reais(p.custoHoraCentavos)}"></label>
      </div>
      <output class="calc-saida" data-calc-saida aria-live="polite"><p class="calc-rotulo">Por mês</p><p class="calc-valor" data-calc-mensal>${h(formatarReais(r.mensalCentavos))}</p><p class="calc-linha">${h(formatarReais(r.anualCentavos))} por ano · cerca de ${r.horasMes} horas por mês</p></output>
      <p class="calc-nota" id="calc-nota">${h(K.nota)}</p>
      <div class="calc-acao">${botaoContato("calculadora", { rotulo: "Quero tirar a empresa da planilha" })}</div>
    </form>
  </div>
</section>`;
}

function secaoComparativo() {
  const K = C.COMPARATIVO;
  const cab = K.colunas.map((c, i) => `<th scope="col" role="columnheader"${i === K.colunas.length - 1 ? ' class="comp-nos"' : ""}>${h(c)}</th>`).join("");
  const linhas = K.linhas
    .map((l) => `<tr role="row"><th scope="row" role="rowheader">${h(l.item)}</th>${l.valores.map((v, i) => `<td role="cell" data-rotulo="${h(K.colunas[i])}"${i === K.colunas.length - 1 ? ' class="comp-nos"' : ""}>${h(v)}</td>`).join("")}</tr>`)
    .join("");
  return `<section class="secao secao-clara" id="comparativo" aria-labelledby="t-compara">
  <div class="caixa">
    <div class="secao-cab">
      <p class="sobretitulo">Comparativo</p>
      <h2 id="t-compara">${h(K.titulo)}</h2>
    </div>
    <div class="comp" data-revela>
      <table class="comp-tabela" role="table" aria-labelledby="t-compara">
        <thead role="rowgroup"><tr role="row"><td role="cell"><span class="sr-only">Critério</span></td>${cab}</tr></thead>
        <tbody role="rowgroup">${linhas}</tbody>
      </table>
    </div>
    <p class="comp-nota">${h(K.nota)}</p>
  </div>
</section>`;
}

function secaoQuemSomos() {
  return `<section class="secao secao-escura secao-origem" aria-labelledby="t-origem">
  <div class="caixa origem">
    <div>
      <p class="sobretitulo sobretitulo-escuro">Por que a Contera</p>
      <h2 id="t-origem">Nascemos dentro de um escritório contábil.</h2>
    </div>
    <div class="origem-texto">
      <p>${h(C.QUEM_SOMOS)}</p>
      <blockquote class="frase"><span class="frase-colchete" aria-hidden="true"></span>${h(MARCA.frase)}</blockquote>
    </div>
  </div>
</section>`;
}

function secaoMetodo() {
  const passos = METODO.map(
    (m, i) => `<li data-revela><span class="passo-num">${String(i + 1).padStart(2, "0")}</span><h3>${h(m.nome)}</h3><p>${h(m.texto)}</p></li>`
  ).join("");
  return `<section class="secao secao-clara" id="metodo" aria-labelledby="t-metodo">
  <div class="caixa">
    <div class="secao-cab">
      <p class="sobretitulo">Como trabalhamos</p>
      <h2 id="t-metodo">Do diagnóstico à virada, sem surpresa no caminho.</h2>
    </div>
    <ol class="passos">${passos}</ol>
    <div class="secao-acao">${botaoContato("metodo", { rotulo: "Começar pelo diagnóstico" })}<p class="microcopia">Sem custo e sem compromisso.</p></div>
  </div>
</section>`;
}

function secaoServicos() {
  const cards = SERVICOS.map(
    (s) => `<article class="servico${s.estrela ? " servico-estrela" : ""}" id="servico-${h(s.id)}" data-revela>
      <h3>${h(s.nome)}</h3>
      <p>${h(s.resumo)}</p>
      ${s.estrela ? `<ol class="fluxo" aria-label="Exemplo de como os módulos se conectam">${["Venda no balcão", "Estoque baixado", "Conta no financeiro", "Relatório do dia"].map((x) => `<li>${h(x)}</li>`).join("")}</ol>` : ""}
      <ul>${s.entregas.map((e) => `<li>${h(e)}</li>`).join("")}</ul>
    </article>`
  ).join("\n");
  return `<section class="secao secao-papel" id="servicos" aria-labelledby="t-servicos">
  <div class="caixa">
    <div class="secao-cab">
      <p class="sobretitulo">O que construímos</p>
      <h2 id="t-servicos">Um sistema só, com as peças que a sua operação usa.</h2>
      <p class="secao-lead">Os módulos conversam entre si: a venda do balcão baixa o estoque, que aparece no financeiro, que alimenta os relatórios.</p>
    </div>
    <div class="servicos">${cards}</div>
  </div>
</section>`;
}

function secaoCompromissos() {
  const itens = COMPROMISSOS.map((c) => `<li data-revela><strong>${h(c.titulo)}</strong> ${h(c.texto)}</li>`).join("");
  const linhas = SUPORTE.map(
    (s) => `<tr><th scope="row">${h(s.situacao)}</th><td>${h(s.exemplo)}</td><td class="num">${h(s.retorno)}</td></tr>`
  ).join("");
  return `<section class="secao secao-escura" id="compromissos" aria-labelledby="t-comp">
  <div class="caixa">
    <div class="secao-cab">
      <p class="sobretitulo sobretitulo-escuro">Nossos compromissos</p>
      <h2 id="t-comp">O que está escrito no contrato, e não só no site.</h2>
    </div>
    <ul class="compromissos">${itens}</ul>
    <div class="suporte" data-revela>
      <h3>Suporte com prazo de primeiro retorno</h3>
      <p>Atendimento em ${h(CONTATO.horario)}. O prazo é para começar a tratar o problema.</p>
      <div class="tabela-rolagem"><table>
        <thead><tr><th scope="col">Situação</th><th scope="col">Exemplo</th><th scope="col">Primeiro retorno</th></tr></thead>
        <tbody>${linhas}</tbody>
      </table></div>
    </div>
  </div>
</section>`;
}

function secaoDepoimentos() {
  if (!DEPOIMENTOS.length) return "";
  const itens = DEPOIMENTOS.map(
    (d) => `<figure class="depo${ehRascunho(d) ? " is-rascunho" : ""}" data-revela>
      ${ehRascunho(d) ? '<span class="etiqueta-rascunho">Exemplo de layout</span>' : ""}
      <blockquote>${h(d.texto)}</blockquote>
      <figcaption><strong>${h(d.nome)}</strong><span>${h(d.cargo)}</span></figcaption>
    </figure>`
  ).join("");
  return `<section class="secao secao-clara" aria-labelledby="t-depo">
  <div class="caixa">
    <div class="secao-cab"><p class="sobretitulo">Quem usa</p><h2 id="t-depo">Nas palavras de quem já usa.</h2></div>
    <div class="depos">${itens}</div>
  </div>
</section>`;
}

function secaoInvestimento() {
  return `<section class="secao secao-papel" id="investimento" aria-labelledby="t-inv">
  <div class="caixa">
    <div class="secao-cab">
      <p class="sobretitulo">Investimento</p>
      <h2 id="t-inv">Duas partes, ambas por escrito antes de começar.</h2>
    </div>
    <div class="invest">
      <div class="invest-item" data-revela>
        <p class="invest-rotulo">1 · Implantação</p>
        <h3>A construção do seu sistema</h3>
        <p>Valor único, que pode ser parcelado sem juros no boleto ou Pix. O prazo estimado vem na proposta.</p>
      </div>
      <div class="invest-item" data-revela>
        <p class="invest-rotulo">2 · Mensalidade</p>
        <h3>O sistema funcionando, com a gente por perto</h3>
        <p>Hospedagem monitorada, cópia de segurança diária, suporte, correções e pequenos ajustes. Só começa a contar na virada.</p>
      </div>
      <div class="invest-item" data-revela>
        <p class="invest-rotulo">Depois</p>
        <h3>Ideia nova? Orçamento antes</h3>
        <p>Função nova é analisada sem custo e orçada antes. Nada é cobrado sem a sua aprovação.</p>
      </div>
    </div>
  </div>
</section>`;
}

function secaoFaq() {
  const itens = FAQ.map(
    (f, i) => `<details class="faq-item" data-evento-abrir="faq_open" data-faq="${i + 1}"><summary>${h(f.p)}</summary><p>${h(f.r)}</p></details>`
  ).join("");
  return `<section class="secao secao-clara" id="duvidas" aria-labelledby="t-faq">
  <div class="caixa faq">
    <div class="secao-cab">
      <p class="sobretitulo">Dúvidas</p>
      <h2 id="t-faq">Perguntas que todo dono de empresa faz antes de começar.</h2>
      <p class="secao-lead">Não achou a sua? Escreva para <a href="mailto:${h(EMPRESA.email)}">${h(EMPRESA.email)}</a>.</p>
    </div>
    <div class="faq-lista">${itens}</div>
  </div>
</section>`;
}

function secaoFinal() {
  return `<section class="secao secao-escura final" id="contato" aria-labelledby="t-final">
  <div class="caixa final-caixa">
    <img class="final-mono" src="/marca/monograma.svg" alt="Monograma da Contera" width="64" height="81" loading="lazy">
    <h2 id="t-final">Vamos construir isso juntos?</h2>
    <p>Conte como a sua empresa trabalha hoje. Na conversa de diagnóstico você já sai sabendo o que dá para resolver com um sistema, e o que não precisa.</p>
    <div class="final-acoes">${botaoContato("final")}<a class="btn btn-fantasma" href="mailto:${h(EMPRESA.email)}" data-evento="cta_email" data-origem="final">${ICONE_EMAIL}<span>${h(EMPRESA.email)}</span></a></div>
    <p class="microcopia microcopia-escura">Diagnóstico sem custo · resposta em ${h(CONTATO.horario)}</p>
  </div>
</section>`;
}

function heroPainel() {
  // Tela ILUSTRATIVA com dados fictícios — rotulada na própria imagem.
  return `<figure class="painel" aria-label="Ilustração de um sistema de gestão com dados fictícios">
  <div class="painel-janela">
    <div class="painel-barra"><span></span><span></span><span></span><em>gestao.suaempresa.com.br</em></div>
    <div class="painel-corpo">
      <aside class="painel-menu" aria-hidden="true">
        <b class="ativo">Painel</b><b>Vendas</b><b>Estoque</b><b>Financeiro</b><b>Clientes</b><b>Relatórios</b>
      </aside>
      <div class="painel-conteudo" aria-hidden="true">
        <p class="painel-titulo">Hoje</p>
        <div class="painel-kpis">
          <div><small>Vendas</small><strong>R$ 8.420,00</strong></div>
          <div><small>A receber</small><strong>R$ 3.150,00</strong></div>
          <div><small>Estoque baixo</small><strong>4 itens</strong></div>
        </div>
        <div class="painel-grafico">${"<i></i>".repeat(12)}</div>
        <div class="painel-lista">
          <p><span>Pedido 1042 · Loja Centro</span><b>Pago</b></p>
          <p><span>Pedido 1041 · Entrega</span><b class="em-rota">Em rota</b></p>
          <p><span>Pedido 1040 · Balcão</span><b>Pago</b></p>
        </div>
      </div>
    </div>
  </div>
  <figcaption>Tela ilustrativa, com dados fictícios.</figcaption>
</figure>`;
}

function paginaInicial() {
  const jsonld = [
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": BASE + "#organizacao",
          name: MARCA.nome,
          legalName: EMPRESA.razaoSocial,
          taxID: EMPRESA.cnpj,
          url: BASE,
          logo: BASE + "icone-512.png",
          email: EMPRESA.email,
          slogan: MARCA.tagline,
          description: MARCA.descricao,
          parentOrganization: { "@type": "Organization", name: MARCA.grupo },
          address: {
            "@type": "PostalAddress",
            streetAddress: "Rua Tiradentes, 182",
            addressLocality: EMPRESA.cidade,
            addressRegion: EMPRESA.uf,
            postalCode: "13023-191",
            addressCountry: "BR",
          },
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "sales",
            email: EMPRESA.email,
            areaServed: "BR",
            availableLanguage: "pt-BR",
            ...(CONTATO.whatsapp ? { telephone: "+" + CONTATO.whatsapp } : {}),
          },
          knowsAbout: SERVICOS.map((s) => s.nome),
        },
        { "@type": "WebSite", "@id": BASE + "#site", url: BASE, name: MARCA.nome, inLanguage: "pt-BR", publisher: { "@id": BASE + "#organizacao" } },
        {
          "@type": "FAQPage",
          mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.p, acceptedAnswer: { "@type": "Answer", text: f.r } })),
        },
      ],
    },
  ];
  return `${head({ titulo: MARCA.titulo, descricao: MARCA.descricao, caminho: "/", jsonld })}
<body>
${faixaPrevia()}
${cabecalho()}
<main id="conteudo">
<section class="hero" aria-labelledby="t-hero" data-hero>
  <div class="caixa hero-grade">
    <div class="hero-texto">
      <p class="sobretitulo sobretitulo-escuro">${h(MARCA.nome)} · ${h(MARCA.grupo)}</p>
      <h1 id="t-hero">${h(C.HERO.h1)}</h1>
      <p class="hero-sub">${h(C.HERO.sub)}</p>
      <div class="hero-acoes">
        ${botaoContato("hero")}
        <a class="btn btn-fantasma" href="#metodo" data-evento="cta_secundario" data-origem="hero"><span>Ver como trabalhamos</span>${ICONE_SETA}</a>
      </div>
      ${CONTATO.whatsapp ? `<p class="hero-horario">Respondemos no WhatsApp em ${h(CONTATO.horario)}.</p>` : ""}
      <ul class="hero-provas">${C.HERO.provas.map((x) => `<li>${h(x)}</li>`).join("")}</ul>
    </div>
    ${heroPainel()}
  </div>
  <div class="caixa hero-faixa" aria-label="O que construímos">
    ${SERVICOS.map((s) => `<a href="#servico-${h(s.id)}">${h(s.nome)}</a>`).join("")}
  </div>
</section>
${secaoDores()}
${secaoCases()}
${secaoQuemSomos()}
${secaoMetodo()}
${secaoServicos()}
${secaoComparativo()}
${secaoCompromissos()}
${secaoDepoimentos()}
${secaoInvestimento()}
${secaoFaq()}
${secaoFinal()}
</main>
${rodape()}
<div class="cta-fixo" data-cta-fixo hidden>${botaoContato("fixo_celular")}</div>
</body>
</html>
`;
}

// ---------- páginas legais (RASCUNHO até revisão: D-06) ----------
function paginaLegal({ caminho, titulo, descricao, h1, versao, corpo }) {
  const aviso = CHAVES.legaisRevisados
    ? ""
    : `<div class="aviso-rascunho" role="note"><strong>Rascunho.</strong> Este texto ainda será revisado. Trechos marcados com [PREENCHER], [CONFIRMAR] ou [DECIDIR] dependem de decisão da Contera.</div>`;
  return `${head({ titulo, descricao, caminho })}
<body>
${cabecalho({ inicial: false })}
<main id="conteudo" class="legal">
  <div class="caixa caixa-texto">
    ${aviso}
    <h1>${h(h1)}</h1>
    <p class="legal-versao">Versão ${h(versao)}</p>
    ${corpo}
  </div>
</main>
${rodape()}
</body>
</html>
`;
}

const L = C.LEGAL;
const versaoLegal = () => (C.CHAVES.legaisRevisados && L.data ? `1.0 · ${h(L.data)}` : "0.1 (rascunho) · [PREENCHER data]");

const termos = () =>
  paginaLegal({
    caminho: "/termos",
    titulo: "Termos de uso do site — Contera",
    descricao: "Condições de uso do site da Contera, a área de tecnologia do Grupo Contabilize, em Campinas/SP.",
    h1: "Termos de uso do site",
    versao: versaoLegal(),
    corpo: `
<h2>1. Quem somos</h2>
<p>Este site é mantido por ${h(EMPRESA.razaoSocial)}, ${h(EMPRESA.observacao)}, CNPJ ${h(EMPRESA.cnpj)}, ${h(EMPRESA.endereco)}, e-mail ${h(EMPRESA.email)}.</p>
<h2>2. Para que serve este site</h2>
<p>O site apresenta os serviços da Contera e permite que você entre em contato por e-mail${CONTATO.whatsapp ? " ou WhatsApp" : ""}. Ele não vende nada diretamente e não tem área de cadastro ou login.</p>
<h2>3. Contratação</h2>
<p>Nenhuma contratação acontece pelo site. Valores, prazos e condições só valem quando constam de proposta comercial e contrato assinados pelas partes.</p>
<h2>4. Conteúdo e marca</h2>
<p>Os textos, a marca Contera e os elementos visuais deste site pertencem à Contera ou são usados com autorização. As telas mostradas são ilustrativas e usam dados fictícios.${L.marcasClientes ? " Nomes e marcas de clientes citados nos cases são usados com autorização escrita de cada um." : " [CONFIRMAR: autorização de uso das marcas e nomes de clientes citados nos cases.]"}</p>
<h2>5. Links externos</h2>
<p>Alguns botões levam a serviços de terceiros, como o WhatsApp e o seu aplicativo de e-mail, que têm termos e políticas próprios.</p>
<h2>6. Alterações</h2>
<p>Estes termos podem ser atualizados. A versão e a data ficam no topo desta página.</p>
<h2>7. Foro</h2>
<p>Fica eleito o foro da comarca de ${L.foro ? h(L.foro) : "[CONFIRMAR: Campinas/SP]"}, com as ressalvas da legislação de defesa do consumidor.</p>`,
  });

const privacidade = () =>
  paginaLegal({
    caminho: "/privacidade",
    titulo: "Privacidade e LGPD — Contera",
    descricao: "Como a Contera trata dados pessoais no site e no contato comercial, conforme a Lei Geral de Proteção de Dados (LGPD).",
    h1: "Privacidade e LGPD",
    versao: versaoLegal(),
    corpo: `
<h2>1. Controladora</h2>
<p>${h(EMPRESA.razaoSocial)}, ${h(EMPRESA.observacao)}, CNPJ ${h(EMPRESA.cnpj)}, ${h(EMPRESA.endereco)}.</p>
<h2>2. Encarregado (DPO)</h2>
<p>${L.encarregado ? h(L.encarregado) : "[PREENCHER: nome do encarregado]"} — contato: ${h(EMPRESA.email)}.</p>
<h2>3. O que o site coleta</h2>
<p>Este site não tem formulário, cadastro nem login, e não usa cookies de publicidade ou de rastreamento. A hospedagem (Cloudflare) registra dados técnicos de acesso, como endereço IP e navegador, para segurança e funcionamento. ${h(textoMedicao(Boolean(C.CHAVES.medicao)))}</p>
<h2>4. Quando você fala com a gente</h2>
<p>Se você nos chama por e-mail${CONTATO.whatsapp ? " ou WhatsApp" : ""}, recebemos o que você escolher enviar (nome, empresa, telefone, e-mail e a mensagem). Usamos esses dados só para responder e, se houver interesse, preparar uma proposta. Base legal: procedimentos preliminares a contrato, a seu pedido (art. 7º, V, da LGPD).</p>
<h2>5. Por quanto tempo guardamos</h2>
<p>${L.guardaMeses ? `As conversas que não viram contrato são guardadas por até ${Number(L.guardaMeses)} meses depois do último contato e então eliminadas, salvo quando a lei exigir guardar ou para defesa de direitos. Se virarem contrato, os dados passam a seguir o contrato e os prazos exigidos por lei.` : "[DECIDIR: prazo de guarda das conversas comerciais que não viram contrato, por exemplo 12 meses.]"}</p>
<h2>6. Com quem compartilhamos</h2>
<p>Não vendemos dados. Usamos fornecedores para operar: hospedagem do site (Cloudflare), e-mail ${L.provedorEmail ? `(${h(L.provedorEmail)})` : "[PREENCHER: provedor]"} e WhatsApp (Meta), cada um com política própria.</p>
<h2>7. Seus direitos</h2>
<p>Você pode pedir confirmação, acesso, correção, eliminação, portabilidade e informações sobre compartilhamento dos seus dados, e revogar consentimento, escrevendo para ${h(EMPRESA.email)}. Também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).</p>
<h2>8. Cookies</h2>
<p>O site não grava cookies. Se isso mudar, esta política será atualizada antes, e cookies não essenciais só serão usados com o seu aceite.</p>
<h2>9. Dados dos sistemas que construímos</h2>
<p>O tratamento de dados dentro dos sistemas contratados segue o contrato de cada cliente, em que a Contera atua como operadora.</p>`,
  });

function pagina404() {
  return `${head({ titulo: "Página não encontrada — Contera", descricao: "O endereço que você abriu não existe no site da Contera. Volte para a página inicial ou fale com a gente.", caminho: "/404" })}
<body>
${cabecalho({ inicial: false })}
<main id="conteudo" class="legal">
  <div class="caixa caixa-texto erro404">
    <img src="/marca/monograma.svg" alt="Monograma da Contera" width="56" height="71">
    <h1>Esta página não existe.</h1>
    <p>O link pode estar errado ou a página mudou de lugar.</p>
    <p><a class="btn btn-primario" href="/">Voltar para o início</a></p>
  </div>
</main>
${rodape()}
</body>
</html>
`;
}

// ---------- arquivos de busca e servidor ----------
const PAGINAS = [
  { caminho: "/", arquivo: "index.html", gerar: paginaInicial, prioridade: "1.0" },
  { caminho: "/termos", arquivo: "termos.html", gerar: termos, prioridade: "0.3" },
  { caminho: "/privacidade", arquivo: "privacidade.html", gerar: privacidade, prioridade: "0.3" },
];

const hoje = new Date().toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });

const robots = CHAVES.indexar ? `User-agent: *\nAllow: /\n\nSitemap: ${BASE}sitemap.xml\n` : "User-agent: *\nDisallow: /\n";

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGINAS.map((p) => `  <url><loc>${BASE}${p.caminho.replace(/^\//, "")}</loc><lastmod>${hoje}</lastmod><priority>${p.prioridade}</priority></url>`).join("\n")}
</urlset>
`;

const llms = `# ${MARCA.nome}

> ${MARCA.descricao}

${MARCA.nome} é a área de tecnologia do ${MARCA.grupo}, em ${EMPRESA.cidade}/${EMPRESA.uf}.

## O que construímos
${SERVICOS.map((s) => `- ${s.nome}: ${s.resumo}`).join("\n")}

## Como funciona a contratação
- Diagnóstico sem custo e sem compromisso.
- Proposta por escrito: implantação (parcelável sem juros no boleto ou Pix) + mensalidade.
- A mensalidade só começa a contar na virada.
- Contrato de 12 meses; encerramento a qualquer momento com aviso de 30 dias, sem multa.
- Preços não são públicos: dependem do escopo e saem na proposta.

## Compromissos
${COMPROMISSOS.map((c) => `- ${c.titulo} ${c.texto}`).join("\n")}

## Contato
- E-mail: ${EMPRESA.email}
${CONTATO.whatsapp ? `- WhatsApp: +${CONTATO.whatsapp}\n` : ""}- Atendimento em ${CONTATO.horario}
- ${EMPRESA.razaoSocial} · CNPJ ${EMPRESA.cnpj}
`;

// Medição sem cookie (D-05): o Pages injeta o script da Cloudflare; a CSP só libera os 2 endereços quando a chave está ligada.
export function cspPara(medicao) {
  const script = medicao ? "'self' https://static.cloudflareinsights.com" : "'self'";
  const connect = medicao ? "'self' https://cloudflareinsights.com" : "'self'";
  return `default-src 'self'; img-src 'self' data:; style-src 'self'; script-src ${script}; font-src 'self'; connect-src ${connect}; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'`;
}
export function textoMedicao(medicao) {
  return medicao
    ? "Para saber quantas pessoas visitam o site e quais páginas são vistas, usamos a medição da Cloudflare (Web Analytics), que não grava cookies nem cria perfil de quem visita: os números são contados de forma agregada."
    : "O site não usa ferramenta de medição de visitas de terceiros.";
}
const CSP = cspPara(Boolean(C.CHAVES.medicao));

const headers = `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: DENY
  Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  Content-Security-Policy: ${CSP}
${CHAVES.indexar ? "" : "  X-Robots-Tag: noindex, nofollow\n"}
/assets/*
  Cache-Control: public, max-age=31536000, immutable

/fonts/*
  Cache-Control: public, max-age=31536000, immutable
`;

// ---------- gravar ----------
export function construir() {
  rmSync(DIST, { recursive: true, force: true });
  mkdirSync(join(DIST, "assets"), { recursive: true });
  cpSync(join(RAIZ, "public"), DIST, { recursive: true });
  writeFileSync(join(DIST, "assets", "estilo.css"), css);
  writeFileSync(join(DIST, "assets", "site.js"), js);
  writeFileSync(join(DIST, "assets", "calculadora.js"), calcJs);
  for (const p of PAGINAS) writeFileSync(join(DIST, p.arquivo), p.gerar());
  writeFileSync(join(DIST, "404.html"), pagina404());
  writeFileSync(join(DIST, "robots.txt"), robots);
  writeFileSync(join(DIST, "sitemap.xml"), sitemap);
  writeFileSync(join(DIST, "llms.txt"), llms);
  writeFileSync(join(DIST, "_headers"), headers);
  if (!existsSync(join(RAIZ, "public", "og.png"))) console.warn("AVISO: public/og.png ausente — rode node site/ferramentas/gerar-imagens.mjs");
  console.log(`site/dist gerado (${PAGINAS.length + 1} páginas) · base ${BASE} · indexar=${CHAVES.indexar} · rascunhos=${temRascunho}`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) construir();
