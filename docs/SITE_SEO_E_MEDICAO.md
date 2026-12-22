# SEO e medição — o que o site faz hoje

## SEO
- Cada página: `lang="pt-BR"`, 1 H1, title 20-60, description 80-160, canonical sem `.html`, Open Graph e Twitter, `og.png` 1200×630 sem texto.
- JSON-LD na inicial: `Organization` (razão social, CNPJ, endereço, contato, logo 512) + `WebSite` + `FAQPage` lendo o mesmo array do FAQ visível. Sem avaliação inventada.
- `robots.txt`, `sitemap.xml` e `llms.txt` gerados da config.
- Prévia escondida do Google em 3 camadas enquanto `CHAVES.indexar` for `false`.
- Favicon 48 (.ico) + SVG + PNG 192 + apple-touch-icon.

## Segurança e velocidade
- `_headers`: CSP sem `unsafe-inline`, HSTS, nosniff, X-Frame-Options DENY, Referrer-Policy, Permissions-Policy.
- CSS/JS com `?v=<hash>` e cache imutável; fontes próprias (sem Google Fonts), pré-carregadas.
- Página inicial dentro do orçamento de 600 KB (conferido pelo teste).

## Medição
- **Nenhuma hoje.** Sem cookie, sem pixel, sem Google Analytics. Os cliques em botões ficam só numa fila local
  (`window.conteraEventos`), que não sai do navegador. Ligar medição sem cookie = D-05.

## Nota da estrategista de sites (prévia publicada)
| Data | Nota | O que mudou |
|---|---|---|
| 2026-12-22 | 72,7 · Mediano (zero bloqueios) | 1ª medição completa (automática + 13 critérios visuais com evidência) |
| 2026-12-22 | 74,7 · Mediano (zero bloqueios) | texto base 16 px, alt em todas as imagens, logos no tamanho exibido · LCP 0,8 s · 157 KB |
| 2026-12-22 | **82,0 · Forte** (zero bloqueios) | pacote de conteúdo: H1 com ganho, subtítulo concreto, bloco de dores, calculadora |
| 2026-12-22 | **86,4 · Forte** (zero bloqueios) | WhatsApp 5519982147840 com mensagem pronta + horário de resposta abaixo do botão do topo |

Falta para a meta 90: prova social real (D-02/D-03, +4) · tela real de sistema com dados
fictícios no topo (D-12, +3). C8.4 (robots bloqueado) é de propósito até o lançamento; C5.2/C5.3 são a identidade oficial.
Evidências locais (fora do Git): `evidencias/site-contera.pages.dev/`.
