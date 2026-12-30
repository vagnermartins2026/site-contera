# NÃO DESFAÇA — Site da Contera

> Leia antes de qualquer mudança. Cada linha tem data e evidência.

## 1. Decisões do dono (não reabrir sem fato novo)
| Data | Decisão | Por quê | Evidência |
|---|---|---|---|
| 2026-12-02 | Site estático no repositório, sem builder | Sem crédito de builder, rápido, versionado | conversa de 2026-12-02; `site/` |
| 2026-12-02 | B2B sob medida, sem preço público | Preço depende do escopo | `site/BACKLOG_DONO.md` D-09 |
| 2026-12-22 | Pacote de conteúdo aprovado ("Aplicar o pacote"): H1, subtítulo, dores e calculadora | Nota da estrategista abaixo de 75 | commit do pacote |
| 2026-12-30 | Comparativo publicado na prévia ("Pode publicar a prévia") | Pedido de adiantar o backlog; revisão independente LIBERADO | deploy `8cb6fb3` |
| 2026-12-30 | Publicar só com a frase do dono; salvar com `[CF-Pages-Skip]` até lá | Pedido do dono em 30/12 | conversa de 30/12 |
| 2026-12-02 | Prova só real (rascunho trava o lançamento) | Regra de prova honesta | `site/teste.mjs` §10 |

## 2. Configurações que já quebraram produção (não voltar atrás)
| Data | O que quebrou | O que não fazer de novo | Evidência |
|---|---|---|---|
| 2026-12-02 | Cases em 2 colunas no celular → rolagem lateral (438 px em tela de 390) | Toda grade precisa de 1 coluna abaixo de 760 px; o teste mede 10 larguras | `site/src/estilo.css` (.cases) |
| 2026-12-02 | Marcador de lista dos serviços invadiu a numeração do fluxo do ERP | Estilo de lista com escopo `.servico ul li`, nunca `.servico li` | `site/src/estilo.css` |

## 3. Divergências conhecidas (parece erro, mas é assim de propósito)
| O que parece errado | Por que está assim | Evidência |
|---|---|---|
| Google não acha o site / nota de SEO baixa na prévia | `indexar:false` de propósito (meta noindex + X-Robots-Tag + robots Disallow) | D-08 |
| Rodapé com razão social da Contabilize Campinas | É a empresa que emite as propostas hoje | D-11 |
| `contera-escuro.svg` é a logo oficial clara com o texto em #F8FAFC | Versão da assinatura oficial para fundo escuro, sem tagline (a oficial escura tem tagline ilegível no topo) | `site/public/marca/` |
| A estrategista aponta "botão roxo + Inter = cara de template" (C5.2/C5.3) | Voltage #4F46E5 e Inter + Geist são a identidade OFICIAL da Contera (mesmas das propostas); não trocar sem decisão do dono | skill contrato-e-proposta-contera, "Identidade visual" |
| Calculadora começa com 2 pessoas × 5 h × R$ 25 | Exemplo editável, rotulado na página; não é número de cliente nem promessa | `CALCULADORA.padrao` + teste 9b |
| A estrategista lê "R$ 8.420,00" como preço (C4.2) | São dados fictícios da tela ilustrativa do topo; o site não tem preço público (D-09) | scorecard 2026-12-22 |
| Commits no GitHub com `[CF-Pages-Skip]` e a prévia não mudou | De propósito: salva o trabalho sem publicar enquanto o dono não diz "pode publicar" (regra de 30/12) | Cloudflare Pages ignora builds com essa marca |
| `contato@contera.com.br` aparece no site mas não recebe | Domínio sem MX em 30/12; decisão do dono (D-13) | DNS público |
| Não existe `ct_v2_*.svg` | Os arquivos `ct_v2_*` da skill contera-dev são de outra marca ("Contabilize Tudo") — não usar | conferido em 2026-12-02 |

## 4. Mudanças aplicadas fora do repositório (painel, DNS)
| Data | O quê | Onde | Versão |
|---|---|---|---|
| 2026-12-22 | Projeto Pages `site-contera` criado pela API (build `node site/build.mjs`, saída `site/dist`, Node 20, prévias de outros ramos desligadas, variável `SITE_URL=https://site-contera.pages.dev/`) | Cloudflare Pages | commit da prévia |
| 2026-12-22 | Ao ligar o domínio oficial: REMOVER a variável `SITE_URL` (senão canonical e og:image continuam apontando para pages.dev) | Cloudflare Pages | D-07 |
