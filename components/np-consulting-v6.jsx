"use client";

import { useState, useEffect, useRef } from "react";

const PHOTO_SRC = "/nicolas-pluvert.jpg";

const SECTIONS = ["accueil", "apropos", "offres", "realisations", "ecosysteme", "parcours", "contact"];
const NAV_LABELS = { accueil: "Accueil", apropos: "À propos", offres: "Offres", ecosysteme: "Écosystème", parcours: "Parcours", realisations: "Réalisations", contact: "Contact" };

const PACKAGES = [
  { id: "ia", n: "01", title: "IA & Opérations Média", sub: "Opérations augmentées", desc: "Audit de vos process sales, supply, opérations et CSM, puis déploiement de workflows IA dans chaque pôle et entre les pôles. Je ne livre pas un outil : je fais en sorte que les équipes l'utilisent, et je mesure le temps gagné.", deliverables: ["Cartographie des process et des irritants par pôle", "Cas d'usage IA chiffrés en heures gagnées", "Workflows IA en production et documentés", "Formation, référents internes et suivi de l'adoption"], ideal: "Agences, régies et ad tech dont les équipes passent trop de temps sur des tâches répétitives : briefs, plans média, reporting, relances.", format: "Diagnostic 5 jours, puis déploiement par pôle sur 6 à 8 semaines" },
  { id: "ctv", n: "02", title: "CTV & Partenariats", sub: "Offre et supply", desc: "Structuration ou lancement de votre offre CTV : sourcing de la supply premium, construction et activation des partenariats ad tech, outils de recommandation de plans média, pricing et maîtrise de la marge. Une expertise construite avec le lancement de l'offre CTV de Mozoo, puis 6 mois au sein des équipes supply d'une plateforme de decisioning CTV.", deliverables: ["Cartographie de la supply CTV et des partenaires", "Offre CTV packagée : formats, ciblages, pricing", "Outil de recommandation de plans média CTV", "Activation et suivi des partenariats"], ideal: "Agences et trading desks qui lancent la CTV, ad tech qui ouvrent le marché français, éditeurs et plateformes qui monétisent leur inventaire.", format: "Mission de 4 à 8 semaines ou temps partagé" },
  { id: "ops", n: "03", title: "Direction des Opérations à temps partagé", sub: "Pilotage senior", desc: "Un directeur des opérations média intégré à vos équipes, 2 à 3 jours par semaine. Organisation des équipes, rituels clients, pilotage de la marge et IA intégrée au quotidien. Le niveau d'un directeur des opérations, sans le coût d'un recrutement.", deliverables: ["Organisation et rituels des équipes ops", "Process de suivi client (kick off, bilans, post mortem)", "Pilotage de la marge et des KPIs", "Intégration de l'IA dans les routines"], ideal: "Agences et ad tech sans directeur des opérations, ou en phase de croissance ou de pivot.", format: "Temps partagé, 2 à 3 jours par semaine, 3 à 6 mois" },
  { id: "audit", n: "04", title: "Audit & Stratégie Média", sub: "Point de départ", desc: "Diagnostic complet de votre écosystème média. Mix canal, performances, outils, organisation. Livrable : recommandation stratégique actionnable avec plan d'action priorisé.", deliverables: ["Audit de l'existant (mix média, KPIs, outils)", "Benchmark sectoriel", "Recommandation stratégique", "Plan d'action priorisé"], ideal: "Annonceurs et agences qui veulent un regard extérieur senior avant d'engager des budgets ou de revoir leur organisation.", format: "Mission courte, 2 à 4 semaines" },
  { id: "pme", n: "05", title: "Automatisation & Adaptation des Process", sub: "TPE et PME", desc: "Automatisation des tâches qui vous prennent du temps chaque semaine : CRM, base clients, suivi de stock, gestion des leads et relances. Avec des outils légers, adaptés à votre façon de travailler, que vous gardez en main sans dépendre d'un prestataire.", deliverables: ["Audit des tâches répétitives", "CRM ou base de données structurée", "Workflows de suivi et de relance", "Prise en main et documentation"], ideal: "Dirigeants de TPE et PME, indépendants qui se lancent et veulent structurer leur activité dès le départ.", format: "Forfait en 3 niveaux, 2 à 6 semaines" },
];

const REALISATIONS = [
  {
    title: "Automatisation des process CTV",
    ctx: "Olyzon · 2026",
    result: "6 mois",
    resultLabel: "AVANT VENTE ET LANCEMENT",
    desc: "Mission Supply & Operations pour Olyzon, plateforme de decisioning CTV (US et Europe). Au sein des équipes et en lien avec la direction supply, contribution à l'automatisation des process d'avant vente et de mise en place des campagnes : media planning, listes de chaînes adaptées, environnements de décision, respect des partenariats. Objectif : fluidifier le lancement des campagnes."
  },
  {
    title: "Lancement NOVO19",
    ctx: "Olyn Group · 2025",
    result: "1,45M€",
    resultLabel: "BUDGET PRÉVISIONNEL",
    desc: "En charge de la stratégie média globale pour l'appel d'offre de lancement de NOVO19, nouvelle chaîne TNT nationale. Élaboration des media outlines, construction du mix média, adaptation budgétaire par diffuseur et estimation des reach par phase. Stratégie en 4 temps, 6 leviers, 62M de reach cumulé. Appel d'offre remporté."
  },
  {
    title: "Commission européenne",
    ctx: "Mozoo · 2023·2025",
    result: "3,05M€",
    resultLabel: "BUDGET GÉRÉ",
    desc: "Élaboration et supervision du plan média dans les 27 pays de l'UE. Mix canaux, sélection éditeurs, partenariats tech pour la visibilité et la brand safety, brand lift survey. Budget passé de 450K€ en 2023 à 1,4M€ en 2025 grâce à la qualité opérationnelle et la relation client."
  },
  {
    title: "Offre attention garantie",
    ctx: "Mozoo · 2023·2025",
    result: "40%",
    resultLabel: "CPM ATTENTIF EN MOINS",
    desc: "Co-construction d'une offre pionnière avec DoubleVerify. Pilotage sur des indicateurs d'attention et de qualité média (viewability, brand safety, ad fraud) permettant une baisse significative du CPM attentif. Facturation sur impressions authentiques uniquement."
  },
  {
    title: "Offre CTV",
    ctx: "Mozoo · 2023·2025",
    result: "0→1",
    resultLabel: "OFFRE CONSTRUITE",
    desc: "Lancement d'une offre CTV inédite pour Mozoo sur un marché en pleine structuration, représentant 49% du display vidéo en France. Construction des partenariats diffuseurs (SVOD, IPTV, OTT), élaboration des plans média et adaptation de l'offre aux usages du digital vidéo."
  },
  {
    title: "Lancement offre vidéo",
    ctx: "Mozoo · 2022·2024",
    result: "+50%",
    resultLabel: "CA MÉDIA",
    desc: "Conception et déploiement d'une offre vidéo complète avec partenariats éditeurs premium (StampTV, M6+, MyCanal), structuration du pricing et go-to-market. Devenu le 1er levier de croissance de l'agence."
  },
  {
    title: "Automatisation plan média",
    ctx: "Mozoo · 2024·2025",
    result: "IA",
    resultLabel: "BRIEF→PM",
    desc: "Conception d'un workflow automatisé via Trello et intégration d'un LLM (ChatGPT) pour transformer un brief client en recommandations de ciblage, insights audience et première version de plan média. Rédaction des prompts, coordination technique, déploiement auprès des équipes. Personnalisation accrue et standardisation de la qualité à l'échelle."
  },
];

const MILESTONES = [
  { year: "2026", role: "Consultant Supply & Operations", co: "Olyzon · Mission freelance", desc: "Plateforme de decisioning CTV. Au sein des équipes supply, contribution à l'automatisation des process d'avant vente et de mise en place des campagnes CTV.", current: true },
  { year: "2025", role: "Fondateur", co: "Cadence Conseil", desc: "Lancement de Cadence Conseil. Accompagnement d'agences, de régies et d'acteurs ad tech sur l'IA appliquée aux opérations, la CTV et la stratégie média.", current: true },
  { year: "2024", role: "Directeur du Planning et de la Stratégie Média", co: "Olyn Group · Mozoo", desc: "+5M€ budget, 250+ campagnes/an, 8 pers." },
  { year: "2023", role: "Directeur des Opérations", co: "Mozoo", desc: "Partenariats ad tech, lancement offre vidéo." },
  { year: "2019", role: "Directeur de Projets CSM", co: "Mozoo", desc: "+10% CA annuel, NRR >110%." },
  { year: "2017", role: "Key Account Manager", co: "Mozoo", desc: "Portefeuilles clients agences et annonceurs." },
];

// Témoignages clients : ajouter un objet par client, avec son accord écrit.
// Exemple : { quote: "Texte du témoignage.", quoteEn: "Testimonial in English.", name: "Prénom Nom", role: "Poste", roleEn: "Job title", company: "Entreprise" },
// Tant que la liste est vide, la section ne s'affiche pas.
const TESTIMONIALS = [
  {
    quote: "Cadence / Nicolas nous a accompagnés avec une approche très pragmatique. Plutôt que de partir de la technologie ou de grandes théories sur l'IA, il est parti de notre réalité opérationnelle : comprendre nos équipes AdOps et Sales, identifier les tâches répétitives pour éliminer les points de friction.\n\nLe résultat : des process plus fluides, des équipes mieux outillées et davantage de temps consacré à ce qui crée réellement de la valeur pour nos clients.\n\nC'est exactement ce que nous attendions de ce type d'accompagnement : quelqu'un qui comprend les enjeux du business avant de parler de technologie et qui transforme l'IA en un véritable levier de croissance.",
    quoteEn: "Cadence / Nicolas supported us with a very pragmatic approach. Rather than starting from technology or big theories about AI, he started from our operational reality: understanding our AdOps and Sales teams, and identifying repetitive tasks to remove friction points.\n\nThe result: smoother processes, better equipped teams and more time spent on what truly creates value for our clients.\n\nThis is exactly what we expected from this kind of engagement: someone who understands the business stakes before talking technology, and who turns AI into a real growth lever.",
    name: "Martin Danet", role: "Cofondateur", roleEn: "Co-founder", company: "Olyzon",
  },
  {
    quote: "J'ai travaillé avec Nicolas chez Mozoo, que j'ai cofondé, et je l'ai retrouvé avec plaisir chez Olyzon en 2026 pour faire entrer l'IA dans nos opérations.\n\nIl connaît le métier de l'intérieur, et il a construit un outil que nos équipes utilisent aujourd'hui.\n\nSi vous cherchez quelqu'un pour agentifier vos process média, Nicolas est top. Je le recommande sans hésiter.",
    quoteEn: "I worked with Nicolas at Mozoo, which I co-founded, and was glad to team up with him again at Olyzon in 2026 to bring AI into our operations.\n\nHe knows the business from the inside, and he built a tool our teams use today.\n\nIf you are looking for someone to bring AI agents into your media processes, Nicolas is great. I recommend him without hesitation.",
    name: "Jules Minvielle", role: "Cofondateur et CEO", roleEn: "Co-founder and CEO", company: "Olyzon",
  },
];

const CLIENTS = { "Big 6": ["Havas","Publicis","GroupM WPP","Dentsu","Omnicom","IPG"], "Agences indép.": ["Artefact","Space","Mazarine Digitale"], "Annonceurs": ["Deezer","Chanel","Cdiscount","Commission européenne","ALL Accor"], "Ad tech": ["Olyzon"] };
const PARTNERSHIPS = { "AdTech & IA Platform": ["XPLN","DoubleVerify","Greenbids","Celtra","Supplyfinder","Adform","Hawk","Adsquare","Olyzon"], "Data": ["LiveRamp","Implicit","Zeotap","Sirdata","First ID"], "Supply": ["Condé Nast","CMI","Prisma Media","Régie Le Figaro","StampTV","366"], "RSE": ["Scope3","AdForGood"] };


// ===================== VERSION ANGLAISE =====================
// Pour modifier un texte anglais, faire Ctrl+F sur le texte et le changer ici.

const NAV_LABELS_EN = { accueil: "Home", apropos: "About", offres: "Services", ecosysteme: "Ecosystem", parcours: "Career", realisations: "Case studies", contact: "Contact" };

const PACKAGES_EN = [
  { id: "ia", n: "01", title: "AI & Media Operations", sub: "Augmented operations", desc: "Audit of your sales, supply, operations and CSM processes, then rollout of AI workflows within and across teams. I don't just hand over a tool: I make sure teams actually use it, and I measure the time saved.", deliverables: ["Process and pain point mapping by team", "AI use cases quantified in hours saved", "AI workflows in production and documented", "Training, internal champions and adoption tracking"], ideal: "Agencies, media sales houses and ad tech companies whose teams spend too much time on repetitive tasks: briefs, media plans, reporting, follow ups.", format: "5 day diagnostic, then rollout by team over 6 to 8 weeks" },
  { id: "ctv", n: "02", title: "CTV & Partnerships", sub: "Offer and supply", desc: "Building or launching your CTV offer: premium supply sourcing, ad tech partnerships set up and activated, media plan recommendation tools, pricing and margin control. Expertise built by launching Mozoo's CTV offer, then 6 months within the supply team of a CTV decisioning platform.", deliverables: ["CTV supply and partner mapping", "Packaged CTV offer: formats, targeting, pricing", "CTV media plan recommendation tool", "Partnership activation and follow up"], ideal: "Agencies and trading desks launching CTV, ad tech companies entering the French market, publishers and platforms monetising their inventory.", format: "4 to 8 week project or part time engagement" },
  { id: "ops", n: "03", title: "Fractional Head of Operations", sub: "Senior leadership", desc: "A media head of operations embedded in your teams, 2 to 3 days a week. Team organisation, client rituals, margin control and AI built into daily routines. Senior operations leadership without the cost of a full time hire.", deliverables: ["Ops team organisation and rituals", "Client follow up process (kick off, reviews, post mortem)", "Margin and KPI management", "AI built into routines"], ideal: "Agencies and ad tech companies without a head of operations, or going through growth or a pivot.", format: "Part time, 2 to 3 days a week, 3 to 6 months" },
  { id: "audit", n: "04", title: "Media Audit & Strategy", sub: "Starting point", desc: "A full diagnostic of your media ecosystem: channel mix, performance, tools, organisation. Deliverable: an actionable strategic recommendation with a prioritised action plan.", deliverables: ["Current state audit (media mix, KPIs, tools)", "Industry benchmark", "Strategic recommendation", "Prioritised action plan"], ideal: "Advertisers and agencies who want a senior outside view before committing budgets or reorganising.", format: "Short project, 2 to 4 weeks" },
  { id: "pme", n: "05", title: "Process Automation & Adaptation", sub: "Small and mid sized businesses", desc: "Automation of the tasks that eat up your time every week: CRM, customer database, stock tracking, lead management and follow ups. With lightweight tools, adapted to the way you work, that you keep control of without depending on a provider.", deliverables: ["Audit of repetitive tasks", "Structured CRM or database", "Follow up and reminder workflows", "Handover and documentation"], ideal: "Owners of small and mid sized businesses, and founders who want to structure their business from day one.", format: "Fixed price in 3 tiers, 2 to 6 weeks" },
];

const REALISATIONS_EN = [
  { title: "CTV process automation", ctx: "Olyzon · 2026", result: "6 months", resultLabel: "PRESALES AND CAMPAIGN SETUP", desc: "Supply & Operations engagement for Olyzon, a CTV decisioning platform (US and Europe). Working within the teams and alongside the supply leadership, contributed to automating presales and campaign setup processes: media planning, tailored channel lists, decisioning environments, partnership compliance. Goal: smoother campaign launches." },
  { title: "NOVO19 launch", ctx: "Olyn Group · 2025", result: "€1.45M", resultLabel: "PROJECTED BUDGET", desc: "Led the overall media strategy for the launch tender of NOVO19, a new national DTT channel in France. Media outlines, media mix, budget split by broadcaster and reach estimates by phase. A 4 phase strategy across 6 levers, 62M cumulative reach. Tender won." },
  { title: "European Commission", ctx: "Mozoo · 2023·2025", result: "€3.05M", resultLabel: "BUDGET MANAGED", desc: "Built and supervised the media plan across the 27 EU countries. Channel mix, publisher selection, tech partnerships for viewability and brand safety, brand lift survey. Budget grew from €450K in 2023 to €1.4M in 2025 thanks to operational quality and client relationship." },
  { title: "Guaranteed attention offer", ctx: "Mozoo · 2023·2025", result: "40%", resultLabel: "LOWER ATTENTIVE CPM", desc: "Co-built a pioneering offer with DoubleVerify. Optimisation on attention and media quality metrics (viewability, brand safety, ad fraud) delivering a significant drop in attentive CPM. Billing on authentic impressions only." },
  { title: "CTV offer", ctx: "Mozoo · 2023·2025", result: "0→1", resultLabel: "OFFER BUILT", desc: "Launched a brand new CTV offer for Mozoo in a market still taking shape, representing 49% of video display in France. Built broadcaster partnerships (SVOD, IPTV, OTT), media plans and adapted the offer to digital video usage." },
  { title: "Video offer launch", ctx: "Mozoo · 2022·2024", result: "+50%", resultLabel: "MEDIA REVENUE", desc: "Designed and rolled out a full video offer with premium publisher partnerships (StampTV, M6+, MyCanal), pricing structure and go to market. Became the agency's number one growth driver." },
  { title: "Media plan automation", ctx: "Mozoo · 2024·2025", result: "AI", resultLabel: "BRIEF→PLAN", desc: "Designed an automated workflow in Trello with an LLM (ChatGPT) to turn a client brief into targeting recommendations, audience insights and a first media plan draft. Prompt writing, technical coordination, rollout to the teams. More personalisation and consistent quality at scale." },
];

const MILESTONES_EN = [
  { year: "2026", role: "Supply & Operations Consultant", co: "Olyzon · Freelance engagement", desc: "CTV decisioning platform. Within the supply team, contributed to automating presales and CTV campaign setup processes.", current: true },
  { year: "2025", role: "Founder", co: "Cadence Conseil", desc: "Launched Cadence Conseil. Supporting agencies, media sales houses and ad tech companies on AI applied to operations, CTV and media strategy.", current: true },
  { year: "2024", role: "Head of Media Planning & Strategy", co: "Olyn Group · Mozoo", desc: "€5M+ budget, 250+ campaigns/year, team of 8." },
  { year: "2023", role: "Head of Operations", co: "Mozoo", desc: "Ad tech partnerships, video offer launch." },
  { year: "2019", role: "CSM Project Director", co: "Mozoo", desc: "+10% annual revenue, NRR >110%." },
  { year: "2017", role: "Key Account Manager", co: "Mozoo", desc: "Agency and advertiser client portfolios." },
];

const CLIENTS_EN = { "Big 6": ["Havas","Publicis","GroupM WPP","Dentsu","Omnicom","IPG"], "Independent agencies": ["Artefact","Space","Mazarine Digitale"], "Advertisers": ["Deezer","Chanel","Cdiscount","European Commission","ALL Accor"], "Ad tech": ["Olyzon"] };
const PARTNERSHIPS_EN = { "AdTech & AI Platform": ["XPLN","DoubleVerify","Greenbids","Celtra","Supplyfinder","Adform","Hawk","Adsquare","Olyzon"], "Data": ["LiveRamp","Implicit","Zeotap","Sirdata","First ID"], "Supply": ["Condé Nast","CMI","Prisma Media","Régie Le Figaro","StampTV","366"], "CSR": ["Scope3","AdForGood"] };

// Textes de l'interface, français puis anglais
const UI = {
  fr: {
    heroTag: "Consultant indépendant · Média, CTV & IA · Bordeaux et Paris",
    h1a: "OPÉRATIONS", h1b: "MÉDIA", h1c: "CTV & IA",
    marquee: ["IA & Opérations","Supply CTV","Partenariats ad tech","Adoption des équipes","Stratégie média","Direction des opérations","Cadence Conseil","Bordeaux · Paris","10 ans d'expérience","France · US"],
    heroText: "J'aide les agences, régies et acteurs ad tech à faire tourner leurs opérations plus vite : l'IA intégrée dans les process et adoptée par les équipes, une offre CTV qui tient la route. 10 ans en agence digitale, +5M€ de budget média piloté par an, et en 2026, 6 mois au sein des équipes supply d'une plateforme de decisioning CTV.",
    ctaTalk: "Discutons →", ctaOffers: "Offres",
    stats: ["Années","Budget / an","Campagnes / an","NRR"],
    founder: "Fondateur",
    aboutTag: "À propos", aboutH2a: "CONSULTANT", aboutH2b: "OPS, CTV & IA",
    aboutLead: "Ex directeur des opérations et de la stratégie média, j'interviens là où se joue la marge : les process, les outils et les équipes qui exécutent.",
    aboutP1: "D'account manager à directeur de la stratégie média et des opérations, j'ai construit mon expertise autour de la relation client, de la connaissance accrue de l'écosystème média, du pilotage de budget média et de la structuration d'équipe.",
    aboutP2: "En 2026, au sein des équipes supply d'une plateforme de decisioning CTV, j'ai contribué à automatiser les process d'avant vente et de lancement des campagnes. Entre Bordeaux et Paris, j'accompagne acteurs ad tech, régies et agences sur l'IA appliquée aux opérations, la CTV et les partenariats.",
    skills: ["IA & process","Adoption des outils","Supply CTV","Partenariats ad tech","Développement d'offre","Stratégie média","Direction des opérations","Relation client CSM","Management d'équipe","Gouvernance & board"],
    offersTag: "Services", offersH2: "OFFRES",
    offersIntro: "5 offres modulables. Chaque mission commence par un échange de cadrage sans engagement.",
    close: "FERMER ↑", open: "VOIR →", forWho: "Pour qui : ", format: "Format : ",
    realTag: "Portfolio", realH2: "RÉALISATIONS",
    testiTag: "Ils en parlent", testiH2: "TÉMOIGNAGES",
    ecoTag: "Écosystème", ecoH2a: "CLIENTS &", ecoH2b: "PARTENARIATS", ecoClients: "Clients accompagnés", ecoPartners: "Partenariats développés",
    careerTag: "Expérience", careerH2: "PARCOURS",
    contactH2a: "TRAVAILLONS", contactH2b: "ENSEMBLE.",
    contactText: "Premier appel de cadrage sans engagement. Je reviens sous 24h.",
  },
  en: {
    heroTag: "Independent consultant · Media, CTV & AI · Bordeaux and Paris",
    h1a: "MEDIA", h1b: "OPERATIONS", h1c: "CTV & AI",
    marquee: ["AI & Operations","CTV supply","Ad tech partnerships","Team adoption","Media strategy","Operations leadership","Cadence Conseil","Bordeaux · Paris","10 years of experience","France · US"],
    heroText: "I help agencies, media sales houses and ad tech companies run their operations faster: AI built into processes and adopted by teams, and a CTV offer that holds up. 10 years in digital agencies, €5M+ in media budget managed per year, and in 2026, 6 months within the supply team of a CTV decisioning platform.",
    ctaTalk: "Let's talk →", ctaOffers: "Services",
    stats: ["Years","Budget / year","Campaigns / year","NRR"],
    founder: "Founder",
    aboutTag: "About", aboutH2a: "CONSULTANT", aboutH2b: "OPS, CTV & AI",
    aboutLead: "Former head of operations and media strategy, I work where margin is made: the processes, the tools and the teams who execute.",
    aboutP1: "From account manager to head of media strategy and operations, I built my expertise on client relationships, deep knowledge of the media ecosystem, media budget management and team building.",
    aboutP2: "In 2026, within the supply team of a CTV decisioning platform, I helped automate presales and campaign setup processes. Between Bordeaux and Paris, I support ad tech companies, media sales houses and agencies on AI applied to operations, CTV and partnerships.",
    skills: ["AI & processes","Tool adoption","CTV supply","Ad tech partnerships","Offer development","Media strategy","Operations leadership","Client success (CSM)","Team management","Governance & board"],
    offersTag: "Services", offersH2: "SERVICES",
    offersIntro: "5 modular services. Every engagement starts with a free, no commitment scoping call.",
    close: "CLOSE ↑", open: "VIEW →", forWho: "Who it's for: ", format: "Format: ",
    realTag: "Portfolio", realH2: "CASE STUDIES",
    testiTag: "What clients say", testiH2: "TESTIMONIALS",
    ecoTag: "Ecosystem", ecoH2a: "CLIENTS &", ecoH2b: "PARTNERS", ecoClients: "Clients", ecoPartners: "Partnerships built",
    careerTag: "Experience", careerH2: "CAREER",
    contactH2a: "LET'S WORK", contactH2b: "TOGETHER.",
    contactText: "Free scoping call, no commitment. I reply within 24 hours.",
  },
};

function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      const v = entries.filter(e => e.isIntersecting);
      if (v.length) setActive(v[0].target.id);
    }, { threshold: 0.15, rootMargin: "-60px 0px -40% 0px" });
    ids.forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);
  return active;
}

function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.06 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} style={{
      opacity: vis ? 1 : 0,
      transform: vis ? "none" : "translateY(16px)",
      transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`
    }}>{children}</div>
  );
}

export default function NPConsultingV6() {
  const active = useScrollSpy(SECTIONS);
  const [expPkg, setExpPkg] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lang, setLang] = useState("fr");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("lang");
    const saved = window.localStorage.getItem("cadence-lang");
    const initial = q === "en" || q === "fr" ? q : saved === "en" || saved === "fr" ? saved : (navigator.language || "fr").toLowerCase().startsWith("fr") ? "fr" : "en";
    setLang(initial);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem("cadence-lang", lang);
  }, [lang]);

  const en = lang === "en";
  const t = UI[lang];
  const navLabels = en ? NAV_LABELS_EN : NAV_LABELS;
  const packages = en ? PACKAGES_EN : PACKAGES;
  const realisations = en ? REALISATIONS_EN : REALISATIONS;
  const milestones = en ? MILESTONES_EN : MILESTONES;
  const clients = en ? CLIENTS_EN : CLIENTS;
  const partnerships = en ? PARTNERSHIPS_EN : PARTNERSHIPS;

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); };

  return (
    <div style={{ fontFamily: "'Barlow Condensed', 'Helvetica Neue', sans-serif", background: "#EEECE8", color: "#111", minHeight: "100vh", overflowX: "hidden" }}>

      <style>{`
        * { margin:0; padding:0; box-sizing:border-box; }
        html { scroll-behavior:smooth; }
        ::selection { background:#3D6B5E; color:#EEECE8; }

        .nav {
          position:fixed; top:0; left:0; right:0; z-index:100;
          padding:20px 0; transition:all 0.4s;
          mix-blend-mode: normal;
        }
        .nav.sc { background:rgba(238,236,232,0.97); backdrop-filter:blur(12px); border-bottom:1px solid rgba(17,17,17,0.08); padding:14px 0; }
        .ni { max-width:1400px; margin:0 auto; display:flex; align-items:center; justify-content:space-between; padding:0 48px; }
        .logo {
          font-family:'Barlow Condensed',sans-serif; font-size:22px; font-weight:800;
          letter-spacing:4px; text-transform:uppercase; cursor:pointer; color:#111;
          line-height:1;
        }
        .nl { display:flex; gap:28px; align-items:center; }
        .lang-sw { display:flex; align-items:center; gap:6px; font-family:'Barlow Condensed',sans-serif; font-size:12px; font-weight:700; letter-spacing:2px; color:rgba(17,17,17,0.3); }
        .lang-sw button { border:none; background:none; cursor:pointer; padding:4px 2px; font:inherit; letter-spacing:inherit; color:rgba(17,17,17,0.35); transition:color 0.2s; }
        .lang-sw button:hover, .lang-sw button.on { color:#3D6B5E; }
        .nlink {
          font-family:'Barlow Condensed',sans-serif; font-size:12px; font-weight:700;
          letter-spacing:2.5px; text-transform:uppercase; color:rgba(17,17,17,0.45);
          cursor:pointer; border:none; background:none; padding:4px 0;
          transition:color 0.2s; position:relative;
        }
        .nlink:hover,.nlink.act { color:#111; }
        .nlink.act::after { content:''; position:absolute; bottom:-3px; left:0; width:100%; height:2px; background:#3D6B5E; }
        .hbg { display:none; background:none; border:none; cursor:pointer; flex-direction:column; gap:5px; }
        .hbg span { display:block; width:24px; height:2px; background:#131411; }
        .mm { display:none; position:fixed; inset:0; background:#EEECE8; padding:100px 48px; flex-direction:column; gap:20px; z-index:99; }
        .mm.open { display:flex; }

        @media (max-width:900px) {
          .nl { display:none !important; }
          .hbg { display:flex; }
          .w { padding-left:24px !important; padding-right:24px !important; }
          .hero-h1 { font-size:clamp(64px,16vw,120px) !important; }
          .ab-grid { grid-template-columns:1fr !important; }
          .pkg-grid { grid-template-columns:1fr !important; }
          .eco-grid { grid-template-columns:1fr !important; }
          .real-grid { grid-template-columns:1fr !important; }
          .stats-r { grid-template-columns:repeat(2,1fr) !important; }
          .pkg-item { padding:24px 16px !important; }
        }

        .w { max-width:1400px; margin:0 auto; padding:0 48px; }

        /* MARQUEE */
        .marquee-wrap { overflow:hidden; white-space:nowrap; border-top:2px solid #111; border-bottom:2px solid #111; padding:12px 0; background:#3D6B5E; }
        .marquee-track { display:inline-flex; gap:0; animation: marquee 18s linear infinite; }
        .marquee-track:hover { animation-play-state: paused; }
        @keyframes marquee { from { transform:translateX(0); } to { transform:translateX(-50%); } }
        .marquee-item { font-family:'Barlow Condensed',sans-serif; font-size:18px; font-weight:800; letter-spacing:4px; text-transform:uppercase; color:#EEECE8; padding:0 40px; }
        .marquee-dot { color:rgba(238,236,232,0.4); padding:0; }

        .tag { font-family:'Barlow Condensed',sans-serif; font-size:11px; letter-spacing:5px; text-transform:uppercase; font-weight:700; color:#3D6B5E; margin-bottom:16px; }
        .h2 {
          font-family:'Barlow Condensed',sans-serif;
          font-size:clamp(56px,7vw,96px); font-weight:800;
          line-height:0.9; letter-spacing:-1px; margin-bottom:24px;
          text-transform:uppercase; color:#111;
        }
        .body-text { font-family:'Barlow',sans-serif; font-size:15px; line-height:1.75; color:rgba(17,17,17,0.6); }

        .btn {
          display:inline-flex; align-items:center; gap:12px;
          padding:14px 32px; background:#131411; color:#EEECE8;
          border:none; font-family:'Barlow Condensed',sans-serif; font-size:13px;
          font-weight:700; letter-spacing:3px; text-transform:uppercase;
          cursor:pointer; transition:all 0.25s; text-decoration:none;
        }
        .btn:hover { background:#3D6B5E; }
        .btn-ghost {
          display:inline-flex; align-items:center; gap:12px;
          padding:12px 32px; background:transparent; color:#111;
          border:2px solid #111; font-family:'Barlow Condensed',sans-serif; font-size:13px;
          font-weight:700; letter-spacing:3px; text-transform:uppercase;
          cursor:pointer; transition:all 0.25s;
        }
        .btn-ghost:hover { background:#131411; color:#EEECE8; }

        /* BIG NUMBER display */
        .big-num {
          font-family:'Barlow Condensed',sans-serif;
          font-size:clamp(80px,12vw,160px);
          font-weight:900; line-height:0.85; letter-spacing:-3px;
          color:#3D6B5E; display:block;
        }

        .pkg-item {
          border-top:2px solid #111; padding:28px 32px; cursor:pointer;
          transition:background 0.2s;
        }
        .pkg-item:last-child { border-bottom:2px solid #111; }
        .pkg-item:hover { background:rgba(61,107,94,0.05); }
        .pkg-item.open { background:rgba(61,107,94,0.04); }

        .pill {
          display:inline-block; padding:5px 14px;
          border:1.5px solid rgba(17,17,17,0.15);
          font-family:'Barlow Condensed',sans-serif; font-size:12px; font-weight:600;
          letter-spacing:1px; text-transform:uppercase; color:rgba(17,17,17,0.55);
          transition:all 0.2s;
        }
        .pill:hover { border-color:#3D6B5E; color:#3D6B5E; }

        .tl-row {
          display:flex; gap:40px; padding:24px 0;
          border-top:1px solid rgba(17,17,17,0.1);
        }
        .tl-row:last-child { border-bottom:1px solid rgba(17,17,17,0.1); }

        .real-card {
          border:2px solid #111; padding:40px; background:#fff;
          transition:all 0.3s; position:relative;
          display:flex; flex-direction:column; height:100%;
        }
        .real-span { grid-column:1 / -1; }
        .real-card:hover { background:#131411; color:#EEECE8; }
        .real-card:hover .real-label { color:rgba(238,236,232,0.4); }
        .real-card:hover .real-num { color:#3D6B5E; }
        .real-card:hover .real-title { color:#EEECE8; }
        .real-card:hover .real-desc { color:rgba(238,236,232,0.55); }
        .real-card:hover .real-ctx { color:rgba(238,236,232,0.3); }

        .footer { border-top:2px solid #111; padding:40px 0; background:#EEECE8; }
        .footer a { color:rgba(17,17,17,0.5); text-decoration:none; transition:color 0.2s; }
        .footer a:hover { color:#3D6B5E; }

        .section-dark { background:#131411; color:#EEECE8; }
        .section-dark .tag { color:#3D6B5E; }
        .section-dark .h2 { color:#EEECE8; }
        .section-dark .body-text { color:rgba(238,236,232,0.5); }
        .section-dark .tl-row { border-color:rgba(238,236,232,0.1); }
        .section-dark .pill { border-color:rgba(238,236,232,0.15); color:rgba(238,236,232,0.45); }
        .section-dark .pill:hover { border-color:#3D6B5E; color:#3D6B5E; }
      `}</style>

      {/* NAV */}
      <nav className={`nav ${scrolled ? "sc" : ""}`}>
        <div className="ni">
          <div className="logo" onClick={() => go("accueil")}>CADENCE</div>
          <div className="nl">
            {SECTIONS.map(s => (
              <button key={s} className={`nlink ${active === s ? "act" : ""}`} onClick={() => go(s)}>{navLabels[s]}</button>
            ))}
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:20 }}>
            <div className="lang-sw">
              <button className={!en ? "on" : ""} onClick={() => setLang("fr")} aria-label="Version française">FR</button>
              <span>/</span>
              <button className={en ? "on" : ""} onClick={() => setLang("en")} aria-label="English version">EN</button>
            </div>
            <button className="hbg" onClick={() => setMenuOpen(!menuOpen)}><span /><span /><span /></button>
          </div>
        </div>
        <div className={`mm ${menuOpen ? "open" : ""}`}>
          {SECTIONS.map(s => (
            <button key={s} className="nlink" onClick={() => go(s)} style={{ fontSize:20, textAlign:"left" }}>{navLabels[s]}</button>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section id="accueil" style={{ minHeight:"100vh", display:"flex", flexDirection:"column", justifyContent:"flex-end", paddingBottom:0, paddingTop:80 }}>
        <div className="w" style={{ paddingBottom:48 }}>
          <Reveal>
            <div className="tag">{t.heroTag}</div>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="hero-h1" style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:"clamp(80px,14vw,176px)", fontWeight:900, lineHeight:0.88, letterSpacing:"-3px", marginBottom:0, textTransform:"uppercase", color:"#111", maxWidth:1200 }}>
              {t.h1a}<br />
              <span style={{ color:"#3D6B5E", fontStyle:"italic" }}>{t.h1b}</span><br />
              {t.h1c}
            </h1>
          </Reveal>
        </div>

        {/* MARQUEE */}
        <Reveal delay={0.15}>
          <div className="marquee-wrap">
            <div className="marquee-track">
              {Array(2).fill(t.marquee).flat().map((item, i) => (
                <span key={i} className="marquee-item">{item} <span className="marquee-dot">·</span></span>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="w" style={{ paddingTop:48, paddingBottom:64 }}>
          <Reveal delay={0.2}>
            <div style={{ display:"flex", gap:64, alignItems:"flex-start", flexWrap:"wrap" }}>
              <p className="body-text" style={{ maxWidth:440 }}>
                {t.heroText}
              </p>
              <div style={{ display:"flex", gap:12, flexWrap:"wrap", paddingTop:2 }}>
                <button className="btn" onClick={() => go("contact")}>{t.ctaTalk}</button>
                <button className="btn-ghost" onClick={() => go("offres")}>{t.ctaOffers}</button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="stats-r" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:0, marginTop:80, paddingTop:40, borderTop:"2px solid #111" }}>
              {[
                { v:"10+", l:t.stats[0] },
                { v:"5M€+", l:t.stats[1] },
                { v:"250+", l:t.stats[2] },
                { v:">110%", l:t.stats[3] },
              ].map((s, i) => (
                <div key={i} style={{ padding:"0 0 0 40px", borderLeft: i === 0 ? "none" : "1px solid rgba(17,17,17,0.1)" }}>
                  <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:"clamp(40px,5vw,64px)", fontWeight:900, lineHeight:1, color:"#111", letterSpacing:"-1px" }}>{s.v}</div>
                  <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:11, color:"rgba(17,17,17,0.45)", letterSpacing:3, textTransform:"uppercase", fontWeight:700, marginTop:4 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* À PROPOS */}
      <section id="apropos" style={{ padding:"120px 0", background:"#111", color:"#EEECE8" }}>
        <div className="w">
          <div className="ab-grid" style={{ display:"grid", gridTemplateColumns:"400px 1fr", gap:80, alignItems:"start" }}>
            <Reveal>
              <div style={{ position:"sticky", top:100 }}>
                <div style={{ position:"relative", overflow:"hidden" }}>
                  <img
                    src={PHOTO_SRC}
                    alt="Nicolas Pluvert"
                    style={{ width:"100%", aspectRatio:"3/4", objectFit:"cover", objectPosition:"center top", display:"block", filter:"grayscale(100%) contrast(1.1)" }}
                  />
                  {/* Overlay with name */}
                  <div style={{ position:"absolute", bottom:0, left:0, right:0, padding:"24px", background:"linear-gradient(to top, rgba(17,17,17,0.95), transparent)" }}>
                    <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:11, letterSpacing:4, textTransform:"uppercase", color:"#3D6B5E", fontWeight:700, marginBottom:4 }}>{t.founder}</div>
                    <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:28, fontWeight:800, letterSpacing:1, textTransform:"uppercase", color:"#EEECE8" }}>Nicolas Pluvert</div>
                  </div>
                </div>
                <div style={{ marginTop:24, display:"flex", flexWrap:"wrap", gap:6 }}>
                  {["SKEMA Business School","Bucks New University","IUT Paul Sabatier"].map((f, i) => (
                    <span key={i} className="pill" style={{ borderColor:"rgba(238,236,232,0.15)", color:"rgba(238,236,232,0.4)" }}>{f}</span>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <div>
                <div className="tag">{t.aboutTag}</div>
                <h2 style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:"clamp(48px,6vw,80px)", fontWeight:900, lineHeight:0.9, letterSpacing:"-1px", textTransform:"uppercase", color:"#EEECE8", marginBottom:32 }}>
                  {t.aboutH2a}<br />
                  <span style={{ color:"#3D6B5E", fontStyle:"italic" }}>{t.aboutH2b}</span>
                </h2>
                <p style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:22, fontWeight:400, fontStyle:"italic", lineHeight:1.4, color:"rgba(238,236,232,0.6)", marginBottom:28, maxWidth:500 }}>
                  {t.aboutLead}
                </p>
                <p className="body-text" style={{ color:"rgba(238,236,232,0.5)", marginBottom:20 }}>
                  {t.aboutP1}
                </p>
                <p className="body-text" style={{ color:"rgba(238,236,232,0.5)", marginBottom:40 }}>
                  {t.aboutP2}
                </p>
                <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                  {t.skills.map((c, i) => (
                    <span key={i} className="pill" style={{ borderColor:"rgba(238,236,232,0.15)", color:"rgba(238,236,232,0.4)" }}>{c}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* OFFRES */}
      <section id="offres" style={{ padding:"120px 0" }}>
        <div className="w">
          <Reveal>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", flexWrap:"wrap", gap:24, marginBottom:48 }}>
              <div>
                <div className="tag">{t.offersTag}</div>
                <h2 className="h2">{t.offersH2}</h2>
              </div>
              <p className="body-text" style={{ maxWidth:360, textAlign:"right" }}>
                {t.offersIntro}
              </p>
            </div>
          </Reveal>
          <div>
            {packages.map((pkg, i) => {
              const isOpen = expPkg === pkg.id;
              return (
                <Reveal key={pkg.id} delay={i * 0.04}>
                  <div className={`pkg-item ${isOpen ? "open" : ""}`} onClick={() => setExpPkg(isOpen ? null : pkg.id)}>
                    <div style={{ display:"flex", gap:32, alignItems:"flex-start" }}>
                      <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:13, fontWeight:800, letterSpacing:2, color: isOpen ? "#3D6B5E" : "rgba(17,17,17,0.2)", minWidth:48, paddingTop:8, transition:"color 0.3s" }}>{pkg.n}</div>
                      <div style={{ flex:1 }}>
                        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:12 }}>
                          <div>
                            <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:11, letterSpacing:3, textTransform:"uppercase", color:"rgba(17,17,17,0.4)", marginBottom:4 }}>{pkg.sub}</div>
                            <h3 style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:"clamp(28px,4vw,40px)", fontWeight:800, textTransform:"uppercase", letterSpacing:"-0.5px", lineHeight:1 }}>{pkg.title}</h3>
                          </div>
                          <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:12, letterSpacing:3, fontWeight:700, color: isOpen ? "#3D6B5E" : "rgba(17,17,17,0.3)", transition:"color 0.3s", paddingTop:8, textTransform:"uppercase" }}>
                            {isOpen ? t.close : t.open}
                          </div>
                        </div>
                        <div style={{ maxHeight: isOpen ? 800 : 0, overflow:"hidden", transition:"max-height 0.5s cubic-bezier(0.16,1,0.3,1), opacity 0.4s", opacity: isOpen ? 1 : 0 }}>
                          <p className="body-text" style={{ marginTop:20, marginBottom:20 }}>{pkg.desc}</p>
                          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:8, marginBottom:16 }}>
                            {pkg.deliverables.map((d, j) => (
                              <div key={j} style={{ display:"flex", gap:8, alignItems:"flex-start" }}>
                                <span style={{ color:"#3D6B5E", fontFamily:"'Barlow Condensed',sans-serif", fontWeight:800, fontSize:14, marginTop:1, flexShrink:0 }}>→</span>
                                <span style={{ fontFamily:"'Barlow',sans-serif", fontSize:13, lineHeight:1.6, color:"rgba(17,17,17,0.6)" }}>{d}</span>
                              </div>
                            ))}
                          </div>
                          <div style={{ fontFamily:"'Barlow',sans-serif", fontSize:13, color:"rgba(17,17,17,0.45)", fontStyle:"italic", paddingTop:16, borderTop:"1px solid rgba(17,17,17,0.08)" }}>
                            {t.forWho}{pkg.ideal}
                          </div>
                          <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:12, fontWeight:700, letterSpacing:2, textTransform:"uppercase", color:"#3D6B5E", paddingTop:10 }}>
                            {t.format}{pkg.format}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* RÉALISATIONS */}
      <section id="realisations" style={{ padding:"120px 0", background:"#111", color:"#EEECE8" }}>
        <div className="w">
          <Reveal>
            <div className="tag">{t.realTag}</div>
            <h2 className="h2" style={{ color:"#EEECE8" }}>{t.realH2}</h2>
          </Reveal>
          <div className="real-grid" style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:1, background:"rgba(238,236,232,0.08)", marginTop:48, alignItems:"stretch" }}>
            {realisations.map((r, i) => (
              <Reveal key={i} delay={i * 0.08} className={realisations.length % 2 && i === realisations.length - 1 ? "real-span" : ""}>
                <div className="real-card" style={{ background:"#111", borderColor:"rgba(238,236,232,0.1)" }}>
                  <div className="real-ctx" style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:11, letterSpacing:3, textTransform:"uppercase", color:"rgba(238,236,232,0.3)", marginBottom:24, transition:"color 0.3s" }}>{r.ctx}</div>
                  <div className="real-num" style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:"clamp(64px,8vw,96px)", fontWeight:900, color:"#3D6B5E", lineHeight:0.85, letterSpacing:"-2px", marginBottom:4, transition:"color 0.3s" }}>{r.result}</div>
                  <div className="real-label" style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:11, letterSpacing:4, textTransform:"uppercase", color:"rgba(238,236,232,0.4)", marginBottom:24, fontWeight:700, transition:"color 0.3s" }}>{r.resultLabel}</div>
                  <h4 className="real-title" style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:26, fontWeight:800, textTransform:"uppercase", letterSpacing:"-0.3px", color:"#EEECE8", marginBottom:12, transition:"color 0.3s" }}>{r.title}</h4>
                  <p className="real-desc body-text" style={{ fontSize:13, color:"rgba(238,236,232,0.5)", transition:"color 0.3s" }}>{r.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TÉMOIGNAGES */}
      {TESTIMONIALS.length > 0 && (
      <section id="temoignages" style={{ padding:"120px 0" }}>
        <div className="w">
          <Reveal>
            <div className="tag">{t.testiTag}</div>
            <h2 className="h2">{t.testiH2}</h2>
          </Reveal>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(320px,1fr))", gap:56, marginTop:48 }}>
            {TESTIMONIALS.map((q, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div style={{ borderLeft:"2px solid #3D6B5E", padding:"4px 0 4px 32px", maxWidth:820, display:"flex", flexDirection:"column", gap:24 }}>
                  <p style={{ fontFamily:"'Barlow',sans-serif", fontSize:16, fontStyle:"italic", lineHeight:1.75, color:"rgba(17,17,17,0.7)", whiteSpace:"pre-line" }}>« {en && q.quoteEn ? q.quoteEn : q.quote} »</p>
                  <div>
                    <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:16, fontWeight:800, textTransform:"uppercase", letterSpacing:1, color:"#111" }}>{q.name}</div>
                    <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:12, letterSpacing:3, textTransform:"uppercase", color:"#3D6B5E", fontWeight:700, marginTop:4 }}>{en && q.roleEn ? q.roleEn : q.role} · {q.company}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* ÉCOSYSTÈME */}
      <section id="ecosysteme" style={{ padding:"120px 0" }}>
        <div className="w">
          <Reveal>
            <div className="tag">{t.ecoTag}</div>
            <h2 className="h2">{t.ecoH2a}<br />{t.ecoH2b}</h2>
          </Reveal>
          <div className="eco-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:80, marginTop:48 }}>
            <Reveal>
              <div>
                <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:12, fontWeight:800, letterSpacing:4, textTransform:"uppercase", borderBottom:"2px solid #111", paddingBottom:12, marginBottom:32 }}>{t.ecoClients}</div>
                {Object.entries(clients).map(([cat, items]) => (
                  <div key={cat} style={{ marginBottom:28 }}>
                    <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:10, letterSpacing:3, textTransform:"uppercase", color:"#3D6B5E", fontWeight:700, marginBottom:10 }}>{cat}</div>
                    <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                      {items.map((it, j) => <span key={j} className="pill">{it}</span>)}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div>
                <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:12, fontWeight:800, letterSpacing:4, textTransform:"uppercase", borderBottom:"2px solid #111", paddingBottom:12, marginBottom:32 }}>{t.ecoPartners}</div>
                {Object.entries(partnerships).map(([cat, items]) => (
                  <div key={cat} style={{ marginBottom:28 }}>
                    <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:10, letterSpacing:3, textTransform:"uppercase", color:"#3D6B5E", fontWeight:700, marginBottom:10 }}>{cat}</div>
                    <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                      {items.map((it, j) => <span key={j} className="pill">{it}</span>)}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PARCOURS */}
      <section id="parcours" style={{ padding:"120px 0", background:"#111", color:"#EEECE8" }}>
        <div className="w">
          <Reveal>
            <div className="tag">{t.careerTag}</div>
            <h2 className="h2" style={{ color:"#EEECE8" }}>{t.careerH2}</h2>
          </Reveal>
          <div style={{ maxWidth:800, marginTop:48 }}>
            {milestones.map((m, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <div className="tl-row" style={{ borderColor:"rgba(238,236,232,0.08)" }}>
                  <div style={{ minWidth:72 }}>
                    <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:26, fontWeight:900, color: m.current ? "#3D6B5E" : "rgba(238,236,232,0.2)", letterSpacing:"-0.5px" }}>{m.year}</div>
                  </div>
                  <div>
                    <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:20, fontWeight:800, textTransform:"uppercase", letterSpacing:"0.3px", color:"#EEECE8", marginBottom:2 }}>{m.role}</div>
                    <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:11, color:"#3D6B5E", letterSpacing:3, textTransform:"uppercase", marginBottom:8, fontWeight:700 }}>{m.co}</div>
                    <div className="body-text" style={{ fontSize:13, color:"rgba(238,236,232,0.45)" }}>{m.desc}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding:"120px 0" }}>
        <div className="w">
          <Reveal>
            <div className="tag">Contact</div>
            <h2 className="h2" style={{ fontSize:"clamp(64px,10vw,140px)" }}>
              {t.contactH2a}<br />
              <span style={{ color:"#3D6B5E", fontStyle:"italic" }}>{t.contactH2b}</span>
            </h2>
            <p className="body-text" style={{ maxWidth:440, marginBottom:48 }}>
              {t.contactText}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div style={{ display:"flex", gap:12, flexWrap:"wrap", marginBottom:40 }}>
              <a href="mailto:pluvertnicolas@gmail.com" className="btn" style={{ textDecoration:"none" }}>
                pluvertnicolas@gmail.com →
              </a>
            </div>
            <div style={{ display:"flex", gap:32, flexWrap:"wrap", fontFamily:"'Barlow Condensed',sans-serif", fontSize:13, fontWeight:600, letterSpacing:2, textTransform:"uppercase", color:"rgba(17,17,17,0.4)" }}>
              <span>+33 6 69 66 70 34</span>
              <a href="https://www.linkedin.com/in/nicolas-pluvert" target="_blank" rel="noopener" style={{ color:"rgba(17,17,17,0.4)", textDecoration:"none", transition:"color 0.2s" }} onMouseEnter={e=>e.target.style.color="#3D6B5E"} onMouseLeave={e=>e.target.style.color="rgba(17,17,17,0.4)"}>LinkedIn →</a>
              <span>Bordeaux, France</span>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="footer">
        <div className="w" style={{ display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:16 }}>
          <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:18, fontWeight:900, letterSpacing:4, textTransform:"uppercase" }}>CADENCE</div>
          <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:12, color:"rgba(17,17,17,0.4)", letterSpacing:2, textTransform:"uppercase" }}>© {new Date().getFullYear()} Nicolas Pluvert</div>
        </div>
      </footer>
    </div>
  );
}
