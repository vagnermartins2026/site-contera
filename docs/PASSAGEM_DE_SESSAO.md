# Passagem de sessão — Site da Contera

> A seção RETOMADA fica SEMPRE no topo, datada, escrita para um agente sem memória. Nada de senha, token ou chave aqui.

## RETOMADA — 2026-12-22 (prévia no Cloudflare Pages)

### Estado
- **No ar:** prévia em https://site-contera.pages.dev (projeto Pages `site-contera`, publica a cada push no ramo `claude/eager-faraday-7dhm3v`; noindex).
- **Pronto e não aplicado:** site completo em `site/` no ramo `claude/eager-faraday-7dhm3v`; `node site/teste.mjs` em "tudo certo"
  (4 páginas × 10 larguras sem rolagem lateral, sem erro no console).
- **Em andamento:** nada.
- **Não verificado:** velocidade e HTTPS no ar e a nota da `estrategista-de-sites` (rodar na prévia publicada).

### Ramos e commits
| Trabalho | Ramo | Situação |
|---|---|---|
| Criação do site + prévia | `claude/eager-faraday-7dhm3v` | no ar como prévia |

### Próximos passos (por prioridade)
1. Quando o dono responder D-01 (WhatsApp): preencher `CONTATO.whatsapp`, rodar o teste, commit.
2. Estrategista rodada: 74,7 (zero bloqueios). Próximo: pacote de conteúdo proposto ao dono (H1 com ganho, subtítulo concreto, bloco de dores + calculadora do custo da planilha) — aplicar SÓ com o "aprovado". Ver `docs/SITE_SEO_E_MEDICAO.md`.
3. D-02/D-03: trocar os rascunhos de cases e depoimentos pelos dados reais (com autorização).
4. D-06: aplicar textos legais revisados, zerar marcas, `legaisRevisados: true`.
5. D-07 → D-08: domínio e lançamento — NUNCA ligar `indexar:true` sem a frase "pode lançar".

### Decisões que dependem do dono
Ver `site/BACKLOG_DONO.md` (D-01 a D-11, com ação recomendada e passo a passo).

### Como acessar e publicar (sem senha)
- Repositório `site-contera` · build `node site/build.mjs` · saída `site/dist` · Cloudflare Pages `site-contera` (variável `SITE_URL` só na prévia; remover ao ligar o domínio).
- `wrangler pages deploy` manual não funciona em sessão na nuvem; a publicação é por push no GitHub.
- Lembretes agendados a recriar: nenhum.

### Pedido para abrir a próxima sessão
"Leia o CLAUDE.md e a seção RETOMADA de docs/PASSAGEM_DE_SESSAO.md no ramo claude/eager-faraday-7dhm3v e continue de forma
autônoma, seguindo as ações recomendadas e o backlog. Só execute o que já está autorizado em "Já decidido"; produção e itens
novos continuam esperando a frase do dono."

---

## Histórico (passagens anteriores, da mais nova para a mais antiga)
- (primeira sessão)
