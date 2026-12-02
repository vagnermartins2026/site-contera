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
