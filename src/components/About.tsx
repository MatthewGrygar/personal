import { L, type Bi } from "./L";
import s from "./About.module.css";

const FIGS: { fig: Bi; short?: string; unit: Bi; text: Bi }[] = [
  { fig: { cs: "4+", en: "4+" }, unit: { cs: "roky", en: "years" }, text: { cs: "provozu a podpory kritických služeb v bankách a státní správě.", en: "of operating and supporting critical services in banking and the public sector." } },
  { fig: { cs: "~10", en: "~10" }, unit: { cs: "P1 incidentů", en: "P1s" }, text: { cs: "velkých výpadků, jejichž řešení jsem vedl od eskalace po obnovu služby.", en: "major outages I led from escalation to service restoration." } },
  { fig: { cs: "300+", en: "300+" }, unit: { cs: "boxů", en: "lockers" }, text: { cs: "výdejní síť, kde jsem navrhl model podpory L0–L3 se SLA a eskalacemi.", en: "parcel network where I designed an L0–L3 support model with SLAs." } },
  {
    fig: { cs: "550 000+", en: "550,000+" },
    short: "550k+",
    unit: { cs: "lidí", en: "people" },
    text: {
      cs: "prošlo Národním očkovacím centrem v době, kdy jsem zajišťoval jeho IT provoz.",
      en: "went through the National Vaccination Centre while I ran its IT operations.",
    },
  },
];

const AREAS: { rn: string; title: Bi; body: Bi }[] = [
  {
    rn: "I.",
    title: { cs: "Service Management", en: "Service Management" },
    body: {
      cs: "Řídím provoz služeb podle ITIL – incident, problem a change management, P1 / Major incidenty, root cause analýza, SLA a service reporting. Navrhuji procesy podpory L0–L3 a jako admin nastavuji Jiru (workflow, SLA, dashboardy) a Confluence.",
      en: "I run services the ITIL way – incident, problem and change management, P1 / major incidents, root cause analysis, SLAs and service reporting. I design L0–L3 support processes and administer Jira (workflows, SLAs, dashboards) and Confluence.",
    },
  },
  {
    rn: "II.",
    title: { cs: "Stakeholdeři a dodavatelé", en: "Stakeholders & vendors" },
    body: {
      cs: "Komunikuji s byznysem, managementem a dodavateli. Vedu krizovou komunikaci při výpadcích, upřesňuji požadavky se zákazníkem, připravuji status a reporty pro management a zaškoluji kolegy.",
      en: "I work with the business, management and vendors. I lead crisis communication during outages, clarify requirements with the customer, prepare status reports for management and train colleagues.",
    },
  },
  {
    rn: "III.",
    title: { cs: "Identity & Access Management", en: "Identity & Access Management" },
    body: {
      cs: "Specializuji se na IAM / IGA – IBM ISVG, ISIM / ITIM, TDI / SDI, LDAP, Active Directory, recertifikace, RBAC, SoD, SSO, MFA a PAM (CyberArk). Opírám se o ISO/IEC 27001, ISO/IEC 27005, NIS2 / ZoKB a GDPR; technicky se pohybuji v RHEL / Linux, Windows Server, WebSphere, IBM Db2 a MS SQL.",
      en: "I specialise in IAM / IGA – IBM ISVG, ISIM / ITIM, TDI / SDI, LDAP, Active Directory, recertification, RBAC, SoD, SSO, MFA and PAM (CyberArk). I work to ISO/IEC 27001, ISO/IEC 27005, NIS2 and GDPR; technically I’m at home in RHEL / Linux, Windows Server, WebSphere, IBM Db2 and MS SQL.",
    },
  },
];

export function About() {
  return (
    <section id="o-mne" className={s.about} aria-labelledby="h-o-mne">
      <div className={s.band}>
        <ul className={`wrap ${s.figs}`}>
          {FIGS.map((f, i) => (
            <li key={i}>
              <span className={s.fig}>
                {f.short ? (
                  <>
                    <span className={s.long}><L {...f.fig} /></span>
                    <span className={s.short} aria-hidden="true">{f.short}</span>
                  </>
                ) : f.fig.cs === f.fig.en ? f.fig.cs : <L {...f.fig} />} <span className={s.unit}><L {...f.unit} /></span>
              </span>
              <p><L {...f.text} /></p>
            </li>
          ))}
        </ul>
      </div>
      <div className={`wrap grid sec ${s.bring}`}>
        <h2 id="h-o-mne" className={`h2 ${s.left}`}><L cs="Vidím širší souvislosti a vím, kde začít." en="I see the bigger picture and know where to start." /></h2>
        <div className={s.matrix}>
          {AREAS.map((a) => (
            <article key={a.rn}>
              <h3><L {...a.title} /></h3>
              <div>
                <p><L {...a.body} /></p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
