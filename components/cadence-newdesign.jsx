"use client";

import { useState, useEffect, useRef } from "react";
import {
  PHOTO_SRC, PACKAGES, PACKAGES_EN, REALISATIONS, REALISATIONS_EN,
  MILESTONES, MILESTONES_EN, TESTIMONIALS, CLIENTS, CLIENTS_EN,
  PARTNERSHIPS, PARTNERSHIPS_EN, UI,
} from "./content";

// Couleurs dominantes de Cadence, conservées de la version précédente
const C = { paper: "#EEECE8", soft: "#F7F6F3", ink: "#111111", green: "#3D6B5E", greenLight: "#DCE5E1" };

const EMAIL = "pluvertnicolas@gmail.com";

// Textes propres au nouveau design, français puis anglais
const T = {
  fr: {
    nav: { apropos: "À propos", offres: "Expertise", realisations: "Réalisations", parcours: "Parcours", contact: "Contact" },
    cta: "Me contacter",
    heroKicker: "Consultant indépendant · Bordeaux et Paris",
    heroRole: "Opérations média, CTV & IA",
    heroBtn: "Travaillons ensemble",
    heroBtn2: "Voir l'expertise",
    available: "Disponible pour de nouvelles missions",
    s1: "À propos", s1h: "Consultant ops, CTV & IA, entre Bordeaux et Paris.",
    education: "Formation",
    skillsLabel: "Compétences",
    s2: "Expertise", s2h: "Cinq offres, un même objectif : des opérations qui tournent.",
    details: "Détails", hide: "Masquer",
    deliverables: "Livrables", forWho: "Pour qui", format: "Format",
    s3: "Réalisations", s3h: "Des résultats chiffrés, pas des promesses.",
    s4: "Écosystème", s4h: "Clients et partenaires.",
    s5: "Parcours", s5h: "Dix ans en agence digitale, de l'account management à la direction des opérations.",
    present: "Aujourd'hui",
    s6: "Contact", s6h: "Travaillons ensemble.",
    contactText: "Premier appel de cadrage sans engagement. Je reviens sous 24h.",
    fFirst: "Prénom", fLast: "Nom", fEmail: "Email", fCompany: "Entreprise", fMsg: "Votre besoin en quelques lignes", fSend: "Envoyer",
    fNote: "Le bouton ouvre votre messagerie avec le message prêt à partir.",
    subject: "Prise de contact via cadence-conseil",
    testi: "Témoignages",
    rights: "Tous droits réservés",
  },
  en: {
    nav: { apropos: "About", offres: "Expertise", realisations: "Case studies", parcours: "Career", contact: "Contact" },
    cta: "Get in touch",
    heroKicker: "Independent consultant · Bordeaux and Paris",
    heroRole: "Media operations, CTV & AI",
    heroBtn: "Let's work together",
    heroBtn2: "See expertise",
    available: "Available for new engagements",
    s1: "About", s1h: "Ops, CTV & AI consultant, between Bordeaux and Paris.",
    education: "Education",
    skillsLabel: "Skills",
    s2: "Expertise", s2h: "Five services, one goal: operations that run.",
    details: "Details", hide: "Hide",
    deliverables: "Deliverables", forWho: "Who it's for", format: "Format",
    s3: "Case studies", s3h: "Measured results, not promises.",
    s4: "Ecosystem", s4h: "Clients and partners.",
    s5: "Career", s5h: "Ten years in digital agencies, from account management to head of operations.",
    present: "Today",
    s6: "Contact", s6h: "Let's work together.",
    contactText: "Free scoping call, no commitment. I reply within 24 hours.",
    fFirst: "First name", fLast: "Last name", fEmail: "Email", fCompany: "Company", fMsg: "Your needs in a few lines", fSend: "Send",
    fNote: "The button opens your email app with the message ready to send.",
    subject: "Contact via cadence-conseil",
    testi: "Testimonials",
    rights: "All rights reserved",
  },
};

const NAV = ["apropos", "offres", "realisations", "parcours", "contact"];

function Reveal({ children, delay = 0, className = "", style }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.08 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} style={{
      ...style,
      opacity: vis ? 1 : 0,
      transform: vis ? "none" : "translateY(18px)",
      transition: `opacity .7s ease ${delay}s, transform .7s ease ${delay}s`,
    }}>{children}</div>
  );
}

function SectionHead({ n, label, title }) {
  return (
    <Reveal className="sh">
      <div className="sh-label"><span>{n}.</span> {label}</div>
      <h2 className="sh-title">{title}</h2>
    </Reveal>
  );
}

export default function CadenceNewDesign() {
  const [lang, setLang] = useState("fr");
  const [open, setOpen] = useState(null);
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [form, setForm] = useState({ first: "", last: "", email: "", company: "", msg: "" });

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("lang");
    const saved = window.localStorage.getItem("cadence-lang");
    const initial = q === "en" || q === "fr" ? q : saved === "en" || saved === "fr" ? saved : (navigator.language || "fr").toLowerCase().startsWith("fr") ? "fr" : "en";
    setLang(initial);
    const fn = () => setScrolled(window.scrollY > 30);
    fn();
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem("cadence-lang", lang);
  }, [lang]);

  const en = lang === "en";
  const t = T[lang];
  const u = UI[lang];
  const packages = en ? PACKAGES_EN : PACKAGES;
  const realisations = en ? REALISATIONS_EN : REALISATIONS;
  const milestones = en ? MILESTONES_EN : MILESTONES;
  const clients = en ? CLIENTS_EN : CLIENTS;
  const partnerships = en ? PARTNERSHIPS_EN : PARTNERSHIPS;

  const go = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMenu(false); };

  const send = (e) => {
    e.preventDefault();
    const body = `${form.msg}\n\n${form.first} ${form.last}${form.company ? `, ${form.company}` : ""}\n${form.email}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(body)}`;
  };

  // Numérotation des sections : la section témoignages ne s'affiche que si la liste est remplie
  const hasTesti = TESTIMONIALS.length > 0;
  const num = (i) => String(i).padStart(2, "0");

  return (
    <div className="site">
      <style>{`
        * { margin:0; padding:0; box-sizing:border-box; }
        html { scroll-behavior:smooth; }
        body { background:${C.paper}; }
        ::selection { background:${C.green}; color:${C.paper}; }
        .site { font-family:'Karla', 'Helvetica Neue', Arial, sans-serif; background:${C.paper}; color:${C.ink}; min-height:100vh; overflow-x:hidden; -webkit-font-smoothing:antialiased; }
        .serif { font-family:'Karla',sans-serif; font-weight:800; }
        .w { max-width:1200px; margin:0 auto; padding:0 48px; }

        /* NAV */
        .nav { position:fixed; inset:0 0 auto 0; z-index:50; transition:background .3s, border-color .3s, padding .3s; padding:22px 0; border-bottom:1px solid transparent; }
        .nav.sc { background:rgba(238,236,232,.94); backdrop-filter:blur(10px); border-color:rgba(17,17,17,.08); padding:14px 0; }
        .nav-in { display:flex; align-items:center; justify-content:space-between; gap:24px; }
        .brand { cursor:pointer; line-height:1.1; background:none; border:none; text-align:left; color:${C.ink}; }
        .brand b { display:block; font-family:'Karla',sans-serif; font-weight:800; font-size:20px; letter-spacing:-.6px; }
        .brand small { font-size:10px; letter-spacing:2.5px; text-transform:uppercase; color:rgba(17,17,17,.5); }
        .links { display:flex; gap:32px; align-items:center; }
        .lk { background:none; border:none; cursor:pointer; font:inherit; font-size:13px; color:rgba(17,17,17,.65); letter-spacing:.3px; transition:color .2s; }
        .lk:hover { color:${C.green}; }
        .right { display:flex; align-items:center; gap:18px; }
        .lang { display:flex; gap:4px; font-size:12px; color:rgba(17,17,17,.3); }
        .lang button { background:none; border:none; cursor:pointer; font:inherit; font-weight:600; letter-spacing:1px; color:rgba(17,17,17,.35); padding:2px; }
        .lang button.on { color:${C.green}; }
        .btn { display:inline-flex; align-items:center; gap:10px; padding:14px 28px; border-radius:999px; background:${C.ink}; color:${C.paper}; border:1px solid ${C.ink}; font:inherit; font-size:13px; font-weight:500; letter-spacing:.4px; cursor:pointer; text-decoration:none; transition:background .25s, border-color .25s, color .25s; }
        .btn:hover { background:${C.green}; border-color:${C.green}; }
        .btn.sm { padding:10px 20px; font-size:12px; }
        .btn.ghost { background:transparent; color:${C.ink}; border-color:rgba(17,17,17,.25); }
        .btn.ghost:hover { border-color:${C.green}; color:${C.green}; background:transparent; }
        .hbg { display:none; background:none; border:none; cursor:pointer; flex-direction:column; gap:5px; padding:6px; }
        .hbg span { width:22px; height:1.5px; background:${C.ink}; display:block; }
        .mm { position:fixed; inset:0; background:${C.paper}; z-index:49; display:flex; flex-direction:column; justify-content:center; gap:18px; padding:0 32px; transform:translateY(-100%); transition:transform .4s cubic-bezier(.2,.8,.2,1); }
        .mm.open { transform:none; }
        .mm button { font-family:'Karla',sans-serif; font-weight:800; font-size:40px; letter-spacing:-1.2px; background:none; border:none; text-align:left; color:${C.ink}; cursor:pointer; }

        /* HERO */
        .hero { padding:150px 0 80px; }
        .hero-grid { display:grid; grid-template-columns:1.15fr .85fr; gap:72px; align-items:center; }
        .kicker { font-size:11px; letter-spacing:3px; text-transform:uppercase; color:rgba(17,17,17,.55); margin-bottom:28px; display:flex; align-items:center; gap:12px; }
        .kicker::before { content:''; width:32px; height:1px; background:${C.green}; }
        .name { font-family:'Karla',sans-serif; font-weight:800; font-size:clamp(60px,8vw,116px); line-height:.9; letter-spacing:-4px; }
        .role { font-family:'Karla',sans-serif; font-weight:700; font-size:clamp(24px,2.8vw,36px); letter-spacing:-.8px; color:${C.green}; margin:18px 0 28px; line-height:1.1; }
        .lead { font-size:16px; line-height:1.75; color:rgba(17,17,17,.68); max-width:520px; margin-bottom:36px; }
        .hero-ctas { display:flex; gap:12px; flex-wrap:wrap; }
        .portrait { position:relative; isolation:isolate; }
        .portrait img { width:100%; aspect-ratio:4/5; object-fit:cover; object-position:48% 30%; display:block; border-radius:2px; }
        .portrait::before { content:''; position:absolute; inset:24px -24px -24px 24px; background:${C.green}; z-index:-1; border-radius:2px; }
        .badge { position:absolute; left:-28px; bottom:36px; background:${C.paper}; padding:14px 18px; font-size:12px; display:flex; align-items:center; gap:10px; box-shadow:0 10px 30px rgba(17,17,17,.08); }
        .dot { width:8px; height:8px; border-radius:50%; background:${C.green}; box-shadow:0 0 0 4px ${C.greenLight}; }
        .stats { display:grid; grid-template-columns:repeat(4,1fr); margin-top:110px; border-top:1px solid rgba(17,17,17,.15); }
        .stat { padding:28px 24px 0 0; }
        .stat + .stat { padding-left:24px; border-left:1px solid rgba(17,17,17,.1); }
        .stat b { display:block; font-family:'Karla',sans-serif; font-weight:800; font-size:clamp(40px,4.5vw,58px); line-height:1; letter-spacing:-2px; }
        .stat span { font-size:11px; letter-spacing:2px; text-transform:uppercase; color:rgba(17,17,17,.5); }

        /* SECTIONS */
        section.blk { padding:130px 0; }
        .soft { background:${C.soft}; }
        .sh { margin-bottom:64px; max-width:820px; }
        .sh-label { font-size:12px; letter-spacing:3px; text-transform:uppercase; font-weight:500; margin-bottom:20px; color:${C.ink}; }
        .sh-label span { color:${C.green}; font-weight:600; }
        .sh-title { font-family:'Karla',sans-serif; font-weight:800; font-size:clamp(34px,4.2vw,56px); line-height:1.02; letter-spacing:-1.6px; }
        .body { font-size:15px; line-height:1.8; color:rgba(17,17,17,.66); }
        .mini { font-size:11px; letter-spacing:2.5px; text-transform:uppercase; color:${C.green}; font-weight:600; margin-bottom:14px; }

        /* ABOUT */
        .about { display:grid; grid-template-columns:1fr 1.2fr; gap:80px; }
        .quote { font-family:'Karla',sans-serif; font-weight:600; font-size:clamp(22px,2.2vw,28px); letter-spacing:-.4px; line-height:1.3; color:${C.ink}; border-left:2px solid ${C.green}; padding-left:28px; }
        .edu { margin-top:48px; }
        .edu li { list-style:none; padding:14px 0; border-bottom:1px solid rgba(17,17,17,.1); font-size:14px; color:rgba(17,17,17,.75); }
        .skills { display:flex; flex-wrap:wrap; gap:8px; margin-top:40px; }
        .chip { font-size:12px; padding:8px 14px; border:1px solid rgba(17,17,17,.15); border-radius:999px; color:rgba(17,17,17,.7); transition:all .2s; }
        .chip:hover { border-color:${C.green}; color:${C.green}; }

        /* OFFERS */
        .offers { display:grid; grid-template-columns:repeat(6,1fr); gap:24px; }
        .offer { grid-column:span 2; background:${C.soft}; display:flex; flex-direction:column; transition:transform .3s, box-shadow .3s; }
        .offer.wide { grid-column:span 3; }
        .offer:hover { box-shadow:0 18px 40px rgba(17,17,17,.07); }
        .offer-top { aspect-ratio:16/9; background:${C.green}; color:${C.paper}; display:flex; flex-direction:column; justify-content:space-between; padding:24px 28px; position:relative; overflow:hidden; }
        .offer:nth-child(2n) .offer-top { background:${C.ink}; }
        .offer-top .n { font-family:'Karla',sans-serif; font-weight:800; font-size:80px; line-height:.8; letter-spacing:-3px; opacity:.95; }
        .offer-top .sub { font-size:11px; letter-spacing:2.5px; text-transform:uppercase; opacity:.7; }
        .offer-top::after { content:''; position:absolute; right:-60px; top:-60px; width:200px; height:200px; border:1px solid rgba(238,236,232,.18); border-radius:50%; }
        .offer.wide .offer-top { aspect-ratio:auto; min-height:180px; }
        .offer-body { padding:28px; display:flex; flex-direction:column; flex:1; }
        .offer h3 { font-family:'Karla',sans-serif; font-weight:800; font-size:24px; line-height:1.12; letter-spacing:-.7px; margin-bottom:14px; }
        .offer .body { font-size:14px; flex:1; }
        .more { margin-top:22px; background:none; border:none; border-top:1px solid rgba(17,17,17,.12); padding-top:16px; text-align:left; cursor:pointer; font:inherit; font-size:12px; letter-spacing:2px; text-transform:uppercase; color:${C.green}; font-weight:600; display:flex; justify-content:space-between; }
        .det { overflow:hidden; transition:max-height .5s cubic-bezier(.2,.8,.2,1), opacity .4s; }
        .det ul { list-style:none; margin:18px 0; }
        .det li { font-size:13px; line-height:1.6; color:rgba(17,17,17,.7); padding:6px 0 6px 18px; position:relative; }
        .det li::before { content:''; position:absolute; left:0; top:14px; width:8px; height:1px; background:${C.green}; }
        .det p { font-size:13px; line-height:1.6; color:rgba(17,17,17,.6); margin-bottom:10px; }
        .det p b { color:${C.ink}; font-weight:600; }

        /* WORK */
        .work { display:flex; flex-direction:column; gap:28px; }
        .case { display:grid; grid-template-columns:5fr 7fr; background:${C.paper}; min-height:280px; }
        .case.flip { grid-template-columns:7fr 5fr; }
        .case.flip .case-vis { order:2; }
        .case-vis { background:${C.green}; color:${C.paper}; padding:40px; display:flex; flex-direction:column; justify-content:flex-end; position:relative; overflow:hidden; }
        .case:nth-child(3n+2) .case-vis { background:${C.ink}; }
        .case:nth-child(3n+3) .case-vis { background:${C.greenLight}; color:${C.ink}; }
        .case-vis .big { font-family:'Karla',sans-serif; font-weight:800; font-size:clamp(56px,6.4vw,96px); line-height:.9; letter-spacing:-3px; }
        .case-vis .lbl { font-size:11px; letter-spacing:2.5px; text-transform:uppercase; opacity:.75; margin-top:10px; }
        .case-vis .idx { position:absolute; top:32px; left:40px; font-size:12px; letter-spacing:2px; opacity:.6; }
        .case-txt { padding:44px 48px; display:flex; flex-direction:column; justify-content:center; }
        .case-txt .ctx { font-size:11px; letter-spacing:2.5px; text-transform:uppercase; color:rgba(17,17,17,.5); margin-bottom:12px; }
        .case-txt h3 { font-size:22px; font-weight:600; letter-spacing:1.5px; text-transform:uppercase; margin-bottom:16px; }

        /* ECOSYSTEM */
        .eco { display:grid; grid-template-columns:1fr 1fr; gap:80px; }
        .eco h3 { font-family:'Karla',sans-serif; font-weight:800; font-size:26px; letter-spacing:-.7px; padding-bottom:16px; border-bottom:1px solid ${C.ink}; margin-bottom:8px; }
        .eco-row { display:grid; grid-template-columns:150px 1fr; gap:20px; padding:18px 0; border-bottom:1px solid rgba(17,17,17,.1); }
        .eco-row .cat { font-size:11px; letter-spacing:2px; text-transform:uppercase; color:${C.green}; font-weight:600; padding-top:3px; }
        .eco-row .its { font-size:14px; line-height:1.7; color:rgba(17,17,17,.75); }

        /* CAREER */
        .tl { border-top:1px solid ${C.ink}; }
        .tl-item { display:grid; grid-template-columns:200px 1fr; gap:40px; padding:36px 0; border-bottom:1px solid rgba(17,17,17,.12); }
        .tl-meta { font-size:12px; letter-spacing:2px; text-transform:uppercase; color:rgba(17,17,17,.5); padding-top:6px; }
        .tl-meta .now { display:inline-flex; align-items:center; gap:8px; color:${C.green}; font-weight:600; }
        .tl-co { font-family:'Karla',sans-serif; font-weight:800; font-size:28px; line-height:1.1; letter-spacing:-.8px; margin-bottom:6px; }
        .tl-role { font-size:13px; letter-spacing:1.5px; text-transform:uppercase; font-weight:600; color:${C.green}; margin-bottom:10px; }

        /* TESTIMONIALS */
        .testi { display:grid; grid-template-columns:repeat(auto-fit,minmax(320px,1fr)); gap:24px; }
        .testi blockquote { background:${C.paper}; padding:40px; font-family:'Karla',sans-serif; font-weight:600; font-size:24px; line-height:1.35; }
        .testi cite { display:block; margin-top:24px; font-family:'Karla',sans-serif; font-style:normal; font-size:12px; letter-spacing:2px; text-transform:uppercase; color:${C.green}; }

        /* CONTACT */
        .contact { background:${C.ink}; color:${C.paper}; }
        .contact .sh-label { color:${C.paper}; }
        .contact .sh-label span { color:#7FA89B; }
        .contact .body { color:rgba(238,236,232,.62); }
        .ct-grid { display:grid; grid-template-columns:1fr 1.1fr; gap:80px; }
        .ct-info { margin-top:40px; }
        .ct-info a, .ct-info div { display:block; padding:16px 0; border-bottom:1px solid rgba(238,236,232,.12); color:${C.paper}; text-decoration:none; font-size:15px; transition:color .2s; }
        .ct-info a:hover { color:#7FA89B; }
        .ct-info small { display:block; font-size:10px; letter-spacing:2.5px; text-transform:uppercase; color:rgba(238,236,232,.45); margin-bottom:4px; }
        form { display:grid; grid-template-columns:1fr 1fr; gap:28px 24px; }
        form .full { grid-column:1 / -1; }
        label { display:block; font-size:11px; letter-spacing:2px; text-transform:uppercase; color:rgba(238,236,232,.55); margin-bottom:8px; }
        input, textarea { width:100%; background:transparent; border:none; border-bottom:1px solid rgba(238,236,232,.3); color:${C.paper}; font:inherit; font-size:15px; padding:8px 0 10px; outline:none; transition:border-color .2s; resize:vertical; }
        input:focus, textarea:focus { border-color:#7FA89B; }
        .contact .btn { background:${C.paper}; color:${C.ink}; border-color:${C.paper}; }
        .contact .btn:hover { background:${C.green}; border-color:${C.green}; color:${C.paper}; }
        .fnote { font-size:12px; color:rgba(238,236,232,.4); align-self:center; }

        footer { background:${C.ink}; color:rgba(238,236,232,.5); border-top:1px solid rgba(238,236,232,.1); padding:32px 0; font-size:12px; }
        .ft { display:flex; justify-content:space-between; align-items:center; gap:16px; flex-wrap:wrap; }
        .ft b { font-family:'Karla',sans-serif; font-weight:800; font-size:22px; color:${C.paper}; }
        .ft a { color:rgba(238,236,232,.6); text-decoration:none; margin-left:24px; }
        .ft a:hover { color:${C.paper}; }

        @media (max-width:960px) {
          .w { padding:0 24px; }
          .links, .right .btn { display:none; }
          .hbg { display:flex; }
          .hero { padding:120px 0 64px; }
          .hero-grid, .about, .eco, .ct-grid { grid-template-columns:1fr; gap:48px; }
          .portrait { max-width:440px; margin-right:24px; }
          .badge { left:-12px; }
          .stats { grid-template-columns:repeat(2,1fr); margin-top:72px; }
          .stat:nth-child(3) { padding-left:0; border-left:none; }
          .stat { padding-bottom:20px; }
          section.blk { padding:90px 0; }
          .offers { grid-template-columns:1fr; }
          .offer, .offer.wide { grid-column:auto; }
          .case, .case.flip { grid-template-columns:1fr; }
          .case.flip .case-vis { order:0; }
          .case-vis { min-height:220px; padding:32px; }
          .case-vis .idx { left:32px; }
          .case-txt { padding:32px; }
          .tl-item { grid-template-columns:1fr; gap:10px; }
          .eco-row { grid-template-columns:1fr; gap:6px; }
          form { grid-template-columns:1fr; }
          .ft a { margin-left:0; margin-right:20px; display:inline-block; margin-top:10px; }
          .ft > div { display:flex; flex-wrap:wrap; column-gap:20px; }
          .ft > div > span { width:100%; }
        }
      `}</style>

      {/* NAV */}
      <nav className={`nav ${scrolled ? "sc" : ""}`}>
        <div className="w nav-in">
          <button className="brand" onClick={() => go("accueil")}>
            <b>Nicolas Pluvert</b>
            <small>Cadence Conseil</small>
          </button>
          <div className="links">
            {NAV.map((s) => <button key={s} className="lk" onClick={() => go(s)}>{t.nav[s]}</button>)}
          </div>
          <div className="right">
            <div className="lang">
              <button className={!en ? "on" : ""} onClick={() => setLang("fr")} aria-label="Version française">FR</button>
              <span>/</span>
              <button className={en ? "on" : ""} onClick={() => setLang("en")} aria-label="English version">EN</button>
            </div>
            <button className="btn sm" onClick={() => go("contact")}>{t.cta}</button>
            <button className="hbg" aria-label="Menu" onClick={() => setMenu(!menu)}><span /><span /><span /></button>
          </div>
        </div>
      </nav>
      <div className={`mm ${menu ? "open" : ""}`}>
        {NAV.map((s) => <button key={s} onClick={() => go(s)}>{t.nav[s]}</button>)}
      </div>

      {/* HERO */}
      <header id="accueil" className="hero">
        <div className="w">
          <div className="hero-grid">
            <div>
              <Reveal><div className="kicker">{t.heroKicker}</div></Reveal>
              <Reveal delay={0.05}><h1 className="name">Nicolas<br />Pluvert</h1></Reveal>
              <Reveal delay={0.1}><div className="role">{t.heroRole}</div></Reveal>
              <Reveal delay={0.15}><p className="lead">{u.heroText}</p></Reveal>
              <Reveal delay={0.2} className="hero-ctas" style={{ display: "flex" }}>
                <button className="btn" onClick={() => go("contact")}>{t.heroBtn} →</button>
                <button className="btn ghost" onClick={() => go("offres")}>{t.heroBtn2}</button>
              </Reveal>
            </div>
            <Reveal delay={0.15} className="portrait">
              <img src={PHOTO_SRC} alt="Nicolas Pluvert" />
              <div className="badge"><span className="dot" />{t.available}</div>
            </Reveal>
          </div>
          <Reveal delay={0.25} className="stats">
            {[["10+", u.stats[0]], ["5M€+", u.stats[1]], ["250+", u.stats[2]], [">110%", u.stats[3]]].map(([v, l]) => (
              <div className="stat" key={l}><b>{v}</b><span>{l}</span></div>
            ))}
          </Reveal>
        </div>
      </header>

      {/* 01 À PROPOS */}
      <section id="apropos" className="blk soft">
        <div className="w">
          <SectionHead n="01" label={t.s1} title={t.s1h} />
          <div className="about">
            <Reveal>
              <p className="quote">{u.aboutLead}</p>
              <div className="edu">
                <div className="mini">{t.education}</div>
                <ul>
                  {["SKEMA Business School", "Bucks New University", "IUT Paul Sabatier"].map((f) => <li key={f}>{f}</li>)}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="body" style={{ marginBottom: 20 }}>{u.aboutP1}</p>
              <p className="body">{u.aboutP2}</p>
              <div className="mini" style={{ marginTop: 44 }}>{t.skillsLabel}</div>
              <div className="skills" style={{ marginTop: 0 }}>
                {u.skills.map((s) => <span key={s} className="chip">{s}</span>)}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02 EXPERTISE */}
      <section id="offres" className="blk">
        <div className="w">
          <SectionHead n="02" label={t.s2} title={t.s2h} />
          <div className="offers">
            {packages.map((p, i) => {
              const isOpen = open === p.id;
              return (
                <Reveal key={p.id} delay={(i % 3) * 0.06} className={`offer ${i >= 3 ? "wide" : ""}`}>
                  <div className="offer-top">
                    <span className="sub">{p.sub}</span>
                    <span className="n">{p.n}</span>
                  </div>
                  <div className="offer-body">
                    <h3>{p.title}</h3>
                    <p className="body">{p.desc}</p>
                    <div className="det" style={{ maxHeight: isOpen ? 700 : 0, opacity: isOpen ? 1 : 0 }}>
                      <ul>{p.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
                      <p><b>{t.forWho} : </b>{p.ideal}</p>
                      <p><b>{t.format} : </b>{p.format}</p>
                    </div>
                    <button className="more" onClick={() => setOpen(isOpen ? null : p.id)} aria-expanded={isOpen}>
                      <span>{isOpen ? t.hide : t.details}</span><span>{isOpen ? "−" : "+"}</span>
                    </button>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <Reveal><p className="body" style={{ marginTop: 40, textAlign: "center" }}>{u.offersIntro}</p></Reveal>
        </div>
      </section>

      {/* 03 RÉALISATIONS */}
      <section id="realisations" className="blk soft">
        <div className="w">
          <SectionHead n="03" label={t.s3} title={t.s3h} />
          <div className="work">
            {realisations.map((r, i) => (
              <Reveal key={r.title} className={`case ${i % 2 ? "flip" : ""}`}>
                <div className="case-vis">
                  <span className="idx">{num(i + 1)} / {num(realisations.length)}</span>
                  <span className="big">{r.result}</span>
                  <span className="lbl">{r.resultLabel}</span>
                </div>
                <div className="case-txt">
                  <div className="ctx">{r.ctx}</div>
                  <h3>{r.title}</h3>
                  <p className="body">{r.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TÉMOIGNAGES (masqué tant que la liste est vide) */}
      {hasTesti && (
        <section id="temoignages" className="blk">
          <div className="w">
            <SectionHead n="04" label={t.testi} title={u.testiH2} />
            <div className="testi">
              {TESTIMONIALS.map((q, i) => (
                <Reveal key={i} delay={i * 0.06}>
                  <blockquote>
                    « {en && q.quoteEn ? q.quoteEn : q.quote} »
                    <cite>{q.name} · {en && q.roleEn ? q.roleEn : q.role} · {q.company}</cite>
                  </blockquote>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ÉCOSYSTÈME */}
      <section id="ecosysteme" className={`blk ${hasTesti ? "soft" : ""}`}>
        <div className="w">
          <SectionHead n={num(hasTesti ? 5 : 4)} label={t.s4} title={t.s4h} />
          <div className="eco">
            {[[u.ecoClients, clients], [u.ecoPartners, partnerships]].map(([title, groups]) => (
              <Reveal key={title}>
                <h3>{title}</h3>
                {Object.entries(groups).map(([cat, items]) => (
                  <div className="eco-row" key={cat}>
                    <div className="cat">{cat}</div>
                    <div className="its">{items.join(" · ")}</div>
                  </div>
                ))}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PARCOURS */}
      <section id="parcours" className={`blk ${hasTesti ? "" : "soft"}`}>
        <div className="w">
          <SectionHead n={num(hasTesti ? 6 : 5)} label={t.s5} title={t.s5h} />
          <div className="tl">
            {milestones.map((m, i) => (
              <Reveal key={m.year + m.co} delay={i * 0.04} className="tl-item">
                <div className="tl-meta">
                  {m.current ? <span className="now"><span className="dot" />{m.year} · {t.present}</span> : m.year}
                </div>
                <div>
                  <div className="tl-co">{m.co}</div>
                  <div className="tl-role">{m.role}</div>
                  <p className="body">{m.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="blk contact">
        <div className="w">
          <div className="ct-grid">
            <div>
              <SectionHead n={num(hasTesti ? 7 : 6)} label={t.s6} title={t.s6h} />
              <p className="body" style={{ marginTop: -36 }}>{t.contactText}</p>
              <div className="ct-info">
                <a href={`mailto:${EMAIL}`}><small>Email</small>{EMAIL}</a>
                <a href="tel:+33669667034"><small>{en ? "Phone" : "Téléphone"}</small>+33 6 69 66 70 34</a>
                <a href="https://www.linkedin.com/in/nicolas-pluvert" target="_blank" rel="noopener"><small>LinkedIn</small>linkedin.com/in/nicolas-pluvert</a>
                <div><small>{en ? "Based in" : "Basé à"}</small>Bordeaux, France</div>
              </div>
            </div>
            <Reveal delay={0.1}>
              <form onSubmit={send}>
                <div><label htmlFor="f1">{t.fFirst}</label><input id="f1" required value={form.first} onChange={(e) => setForm({ ...form, first: e.target.value })} /></div>
                <div><label htmlFor="f2">{t.fLast}</label><input id="f2" required value={form.last} onChange={(e) => setForm({ ...form, last: e.target.value })} /></div>
                <div><label htmlFor="f3">{t.fEmail}</label><input id="f3" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
                <div><label htmlFor="f4">{t.fCompany}</label><input id="f4" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} /></div>
                <div className="full"><label htmlFor="f5">{t.fMsg}</label><textarea id="f5" rows={5} required value={form.msg} onChange={(e) => setForm({ ...form, msg: e.target.value })} /></div>
                <div><button className="btn" type="submit">{t.fSend} →</button></div>
                <p className="fnote">{t.fNote}</p>
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      <footer>
        <div className="w ft">
          <b>Cadence Conseil</b>
          <div>
            <span>© {new Date().getFullYear()} Nicolas Pluvert · {t.rights}</span>
            <a href="https://www.linkedin.com/in/nicolas-pluvert" target="_blank" rel="noopener">LinkedIn</a>
            <a href={`mailto:${EMAIL}`}>Email</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
