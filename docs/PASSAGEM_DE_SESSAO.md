# Passagem de sessão — Site da Contera

> A seção RETOMADA fica SEMPRE no topo, datada, escrita para um agente sem memória. Nada de senha, token ou chave aqui.

## RETOMADA — 2026-12-30 (adiantar o backlog sem publicar)

### Estado
- **No ar (prévia):** https://site-contera.pages.dev = commit `904352d` (22/12), nota 86,4 Forte, noindex. Conferido em 30/12: todas as páginas 200, 404 certo, cabeçalhos de segurança ok.
- **Pronto e NÃO publicado** (dono pediu em 30/12: "sem o meu ok, não publique"): comparativo (T-13) e medição sem cookie desligada (T-12).
  Os commits levam `[CF-Pages-Skip]` na mensagem: ficam salvos no GitHub e a Cloudflare NÃO publica.
- **Em andamento:** nada. Revisão independente: BLOQUEADO (id repetido) → corrigido → reconferência LIBERADO. Bateria completa: 327 conferências "tudo certo". Esperando "Pode publicar a prévia".
- **Achado:** contera.com.br sem MX → `contato@` não recebe (D-13).

### Como publicar quando o dono disser "Pode publicar a prévia"
- Disparar um deploy do ramo pela API do Pages (POST `/accounts/<conta>/pages/projects/site-contera/deployments` com `branch=claude/eager-faraday-7dhm3v`) ou fazer o próximo commit SEM a marca. Conferir no ar (páginas 200, `#comparativo`, CSP).
- Voltar atrás: "Rollback" no Pages para o deploy do `904352d`.

### Próximos passos (por prioridade)
1. FEITO: revisão, correção, bateria e commit com `[CF-Pages-Skip]`. Falta só a frase "Pode publicar a prévia".
2. Dono: D-13 (e-mail), D-02/D-03 (cases), D-12 (prints), D-05, D-06, D-07, D-08 — ver `site/BACKLOG_DONO.md`.
3. Nunca ligar `indexar:true` sem "D-08 pode lançar".

### Agendamentos desta conversa
- "Verificação das 05:15 – Site da Contera" (trig_017TxJ7BbH9BuPWutgVVXcEp), uma vez, 30/12/2026 05:15 Brasília, volta para esta conversa.

### Como acessar e publicar (sem senha)
- Repositório `site-contera` · build `node site/build.mjs` · saída `site/dist` · Pages `site-contera` (variável `SITE_URL` só na prévia; remover ao ligar o domínio).
- Credencial da Cloudflare vem pelo proxy da sessão; nada de chave em arquivo.

### Pedido para abrir a próxima sessão
"Leia o CLAUDE.md e a seção RETOMADA de docs/PASSAGEM_DE_SESSAO.md no ramo claude/eager-faraday-7dhm3v e continue de forma
autônoma, seguindo as ações recomendadas e o backlog. Só execute o que já está autorizado em "Já decidido"; produção e itens
novos continuam esperando a frase do dono."

---

## Histórico (passagens anteriores, da mais nova para a mais antiga)
- 2026-12-22: prévia criada no Pages, pacote de conteúdo e WhatsApp aplicados (nota 74,7 → 86,4).
- (primeira sessão)
