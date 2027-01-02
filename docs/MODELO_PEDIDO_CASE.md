# Modelo para pedir case e depoimento ao cliente (D-02 / D-03)

> Você manda, pelo seu WhatsApp ou e-mail (o Claude não envia mensagem a cliente). São **2 etapas**: primeiro as
> respostas, depois a autorização do **texto final**. Fale com quem pode responder pela empresa (sócio ou administrador).

## Etapa 1 — pedir as informações

Oi, <nome>! Tudo bem?

Estamos montando o site da Contera e queria mostrar o trabalho que fizemos com a <empresa>. Posso contar com você?
São 4 respostas rápidas:

1. Como era antes do sistema? (ex.: "vendas no caderno, estoque que não batia")
2. O que mudou no dia a dia depois?
3. Tem algum número que mostre isso? (ex.: horas a menos por semana, tempo para fechar o caixa). Se não tiver, tudo bem:
   é só dizer "sem número".
4. Uma frase sua sobre a Contera, do seu jeito (opcional).

Você prefere aparecer com o nome da empresa, o seu nome e cargo, ou só com o tipo de negócio e a cidade? Se preferir
não aparecer, sem problema nenhum.

## Etapa 2 — autorizar o texto final (depois que o Claude montar o case)

Oi, <nome>! Ficou assim o texto para o site:

<colar aqui o texto final do case, do jeito que vai aparecer>

Se estiver tudo certo, me responde com esta frase:

"Sou <cargo> da <empresa> e autorizo a Contera a publicar exatamente este texto no site dela, podendo pedir a retirada
a qualquer momento. — <nome>"

## Regras para a prova valer
- Se a resposta for "prefiro não aparecer", não montamos o case.
- Guarde a conversa inteira **exportada** (WhatsApp: ⋮ → Mais → Exportar conversa) ou o e-mail — não só um print.
- O número do resultado vira propaganda: guarde o que comprova (relatório, antes × depois) ou o site publica como
  "segundo o cliente".
- O case aparece só no site. Para usar em redes sociais, peça de novo.

## Depois da etapa 1, mande para o Claude assim

```
CASE
Cliente: <nome da empresa, se autorizou; senão, só o tipo de negócio>
Segmento e cidade: <ex.: Varejo de moda · Campinas/SP>
Antes: <resposta 1>
O que fizemos: <módulos entregues>
Resultado com número: <resposta 3, ou "sem número">; comprovante: <sim / "segundo o cliente">
Depoimento: <resposta 4, ou "sem depoimento">
Nome e cargo de quem falou: <só se autorizou aparecer>
```
Eu devolvo o texto final para a etapa 2. Só publico depois da autorização com a frase acima.
