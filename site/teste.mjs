// teste.mjs — PORTÃO do site. Termina em "tudo certo" ou sai com código 1.
// Uso: node site/teste.mjs              (prévia)
//      node site/teste.mjs --lancamento (exige zero rascunho, legais revisados, WhatsApp e indexar:true)
//      node site/teste.mjs --sem-navegador
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import * as C from "./marca.config.mjs";
import { construir, cspPara, textoMedicao } from "./build.mjs";
import { custoPlanilha, formatarReais, lerReais, lerInteiro } from "./src/calculadora.js";

const RAIZ = dirname(fileURLToPath(import.meta.url));
const DIST = join(RAIZ, "dist");
const LANCAMENTO = process.argv.includes("--lancamento");
const SEM_NAVEGADOR = process.argv.includes("--sem-navegador");
const falhas = [];
let ok = 0;
const conferir = (cond, msg) => (cond ? ok++ : falhas.push(msg));

construir();
const ler = (f) => readFileSync(join(DIST, f), "utf8");
const PAGINAS = ["index.html", "termos.html", "privacidade.html", "404.html"];
const html = Object.fromEntries(PAGINAS.map((f) => [f, ler(f)]));
const texto = (s) => s.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
const decod = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

// 1. arquivos obrigatórios
for (const f of [...PAGINAS, "robots.txt", "sitemap.xml", "llms.txt", "_headers", "og.png", "favicon.ico", "favicon.svg",
  "icone-192.png", "icone-512.png", "apple-touch-icon.png", "assets/estilo.css", "assets/site.js", "assets/calculadora.js",
  "marca/contera-escuro.svg", "marca/monograma.svg", "fonts/Geist-Bold.woff2", "fonts/inter-latin-400-normal.woff2"])
  conferir(existsSync(join(DIST, f)), `arquivo ausente em dist: ${f}`);

// 2. termos proibidos e lixo de build (texto visível + llms.txt)
const visivel = { ...Object.fromEntries(PAGINAS.map((f) => [f, texto(html[f])])), "llms.txt": ler("llms.txt") };
for (const [f, t] of Object.entries(visivel)) {
  for (const p of C.PROIBIDOS) {
    const re = /^[\w ]+$/.test(p) ? new RegExp(`\\b${p}\\b`, p === "NaN" ? "" : "i") : null;
    conferir(re ? !re.test(t) : !t.includes(p), `${f}: termo proibido "${p}"`);
  }
  conferir(!/\d[\d,.]*\s?%[^.]{0,60}disponib|disponib[^.]{0,60}\d[\d,.]*\s?%/i.test(t), `${f}: percentual de disponibilidade`);
  conferir(!/\$\{|\{\{/.test(t), `${f}: marcador de template vazou`);
}

// 3. SEO por página
for (const f of PAGINAS) {
  const s = html[f];
  const titulo = decod((s.match(/<title>([^<]*)<\/title>/) || [])[1] || "");
  const desc = decod((s.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "");
  conferir(/<html lang="pt-BR">/.test(s), `${f}: sem lang pt-BR`);
  conferir(titulo.length >= 20 && titulo.length <= 60, `${f}: title com ${titulo.length} caracteres (20-60)`);
  conferir(desc.length >= 80 && desc.length <= 160, `${f}: description com ${desc.length} caracteres (80-160)`);
  conferir((s.match(/<h1[\s>]/g) || []).length === 1, `${f}: precisa de exatamente 1 H1`);
  const can = (s.match(/<link rel="canonical" href="([^"]+)"/) || [])[1] || "";
  conferir(can && !can.endsWith(".html"), `${f}: canonical ausente ou com .html`);
  conferir(s.includes('property="og:image"') && s.includes('og:locale" content="pt_BR"'), `${f}: Open Graph incompleto`);
  const robo = (s.match(/<meta name="robots" content="([^"]+)"/) || [])[1];
  conferir(robo === (C.CHAVES.indexar ? "index, follow" : "noindex, nofollow"), `${f}: meta robots não segue a chave indexar`);
  conferir(!/\sstyle="/.test(s), `${f}: atributo style inline (quebra a CSP)`);
  for (const img of s.match(/<img\b[^>]*>/g) || []) conferir(/\salt="/.test(img), `${f}: imagem sem alt: ${img.slice(0, 80)}`);
}

// 4. prévia fora do Google nas 3 camadas (ou liberada quando indexar:true)
const robots = ler("robots.txt");
const headers = ler("_headers");
if (C.CHAVES.indexar) {
  conferir(/Allow: \//.test(robots) && /Sitemap: /.test(robots), "robots.txt deveria liberar e citar o sitemap");
  conferir(!/X-Robots-Tag/.test(headers), "_headers ainda tem X-Robots-Tag noindex");
} else {
  conferir(/Disallow: \//.test(robots), "robots.txt da prévia deveria ter Disallow: /");
  conferir(/X-Robots-Tag: noindex/.test(headers), "_headers da prévia sem X-Robots-Tag noindex");
}
for (const h of ["X-Content-Type-Options", "Referrer-Policy", "X-Frame-Options", "Permissions-Policy", "Strict-Transport-Security", "Content-Security-Policy"])
  conferir(headers.includes(h), `_headers sem ${h}`);
conferir(!/unsafe-inline/.test(headers), "CSP com unsafe-inline");

// 5. JSON-LD válido e FAQPage = seção FAQ
const blocos = [...html["index.html"].matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
let grafo = [];
try { grafo = blocos.flatMap((b) => JSON.parse(b)["@graph"] || []); } catch (e) { falhas.push("JSON-LD inválido: " + e.message); }
const faqLd = grafo.find((n) => n["@type"] === "FAQPage");
const faqHtml = (html["index.html"].match(/<details class="faq-item"/g) || []).length;
conferir(faqLd && faqLd.mainEntity.length === faqHtml && faqHtml === C.FAQ.length, `FAQPage (${faqLd?.mainEntity.length}) ≠ seção FAQ (${faqHtml})`);
conferir(C.FAQ.length >= 5, "FAQ com menos de 5 objeções");
const org = grafo.find((n) => n["@type"] === "Organization");
conferir(org && org.taxID === C.EMPRESA.cnpj && org.legalName === C.EMPRESA.razaoSocial, "Organization sem CNPJ/razão social da config");
conferir(!grafo.some((n) => n.aggregateRating || n.review), "JSON-LD com avaliação sem avaliação real");

// 6. rodapé legal (Decreto 7.962/2013) em toda página
for (const f of PAGINAS) {
  const t = texto(html[f]);
  for (const campo of [C.EMPRESA.razaoSocial, C.EMPRESA.cnpj, C.EMPRESA.email, C.EMPRESA.endereco])
    conferir(campo && decod(t).includes(campo), `${f}: rodapé sem "${campo}"`);
}

// 7. links: âncoras internas existem; contato aponta para o canal da config
const idx = html["index.html"];
const ids = new Set([...idx.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
for (const m of idx.matchAll(/href="#([^"]*)"/g)) conferir(ids.has(m[1]), `âncora quebrada: #${m[1]}`);
for (const f of PAGINAS) for (const m of html[f].matchAll(/href="\/(#[^"]+)"/g)) conferir(ids.has(m[1].slice(1)), `${f}: âncora quebrada /${m[1]}`);
for (const f of PAGINAS) for (const m of html[f].matchAll(/href="\/([a-z0-9-]+)"/g)) conferir(existsSync(join(DIST, m[1] + ".html")), `${f}: link interno quebrado /${m[1]}`);
const contatos = [...idx.matchAll(/data-evento="cta_contato"/g)].length;
conferir(contatos >= 4, `CTA de contato aparece só ${contatos}× (mínimo 4: topo, hero, meio, final)`);
if (C.CONTATO.whatsapp) {
  conferir(/^55\d{10,11}$/.test(C.CONTATO.whatsapp), "CONTATO.whatsapp fora do formato 55DDDNÚMERO");
  conferir(idx.includes(`https://wa.me/${C.CONTATO.whatsapp}?text=`), "link do WhatsApp não usa o número da config");
} else conferir(idx.includes(`mailto:${C.EMPRESA.email}?subject=`), "sem WhatsApp, o CTA deveria abrir e-mail");

// 8. contraste dos tokens (texto pequeno ≥ 4,5:1)
const lum = (hex) => {
  const [r, g, b] = hex.match(/\w\w/g).map((x) => parseInt(x, 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contraste = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const K = C.CORES;
for (const [fg, bg, nome] of [
  [K.obsidian, K.frost, "texto/claro"], [K.ardosia, K.frost, "secundário/claro"], [K.ardosia, "#EEF1F6", "secundário/papel"],
  [K.voltage, K.frost, "accent/claro"], [K.branco, K.voltage, "botão primário"], [K.frost, K.obsidian, "texto/escuro"],
  [K.mist, K.obsidian, "secundário/escuro"], [K.voltageClaro, K.obsidian, "accent/escuro"], [K.mist, K.carbon, "secundário/cartão"],
  [K.voltageClaro, K.carbon, "accent/cartão"], ["#CBD5E1", K.obsidian, "corpo/escuro"], ["#78350F", "#FEF3C7", "faixa de prévia"],
  [K.obsidian, "#EEF2FF", "comparativo/coluna Contera"], [K.voltage, "#EEF2FF", "comparativo/título Contera"], [K.ardosia, K.branco, "comparativo/células"],
])
  conferir(contraste(fg, bg) >= 4.5, `contraste ${nome} ${fg} sobre ${bg} = ${contraste(fg, bg).toFixed(2)} (< 4,5)`);

// 9. peso da página inicial (orçamento 600 KB)
const pesoDe = (f) => statSync(join(DIST, f)).size;
const peso = ["index.html", "assets/estilo.css", "assets/site.js", "assets/calculadora.js", "marca/contera-escuro.svg", "marca/monograma.svg",
  "fonts/Geist-Bold.woff2", "fonts/Geist-SemiBold.woff2", "fonts/inter-latin-400-normal.woff2", "fonts/inter-latin-600-normal.woff2"]
  .reduce((s, f) => s + pesoDe(f), 0);
conferir(peso <= 600 * 1024, `página inicial pesa ${(peso / 1024).toFixed(0)} KB (orçamento 600 KB)`);
conferir(pesoDe("og.png") <= 300 * 1024, "og.png acima de 300 KB");

// 9c. medição sem cookie (D-05): pronta e desligada; CSP e Privacidade acompanham a chave
{
  const off = cspPara(false), on = cspPara(true);
  conferir(!/cloudflareinsights/.test(off), "CSP com medição desligada não pode liberar a Cloudflare Insights");
  conferir(/script-src 'self' https:\/\/static\.cloudflareinsights\.com;/.test(on) && /connect-src 'self' https:\/\/cloudflareinsights\.com;/.test(on), "CSP com medição ligada não libera os 2 endereços certos");
  conferir(!/unsafe-inline|unsafe-eval|\*/.test(on), "CSP com medição ligada abriu demais");
  conferir(headers.includes(cspPara(Boolean(C.CHAVES.medicao))), "_headers não usa a CSP da chave de medição atual");
  conferir(/não grava cookies/.test(textoMedicao(true)) && !/Cloudflare/.test(textoMedicao(false)), "texto da Privacidade sobre medição errado");
  conferir(html["privacidade.html"].includes(textoMedicao(Boolean(C.CHAVES.medicao))), "Privacidade não reflete a chave de medição");
  conferir(!/\[DECIDIR: se for ligada a medição/.test(html["privacidade.html"]), "marca antiga da medição ainda na Privacidade");
}

// 7b. ids únicos em cada página (aria-labelledby e âncoras dependem disso)
for (const [arq, pag] of Object.entries(html)) {
  const ids = [...pag.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const rep = ids.filter((x, i) => ids.indexOf(x) !== i);
  conferir(rep.length === 0, `${arq}: id repetido ${[...new Set(rep)].join(", ")}`);
  for (const m of pag.matchAll(/aria-labelledby="([^"]+)"/g)) conferir(ids.includes(m[1]), `${arq}: aria-labelledby aponta para id inexistente ${m[1]}`);
}

// 9d. comparativo: tabela acessível, 3 colunas, cada linha completa, coluna Contera destacada
{
  const K2 = C.COMPARATIVO;
  conferir(K2.colunas.length === 3 && K2.linhas.length >= 4 && K2.linhas.every((l) => l.valores.length === K2.colunas.length && l.valores.every((v) => v.trim())), "COMPARATIVO incompleto");
  const sec = (idx.match(/<section[^>]*id="comparativo"[\s\S]*?<\/section>/) || [""])[0];
  conferir(/<table[^>]*aria-labelledby="t-compara"/.test(sec) && /<h2 id="t-compara">/.test(sec) && (sec.match(/<th scope="row"/g) || []).length === K2.linhas.length && (sec.match(/<th scope="col"/g) || []).length === 3, "comparativo sem nome acessível ou cabeçalhos de linha/coluna");
  conferir((sec.match(/<td role="cell" data-rotulo=/g) || []).length === K2.linhas.length * 3 && (sec.match(/class="comp-nos"/g) || []).length === K2.linhas.length + 1, "comparativo sem rótulos para celular ou sem destaque da coluna Contera");
}

// 9b. calculadora: conta em centavos com valores fixos, entradas inválidas viram mensagem, resultado inicial no HTML
{
  const r1 = custoPlanilha({ pessoas: 2, horasSemana: 5, custoHoraCentavos: 2500 });
  conferir(r1.ok && r1.anualCentavos === 1300000 && r1.mensalCentavos === 108333 && r1.horasMes === 43, `calculadora 2×5×R$25 deu ${JSON.stringify(r1)}`);
  const r2 = custoPlanilha({ pessoas: 3, horasSemana: 10, custoHoraCentavos: 4050 });
  conferir(r2.ok && r2.anualCentavos === 6318000 && r2.mensalCentavos === 526500 && r2.horasMes === 130, `calculadora 3×10×R$40,50 deu ${JSON.stringify(r2)}`);
  conferir(formatarReais(108333) === "R$ 1.083,33" && formatarReais(6318000) === "R$ 63.180,00", `formato BRL errado: ${formatarReais(108333)}`);
  conferir(lerReais("40,50") === 4050 && lerReais("1.234,56") === 123456 && lerReais("25") === 2500 && Number.isNaN(lerReais("abc")) && Number.isNaN(lerReais("")), "lerReais aceita/recusa errado");
  conferir(lerInteiro("12") === 12 && Number.isNaN(lerInteiro("1,5")) && Number.isNaN(lerInteiro("")), "lerInteiro aceita/recusa errado");
  for (const ruim of [{ pessoas: NaN, horasSemana: 5, custoHoraCentavos: 2500 }, { pessoas: 2, horasSemana: 999, custoHoraCentavos: 2500 }, { pessoas: 0, horasSemana: 5, custoHoraCentavos: 2500 }])
    conferir(custoPlanilha(ruim).ok === false && typeof custoPlanilha(ruim).erro === "string", `calculadora aceitou entrada inválida ${JSON.stringify(ruim)}`);
  const ini = custoPlanilha(C.CALCULADORA.padrao);
  conferir(ini.ok && idx.includes(`data-calc-mensal>${formatarReais(ini.mensalCentavos)}<`), "resultado inicial da calculadora não está no HTML");
  conferir(/class="calc-nota"[^>]*>[^<]*exemplo/i.test(idx), "calculadora sem o aviso de que os valores iniciais são exemplo");
}

// 9f. data legal não aparece como versão 1.0 enquanto os textos não forem dados como revisados
{
  const d = C.LEGAL.data; C.LEGAL.data = "01/02/2027";
  try { construir(); conferir(!/1\.0 · 01\/02\/2027/.test(ler("termos.html")), "versão 1.0 aparece com os textos ainda em rascunho"); }
  finally { C.LEGAL.data = d; construir(); }
}
// og:image com versão (o WhatsApp guarda a imagem antiga se o endereço não mudar)
conferir(/og\.png\?v=[0-9a-f]{10}"/.test(idx), "og:image sem ?v= de versão");

// 9e. textos legais (D-06): com as 6 decisões preenchidas não sobra marca e os valores aparecem; vazio = marcas de hoje
{
  const orig = { ...C.LEGAL }, revOrig = C.CHAVES.legaisRevisados;
  try {
  C.CHAVES.legaisRevisados = true;
  Object.assign(C.LEGAL, { data: "01/02/2027", encarregado: "Pessoa Teste", guardaMeses: 12, provedorEmail: "Provedor Teste", foro: "Cidade Teste/UF", marcasClientes: true });
  construir();
  const t = ler("termos.html"), pv = ler("privacidade.html");
  const sobra = (t + pv).match(/\[(PREENCHER|CONFIRMAR|DECIDIR)[^\]]*\]/g) || [];
  conferir(sobra.length === 0 && !/aviso-rascunho/.test(t + pv), `textos legais preenchidos ainda têm marca ou faixa de rascunho: ${sobra.join(" | ")}`);
  conferir(/1\.0 · 01\/02\/2027/.test(t) && /1\.0 · 01\/02\/2027/.test(pv), "versão/data legal não aparece");
  conferir(/eliminadas, salvo quando a lei exigir/.test(pv), "guarda sem a ressalva legal");
  conferir(pv.includes("Pessoa Teste") && /até 12 meses/.test(pv) && pv.includes("(Provedor Teste)") && t.includes("comarca de Cidade Teste/UF") && /com autorização escrita/.test(t), "valores legais não aparecem no lugar certo");
  } finally {
    Object.assign(C.LEGAL, orig);
    C.CHAVES.legaisRevisados = revOrig;
    construir();
  }
  conferir(ler("privacidade.html") === html["privacidade.html"] && ler("termos.html") === html["termos.html"], "textos legais não voltaram ao estado da config depois do teste");
}

// 10. lançamento
const tudo = Object.values(html).join("\n") + ler("llms.txt");
const marcas = tudo.match(/\[(PREENCHER|CONFIRMAR|DECIDIR)[^\]]*\]/g) || [];
const rascunhos = [...C.CASES, ...C.DEPOIMENTOS].filter((x) => x.rascunho).length;
if (LANCAMENTO) {
  conferir(rascunhos === 0, `${rascunhos} case(s)/depoimento(s) ainda são rascunho (D-02/D-03)`);
  conferir(marcas.length === 0, `${marcas.length} marca(s) [PREENCHER/CONFIRMAR/DECIDIR] no site (D-06)`);
  conferir(C.CHAVES.legaisRevisados, "Termos e Privacidade ainda não revisados (D-06)");
  conferir(Object.values(C.LEGAL).every((v) => v !== null && v !== ""), "decisões legais em branco em LEGAL (D-06)");
  conferir(Boolean(C.CONTATO.whatsapp), "WhatsApp não configurado (D-01)");
  conferir(C.CHAVES.indexar, "indexar:false — o lançamento liga o Google (D-08)");
  conferir(!/faixa-previa/.test(idx), "faixa de prévia ainda aparece");
}

// 11. navegador: 10 larguras sem rolagem lateral, sem erro no console, H1 e botão visíveis na 1ª tela do celular
async function noNavegador() {
  let chromium;
  try { ({ chromium } = createRequire(import.meta.url)("playwright")); } catch { console.log("· Playwright ausente — pulei o teste no navegador"); return; }
  const tipos = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2", ".ico": "image/x-icon", ".txt": "text/plain", ".xml": "application/xml" };
  const srv = createServer((req, res) => {
    let p = decodeURIComponent(req.url.split("?")[0]);
    if (p.endsWith("/")) p += "index.html";
    let f = join(DIST, p);
    if (!existsSync(f) && existsSync(f + ".html")) f += ".html";
    if (!existsSync(f) || statSync(f).isDirectory()) { res.writeHead(404, { "content-type": tipos[".html"] }); return res.end(readFileSync(join(DIST, "404.html"))); }
    res.writeHead(200, { "content-type": tipos[extname(f)] || "application/octet-stream" });
    res.end(readFileSync(f));
  });
  await new Promise((r) => srv.listen(0, r));
  const base = `http://localhost:${srv.address().port}`;
  const b = await chromium.launch();
  try {
    for (const caminho of ["/", "/termos", "/privacidade", "/nao-existe"]) {
      for (const w of [320, 360, 375, 390, 414, 768, 820, 1024, 1280, 1440]) {
        const p = await b.newPage({ viewport: { width: w, height: 844 } });
        const erros = [];
        p.on("console", (m) => m.type() === "error" && !/404/.test(m.text()) && erros.push(m.text()));
        p.on("pageerror", (e) => erros.push(e.message));
        await p.goto(base + caminho, { waitUntil: "load" });
        const larg = await p.evaluate(() => document.documentElement.scrollWidth);
        conferir(larg <= w, `${caminho} @${w}px: rolagem lateral (${larg}px)`);
        conferir(erros.length === 0, `${caminho} @${w}px: erro no console: ${erros.join(" | ")}`);
        if (caminho === "/" && (w === 390 || w === 1280)) {
          await p.fill("[name=pessoas]", "3"); await p.fill("[name=horas]", "10"); await p.fill("[name=custo]", "40,50");
          const v = await p.textContent("[data-calc-mensal]");
          conferir(v === "R$ 5.265,00", `@${w}px calculadora no navegador mostrou "${v}" (esperado R$ 5.265,00)`);
          await p.fill("[name=custo]", "abc");
          const t = await p.textContent("[data-calc-saida]");
          conferir(/Preencha/.test(t) && !/NaN|undefined/.test(t), `@${w}px entrada inválida mostrou "${t}"`);
          await p.reload({ waitUntil: "load" });
        }
        if (caminho === "/" && w === 390) {
          const vis = await p.evaluate(() => {
            const dentro = (el) => { const r = el.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; };
            return { h1: dentro(document.querySelector("h1")), cta: dentro(document.querySelector(".hero-acoes .btn-primario")) };
          });
          conferir(vis.h1 && vis.cta, `1ª tela do celular (390×844) sem H1 ou botão inteiros: ${JSON.stringify(vis)}`);
        }
        await p.close();
      }
    }
  } finally {
    await b.close();
    srv.close();
  }
}
if (!SEM_NAVEGADOR) await noNavegador();

console.log(`${ok} conferências ok · marcas a preencher: ${marcas.length} · rascunhos: ${rascunhos}${LANCAMENTO ? " · modo LANÇAMENTO" : ""}`);
if (falhas.length) {
  console.log(`\nREPROVADO — ${falhas.length} falha(s):`);
  for (const f of falhas) console.log(" ✗ " + f);
  process.exit(1);
}
console.log("tudo certo");
