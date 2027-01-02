# Proposta para os textos legais (D-06)

> Para o dono responder `D-06 aprovo` (ou mudar o item que quiser). Idealmente, passe antes no advogado: isto é uma
> proposta técnica, não parecer jurídico. Depois do "aprovo", eu preencho `LEGAL` em `site/marca.config.mjs`, ligo
> `legaisRevisados: true`, rodo o portão e peço a publicação. O teste 9e já prova que nenhuma marca sobra.

| Item (campo em `LEGAL`) | Onde aparece | Recomendação | Por quê |
|---|---|---|---|
| Data da versão (`data`) | Topo dos Termos e da Privacidade | O dia em que você aprovar | A página mostra "versão 1.0 · data"; mudanças futuras sobem a versão |
| Encarregado de dados (`encarregado`) | Privacidade, item 2 | O nome do sócio responsável (você) | Empresa pequena costuma indicar o próprio sócio. A ANPD dispensa o agente de pequeno porte de indicar encarregado, mas exige um canal de contato e a dispensa não vale para tratamento de alto risco; como o grupo é contábil, **confirme com o advogado** se a dispensa se aplica. Indicar o nome resolve nos dois casos |
| Guarda das conversas sem contrato (`guardaMeses`) | Privacidade, item 5 | 12 meses depois do último contato | Dá tempo de retomar uma proposta sem guardar dado para sempre (princípio da necessidade da LGPD). O texto diz que, se virar contrato, valem o contrato e os prazos legais |
| Provedor de e-mail (`provedorEmail`) | Privacidade, item 6 | "Cloudflare (encaminhamento) e Google (Gmail)" se o D-13 for o encaminhamento para o seu Gmail | A lista de fornecedores precisa ser a real. Se usar outro e-mail, troco pelo provedor dele |
| Foro (`foro`) | Termos, item 7 | "Campinas/SP" | É a sede. O texto já ressalva o Código de Defesa do Consumidor (o consumidor pode usar o próprio domicílio) |
| Nomes de clientes (`marcasClientes`) | Termos, item 4 | Ligar só quando todo nome de cliente nos cases tiver autorização escrita (case sem nome também conta como ok) | Regra do projeto: prova só real e autorizada. Enquanto houver case com nome sem autorização, fica desligado |

**Como responder:** `D-06 aprovo, encarregado: <nome>` (o resto segue a recomendação). Para mudar algo:
`D-06 aprovo, guarda: 6 meses, foro: <cidade>`.
