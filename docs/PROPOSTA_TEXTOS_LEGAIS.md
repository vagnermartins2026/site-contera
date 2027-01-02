# Proposta para os textos legais (D-06)

> Para o dono responder `D-06 aprovo` (ou mudar o item que quiser). Idealmente, passe antes no advogado: isto é uma
> proposta técnica, não parecer jurídico. Depois do "aprovo", eu preencho `LEGAL` em `site/marca.config.mjs`, ligo
> `legaisRevisados: true`, rodo o portão e peço a publicação. O teste 9e já prova que nenhuma marca sobra.

| Item (campo em `LEGAL`) | Onde aparece | Recomendação | Por quê |
|---|---|---|---|
| Data da versão (`data`) | Topo dos Termos e da Privacidade | O dia em que você aprovar | A página mostra "versão 1.0 · data"; mudanças futuras sobem a versão |
| Encarregado de dados (`encarregado`) | Privacidade, item 2 | O nome do sócio responsável (você), indicado por documento escrito, datado e assinado | A Resolução CD/ANPD nº 2/2022 dispensa o agente de pequeno porte de indicar encarregado (mas exige canal de contato). A dispensa **não vale** para quem tem receita acima do limite da LC 123 (R$ 4,8 milhões) **ou pertence a grupo econômico cuja receita somada passa disso** — ponto principal para uma empresa do Grupo Contabilize — nem para tratamento de alto risco (larga escala ou grande impacto + critério específico, como dado de saúde ou de criança, comum em folha e eSocial). Indicar o nome resolve em qualquer caso. A Resolução CD/ANPD nº 18/2024 pede a indicação por ato formal; sócio pode ser encarregado, cuidando de conflito de interesse. **Confirme com o advogado** |
| Guarda das conversas sem contrato (`guardaMeses`) | Privacidade, item 5 | 12 meses depois do último contato | Dá tempo de retomar uma proposta sem guardar dado para sempre (princípio da necessidade da LGPD). O texto diz "eliminadas, salvo quando a lei exigir guardar ou para defesa de direitos" (art. 16). **Compromisso de operação:** você precisa de uma rotina para apagar de fato as conversas antigas do WhatsApp e do e-mail |
| Provedor de e-mail (`provedorEmail`) | Privacidade, item 6 | "Cloudflare (encaminhamento) e Google (Gmail)" se o D-13 for o encaminhamento para o seu Gmail | A lista de fornecedores precisa ser a real. Se usar outro e-mail, troco pelo provedor dele |
| Foro (`foro`) | Termos, item 7 | "Campinas/SP" | É a sede. O texto já ressalva o Código de Defesa do Consumidor (o consumidor pode usar o próprio domicílio) |
| Nomes de clientes (`marcasClientes`) | Termos, item 4 | Ligar só quando todo nome de cliente nos cases tiver autorização escrita (case sem nome também conta como ok) | Regra do projeto: prova só real e autorizada. Enquanto houver case com nome sem autorização, fica desligado |

**Ordem:** o D-13 (e-mail funcionando) vem antes ou junto do D-06, porque a Privacidade indica `contato@contera.com.br` como canal do encarregado e dos pedidos de dados.

## Pontos para o advogado olhar (textos que já existem na Privacidade)
1. **Transferência internacional (item 6):** Cloudflare, Google e Meta guardam dados fora do Brasil; avaliar se cabe citar (LGPD art. 33; Resolução CD/ANPD nº 19/2024).
2. **Base legal (item 4):** no contato entre empresas, quem escreve nem sempre é parte do contrato; sugestão: "art. 7º, V, ou legítimo interesse (art. 7º, IX) quando você fala em nome de uma empresa".
3. **Item 7 fala em "revogar consentimento",** mas a base indicada não é consentimento; ajustar a frase.
4. **O que já está certo:** foro em Campinas/SP com ressalva do CDC; guarda de 12 meses é defensável.

**Como responder:** `D-06 aprovo, encarregado: <nome>` (o resto segue a recomendação). Para mudar algo:
`D-06 aprovo, guarda: 6 meses, foro: <cidade>`.
