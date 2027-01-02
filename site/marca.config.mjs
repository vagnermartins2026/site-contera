// marca.config.mjs — FONTE ÚNICA do site da Contera.
// Nenhum nome, contato, texto de compromisso ou caso é digitado nas páginas: tudo sai daqui.
//
// ORIGEM DE CADA DADO (ninguém inventa número):
// - MARCA, EMPRESA, cores, tagline, fontes ........ skill contrato-e-proposta-contera (SKILL.md, "Identidade visual" e
//                                                   "Dados da Contera"), conferido em 2026-12-02.
// - QUEM_SOMOS, COMPROMISSOS, SUPORTE, COMERCIAL .. textos padrão das propostas (gerar_proposta_contera.py), os mesmos
//                                                   que o cliente recebe por escrito. Mudou lá → mude aqui.
// - CASES, DEPOIMENTOS ............................. SÓ com dado real e autorização escrita (backlog D-02 e D-03).
//                                                   Item com `rascunho: true` aparece na prévia com etiqueta e TRAVA o
//                                                   lançamento (teste.mjs --lancamento).
// - CONTATO.whatsapp ............................... backlog D-01 (vazio = botões abrem e-mail).

export const CHAVES = {
  indexar: false, // prévia escondida do Google em 3 camadas (meta, X-Robots-Tag, robots.txt). Lançar = D-08.
  legaisRevisados: false, // Termos/Privacidade ainda são rascunho com marcas [PREENCHER] (D-06).
  medicao: false, // D-05: medição de visitas SEM cookie (Cloudflare Web Analytics, injetada pelo Pages). Liga só com "D-05 ok".
};

// Decisões dos textos legais (D-06). null = ainda não decidido → a página mostra a marca [PREENCHER]/[DECIDIR]/[CONFIRMAR]
// e o lançamento fica travado. Recomendação de cada item: docs/PROPOSTA_TEXTOS_LEGAIS.md.
export const LEGAL = {
  data: null, // ex.: "05/01/2027" — data da versão aprovada
  encarregado: null, // nome da pessoa encarregada de dados (DPO)
  guardaMeses: null, // meses de guarda das conversas que não viram contrato (número)
  provedorEmail: null, // quem entrega o e-mail, ex.: "Cloudflare (encaminhamento) e Google (Gmail)"
  foro: null, // ex.: "Campinas/SP"
  marcasClientes: null, // true quando todo nome de cliente nos cases tiver autorização escrita (sem nenhum cliente nomeado também é true)
};

export const MARCA = {
  nome: "Contera",
  grupo: "Grupo Contabilize",
  tagline: "Sistemas sob medida para o seu negócio.",
  frase: "Sua operação não precisa se adaptar ao sistema. O sistema se adapta à sua operação.",
  site: "https://contera.com.br/", // domínio oficial (com barra no fim). Prévia usa o endereço do Cloudflare Pages.
  descricao:
    "Sistemas sob medida (gestão, CRM, BI, PDV, e-commerce e sites) feitos a partir do processo real da sua empresa, por quem nasceu num escritório contábil.",
  titulo: "Contera — Sistemas sob medida para a sua empresa",
};

export const EMPRESA = {
  razaoSocial: "Contabilize Campinas — Contabilidade Digital Ltda",
  observacao: "operando sob a marca Contera",
  cnpj: "62.985.947/0001-56",
  endereco: "Rua Tiradentes, 182 — Campinas/SP — CEP 13023-191",
  cidade: "Campinas",
  uf: "SP",
  email: "contato@contera.com.br",
};

export const CONTATO = {
  whatsapp: "5519982147840", // D-01 (2026-12-22): número comercial informado pelo dono. Vazio = botões abrem e-mail.
  mensagem: "Olá! Vim pelo site da Contera e quero um diagnóstico para um sistema sob medida. Minha empresa: ",
  horario: "dias úteis, em horário comercial",
};

export const CORES = {
  // Paleta oficial. Contraste medido pelo teste.mjs (texto pequeno ≥ 4,5:1).
  obsidian: "#0A0E1A", // fundo escuro e texto
  voltage: "#4F46E5", // accent único
  voltageClaro: "#A5B4FC", // accent para texto pequeno sobre obsidian (voltage puro fica abaixo de 4,5:1 no escuro)
  carbon: "#1E293B", // cartões no escuro
  mist: "#94A3B8", // texto secundário no escuro
  ardosia: "#475569", // texto secundário no claro (mist no claro reprova contraste)
  frost: "#F8FAFC", // fundo claro
  branco: "#FFFFFF",
};

export const HERO = {
  h1: "Sistemas sob medida que tiram a sua empresa da planilha e põem tudo num lugar só.",
  sub: "Gestão, CRM, BI, PDV e e-commerce desenhados a partir do seu processo real, por quem nasceu dentro de um escritório contábil. Diagnóstico sem custo, implantação parcelada sem juros e mensalidade só a partir da virada.",
  provas: ["Proposta por escrito", "Seus dados exportáveis em planilha", "Encerra com 30 dias, sem multa"],
};

// Dores reais de quem ainda opera na planilha — sem número inventado (o número vem da calculadora, com os dados do visitante).
export const DORES = {
  titulo: "O que a planilha está custando para a sua empresa.",
  itens: [
    { titulo: "A mesma informação digitada duas ou três vezes.", texto: "Venda no caderno, na planilha e no extrato do banco. Cada repetição é tempo da equipe e uma chance a mais de erro." },
    { titulo: "O número que não fecha.", texto: "Estoque, caixa e vendas que não batem no fim do mês, e ninguém sabe dizer onde a diferença começou." },
    { titulo: "Tudo depende de uma pessoa.", texto: "Quando quem entende a planilha falta ou sai da empresa, a operação trava junto." },
  ],
};

// Calculadora: valores INICIAIS são só um exemplo editável (rotulado na página). A conta está em src/calculadora.js.
export const CALCULADORA = {
  titulo: "Quanto custa o tempo gasto em planilha",
  padrao: { pessoas: 2, horasSemana: 5, custoHoraCentavos: 2500 },
  nota: "A conta usa só os números que você digitar e mostra o custo do tempo, não uma promessa de economia. Os valores iniciais são um exemplo.",
};

// Comparativo honesto (C10.2 da estrategista): mostra também o que a planilha e o sistema pronto têm de bom.
// Sobre "sistema pronto" só frases gerais ("em geral", "depende"), nunca afirmação sobre uma empresa específica.
export const COMPARATIVO = {
  titulo: "Planilha, sistema pronto ou sob medida: o que muda na prática.",
  colunas: ["Planilha", "Sistema pronto", "Sob medida Contera"],
  linhas: [
    { item: "Jeito de trabalhar", valores: ["Cada pessoa faz do seu jeito", "Em geral, a empresa se adapta ao sistema", "Desenhado a partir do seu processo real"] },
    { item: "Informação num lugar só", valores: ["Arquivos espalhados e digitados de novo", "Sim, no que o sistema já prevê", "Sim, incluindo o que é só da sua operação"] },
    { item: "Pequenos ajustes", valores: ["Alguém da equipe refaz à mão", "Depende do que a fornecedora oferece", "No que já existe, incluídos na mensalidade"] },
    { item: "Seus dados", valores: ["Ficam com você; controlar quem vê e quem mudou é difícil", "Depende do contrato de cada fornecedora", "Exportáveis em planilha; entregues se encerrar"] },
    { item: "Investimento inicial", valores: ["Quase nenhum; o custo é o tempo da equipe", "Em geral, baixo: assinatura mensal", "Implantação (pode ser parcelada sem juros) e mensalidade só a partir da virada"] },
    { item: "Para começar", valores: ["Na hora", "Em geral, em poucos dias", "Prazo estimado escrito na proposta"] },
  ],
  nota: "Cada opção serve a um momento da empresa. O diagnóstico sem custo serve para descobrir qual é o seu.",
};

export const QUEM_SOMOS =
  "A Contera é a área de tecnologia do Grupo Contabilize, em Campinas. Construímos sistemas sob medida (gestão, CRM, BI estratégico, PDV, e-commerce e sites) a partir do processo real de cada empresa. Por nascermos dentro de um escritório contábil, entendemos de gestão, fiscal e números antes de escrever a primeira linha de código, e seguimos por perto depois da entrega.";

export const SERVICOS = [
  {
    id: "gestao",
    nome: "Gestão (ERP)",
    resumo: "Cadastros, compras, vendas, estoque e financeiro no mesmo lugar, com as regras da sua operação.",
    entregas: ["Fluxos desenhados a partir do seu processo", "Perfis de acesso por função", "Relatórios do dia a dia"],
    estrela: true,
  },
  {
    id: "crm",
    nome: "CRM",
    resumo: "Clientes, oportunidades e follow-ups organizados, para ninguém da equipe esquecer um retorno.",
    entregas: ["Funil com as etapas da sua venda", "Histórico de cada cliente", "Tarefas e lembretes"],
  },
  {
    id: "bi",
    nome: "BI estratégico",
    resumo: "Os números que importam para decidir, lidos de onde eles já estão, em painéis simples.",
    entregas: ["Indicadores definidos com você", "Visão por período e unidade", "Exportação em planilha"],
  },
  {
    id: "pdv",
    nome: "PDV",
    resumo: "Frente de caixa para o balcão, ligada ao estoque e ao financeiro do seu sistema.",
    entregas: ["Venda rápida no balcão", "Fechamento de caixa", "Estoque baixado na venda"],
  },
  {
    id: "ecommerce",
    nome: "E-commerce",
    resumo: "Loja virtual com catálogo, carrinho e pagamento online, ligada à sua gestão.",
    entregas: ["Catálogo e carrinho", "Pagamento online", "Painel de pedidos"],
  },
  {
    id: "sites",
    nome: "Sites",
    resumo: "Sites e páginas de venda rápidos, prontos para o celular e para aparecer no Google.",
    entregas: ["Texto pensado para vender", "Botão direto para o WhatsApp", "Base de SEO (Google)"],
  },
];

export const METODO = [
  {
    nome: "Diagnóstico",
    texto: "Conversamos sobre como a sua empresa trabalha hoje, onde trava e o que precisa mudar. Sem custo e sem compromisso.",
  },
  {
    nome: "Proposta por escrito",
    texto: "Você recebe o que vamos resolver, os módulos, os planos, a implantação e a mensalidade, com prazo estimado. Nada fica no ar.",
  },
  {
    nome: "Implantação",
    texto: "Construímos o sistema sobre o seu processo real e você acompanha cada etapa. A mensalidade só passa a contar na virada.",
  },
  {
    nome: "Por perto depois",
    texto: "Suporte com prazo de primeiro retorno em contrato, correções e pequenos ajustes incluídos na mensalidade.",
  },
];

export const COMPROMISSOS = [
  { titulo: "Sem surpresas.", texto: "Nenhuma cobrança extra sem você saber e aprovar antes." },
  {
    titulo: "Seus dados são seus.",
    texto: "Você exporta tudo em planilha quando quiser e, se encerrar, entregamos seus dados.",
  },
  {
    titulo: "Cuidado com o sistema.",
    texto: "Infraestrutura monitorada e cópia de segurança diária dos dados.",
  },
  {
    titulo: "Segurança e privacidade.",
    texto: "Acesso com senha e verificação em duas etapas, cada pessoa vendo só o que precisa, e tratamento dos dados conforme a LGPD.",
  },
  {
    titulo: "Liberdade.",
    texto: "Pode encerrar a qualquer momento, com aviso de 30 dias, sem multa.",
  },
  {
    titulo: "Clareza.",
    texto: "Cada pedido é classificado antes de qualquer cobrança: correção, ajuste incluído ou desenvolvimento novo.",
  },
];

export const SUPORTE = [
  { situacao: "Urgente", exemplo: "Um problema impede a equipe inteira de trabalhar", retorno: "De 1 a 2 horas úteis" },
  { situacao: "Importante", exemplo: "Uma função não funciona e atrapalha o trabalho", retorno: "Até 6 horas úteis" },
  { situacao: "Dúvida", exemplo: "Como fazer algo, orientação ou pedido sem urgência", retorno: "Até 8 horas úteis" },
];

// Casos e depoimentos: SÓ reais. Os itens abaixo são moldes de layout (rascunho) até o dono mandar os dados (D-02/D-03).
export const CASES = [
  {
    rascunho: true,
    cliente: "[PREENCHER] Nome do cliente (com autorização) ou tipo de negócio",
    segmento: "[PREENCHER] Segmento · cidade",
    desafio: "[PREENCHER] O que travava a operação antes do sistema.",
    solucao: "[PREENCHER] O que a Contera construiu (módulos).",
    resultado: { numero: "[PREENCHER]", legenda: "[PREENCHER] o que o número mede" },
  },
  {
    rascunho: true,
    cliente: "[PREENCHER] Segundo caso",
    segmento: "[PREENCHER] Segmento · cidade",
    desafio: "[PREENCHER] O que travava a operação antes do sistema.",
    solucao: "[PREENCHER] O que a Contera construiu (módulos).",
    resultado: { numero: "[PREENCHER]", legenda: "[PREENCHER] o que o número mede" },
  },
];

export const DEPOIMENTOS = [
  {
    rascunho: true,
    texto: "[PREENCHER] Frase real do cliente, com autorização escrita.",
    nome: "[PREENCHER] Nome",
    cargo: "[PREENCHER] Cargo · Empresa",
  },
];

export const FAQ = [
  {
    p: "Quanto custa um sistema sob medida?",
    r: "Depende do que a sua empresa precisa. O modelo é sempre o mesmo: uma implantação, que pode ser parcelada sem juros no boleto ou Pix, e uma mensalidade que cobre hospedagem, cópia de segurança diária, suporte e pequenos ajustes. Depois do diagnóstico, que não tem custo, você recebe a proposta por escrito com os valores de cada plano.",
  },
  {
    p: "Quanto tempo leva para ficar pronto?",
    r: "O prazo estimado de implantação vem escrito na proposta, para cada plano. E a mensalidade só começa a contar na virada, quando a sua equipe passa a usar o sistema.",
  },
  {
    p: "Vou precisar mudar o jeito que a minha empresa trabalha?",
    r: "Não. O sistema é desenhado a partir do seu processo real. A gente entende como a sua operação funciona antes de construir qualquer tela.",
  },
  {
    p: "Os dados ficam comigo?",
    r: "Sim. Você exporta tudo em planilha quando quiser e, se decidir encerrar, entregamos os seus dados.",
  },
  {
    p: "E se eu quiser cancelar?",
    r: "O contrato é de 12 meses, mas você pode encerrar a qualquer momento com aviso de 30 dias, sem multa. Se a implantação ainda estiver parcelada, só o que falta dela é quitado.",
  },
  {
    p: "O que está incluído na mensalidade?",
    r: "Hospedagem monitorada, cópia de segurança diária, suporte com prazo de primeiro retorno em contrato, correção de erros e pequenos ajustes no que já existe, como um texto, um campo ou um relatório.",
  },
  {
    p: "E se eu precisar de uma função nova depois?",
    r: "Analisamos a sua ideia sem custo e enviamos o orçamento antes. Nada é cobrado sem a sua aprovação.",
  },
  {
    p: "Meus dados estão seguros?",
    r: "Cada pessoa da equipe entra com senha e verificação em duas etapas e vê só o que precisa para o trabalho dela. Os dados são tratados conforme a LGPD, com cópia de segurança diária.",
  },
];

// Termos proibidos em QUALQUER página (regra do dono + identidade antiga). O teste.mjs reprova se aparecerem.
export const PROIBIDOS = [
  "uptime",
  "fora do ar",
  "indisponível",
  "indisponibilidade",
  "Sistemas que sustentam o crescimento",
  "Tech House",
  "lorem ipsum",
  "undefined",
  "NaN",
  "[object Object]",
];
