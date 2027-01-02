# Modelo para pedir case e depoimento ao cliente (D-02 / D-03)

> Copie, troque o que está entre < >, e mande você mesmo pelo seu WhatsApp ou e-mail. O Claude não envia mensagem a
> cliente. Guarde o print da resposta: ele é a autorização escrita que o projeto exige.

## Mensagem (WhatsApp ou e-mail)

Oi, <nome>! Tudo bem?

Estamos montando o site da Contera e queria mostrar o trabalho que fizemos com a <empresa>. Posso contar com você?
São só 4 respostas rápidas:

1. Como era antes do sistema? (ex.: "vendas no caderno, estoque que não batia")
2. O que mudou no dia a dia depois?
3. Tem algum número que mostre isso? (ex.: horas a menos por semana, erros que sumiram, tempo para fechar o caixa).
   Se não tiver, tudo bem, é só dizer "sem número".
4. Uma frase sua sobre a Contera, do seu jeito, para aparecer no site (opcional).

E, por último, me diga qual destas opções você autoriza:
- (A) Pode usar o nome da empresa, o meu nome e o meu cargo.
- (B) Pode usar, mas sem o nome da empresa (só o tipo de negócio e a cidade).
- (C) Prefiro não aparecer.

Obrigado! 🙏

## Depois que o cliente responder

Mande para o Claude assim (pode colar a resposta do cliente):

```
CASE
Cliente: <nome da empresa, se autorizou A; se B, só o tipo de negócio>
Segmento e cidade: <ex.: Varejo de moda · Campinas/SP>
Antes: <resposta 1>
O que fizemos: <módulos entregues>
Resultado com número: <resposta 3, ou "sem número">
Depoimento: <resposta 4, ou "sem depoimento">
Nome e cargo de quem falou: <só se autorizou A>
Autorização: <A, B ou C> em <data> — print guardado
```
