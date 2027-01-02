# Backlog técnico — Site da Contera

> Fila única. ID estável (T-nn), nunca reaproveitado. Status: aberto · em andamento · feito · bloqueado (D-nn).

| ID | O quê | Status | Depende de | Observação |
|---|---|---|---|---|
| T-01 | Gerador estático, config única, portão de testes, páginas legais (rascunho), 404, SEO, `_headers` | feito | — | 2026-12-02 |
| T-02 | Preencher WhatsApp e conferir link `wa.me` | feito | — | 2026-12-22 |
| T-03 | Prévia no ar + nota da `estrategista-de-sites` (zero bloqueio, ≥ 75) | feito | — | 2026-12-22: 86,4 Forte, zero bloqueios |
| T-04 | Trocar rascunhos de cases e depoimentos por dados reais | bloqueado | D-02, D-03 | autorização escrita |
| T-05 | Medição sem cookie (Cloudflare Web Analytics) + atualizar Privacidade | bloqueado | D-05 | código pronto e desligado (T-12); falta ligar no painel e virar `medicao: true` |
| T-06 | Aplicar textos legais revisados; `legaisRevisados: true` | bloqueado | D-06 | sobe a versão |
| T-07 | Domínio `contera.com.br` + `www` (redireciona) + preservar MX do e-mail + remover `SITE_URL` do Pages | bloqueado | D-07 | conferir HTTPS |
| T-08 | Lançamento: `indexar:true`, portão `--lancamento`, Search Console, sitemap | bloqueado | D-08 | |
| T-11 | Pacote de conteúdo: H1 com ganho, subtítulo concreto, bloco de dores e calculadora do custo da planilha (conta testada) | feito | — | 2026-12-22, aprovado pelo dono |
| T-09 | Vídeo curto do produto (telas fictícias) no hero ou seção própria | bloqueado | D-12 + crédito | precisa das telas reais (D-12) e gasta créditos de narração/vídeo: só com ok |
| T-10 | Páginas por serviço (ERP, CRM, PDV…) para busca orgânica | esperar | lançamento + 4 semanas de Search Console | escolher pelas buscas reais; antes disso seria chute |
| T-12 | Medição sem cookie pronta e DESLIGADA: chave `medicao`, CSP libera só os 2 endereços da Cloudflare quando ligada, Privacidade muda junto | feito (no ar na prévia, desligado) | — | 2026-12-30; teste 9c + sabotagem; deploy 8cb6fb3 |
| T-13 | Comparativo honesto "Planilha × sistema pronto × sob medida" (C10.2) | feito (no ar na prévia) | — | 2026-12-30; teste 9d; deploy 8cb6fb3 |
| T-15 | Textos legais prontos para aprovar: 6 decisões num lugar só (`LEGAL`), proposta com recomendação, teste 9e (preenchido = zero marca) e lançamento exige as 6 | feito (não publicado; página igual à de hoje) | D-06 para preencher | 2027-01-02; `docs/PROPOSTA_TEXTOS_LEGAIS.md` |
| T-16 | Modelo de mensagem para o dono pedir case + autorização ao cliente | feito | — | 2027-01-02; `docs/MODELO_PEDIDO_CASE.md` (o dono envia; o Claude não manda mensagem a cliente) |
| T-17 | Imagem de compartilhamento (WhatsApp) com logo oficial + frase da marca, dentro do recorte quadrado | feito (não publicado) | "pode publicar" | 2027-01-02; 43 KB, 1200×630 |
| T-14 | E-mail `contato@contera.com.br` não recebe: o domínio não tem registro MX | bloqueado | D-13 | conferido em 2026-12-30 (DNS público, só leitura) |

## Separação de 2026-12-30 (conferida no código e no ar)
| Item | Classe | Prova ou motivo |
|---|---|---|
| T-01, T-02, T-03, T-11 | já feito | portão 327 conferências "tudo certo"; prévia 200 em todas as páginas; nota 86,4 |
| T-12, T-13 | feito e publicado na prévia | "Pode publicar a prévia" (30/12) → deploy `8cb6fb3` conferido no ar |
| T-04 | depende do dono | D-02/D-03: dado real + autorização escrita |
| T-05 | depende do dono | D-05 (código já pronto) |
| T-06 | depende do dono (e de advogado) | D-06 |
| T-07 | depende do dono | D-07 (só o titular mexe no Registro.br) |
| T-08 | esperar condição | D-08 depois de D-02, D-06, D-07 e D-13 |
| T-09 | depende do dono + gasta crédito | D-12 |
| T-10 | esperar data | lançamento + dados de busca |
| T-14 | depende do dono | D-13 |
| "1 imagem superdimensionada" (scan) | não vale a pena | é a logo em SVG (vetor): não pesa mais por ser maior |
| Banco de dados | não se aplica | o site é estático; não há banco nem rotina automática; backup = histórico do Git |
