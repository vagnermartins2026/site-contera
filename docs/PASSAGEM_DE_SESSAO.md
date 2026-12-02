# Passagem de sessão — Site da Contera

> A seção RETOMADA fica SEMPRE no topo, datada, escrita para um agente sem memória. Nada de senha, token ou chave aqui.

## RETOMADA — 2026-12-02 (sessão de criação do site)

### Estado
- **No ar:** nada ainda (o projeto do Cloudflare Pages depende do dono — D-04).
- **Pronto e não aplicado:** site completo em `site/` no ramo `claude/eager-faraday-7dhm3v`; `node site/teste.mjs` em "tudo certo"
  (4 páginas × 10 larguras sem rolagem lateral, sem erro no console).
- **Em andamento:** nada.
- **Não verificado:** velocidade e HTTPS no ar e a nota da `estrategista-de-sites` (só dá na prévia publicada — depois do D-04).

### Ramos e commits
| Trabalho | Ramo | Situação |
|---|---|---|
| Criação do site | `claude/eager-faraday-7dhm3v` | pronto, esperando D-04 para a prévia |

### Próximos passos (por prioridade)
1. Quando o dono responder D-01 (WhatsApp): preencher `CONTATO.whatsapp`, rodar o teste, commit.
2. Quando D-04 (prévia no ar): conferir no celular, rodar a estrategista de sites (`nasce-certo.md` §10) e corrigir a Onda 1.
3. D-02/D-03: trocar os rascunhos de cases e depoimentos pelos dados reais (com autorização).
4. D-06: aplicar textos legais revisados, zerar marcas, `legaisRevisados: true`.
5. D-07 → D-08: domínio e lançamento — NUNCA ligar `indexar:true` sem a frase "pode lançar".

### Decisões que dependem do dono
Ver `site/BACKLOG_DONO.md` (D-01 a D-11, com ação recomendada e passo a passo).

### Como acessar e publicar (sem senha)
- Repositório `site-contera` · build `node site/build.mjs` · saída `site/dist` · hospedagem Cloudflare Pages (ligada pelo dono).
- `wrangler pages deploy` manual não funciona em sessão na nuvem; a publicação é por push no GitHub.
- Lembretes agendados a recriar: nenhum.

### Pedido para abrir a próxima sessão
"Leia o CLAUDE.md e a seção RETOMADA de docs/PASSAGEM_DE_SESSAO.md no ramo claude/eager-faraday-7dhm3v e continue de forma
autônoma, seguindo as ações recomendadas e o backlog. Só execute o que já está autorizado em "Já decidido"; produção e itens
novos continuam esperando a frase do dono."

---

## Histórico (passagens anteriores, da mais nova para a mais antiga)
- (primeira sessão)
