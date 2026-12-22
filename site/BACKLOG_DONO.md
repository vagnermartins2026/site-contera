# Backlog do dono — Site da Contera

> É a lista do que está esperando você. Responda pelo código, ex.: `D-01 5519...` ou `D-04 ok`.
> Nada aqui paralisa o que o Claude pode adiantar sozinho. **Nunca cole senha ou chave no chat.**

## O que está esperando você (por prioridade)
| Código | O quê | Por que depende de você | Se ficar parado | Ação recomendada | Passo a passo |
|---|---|---|---|---|---|
| D-01 | Número do WhatsApp comercial | Só você sabe qual número atende | Os botões abrem e-mail em vez do WhatsApp (converte menos) | Mandar o número que responde em horário comercial | Responda `D-01 55DDDNÚMERO` (ex.: `D-01 5519999999999`). Eu troco na config, testo e o botão passa a abrir o WhatsApp com mensagem pronta |
| D-02 | 2 a 4 cases reais | Nome e número só com autorização do cliente | A seção Cases mostra "Exemplo de layout" e o lançamento fica travado | Começar por 2 cases com número (R$, horas ou % economizados) | Para cada um: cliente (ou tipo de negócio, se não autorizar o nome) · segmento e cidade · o que travava antes · o que a Contera construiu · 1 número de resultado e o que ele mede · autorização escrita (e-mail serve) |
| D-03 | 1 a 3 depoimentos | Frase do cliente, com autorização | Seção "Quem usa" fica como exemplo; dá para remover se preferir | Pedir 1 frase curta a 2 clientes satisfeitos | Mande: frase · nome · cargo · empresa · "autorizado em <data>". Se preferir lançar sem, responda `D-03 remover` |
| D-12 | Prints de 1 sistema real com dados fictícios | Só você escolhe qual sistema mostrar e autoriza | O topo segue com tela ilustrativa (−3 pts na nota) | Mandar 2-3 prints (painel, venda, relatório) de um sistema com loja fictícia | Responda `D-12` com os prints ou o nome do sistema e eu gravo as telas na base de demonstração, nunca com dado de cliente |
| D-05 | Medição de visitas sem cookie | Liga no seu painel Cloudflare (ou me autoriza a ligar) | Não saberemos quantos visitam nem quantos clicam no botão | Ligar o Web Analytics da Cloudflare (sem cookie, sem aviso de consentimento) | No projeto do Pages → Métricas → Web Analytics → Ativar. Responda `D-05 ok`; eu atualizo a Política de Privacidade |
| D-06 | Revisar Termos e Privacidade | Texto jurídico precisa da sua decisão (e idealmente de advogado) | Páginas legais ficam com faixa "Rascunho" e o lançamento trava | Decidir os itens marcados e passar no advogado | Itens: nome do encarregado de dados (DPO) · prazo de guarda das conversas que não viram contrato (recomendo 12 meses) · provedor de e-mail · foro (Campinas/SP?) · autorização dos nomes de clientes. Responda `D-06` com as respostas |
| D-07 | Domínio contera.com.br na Cloudflare | Só o titular mexe no Registro.br | O site fica só no endereço `*.pages.dev` | Apontar o domínio quando a prévia estiver aprovada | 1) Cloudflare → Adicionar site → `contera.com.br` 2) copiar os 2 servidores DNS 3) Registro.br → Meus domínios → DNS → colar os 2 4) Responda `D-07 ok`; eu ligo `contera.com.br` e `www`, confiro o cadeado (HTTPS). **Atenção:** se o e-mail `contato@contera.com.br` já funciona, eu copio os registros de e-mail (MX) antes, para não parar |
| D-08 | "Pode lançar" | Liberar o Google é decisão sua | O site fica escondido do Google (de propósito) | Lançar só depois de D-01, D-02, D-06 e D-07 | Responda `D-08 pode lançar`. Eu ligo `indexar:true`, rodo o portão de lançamento, publico, cadastro no Search Console (você confirma o TXT do DNS) e envio o sitemap |

## Decisões menores (já assumi um padrão; diga se quer diferente)
| Código | Padrão assumido | Por quê |
|---|---|---|
| D-09 | Sem tabela de preços pública; o FAQ explica o modelo (implantação + mensalidade) | Sistema sob medida depende do escopo; preço solto afasta ou atrai o cliente errado |
| D-10 | Botão principal = "Pedir diagnóstico" (WhatsApp; e-mail até D-01) | É a conversa que vira proposta |
| D-11 | Dados da empresa no rodapé = Contabilize Campinas (operando sob a marca Contera) | Mesmos dados das propostas; troque quando a Contera tiver CNPJ próprio |

## O que eu faço com a sua frase (preparado, esperando o "sim")
| Pacote | O que muda no ar | Como provei e como desfaço | Frase para liberar |
|---|---|---|---|
| Lançamento | Google passa a ver o site | `node site/teste.mjs --lancamento` em "tudo certo"; desfaz voltando `indexar:false` e publicando | `D-08 pode lançar` |

## Plano até o lançamento
| Fase | O que o Claude faz | Começa quando |
|---|---|---|
| Prévia no ar | Confere no celular, roda a nota da estrategista de sites e corrige o que ela apontar | já liberado (prévia criada em 2026-12-22) |
| Conteúdo real | Troca os rascunhos por cases/depoimentos, testa e publica | D-01, D-02, D-03 |
| Legal | Aplica o texto revisado, zera as marcas [PREENCHER] e sobe a versão | D-06 |
| Domínio | Liga contera.com.br e www, confere HTTPS e e-mail | D-07 |
| Lançamento | Libera o Google, Search Console, sitemap, primeira medição | D-08 |

## Já decidido
| Data | Código | Decisão | O que foi feito com ela |
|---|---|---|---|
| 2026-12-02 | — | Construir direto no repositório (sem Lovable/v0) | Gerador estático em `site/` |
| 2026-12-02 | — | Tipo: fábrica de sistemas B2B, sem preço público | Estrutura de cases, método, serviços, compromissos e FAQ |
| 2026-12-02 | — | Ação principal: WhatsApp | Botões prontos; usam e-mail até o número chegar (D-01) |
| 2026-12-22 | D-04 | "Criar a prévia" | Projeto `site-contera` no Cloudflare Pages ligado ao GitHub (ramo `claude/eager-faraday-7dhm3v`), endereço https://site-contera.pages.dev |
| 2026-12-02 | — | Provas: cases com nome, cases sem nome e depoimentos | Moldes marcados como rascunho até os dados chegarem (D-02, D-03) |
