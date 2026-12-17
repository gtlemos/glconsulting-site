const translations = {
  pt: {
    skip:"Pular para o conteúdo",nav_about:"Sobre",nav_services:"Serviços",nav_method:"Como funciona",nav_founder:"Experiência",nav_contact:"Contato",
    nav_examples:"Exemplos",
    nav_work:"Projeto demonstrativo",
    work_eyebrow:"NA PRÁTICA · ESTUDO DE CASO",work_title:'Uma visão completa da operação.<br><span>Um exemplo do que os dados revelam.</span>',work_intro:"Um restaurante fictício, um painel realista: vendas, custos e resultado conectados.",
    work_business:"RESTAURANTE · UNIDADE ÚNICA",work_dashboard:"Painel de desempenho",work_period:"Período demonstrativo: novembro de 2026",work_demo:"DADOS FICTÍCIOS",
    work_revenue:"FATURAMENTO",work_ticket:"TICKET MÉDIO",work_cmv:"CMV",work_result:"RESULTADO OPERACIONAL",work_revenue_note:"vs. mês anterior",work_ticket_note:"3.639 pedidos",work_cmv_note:"meta demonstrativa: 30%",work_result_note:"15,5% da receita",
    work_chart_title:"Faturamento ao longo do mês",work_chart_sub:"Receita diária · R$",work_chart_period:"NOV 2026",work_revenue_legend:"Faturamento diário",work_chart_note:"Valores ilustrativos",
    work_cost_title:"Para onde vai a receita?",work_cost_sub:"Composição financeira",work_cost_food:"CMV · Insumos",work_cost_people:"Equipe",work_cost_fixed:"Despesas fixas",work_cost_other:"Outros custos",work_cost_margin:"Resultado operacional",
    work_analysis_label:"ANÁLISE INTERATIVA",work_analysis_title:"O que os números estão mostrando?",work_tab_overview:"Visão geral",work_tab_sales:"Vendas",work_tab_costs:"Custos",
    work_overview_head:"O faturamento cresce, mas a margem merece atenção.",work_overview_text:"A receita avançou 8,4%, enquanto o CMV chegou a 31,8%, acima da meta de 30%. A pergunta não é apenas quanto a empresa vendeu, mas quanto desse crescimento permaneceu no resultado.",
    work_sales_head:"O ticket médio subiu e o volume também importa.",work_sales_text:"Com 3.639 pedidos e ticket médio de R$ 68,30, vale investigar quais dias, horários e produtos concentram as vendas — e se a equipe está dimensionada para esses picos.",
    work_costs_head:"Pequenas variações de custo afetam o resultado.",work_costs_text:"O CMV está 1,8 ponto percentual acima da meta. Acompanhar desperdício, compras, porcionamento e margem por produto pode ajudar a encontrar a origem dessa diferença.",
    work_footer:"Exemplo ilustrativo criado para demonstrar possibilidades de análise.",work_disclaimer:"Este estudo de caso é fictício. Os indicadores, cálculos e recomendações de um projeto real dependem dos dados, do segmento e da estrutura de cada empresa.",
    dash_preview:"VISÃO GERAL DO NEGÓCIO",dash_label:"PAINEL EXECUTIVO",dash_title:"Performance overview",dash_demo:"DADOS DEMONSTRATIVOS",dash_revenue:"FATURAMENTO",dash_orders:"VENDAS",dash_ticket:"TICKET MÉDIO",dash_chart_title:"Evolução do faturamento",dash_chart_sub:"Comparativo mensal",dash_source:"FONTES CONECTADAS",dash_status:"Painel ilustrativo",dash_insight:"INSIGHT",dash_insight_text:"Dados em uma única visão.",
    showcase_eyebrow:"EXEMPLOS DE APLICAÇÃO",showcase_title:'Cada negócio tem seus números.<br><span>As perguntas certas fazem a diferença.</span>',showcase_intro:"Três perguntas que todo dono faz — e que seus dados já podem responder.",
    example1_tag:"MARKETING",example1_title:"O marketing está trazendo resultado?",example1_text:"Quais canais trazem cliente de verdade — e quais só consomem verba?",example1_questions:"Tráfego • Investimento • Leads • Conversões",
    example2_tag:"VENDAS",example2_title:"Onde estão as oportunidades de venda?",example2_text:"Faturamento, ticket médio e margem por produto, unidade ou vendedor.",example2_questions:"Faturamento • Ticket médio • Produtos • Metas",
    example3_tag:"FINANCEIRO & OPERAÇÕES",example3_title:"O negócio está operando bem?",example3_text:"Receita, custos e margem num lugar só. Você sabe seu resultado real?",example3_questions:"Receita • Custos • Margem • Resultado",
    showcase_disclaimer:"Telas e números meramente ilustrativos. Os indicadores e as integrações são definidos conforme os dados disponíveis e a realidade de cada empresa.",

    hero_eyebrow:"BUSINESS INTELLIGENCE & PERFORMANCE",hero_title:"Sua empresa gera dados. <span>Você sabe o que eles estão dizendo?</span>",
    hero_copy:"Você vende, anuncia e paga os custos — mas não sabe, com certeza, onde está ganhando ou perdendo dinheiro. Juntamos seus dados em um painel claro para você decidir sem achismo.",
    hero_cta:"Pedir diagnóstico gratuito",hero_secondary:'Ver como funciona <span aria-hidden="true">→</span>',hero_note:"Diagnóstico gratuito de 30 min, sem compromisso. Você sai sabendo o que acompanhar — e o que seus números dizem hoje.",
    about_eyebrow:"SOBRE A GL CONSULTING",about_title:"Seus dados estão espalhados. <em>Sua decisão não pode estar.</em>",
    about_p1:"Vendas num sistema, anúncios em outro, custos numa planilha. No fim do mês, ninguém sabe dizer com certeza: lucramos ou não?",
    about_p2:"A GL Consulting conecta essas fontes em um painel único: faturamento, margem, custos e resultado — atualizados, sem retrabalho manual.",
    about_bold:"Não é gráfico bonito. É saber, todo dia, o que merece sua atenção.",
    services_eyebrow:"O QUE FAZEMOS",services_title:'Do dado espalhado<br><span>à decisão clara.</span>',
    services_intro:"Começamos com o que você já tem. Sem trocar de sistema.",
    service1_title:"Data Foundation",service1_text:"Conectamos e organizamos suas fontes — vendas, anúncios, planilhas, custos — numa base confiável.",
    service2_title:"Business Intelligence",service2_text:"Dashboards claros de marketing, vendas, finanças e operação. Só os indicadores que importam.",
    service3_title:"AI-Powered Analysis",service3_text:"IA + experiência de gestão para apontar o que mudou, por quê, e onde está a oportunidade.",
    service4_title:"Performance Management",service4_text:"Acompanhamento contínuo: o que melhorou, o que piorou e o que fazer a seguir.",
    statement_eyebrow:"INFORMAÇÕES QUE TRABALHAM JUNTAS",statement_title:"Marketing traz, vendas fecham, operação entrega. Sem enxergar o todo, você decide no escuro.",
    statement_text:"Comece com uma ou duas fontes. Amplie conforme a empresa cresce.",statement_cta:"Vamos conversar",
    method_eyebrow:"NOSSA ABORDAGEM",method_title:'Da informação dispersa.<br><span>À visão do negócio.</span>',
    method_intro:"Quatro passos, sem complicação.",
    step1_title:"Conectar",step1_text:"Integramos as fontes que você já usa, com os acessos da sua empresa.",
    step2_title:"Visualizar",step2_text:"Dashboards claros, com os indicadores certos para o seu negócio.",
    step3_title:"Analisar",step3_text:"O que mudou, por quê, e o que isso significa para o resultado.",step4_title:"Melhorar",step4_text:"Acompanhamento e próximos passos, mês a mês.",
    platform_title:"Tecnologia e IA a serviço das decisões.",platform_text:"BI, automação e IA escolhidos para o seu caso. Custos de terceiros sempre apresentados antes da contratação.",
    founder_eyebrow:"EXPERIÊNCIA QUE VAI ALÉM DA FERRAMENTA",founder_title:"Inteligência de negócios construída com experiência prática em gestão.",
    founder_name:"Gabriel Lemos",founder_role:"Consultor de Negócios | Business Intelligence & Performance",
    founder_p1:"Mais de 15 anos em gestão e operações: equipes, custos, fornecedores, vendas e processos. Ele olha além do gráfico — entende o contexto por trás do número.",
    founder_p2:"Bacharel em Análise de Negócios pela Brigham Young University–Idaho, com experiência acadêmica e profissional nos Estados Unidos.",
    founder_p3:"Dados + experiência real de gestão: informação que faz sentido para quem decide todo dia.",
    diag_eyebrow:"DIAGNÓSTICO GRATUITO",
    diag_title:"Comece pelo diagnóstico, <em>não pelo contrato.</em>",
    diag_intro:"30 minutos olhando suas fontes atuais — vendas, anúncios, planilhas, custos. Você sai sabendo:",
    diag_cta:"Agendar meu diagnóstico",
    diag_item1:"Quais indicadores realmente importam para o seu negócio;",
    diag_item2:"Onde os dados estão se perdendo ou se contradizendo;",
    diag_item3:"O que dá para automatizar primeiro, com o maior retorno.",
    diag_note:"Sem trocar de sistema, sem compromisso. Se fizer sentido, montamos o painel. Se não, você fica com o mapa.",
    audience_eyebrow:"PARA QUEM É",
    audience_title:"Feito para empresas que já vendem — <span>mas decidem no escuro.</span>",
    audience_intro:"Pequenas e médias empresas com dados espalhados e decisões no achismo. Especialmente:",
    audience1_title:"Varejo e e-commerce",
    audience1_text:"Margem por produto e canal, custo de aquisição e recompra.",
    audience2_title:"Restaurantes e food service",
    audience2_text:"Ticket médio, CMV e margem por item do cardápio.",
    audience3_title:"Serviços e operações",
    audience3_text:"Produtividade, custo por atendimento e previsibilidade de caixa.",
    audience_note:"Atendimento remoto para todo o Brasil, com base em Ponta Grossa/PR.",
    faq_eyebrow:"PERGUNTAS FREQUENTES",
    faq_title:"Antes de conversar, <em>o essencial.</em>",
    faq_q1:"Preciso trocar de sistema para contratar?",
    faq_a1:"Não. Conectamos no que você já usa — planilhas, GA4, Meta Ads, sistema de vendas — num painel só.",
    faq_q2:"Quanto tempo leva para ver o primeiro painel?",
    faq_a2:"A primeira versão costuma sair em 1–2 semanas após o diagnóstico, com ajustes antes da entrega.",
    faq_q3:"Meus dados ficam seguros?",
    faq_a3:"Sim. Acessos somente-leitura sempre que possível. Seus dados são seus — nada vai para terceiros.",
    faq_q4:"Você atende empresas de outras cidades?",
    faq_a4:"Sim, o trabalho é remoto. A GL Consulting tem base em Ponta Grossa/PR e atende todo o Brasil.",
    faq_q5:"Como funciona o acompanhamento mensal?",
    faq_a5:"Leitura dos números, alertas do que mudou e o que fazer a seguir. Todo mês.",
    faq_q6:"Quanto custa?",
    faq_a6:"Diagnóstico gratuito. Projeto por escopo, com proposta fechada já no diagnóstico — sem surpresa.",
    contact_eyebrow:"VAMOS CONVERSAR",contact_title:"Pronto para enxergar seus números?",
    contact_text:"Chame no WhatsApp ou deixe sua mensagem. Resposta direta, sem robô.",
    contact_email_label:"E-mail",contact_whatsapp_label:"WhatsApp",contact_location_label:"Atuação",contact_location:"Ponta Grossa, Curitiba e atendimento remoto.",
    form_name:"Seu nome",form_company:"Empresa",form_email:"Seu e-mail",form_message:"Quais dados ou resultados você gostaria de acompanhar?",form_submit:"Enviar mensagem",
    form_note:"Sua mensagem será enviada diretamente para nossa equipe.",form_sending:"Enviando...",form_success:"Mensagem enviada com sucesso! Obrigado pelo contato. Retornaremos em breve.",
    form_error:"Não foi possível enviar sua mensagem agora. Tente novamente ou fale conosco pelo WhatsApp.",footer_line:"Business Intelligence. Decisões mais claras.",wa_float_label:"Diagnóstico gratuito"
  },
  en: {
    skip:"Skip to content",nav_about:"About",nav_services:"Services",nav_method:"How it works",nav_founder:"Experience",nav_contact:"Contact",
    nav_examples:"Examples",
    nav_work:"Demo project",
    work_eyebrow:"IN PRACTICE · CASE STUDY",work_title:'A complete view of the operation.<br><span>See what business data can reveal.</span>',work_intro:"A fictional restaurant, a realistic dashboard: sales, costs and results connected.",
    work_business:"RESTAURANT · SINGLE LOCATION",work_dashboard:"Performance dashboard",work_period:"Sample period: November 2026",work_demo:"ILLUSTRATIVE DATA",
    work_revenue:"REVENUE",work_ticket:"AVERAGE ORDER",work_cmv:"FOOD COST",work_result:"OPERATING RESULT",work_revenue_note:"vs. previous month",work_ticket_note:"3,639 orders",work_cmv_note:"sample target: 30%",work_result_note:"15.5% of revenue",
    work_chart_title:"Revenue throughout the month",work_chart_sub:"Daily revenue · BRL",work_chart_period:"NOV 2026",work_revenue_legend:"Daily revenue",work_chart_note:"Illustrative values",
    work_cost_title:"Where does the revenue go?",work_cost_sub:"Financial breakdown",work_cost_food:"Food cost",work_cost_people:"Team",work_cost_fixed:"Fixed expenses",work_cost_other:"Other costs",work_cost_margin:"Operating result",
    work_analysis_label:"INTERACTIVE ANALYSIS",work_analysis_title:"What are the numbers telling us?",work_tab_overview:"Overview",work_tab_sales:"Sales",work_tab_costs:"Costs",
    work_overview_head:"Revenue is growing, but the margin needs attention.",work_overview_text:"Revenue increased 8.4%, while food cost reached 31.8%, above the 30% target. The question is not only how much the business sold, but how much of that growth remained in the result.",
    work_sales_head:"Average order value increased, and volume matters too.",work_sales_text:"With 3,639 orders and an average order of R$68.30, it is worth investigating which days, times, and products drive sales — and whether staffing is aligned with those peaks.",
    work_costs_head:"Small cost changes can affect the bottom line.",work_costs_text:"Food cost is 1.8 percentage points above target. Tracking waste, purchasing, portioning, and product margins can help identify the source of the gap.",
    work_footer:"Illustrative example created to demonstrate analytical possibilities.",work_disclaimer:"This case study is fictional. Metrics, calculations, and recommendations in a real project depend on each company's data, industry, and structure.",
    dash_preview:"BUSINESS OVERVIEW",dash_label:"EXECUTIVE DASHBOARD",dash_title:"Performance overview",dash_demo:"ILLUSTRATIVE DATA",dash_revenue:"REVENUE",dash_orders:"SALES",dash_ticket:"AVERAGE ORDER",dash_chart_title:"Revenue trend",dash_chart_sub:"Monthly comparison",dash_source:"CONNECTED SOURCES",dash_status:"Illustrative dashboard",dash_insight:"INSIGHT",dash_insight_text:"Your data in one view.",
    showcase_eyebrow:"EXAMPLE USE CASES",showcase_title:'Every business has its numbers.<br><span>The right questions make the difference.</span>',showcase_intro:"Three questions every owner asks — that your data can already answer.",
    example1_tag:"MARKETING",example1_title:"Is your marketing driving results?",example1_text:"Which channels actually bring customers — and which just burn budget?",example1_questions:"Traffic • Ad spend • Leads • Conversions",
    example2_tag:"SALES",example2_title:"Where are your sales opportunities?",example2_text:"Revenue, average order and margin by product, location or salesperson.",example2_questions:"Revenue • Average order • Products • Targets",
    example3_tag:"FINANCE & OPERATIONS",example3_title:"Is the business operating effectively?",example3_text:"Revenue, costs and margin in one place. Do you know your real result?",example3_questions:"Revenue • Costs • Margin • Results",
    showcase_disclaimer:"Screens and figures are illustrative only. Metrics and integrations are defined according to each company's available data and business context.",

    hero_eyebrow:"BUSINESS INTELLIGENCE & PERFORMANCE",hero_title:"Your business generates data. <span>Do you know what it is telling you?</span>",
    hero_copy:"You sell, advertise and pay the bills — but you don't know for sure where you're making or losing money. We bring your data into one clear dashboard so you can decide without guessing.",
    hero_cta:"Request a free diagnostic",hero_secondary:'See how it works <span aria-hidden="true">→</span>',hero_note:"Free 30-minute diagnostic, no commitment. You leave knowing what to track — and what your numbers say today.",
    about_eyebrow:"ABOUT GL CONSULTING",about_title:"Your data is scattered. <em>Your decisions can't be.</em>",
    about_p1:"Sales in one system, ads in another, costs in a spreadsheet. At month-end, nobody can say for sure: did we make money or not?",
    about_p2:"GL Consulting connects those sources into a single dashboard: revenue, margin, costs and results — up to date, with no manual rework.",
    about_bold:"Not pretty charts. Knowing, every day, what deserves your attention.",
    services_eyebrow:"WHAT WE DO",services_title:'From scattered data<br><span>to clear decisions.</span>',
    services_intro:"We start with what you already have. No need to switch systems.",
    service1_title:"Data Foundation",service1_text:"We connect and organize your sources — sales, ads, spreadsheets, costs — into a reliable foundation.",
    service2_title:"Business Intelligence",service2_text:"Clear dashboards for marketing, sales, finance and operations. Only the metrics that matter.",
    service3_title:"AI-Powered Analysis",service3_text:"AI + management experience to show what changed, why, and where the opportunity is.",
    service4_title:"Performance Management",service4_text:"Ongoing follow-up: what improved, what got worse, and what to do next.",
    statement_eyebrow:"CONNECTED INFORMATION",statement_title:"Marketing attracts, sales closes, operations delivers. Without the full picture, you decide in the dark.",
    statement_text:"Start with one or two sources. Expand as the business grows.",statement_cta:"Let's talk",
    method_eyebrow:"OUR APPROACH",method_title:'From scattered information.<br><span>To business clarity.</span>',
    method_intro:"Four steps, no complication.",
    step1_title:"Connect",step1_text:"We integrate the sources you already use, with your company's access.",
    step2_title:"Visualize",step2_text:"Clear dashboards, with the right metrics for your business.",
    step3_title:"Analyze",step3_text:"What changed, why, and what it means for your results.",step4_title:"Improve",step4_text:"Follow-up and next steps, month by month.",
    platform_title:"Technology and AI in service of better decisions.",platform_text:"BI, automation and AI chosen for your case. Third-party costs always disclosed before engagement.",
    founder_eyebrow:"EXPERIENCE BEYOND THE TOOL",founder_title:"Business intelligence grounded in hands-on management experience.",
    founder_name:"Gabriel Lemos",founder_role:"Business Consultant | Business Intelligence & Performance",
    founder_p1:"15+ years in management and operations: teams, costs, suppliers, sales and processes. He looks beyond the chart — he understands the context behind the number.",
    founder_p2:"Bachelor's in Business Analytics from Brigham Young University–Idaho, with academic and professional experience in the United States.",
    founder_p3:"Data + real management experience: information that makes sense for people who decide every day.",
    diag_eyebrow:"FREE DIAGNOSTIC",
    diag_title:"Start with the diagnostic, <em>not the contract.</em>",
    diag_intro:"30 minutes looking at your current sources — sales, ads, spreadsheets, costs. You leave knowing:",
    diag_cta:"Book my diagnostic",
    diag_item1:"Which indicators actually matter for your business;",
    diag_item2:"Where your data is getting lost or contradicting itself;",
    diag_item3:"What can be automated first, with the highest return.",
    diag_note:"No need to switch systems and no commitment. If it makes sense, we build the dashboard; if not, you keep the map.",
    audience_eyebrow:"WHO IT'S FOR",
    audience_title:"Built for businesses that already sell — <span>but decide in the dark.</span>",
    audience_intro:"Small and mid-sized businesses with scattered data and gut-feel decisions. Especially:",
    audience1_title:"Retail and e-commerce",
    audience1_text:"Margin by product and channel, acquisition cost and repeat purchases.",
    audience2_title:"Restaurants and food service",
    audience2_text:"Average ticket, food cost (CMV) and margin by menu item.",
    audience3_title:"Services and operations",
    audience3_text:"Productivity, cost per service and cash-flow predictability.",
    audience_note:"Remote service across Brazil, based in Ponta Grossa/PR.",
    faq_eyebrow:"FREQUENTLY ASKED QUESTIONS",
    faq_title:"Before we talk, <em>the essentials.</em>",
    faq_q1:"Do I need to switch systems to hire you?",
    faq_a1:"No. We connect to what you already use — spreadsheets, GA4, Meta Ads, your sales system — in one dashboard.",
    faq_q2:"How long until I see the first dashboard?",
    faq_a2:"The first version usually comes out within 1–2 weeks after the diagnostic, with adjustments before delivery.",
    faq_q3:"Is my data safe?",
    faq_a3:"Yes. Read-only access whenever possible. Your data is yours — nothing goes to third parties.",
    faq_q4:"Do you serve businesses in other cities?",
    faq_a4:"Yes, the work is remote. GL Consulting is based in Ponta Grossa/PR and serves all of Brazil.",
    faq_q5:"How does the monthly follow-up work?",
    faq_a5:"Reading the numbers, alerts on what changed, and what to do next. Every month.",
    faq_q6:"How much does it cost?",
    faq_a6:"Free diagnostic. Projects scoped individually, with a fixed proposal at the diagnostic — no surprises.",
    contact_eyebrow:"LET'S TALK",contact_title:"Ready to actually see your numbers?",
    contact_text:"Message us on WhatsApp or leave a note below. A direct reply, no bots.",
    contact_email_label:"Email",contact_whatsapp_label:"WhatsApp",contact_location_label:"Based in",contact_location:"Ponta Grossa, Curitiba, Brazil — also available remotely.",
    form_name:"Your name",form_company:"Company",form_email:"Your email",form_message:"What data or business results would you like to track?",form_submit:"Send message",
    form_note:"Your message will be sent directly to our team.",form_sending:"Sending...",form_success:"Your message was sent successfully. Thank you for reaching out — we'll be in touch soon.",
    form_error:"We couldn't send your message right now. Please try again or contact us on WhatsApp.",footer_line:"Business Intelligence. Clearer decisions.",wa_float_label:"Free diagnostic"
  }
};

let currentLanguage = "pt";
const config = window.GL_CONFIG || {};
const langButton = document.getElementById("language-switch");

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.getAttribute("data-i18n");
    if (Object.prototype.hasOwnProperty.call(translations[language], key)) {
      element.innerHTML = translations[language][key];
    }
  });
  updateWhatsAppLinks(language);
  langButton.textContent = language === "pt" ? "EN" : "PT";
  langButton.setAttribute("aria-label", language === "pt" ? "Switch to English" : "Mudar para português");
}
langButton.addEventListener("click", () => setLanguage(currentLanguage === "pt" ? "en" : "pt"));

document.querySelectorAll("[data-demo-tab]").forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.demoTab;
    document.querySelectorAll("[data-demo-tab]").forEach((tab) => {
      const active = tab === button;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll("[data-demo-panel]").forEach((panel) => {
      panel.hidden = panel.dataset.demoPanel !== selected;
    });
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

const emailLink = document.getElementById("email-link");
if (config.email && emailLink) {
  emailLink.href = `mailto:${config.email}`;
  emailLink.textContent = config.email;
}
function updateWhatsAppLinks(language) {
  const number = (config.whatsapp || "5541987242085").replace(/\D/g, "");
  document.querySelectorAll(".whatsapp-link").forEach((link) => {
    const text = language === "en" ? link.dataset.waEn : link.dataset.waPt;
    link.href = `https://wa.me/${number}` + (text ? `?text=${encodeURIComponent(text)}` : "");
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
}
updateWhatsAppLinks(currentLanguage);

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const submitButton = contactForm?.querySelector('button[type="submit"]');

if (contactForm && formStatus && submitButton) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const labels = translations[currentLanguage];
    submitButton.disabled = true;
    submitButton.textContent = labels.form_sending;
    formStatus.textContent = "";
    formStatus.className = "form-status";

    try {
      const payload = Object.fromEntries(new FormData(contactForm).entries());
      payload._replyto = payload.email || "";
      const response = await fetch("https://formsubmit.co/ajax/gabrieltlemos@gmail.com", {
        method: "POST",
        headers: {"Content-Type": "application/json", "Accept": "application/json"},
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (String(result.success) !== "true") throw new Error(result.message || "Form submission failed");

      contactForm.reset();
      formStatus.textContent = labels.form_success;
      formStatus.classList.add("form-status-success");
    } catch (error) {
      console.error("Contact form submission error:", error);
      formStatus.textContent = labels.form_error;
      formStatus.classList.add("form-status-error");
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = translations[currentLanguage].form_submit;
    }
  });
}

document.getElementById("year").textContent = new Date().getFullYear();
setLanguage("pt");

// Sticky header background on scroll
const siteHeader = document.querySelector(".site-header");
const onScrollHeader = () => siteHeader.classList.toggle("scrolled", window.scrollY > 24);
window.addEventListener("scroll", onScrollHeader, { passive: true });
onScrollHeader();
