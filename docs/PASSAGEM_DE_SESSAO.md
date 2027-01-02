# Passagem de sessão — Site da Contera

> A seção RETOMADA fica SEMPRE no topo, datada, escrita para um agente sem memória. Nada de senha, token ou chave aqui.

## RETOMADA — 2026-12-30 (adiantar o backlog sem publicar)

### Estado
- **No ar (prévia):** https://site-contera.pages.dev = commit `299b604` (publicado em 02/01/2027 com "Pode"; anterior `8cb6fb3`), noindex. Conferido no ar: 8 endereços certos (404 onde deve), comparativo, ids únicos, 7 links de WhatsApp, calculadora R$ 5.265,00 a 360 e 1280 px, sem rolagem lateral, 0 erro no console, CSP sem medição, robots Disallow.
- **Regra de 30/12:** publicar só com a frase do dono. Commits de trabalho levam `[CF-Pages-Skip]` (salvos no GitHub, Cloudflare não publica).
- **Em andamento:** nada. Revisão independente: BLOQUEADO (id repetido) → corrigido → reconferência LIBERADO. Bateria completa: 327 conferências "tudo certo". Publicado em 30/12.
- **Achado:** contera.com.br sem MX → `contato@` não recebe (D-13).

### Adiantado em 02/01/2027 (PUBLICADO na prévia com "Pode": deploy `299b604`)
- T-15 textos legais em `LEGAL` (vazio = página idêntica à atual; conferido byte a byte) + proposta `docs/PROPOSTA_TEXTOS_LEGAIS.md`.
- T-16 modelo de pedido de case `docs/MODELO_PEDIDO_CASE.md`.
- T-17 og.png novo (logo oficial + frase). Bateria completa: 334 conferências "tudo certo"; revisão independente LIBERADO COM RESSALVAS → corrigido → reconferência LIBERADO. Publicado e conferido no ar (og.png nova servida, 0 erro, sem rolagem lateral).

### D-13 (e-mail) — onde parou em 02/01
- POST /zones recusado: a credencial não tem `zone.create`. O dono adiciona o domínio no painel (passo em BACKLOG_DONO D-13). Depois: criar regra do Email Routing contato@ → e-mail do dono (ele confirma o link de verificação) e conferir MX/SPF.

### Como publicar quando o dono disser "Pode publicar a prévia"
- Disparar um deploy do ramo pela API do Pages (POST `/accounts/<conta>/pages/projects/site-contera/deployments` com `branch=claude/eager-faraday-7dhm3v`) ou fazer o próximo commit SEM a marca. Conferir no ar (páginas 200, `#comparativo`, CSP).
- Voltar atrás: "Rollback" no Pages para o deploy do `904352d`.

### Próximos passos (por prioridade)
1. FEITO e publicado (deploy 8cb6fb3). Voltar: Rollback no Pages para `904352d`.
2. Dono: D-13 (e-mail), D-02/D-03 (cases), D-12 (prints), D-05, D-06, D-07, D-08 — ver `site/BACKLOG_DONO.md`.
3. Nunca ligar `indexar:true` sem "D-08 pode lançar".

### Agendamentos desta conversa
- Nenhum. A "Verificação das 05:15" foi CANCELADA pelo dono em 30/12 (não recriar).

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
