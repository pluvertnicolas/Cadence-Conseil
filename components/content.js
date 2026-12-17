export const PHOTO_SRC = "/nicolas-pluvert.jpg";

export const SECTIONS = ["accueil", "apropos", "offres", "realisations", "ecosysteme", "parcours", "contact"];
export const NAV_LABELS = { accueil: "Accueil", apropos: "À propos", offres: "Offres", ecosysteme: "Écosystème", parcours: "Parcours", realisations: "Réalisations", contact: "Contact" };

export const PACKAGES = [
  { id: "ia", n: "01", title: "IA & Opérations Média", sub: "Opérations augmentées", desc: "Audit de vos process sales, supply, opérations et CSM, puis déploiement de workflows IA dans chaque pôle et entre les pôles. Je ne livre pas un outil : je fais en sorte que les équipes l'utilisent, et je mesure le temps gagné.", deliverables: ["Cartographie des process et des irritants par pôle", "Cas d'usage IA chiffrés en heures gagnées", "Workflows IA en production et documentés", "Formation, référents internes et suivi de l'adoption"], ideal: "Agences, régies et ad tech dont les équipes passent trop de temps sur des tâches répétitives : briefs, plans média, reporting, relances.", format: "Diagnostic 5 jours, puis déploiement par pôle sur 6 à 8 semaines" },
  { id: "ctv", n: "02", title: "CTV & Partenariats", sub: "Offre et supply", desc: "Structuration ou lancement de votre offre CTV : sourcing de la supply premium, construction et activation des partenariats ad tech, outils de recommandation de plans média, pricing et maîtrise de la marge. Une expertise construite avec le lancement de l'offre CTV de Mozoo, puis 6 mois au sein des équipes supply d'une plateforme de decisioning CTV.", deliverables: ["Cartographie de la supply CTV et des partenaires", "Offre CTV packagée : formats, ciblages, pricing", "Outil de recommandation de plans média CTV", "Activation et suivi des partenariats"], ideal: "Agences et trading desks qui lancent la CTV, ad tech qui ouvrent le marché français, éditeurs et plateformes qui monétisent leur inventaire.", format: "Mission de 4 à 8 semaines ou temps partagé" },
  { id: "ops", n: "03", title: "Direction des Opérations à temps partagé", sub: "Pilotage senior", desc: "Un directeur des opérations média intégré à vos équipes, 2 à 3 jours par semaine. Organisation des équipes, rituels clients, pilotage de la marge et IA intégrée au quotidien. Le niveau d'un directeur des opérations, sans le coût d'un recrutement.", deliverables: ["Organisation et rituels des équipes ops", "Process de suivi client (kick off, bilans, post mortem)", "Pilotage de la marge et des KPIs", "Intégration de l'IA dans les routines"], ideal: "Agences et ad tech sans directeur des opérations, ou en phase de croissance ou de pivot.", format: "Temps partagé, 2 à 3 jours par semaine, 3 à 6 mois" },
  { id: "audit", n: "04", title: "Audit & Stratégie Média", sub: "Point de départ", desc: "Diagnostic complet de votre écosystème média. Mix canal, performances, outils, organisation. Livrable : recommandation stratégique actionnable avec plan d'action priorisé.", deliverables: ["Audit de l'existant (mix média, KPIs, outils)", "Benchmark sectoriel", "Recommandation stratégique", "Plan d'action priorisé"], ideal: "Annonceurs et agences qui veulent un regard extérieur senior avant d'engager des budgets ou de revoir leur organisation.", format: "Mission courte, 2 à 4 semaines" },
  { id: "pme", n: "05", title: "Automatisation & Adaptation des Process", sub: "TPE et PME", desc: "Automatisation des tâches qui vous prennent du temps chaque semaine : CRM, base clients, suivi de stock, gestion des leads et relances. Avec des outils légers, adaptés à votre façon de travailler, que vous gardez en main sans dépendre d'un prestataire.", deliverables: ["Audit des tâches répétitives", "CRM ou base de données structurée", "Workflows de suivi et de relance", "Prise en main et documentation"], ideal: "Dirigeants de TPE et PME, indépendants qui se lancent et veulent structurer leur activité dès le départ.", format: "Forfait en 3 niveaux, 2 à 6 semaines" },
];

export const REALISATIONS = [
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

export const MILESTONES = [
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
export const TESTIMONIALS = [
];

export const CLIENTS = { "Big 6": ["Havas","Publicis","GroupM WPP","Dentsu","Omnicom","IPG"], "Agences indép.": ["Artefact","Space","Mazarine Digitale"], "Annonceurs": ["Deezer","Chanel","Cdiscount","Commission européenne","ALL Accor"], "Ad tech": ["Olyzon"] };
export const PARTNERSHIPS = { "AdTech & IA Platform": ["XPLN","DoubleVerify","Greenbids","Celtra","Supplyfinder","Adform","Hawk","Adsquare","Olyzon"], "Data": ["LiveRamp","Implicit","Zeotap","Sirdata","First ID"], "Supply": ["Condé Nast","CMI","Prisma Media","Régie Le Figaro","StampTV","366"], "RSE": ["Scope3","AdForGood"] };


// ===================== VERSION ANGLAISE =====================
// Pour modifier un texte anglais, faire Ctrl+F sur le texte et le changer ici.

export const NAV_LABELS_EN = { accueil: "Home", apropos: "About", offres: "Services", ecosysteme: "Ecosystem", parcours: "Career", realisations: "Case studies", contact: "Contact" };

export const PACKAGES_EN = [
  { id: "ia", n: "01", title: "AI & Media Operations", sub: "Augmented operations", desc: "Audit of your sales, supply, operations and CSM processes, then rollout of AI workflows within and across teams. I don't just hand over a tool: I make sure teams actually use it, and I measure the time saved.", deliverables: ["Process and pain point mapping by team", "AI use cases quantified in hours saved", "AI workflows in production and documented", "Training, internal champions and adoption tracking"], ideal: "Agencies, media sales houses and ad tech companies whose teams spend too much time on repetitive tasks: briefs, media plans, reporting, follow ups.", format: "5 day diagnostic, then rollout by team over 6 to 8 weeks" },
  { id: "ctv", n: "02", title: "CTV & Partnerships", sub: "Offer and supply", desc: "Building or launching your CTV offer: premium supply sourcing, ad tech partnerships set up and activated, media plan recommendation tools, pricing and margin control. Expertise built by launching Mozoo's CTV offer, then 6 months within the supply team of a CTV decisioning platform.", deliverables: ["CTV supply and partner mapping", "Packaged CTV offer: formats, targeting, pricing", "CTV media plan recommendation tool", "Partnership activation and follow up"], ideal: "Agencies and trading desks launching CTV, ad tech companies entering the French market, publishers and platforms monetising their inventory.", format: "4 to 8 week project or part time engagement" },
  { id: "ops", n: "03", title: "Fractional Head of Operations", sub: "Senior leadership", desc: "A media head of operations embedded in your teams, 2 to 3 days a week. Team organisation, client rituals, margin control and AI built into daily routines. Senior operations leadership without the cost of a full time hire.", deliverables: ["Ops team organisation and rituals", "Client follow up process (kick off, reviews, post mortem)", "Margin and KPI management", "AI built into routines"], ideal: "Agencies and ad tech companies without a head of operations, or going through growth or a pivot.", format: "Part time, 2 to 3 days a week, 3 to 6 months" },
  { id: "audit", n: "04", title: "Media Audit & Strategy", sub: "Starting point", desc: "A full diagnostic of your media ecosystem: channel mix, performance, tools, organisation. Deliverable: an actionable strategic recommendation with a prioritised action plan.", deliverables: ["Current state audit (media mix, KPIs, tools)", "Industry benchmark", "Strategic recommendation", "Prioritised action plan"], ideal: "Advertisers and agencies who want a senior outside view before committing budgets or reorganising.", format: "Short project, 2 to 4 weeks" },
  { id: "pme", n: "05", title: "Process Automation & Adaptation", sub: "Small and mid sized businesses", desc: "Automation of the tasks that eat up your time every week: CRM, customer database, stock tracking, lead management and follow ups. With lightweight tools, adapted to the way you work, that you keep control of without depending on a provider.", deliverables: ["Audit of repetitive tasks", "Structured CRM or database", "Follow up and reminder workflows", "Handover and documentation"], ideal: "Owners of small and mid sized businesses, and founders who want to structure their business from day one.", format: "Fixed price in 3 tiers, 2 to 6 weeks" },
];

export const REALISATIONS_EN = [
  { title: "CTV process automation", ctx: "Olyzon · 2026", result: "6 months", resultLabel: "PRESALES AND CAMPAIGN SETUP", desc: "Supply & Operations engagement for Olyzon, a CTV decisioning platform (US and Europe). Working within the teams and alongside the supply leadership, contributed to automating presales and campaign setup processes: media planning, tailored channel lists, decisioning environments, partnership compliance. Goal: smoother campaign launches." },
  { title: "NOVO19 launch", ctx: "Olyn Group · 2025", result: "€1.45M", resultLabel: "PROJECTED BUDGET", desc: "Led the overall media strategy for the launch tender of NOVO19, a new national DTT channel in France. Media outlines, media mix, budget split by broadcaster and reach estimates by phase. A 4 phase strategy across 6 levers, 62M cumulative reach. Tender won." },
  { title: "European Commission", ctx: "Mozoo · 2023·2025", result: "€3.05M", resultLabel: "BUDGET MANAGED", desc: "Built and supervised the media plan across the 27 EU countries. Channel mix, publisher selection, tech partnerships for viewability and brand safety, brand lift survey. Budget grew from €450K in 2023 to €1.4M in 2025 thanks to operational quality and client relationship." },
  { title: "Guaranteed attention offer", ctx: "Mozoo · 2023·2025", result: "40%", resultLabel: "LOWER ATTENTIVE CPM", desc: "Co-built a pioneering offer with DoubleVerify. Optimisation on attention and media quality metrics (viewability, brand safety, ad fraud) delivering a significant drop in attentive CPM. Billing on authentic impressions only." },
  { title: "CTV offer", ctx: "Mozoo · 2023·2025", result: "0→1", resultLabel: "OFFER BUILT", desc: "Launched a brand new CTV offer for Mozoo in a market still taking shape, representing 49% of video display in France. Built broadcaster partnerships (SVOD, IPTV, OTT), media plans and adapted the offer to digital video usage." },
  { title: "Video offer launch", ctx: "Mozoo · 2022·2024", result: "+50%", resultLabel: "MEDIA REVENUE", desc: "Designed and rolled out a full video offer with premium publisher partnerships (StampTV, M6+, MyCanal), pricing structure and go to market. Became the agency's number one growth driver." },
  { title: "Media plan automation", ctx: "Mozoo · 2024·2025", result: "AI", resultLabel: "BRIEF→PLAN", desc: "Designed an automated workflow in Trello with an LLM (ChatGPT) to turn a client brief into targeting recommendations, audience insights and a first media plan draft. Prompt writing, technical coordination, rollout to the teams. More personalisation and consistent quality at scale." },
];

export const MILESTONES_EN = [
  { year: "2026", role: "Supply & Operations Consultant", co: "Olyzon · Freelance engagement", desc: "CTV decisioning platform. Within the supply team, contributed to automating presales and CTV campaign setup processes.", current: true },
  { year: "2025", role: "Founder", co: "Cadence Conseil", desc: "Launched Cadence Conseil. Supporting agencies, media sales houses and ad tech companies on AI applied to operations, CTV and media strategy.", current: true },
  { year: "2024", role: "Head of Media Planning & Strategy", co: "Olyn Group · Mozoo", desc: "€5M+ budget, 250+ campaigns/year, team of 8." },
  { year: "2023", role: "Head of Operations", co: "Mozoo", desc: "Ad tech partnerships, video offer launch." },
  { year: "2019", role: "CSM Project Director", co: "Mozoo", desc: "+10% annual revenue, NRR >110%." },
  { year: "2017", role: "Key Account Manager", co: "Mozoo", desc: "Agency and advertiser client portfolios." },
];

export const CLIENTS_EN = { "Big 6": ["Havas","Publicis","GroupM WPP","Dentsu","Omnicom","IPG"], "Independent agencies": ["Artefact","Space","Mazarine Digitale"], "Advertisers": ["Deezer","Chanel","Cdiscount","European Commission","ALL Accor"], "Ad tech": ["Olyzon"] };
export const PARTNERSHIPS_EN = { "AdTech & AI Platform": ["XPLN","DoubleVerify","Greenbids","Celtra","Supplyfinder","Adform","Hawk","Adsquare","Olyzon"], "Data": ["LiveRamp","Implicit","Zeotap","Sirdata","First ID"], "Supply": ["Condé Nast","CMI","Prisma Media","Régie Le Figaro","StampTV","366"], "CSR": ["Scope3","AdForGood"] };

// Textes de l'interface, français puis anglais
export const UI = {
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
