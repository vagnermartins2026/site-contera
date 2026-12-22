# Site da Contera

Site institucional da **Contera** (tecnologia do Grupo Contabilize) — "Sistemas sob medida para o seu negócio."

Gerador estático sem dependências: tudo (textos, contato, compromissos, cases, cores) sai de **um arquivo só**,
`site/marca.config.mjs`. Um portão de testes trava a publicação se algo estiver errado.

## Comandos (Node 18+)

| O quê | Comando |
|---|---|
| Gerar o site em `site/dist` | `node site/build.mjs` |
| Portão (precisa terminar em "tudo certo") | `node site/teste.mjs` |
| Portão do lançamento (zero rascunho, legais revisados, WhatsApp, Google ligado) | `node site/teste.mjs --lancamento` |
| Regerar imagem de compartilhamento e ícones (marca/cor mudou) | `node site/ferramentas/gerar-imagens.mjs` |

## Publicação (Cloudflare Pages)

Projeto `site-contera` (prévia: https://site-contera.pages.dev), ligado a este repositório · build `node site/build.mjs` ·
saída `site/dist` · Node 20 · variável `SITE_URL` aponta canonical e imagens para a prévia até o domínio oficial.

## Onde está cada coisa

- `site/marca.config.mjs` — fonte única (com a ORIGEM de cada dado no cabeçalho)
- `site/build.mjs` — páginas, robots, sitemap, llms.txt, `_headers` (segurança e cache)
- `site/teste.mjs` — portão (conteúdo, SEO, contraste, links, 10 larguras de tela no navegador)
- `site/src/` — CSS e JS · `site/public/` — logos oficiais, fontes (OFL), ícones
- `site/BACKLOG_DONO.md` — o que depende do dono · `docs/` — passagem de sessão, NÃO DESFAÇA, SEO e medição
