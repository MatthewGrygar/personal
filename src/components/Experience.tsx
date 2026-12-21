"use client";
import { useState, type MouseEvent } from "react";
import { L, type Bi } from "./L";
import s from "./Experience.module.css";

/** one bullet: a short bold lead, then what it meant */
type Point = { k: Bi; t: Bi };
type Sub = {
  head?: { title: Bi; dates: Bi };
  intro: Bi;
  points: Point[];
  tags: string[];
};
type Job = {
  key: string;
  year: string;
  dates: Bi;
  current?: boolean;
  company: Bi;
  role: Bi;
  summary: Bi;
  /** what was special about the environment — shown first when the detail opens */
  badge?: Bi;
  subs: Sub[];
};

const same = (t: string): Bi => ({ cs: t, en: t });
const pt = (kcs: string, tcs: string, ken: string, ten: string): Point => ({ k: { cs: kcs, en: ken }, t: { cs: tcs, en: ten } });

export const JOBS: Job[] = [
  {
    key: "trask-dms",
    year: "2026",
    dates: { cs: <>04/2026 - <em>současnost</em></>, en: <>Apr 2026 - <em>present</em></> },
    current: true,
    company: same("Trask"),
    role: same("System Engineer · Application Operations & Change Management"),
    summary: {
      cs: "Provoz dokumentového systému (DMS) pro MONETA Money Bank end to end - incidenty, změny a týdenní status služby pro vedení banky.",
      en: "Running the document management system (DMS) for MONETA Money Bank end to end - incidents, changes and a weekly service status for bank management.",
    },
    badge: {
      cs: "Regulované bankovní prostředí se zvýšenými požadavky na bezpečnost, dostupnost služeb a řízení provozních změn.",
      en: "Regulated banking environment with heightened requirements for security, service availability and change control.",
    },
    subs: [
      {
        head: { title: { cs: "DMS / MONETA Money Bank", en: "DMS / MONETA Money Bank" }, dates: { cs: "04/2026 - současnost", en: "Apr 2026 - present" } },
        intro: {
          cs: "Provoz dokumentového systému (DMS) pro MONETA Money Bank end to end - L2/L3 incidenty a root cause analýza (RHEL, IBM Db2), koordinace změn s vývojem a každý týden status, report a roadmapa služby pro vedení banky.",
          en: "Running the document management system (DMS) for MONETA Money Bank end to end - L2/L3 incidents and root cause analysis (RHEL, IBM Db2), change coordination with development, weekly service status, reporting and roadmap for bank management.",
        },
        points: [
          pt("Provoz služby a reporting", "týdenní report a status pro management banky, roadmapa provozu, prioritizace požadavků.",
            "Service operations & reporting", "weekly status report for the bank’s management, operations roadmap, request prioritisation."),
          pt("Incident & Problem Management", "L2/L3 řešení incidentů, root cause analýza (RHEL, IBM Db2), koordinace napříč týmy.",
            "Incident & problem management", "L2/L3 resolution, root cause analysis (RHEL, IBM Db2), coordination across teams."),
          pt("Change Management", "plánování a koordinace provozních změn a aktualizací prostředí s vývojem.",
            "Change management", "planning and coordinating production changes and environment updates with development."),
        ],
        tags: ["Service Reporting", "Incident & Problem Mgmt", "Change Management", "RCA", "Stakeholder Management", "IBM Db2 · RHEL"],
      },
    ],
  },
  {
    key: "trask-iam",
    year: "2025",
    dates: { cs: "01/2025 - 03/2026", en: "Jan 2025 - Mar 2026" },
    company: same("Trask"),
    role: same("System Engineer · Identity & Access Management"),
    summary: {
      cs: "Provoz IAM / IGA pro ČSOB na platformě IBM - recertifikace, SoD a procesy joiner-mover-leaver.",
      en: "IAM / IGA operations for ČSOB on the IBM platform - recertification campaigns, SoD and joiner-mover-leaver processes.",
    },
    badge: {
      cs: "Regulované bankovní prostředí se zvýšenými požadavky na bezpečnost a řízení přístupů.",
      en: "Regulated banking environment with heightened requirements for security and access control.",
    },
    subs: [
      {
        head: { title: same("IDM / ČSOB"), dates: { cs: "01/2025 - 03/2026", en: "Jan 2025 - Mar 2026" } },
        intro: {
          cs: "Provoz IAM / IGA pro ČSOB: IBM ISVG / ISIM, TDI / SDI, LDAP, Active Directory, WebSphere, IBM Db2. Recertifikace, SoD a procesy joiner-mover-leaver.",
          en: "IAM / IGA operations for ČSOB - IBM ISVG / ISIM, TDI / SDI, LDAP, Active Directory, WebSphere, IBM Db2; recertification campaigns, SoD and joiner-mover-leaver processes.",
        },
        points: [
          pt("IGA provoz", "plošné recertifikace a revize oprávnění a rolí, joiner-mover-leaver, konflikty oprávnění (SoD).",
            "IGA operations", "bank-wide recertifications, entitlement and role reviews, joiner-mover-leaver, SoD conflicts."),
          pt("Platforma IBM IAM", "instalace a upgrady ISVG, ISIM, Db2, LDAP a WebSphere; integrace s AD a cílovými systémy.",
            "IBM IAM platform", "installs and upgrades of ISVG, ISIM, Db2, LDAP and WebSphere; integration with AD and target systems."),
          pt("Dodavatel a zákazník", "řešení případů s podporou IBM, upřesňování požadavků se zákazníkem.",
            "Vendor & customer", "working cases with IBM Support, clarifying requirements with the customer."),
        ],
        tags: ["IAM / IGA", "IBM ISVG · ISIM", "Access Recertification", "RBAC · SoD", "Active Directory · LDAP"],
      },
    ],
  },
  {
    key: "ox",
    year: "2024",
    dates: { cs: "02/2024 – 09/2025", en: "Feb 2024 – Sep 2025" },
    company: same("OX Point"),
    role: same("Senior Application Support Specialist"),
    summary: {
      cs: "Aplikační provoz a L2/L3 podpora zákaznické služby – sítě 300+ výdejních boxů, kde je každý výpadek vidět okamžitě.",
      en: "Application operations and L2/L3 support of a customer-facing network of 300+ parcel lockers, where every outage is visible at once.",
    },
    subs: [
      {
        intro: {
          cs: "Odpovídal jsem za aplikační provoz a stabilitu platformy obsluhující síť více než 300 výdejních boxů. Vedl jsem řešení P1 incidentů, koordinoval technické týmy a dodavatele a navrhl model podpory L0–L3 se SLA a eskalacemi.",
          en: "I was responsible for application operations and the stability of the platform running a network of 300+ parcel lockers. I led P1 incident resolution, coordinated technical teams and vendors, and designed an L0–L3 support model with SLAs and escalations.",
        },
        points: [
          pt("Major Incident Management", "vedení P1 incidentů od eskalace po obnovu služby, krizové hovory a pohotovostní režim.",
            "Major incident management", "leading P1s from escalation to restoration, crisis calls, on-call duty."),
          pt("Návrh modelu podpory L0–L3", "odpovědnosti, kompetence, SLA a eskalační postupy, s částečným zavedením do praxe.",
            "L0–L3 support model design", "responsibilities, competencies, SLAs and escalation paths, partly rolled out."),
          pt("Koordinace týmů a dodavatelů", "řízení spolupráce technických týmů a dodavatelů; Jira pro SLA, reporting a automatizaci.",
            "Team & vendor coordination", "coordinated technical teams and vendors; Jira for SLA tracking, reporting and automation."),
        ],
        tags: ["Major Incident Management", "SLA", "ITIL", "Process Design", "Vendor Coordination", "Jira"],
      },
    ],
  },
  {
    key: "nakit",
    year: "2022",
    dates: { cs: "11/2022 – 03/2024", en: "Nov 2022 – Mar 2024" },
    company: same("NAKIT"),
    role: same("Application Operations Specialist → Senior IT Platform Specialist"),
    summary: {
      cs: "Provoz Portálu občana a přihlašovacích (identitních) služeb eGovernmentu – služeb pro miliony uživatelů.",
      en: "Operations of the Czech Citizen Portal and eGovernment login (identity) services – used by millions of citizens.",
    },
    badge: {
      cs: "Provoz státních digitálních služeb se zvýšenými požadavky na bezpečnost, ochranu informací a vysokou dostupnost.",
      en: "Government digital services with heightened requirements for security, information protection and high availability.",
    },
    subs: [
      {
        head: { title: same("Senior IT Platform Specialist"), dates: { cs: "05/2023 – 03/2024", en: "May 2023 – Mar 2024" } },
        intro: {
          cs: "Zodpovídal jsem za koordinaci řešení závažných provozních incidentů Portálu občana a souvisejících služeb. Při kritických výpadcích jsem vedl krizové hovory, propojoval technické týmy a externí partnery a koordinoval obnovu služeb s vysokými nároky na dostupnost a dodržování SLA.",
          en: "I was responsible for coordinating the resolution of major operational incidents affecting the Citizen Portal and related services. During critical outages I led crisis calls, connected technical teams and external partners, and coordinated the recovery of services with demanding availability and SLA requirements.",
        },
        points: [
          pt("Major Incident Management", "vedení řešení P1 incidentů, krizové hovory, určování priorit a eskalace.",
            "Major incident management", "leading P1 incident resolution, crisis calls, prioritisation and escalation."),
          pt("Koordinace týmů a dodavatelů", "řízení komunikace mezi technickými specialisty, dodavateli a managementem, sledování postupu řešení v rámci SLA.",
            "Coordinating teams and vendors", "managing communication between engineers, vendors and management, tracking resolution within SLA."),
          pt("Monitoring a provozní rizika", "aktivní dohled nad dostupností služeb, analýza incidentů, provozních záznamů a opakujících se problémů.",
            "Monitoring and operational risk", "actively monitoring service availability, analysing incidents, operational records and recurring problems."),
          pt("SLA a reporting", "sledování plnění SLA s reakčními lhůtami v řádu minut, vyhodnocování dopadů incidentů a prezentace výsledků managementu.",
            "SLAs and reporting", "tracking SLA compliance with response times measured in minutes, assessing incident impact and presenting results to management."),
          pt("Řízení provozních změn", "příprava plánovaných odstávek, koordinace technických týmů a komunikace provozních dopadů.",
            "Managing operational changes", "preparing planned maintenance, coordinating technical teams and communicating operational impact."),
        ],
        tags: ["Major Incident Management", "SLA Management", "Stakeholder Communication", "Vendor Management", "Service Monitoring"],
      },
      {
        head: { title: same("Application Operations Specialist"), dates: { cs: "11/2022 – 05/2023", en: "Nov 2022 – May 2023" } },
        intro: {
          cs: "Věnoval jsem se provozu a technické podpoře Portálu občana a jeho přihlašovacích služeb. Zajišťoval jsem řešení uživatelských i provozních požadavků, správu serverových prostředí a spolupráci s technickými týmy při zajišťování dostupnosti a spolehlivosti služeb.",
          en: "I worked on operations and technical support for the Citizen Portal and its sign-in services. I handled user and operational requests, administered server environments and worked with technical teams to keep the services available and reliable.",
        },
        points: [
          pt("Aplikační podpora L2", "podpora uživatelů a institucionálních zákazníků – diagnostika chyb Portálu občana a problémů s přihlašováním.",
            "L2 application support", "supporting users and institutions – diagnosing Citizen Portal errors and authentication issues."),
          pt("Serverová infrastruktura", "provozní správa prostředí Windows Server a Linux a souvisejících SQL databází.",
            "Server infrastructure", "operating Windows Server and Linux environments and the SQL databases behind them."),
          pt("Incident a Service Management", "monitoring, evidence a řešení provozních incidentů, servisních požadavků a plánovaných odstávek.",
            "Incident and Service Management", "monitoring, logging and resolving operational incidents, service requests and planned outages."),
          pt("SLA a komunikace", "sledování provozních parametrů, dokumentace, reporting a spolupráce s infrastrukturními a aplikačními týmy.",
            "SLAs and communication", "tracking operational metrics, documentation, reporting and working with infrastructure and application teams."),
          pt("Technická spolupráce", "analýza požadavků, diagnostika problémů a součinnost při správě a testování aplikací.",
            "Technical collaboration", "analysing requirements, diagnosing problems and assisting with application administration and testing."),
        ],
        tags: ["L2 Application Support", "eGovernment", "Authentication", "Windows Server", "Linux", "SQL"],
      },
    ],
  },
  {
    key: "mycom",
    year: "2021",
    dates: { cs: "12/2021 – 11/2022", en: "Dec 2021 – Nov 2022" },
    company: same("MyCom Solutions"),
    role: same("IT Infrastructure Specialist"),
    summary: {
      cs: "IT outsourcing pro firemní zákazníky a realizace infrastrukturních projektů od návrhu po předání.",
      en: "IT outsourcing for business customers and infrastructure projects from design to handover.",
    },
    subs: [
      {
        intro: {
          cs: "Ve společnosti MyCom Solutions jsem se věnoval IT outsourcingu, správě zákaznické infrastruktury a realizaci síťových projektů. Vedle technické práce jsem postupně přebíral odpovědnost za samostatné zakázky, komunikaci se zákazníky a koordinaci dalších techniků.",
          en: "At MyCom Solutions I worked on IT outsourcing, managing customer infrastructure and delivering network projects. Alongside the technical work, I gradually took on responsibility for my own contracts, customer communication and coordinating other technicians.",
        },
        points: [
          pt("Realizace síťových projektů", "vedení zakázek od zjištění potřeb zákazníka, technického návrhu a cenové nabídky až po realizaci a předání řešení.",
            "Delivering network projects", "running contracts from understanding the customer’s needs, technical design and the quote through to delivery and handover."),
          pt("Vedení technických realizací", "samostatné řízení projektu strukturované kabeláže v rozsahu přibližně 10 km, včetně organizace práce a koordinace zapojených techniků.",
            "Leading technical delivery", "independently managing a structured cabling project of roughly 10 km, including organising the work and coordinating the technicians involved."),
          pt("IT infrastruktura a networking", "návrh a konfigurace sítí, VLAN, Wi-Fi, switchů a firewallů s využitím technologií Ubiquiti a Fortinet.",
            "IT infrastructure and networking", "designing and configuring networks, VLANs, Wi-Fi, switches and firewalls using Ubiquiti and Fortinet."),
          pt("Zákaznická IT podpora", "správa IT prostředí firemních zákazníků, řešení hardwarových a softwarových problémů a podpora koncových zařízení.",
            "Customer IT support", "managing business customers’ IT environments, solving hardware and software problems and supporting end-user devices."),
        ],
        tags: ["IT Infrastructure", "Project Coordination", "Team Leadership", "Ubiquiti", "Fortinet"],
      },
    ],
  },
  {
    key: "noc",
    year: "2021",
    dates: { cs: "02/2021 – 12/2021", en: "Feb 2021 – Dec 2021" },
    company: { cs: "Národní očkovací centrum ÚVN – O2 universum", en: "National Vaccination Centre ÚVN – O2 universum" },
    role: same("IT Operations Consultant"),
    summary: {
      cs: "IT provoz pracovišť, zařízení a databáze očkovacího centra během 131 dnů krizového režimu.",
      en: "Running the vaccination centre’s workstations, devices and database through 131 days of crisis operations.",
    },
    badge: { cs: "Provoz se zvýšenými nároky na bezpečnost", en: "Operations with heightened security requirements" },
    subs: [
      {
        intro: {
          cs: "Zajišťoval jsem každodenní IT provoz Národního očkovacího centra v O2 universu a vedl šestičlenný IT tým. V prostředí s vysokými nároky na spolehlivost jsme podporovali centrum, kterým během 131 dnů prošlo přes 550 000 lidí.",
          en: "I ran the National Vaccination Centre’s day-to-day IT operations at O2 universum and led a six-person IT team. In an environment with high demands on reliability, we supported a centre that more than 550,000 people went through in 131 days.",
        },
        points: [
          pt("Vedení IT týmu", "organizace směn, rozdělování úkolů a odpovědností v šestičlenném týmu, spolupráce s externími specialisty.",
            "Leading and coordinating the IT team", "organising shifts and assigning tasks and responsibilities in a team of six, working with external specialists."),
          pt("IT infrastruktura a podpora", "příprava a provoz desítek zařízení a pracovních stanic, operativní řešení technických incidentů.",
            "IT infrastructure and support", "preparing and running dozens of devices and workstations, resolving technical incidents on the spot."),
          pt("Databáze MS SQL", "správa databáze, řešení datových nesrovnalostí a podpora aplikací při vysoké provozní zátěži.",
            "MS SQL database", "administering the database, fixing data inconsistencies and supporting applications under heavy load."),
          pt("Optimalizace a vývoj", "sledování provozu, identifikace úzkých míst, návrhy na zrychlení procesů a aplikace, testování nových verzí a spolupráce s externím vývojem.",
            "Optimisation and development", "monitoring operations, identifying bottlenecks, proposing ways to speed up processes and the application, testing new releases and working with the external developers."),
          pt("Provozní bezpečnost", "práce v prostředí se zvýšenými požadavky na ochranu citlivých údajů a dodržování specifických provozních pravidel.",
            "Operational security", "working in an environment with heightened requirements for protecting sensitive data and following specific operating rules."),
        ],
        tags: ["IT Operations", "Team Leadership", "MS SQL", "Incident Management", "Application Testing"],
      },
    ],
  },
];

const Plus = () => (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square"><path d="M8 2v12M2 8h12" /></svg>
);
const Shield = () => (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square"><path d="M12 2.5 4 5.5v6c0 5 3.4 8.6 8 10 4.6-1.4 8-5 8-10v-6z" /><path d="m8.5 12 2.5 2.5 4.5-5" /></svg>
);

export function Experience() {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const all = JOBS.every((j) => open[j.key]);
  const toggle = (k: string) => setOpen((o) => ({ ...o, [k]: !o[k] }));
  const toggleAll = () => setOpen(Object.fromEntries(JOBS.map((j) => [j.key, !all])));
  // the whole row opens the detail, unless the visitor is selecting text in it
  const rowClick = (k: string) => (e: MouseEvent) => {
    if ((e.target as HTMLElement).closest("button")) return;
    if (String(getSelection() ?? "").length) return;
    toggle(k);
  };

  return (
    <section id="zkusenosti" className={`sec ${s.exp}`} aria-labelledby="h-zk">
      <div className="wrap">
        <div className={s.top}>
          <h2 id="h-zk" className="h2"><L cs="Moje pracovní zkušenosti" en="My work experience" /></h2>
          <button type="button" className={s.toggleAll} onClick={toggleAll}>
            {all ? <L cs="Sbalit vše" en="Collapse all" /> : <L cs="Rozbalit vše" en="Expand all" />}
          </button>
        </div>
        <ol className={s.list}>
          {JOBS.map((j) => {
            const isOpen = !!open[j.key];
            return (
              <li key={j.key} className={[s.job, j.current && s.current, isOpen && s.open].filter(Boolean).join(" ")}>
                <div className={s.row} onClick={rowClick(j.key)}>
                  <div>
                    <span className={s.year}>{j.year}</span>
                    <span className={s.period}><L {...j.dates} /></span>
                  </div>
                  <div>
                    <h3 className={s.co}><L {...j.company} /></h3>
                    <span className={s.role}><L {...j.role} /></span>
                    {j.current && <span className={s.now}><L cs="aktuálně" en="current" /></span>}
                  </div>
                  <p className={s.desc}><L {...j.summary} /></p>
                  <button type="button" className={s.det} aria-expanded={isOpen} aria-controls={`exp-${j.key}`} onClick={() => toggle(j.key)}>
                    {isOpen ? <L cs="Méně" en="Less" /> : <L cs="Detail" en="Details" />}
                    <Plus />
                  </button>
                </div>
                <div className={s.panel} id={`exp-${j.key}`} hidden={!isOpen}>
                  <div className={s.body}>
                    {j.badge && (
                      <p className={s.badge}>
                        <Shield />
                        <span><L {...j.badge} /></span>
                      </p>
                    )}
                    {j.subs.map((sub, i) => (
                      <div key={i} className={s.sub}>
                        {sub.head && (
                          <>
                            <h4><L {...sub.head.title} /></h4>
                            <span className={s.meta}><L {...sub.head.dates} /></span>
                          </>
                        )}
                        <p><L {...sub.intro} /></p>
                        <ul className={s.points}>
                          {sub.points.map((p, k) => (
                            <li key={k}><strong><L {...p.k} /></strong> – <L {...p.t} /></li>
                          ))}
                        </ul>
                        <div className={s.skills}>
                          <span className={s.skillsH} id={`sk-${j.key}-${i}`}><L cs="Technologie a kompetence" en="Technologies and skills" /></span>
                          <ul className={s.tags} aria-labelledby={`sk-${j.key}-${i}`}>
                            {sub.tags.map((t) => <li key={t}>{t}</li>)}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
        <div className={s.certs}>
          <h3 className={s.skillsH} id="h-certs"><L cs="Certifikace" en="Certifications" /></h3>
          <ul className={s.tags} aria-labelledby="h-certs">
            <li><L cs="Kurz kybernetické bezpečnosti - NÚKIB (11/2026)" en="Cybersecurity course - NÚKIB (11/2026)" /></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
