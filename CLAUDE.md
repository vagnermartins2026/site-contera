# CLAUDE.md — Site da Contera

## Idioma e dono
- Sempre português do Brasil, simples. O dono é leigo: sem jargão solto; termo técnico ganha meia frase.
- Toda resposta longa abre ou fecha com o quadro **feito / em execução / pendente** e separa: o que o Claude
  adianta sozinho · o que faz com a frase do dono · o que depende do dono (código D-nn, passo a passo em
  `site/BACKLOG_DONO.md`).
- Toda pergunta, aviso ou sugestão traz a **ação recomendada**.

## Regras do projeto (valem sempre)
- Fonte única: todo texto, contato, cor e caso sai de `site/marca.config.mjs`. Nada digitado direto em página.
- Antes de qualquer commit: `node site/teste.mjs` precisa terminar em "tudo certo". Lançar exige
  `node site/teste.mjs --lancamento`.
- Prova só real: case e depoimento só com dado real e autorização escrita; o que não é real fica `rascunho: true`.
- Frases proibidas (regra do dono): percentual de disponibilidade, "uptime", "fora do ar", "indisponível"; e a
  identidade antiga ("Sistemas que sustentam o crescimento", "Tech House"). O teste barra.
- Logo: só os arquivos oficiais em `site/public/marca/` — nunca recriar a logo com texto.
- Prévia fica fora do Google (`CHAVES.indexar: false`) até a frase do dono "pode lançar" (D-08).
- Publicar no domínio, ligar o Google e ligar medição de terceiros: só com a frase do dono.
- Nunca pedir nem escrever senha, token ou chave — nem no chat, nem em arquivo, nem em commit.
- Como chega ao ar: push no ramo de produção → Cloudflare Pages roda `node site/build.mjs` e publica `site/dist`.
- Antes de mexer: ler `docs/NAO_DESFACA.md`, o topo do backlog e a RETOMADA de `docs/PASSAGEM_DE_SESSAO.md`.

## Sub-agentes e modelos
- Siga a skill `politica-subagentes`: melhor modelo para código, segurança, revisão e juiz; modelo simples só
  para leitura e busca; modelo mais caro só com aprovação prévia do dono.

## Regra permanente — sessão grande
Quando a conversa ficar grande (muitas tarefas e relatórios acumulados, ou depois de um resumo automático do
contexto), faça sozinho, sem esperar pedido:
1. Termine ou pause com segurança o que estiver em andamento. Nada de produção pela metade.
2. Salve tudo no GitHub (commit e push no ramo de trabalho).
3. Atualize `docs/PASSAGEM_DE_SESSAO.md` com a seção **RETOMADA** no topo: estado (no ar / pronto e não
   aplicado / em andamento); ramos e commits; próximos passos por prioridade; decisões do dono com ação
   recomendada; como acessar e publicar (sem senha nem chave). Atualize os backlogs.
4. Avise o dono: "a sessão ficou grande; abri uma nova e continuo por lá".
5. Abra a sessão nova (mesmo ambiente e repositório) com o pedido: "Leia o CLAUDE.md e a seção RETOMADA de
   docs/PASSAGEM_DE_SESSAO.md no ramo <ramo> e continue de forma autônoma, seguindo as ações recomendadas e o
   backlog. Só execute o que já está autorizado em "Já decidido"; produção e itens novos continuam esperando a frase do dono."
6. Recrie os lembretes agendados na sessão nova e pare a antiga: **nunca duas sessões no mesmo ramo ou banco**.

**Limite de fila:** o sistema não passa de 8 sessões encadeadas. Na 7ª ou 8ª, ou se a abertura da sessão ou o
lembrete forem recusados, não insistir: salvar, escrever a RETOMADA e mandar ao dono o texto pronto para colar
numa sessão aberta à mão (a fila recomeça do zero).

## Economia o tempo todo
- 1 ou 2 agentes por vez, só em trabalhos independentes.
- Bateria completa de testes uma vez por tarefa, antes de publicar; nas correções, só o que mudou.
- Pedidos e respostas curtos; script antes de modelo. Ordem de custo: GitHub > CLI > builder.
- O que NÃO muda: provas, revisão independente, testes e as regras acima.
