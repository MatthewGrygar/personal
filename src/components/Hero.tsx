import { BiImage } from "./BiImage";
import { L, NewTab } from "./L";
import { LINKEDIN } from "./site";
import { Stop } from "./Stop";
import s from "./Hero.module.css";

const Down = () => (
  <svg aria-hidden="true" width="13" height="13" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square"><path d="M9 2v13M4 10l5 5 5-5" /></svg>
);
const Out = () => (
  <svg aria-hidden="true" width="13" height="13" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square"><path d="M5 13L13 5M6 5h7v7" /></svg>
);

export function Hero() {
  return (
    <div className={s.hero} id="top">
      {/* the header switches to its full-width rule once this sentinel scrolls away */}
      <div className={`wrap ${s.main}`}>
        <div className={s.text}>
          <h1 className={s.name}>
            <span className={s.ln} data-dock-hero="m">Matthew</span>
            <span className={s.ln} data-dock-hero="g">Grygar</span>
          </h1>
          <div className={s.settle}>
            <div className={s.intro}>
              <p className={s.tagline}>
                <L cs={<>Rozumím lidem i technologiím<Stop /></>} en={<>I understand people and technology<Stop /></>} />
              </p>
              <p className={s.lead}>
                <L
                  cs="IT Service & Operations profesionál s 5 lety provozu kritických služeb v bankách a státní správě. Vedu P1 / Major incidenty, koordinuji změny, týmy a dodavatele, hlídám SLA a navrhuji procesy podpory. Specializace na Identity & Access Management. Do budoucna mě láká role Technical / Business Service Owner."
                  en="IT service & operations professional with 5 years running critical services in banking and the public sector. I lead P1 / major incidents, coordinate changes, teams and vendors, keep SLAs and design support processes. IAM specialist. Looking ahead to Technical / Business Service Owner roles."
                />
              </p>
            </div>
            <div className={s.facts}>
              <p className={s.status}>
                <strong><L cs="Otevřený rolím Service Owner" en="Open to Service Owner roles" /></strong>
                <span className={s.place}><L cs="Praha · Hybrid i remote · IČO i HPP" en="Prague · Hybrid or remote · Contract or employee" /></span>
              </p>
              <p className="sr"><L cs="Kam směřuji:" en="Where I’m heading:" /></p>
              <ul className={s.dirList}>
                <li><L cs="Service ownership - SLA, reporting, roadmapa" en="Service ownership - SLAs, reporting, roadmap" /></li>
                <li>Major Incident & Problem Management</li>
                <li><L cs="Change Management a koordinace dodavatelů" en="Change Management & vendor coordination" /></li>
                <li>Identity & Access Management (IAM / IGA)</li>
              </ul>
            </div>
            <div className={s.ctas}>
              <div className={s.btns}>
                <a className="btn ghost" href="#zkusenosti"><L cs="Moje zkušenosti" en="My experience" /></a>
                <a className="btn" href="#kontakt"><L cs="Ozvěte se mi" en="Get in touch" /></a>
              </div>
              <div className={s.small}>
                {/* one link per language; the inactive one is hidden like any other <L> text */}
                <a data-l="cs" lang="cs" href="/cv-matthew-grygar.pdf" download="Matthew-Grygar-zivotopis-2026.pdf">
                  Stáhnout životopis <Down />
                </a>
                <a data-l="en" lang="en" href="/cv-matthew-grygar-en.pdf" download="Matthew-Grygar-CV-2026.pdf">
                  Download CV <Down />
                </a>
                <a href={LINKEDIN} target="_blank" rel="noopener">
                  LinkedIn <Out /><NewTab />
                </a>
              </div>
            </div>
          </div>
        </div>
        <figure className={s.photo}>
          <div className={s.frame} data-dock-photo>
            <BiImage
              src="/images/portrait.jpg"
              fill
              priority
              sizes="(max-width: 860px) 100vw, 466px"
              alt={{
                cs: "Černobílý portrét Matthewa Grygara v brýlích a černém obleku, sedí na kovové židli, předkloněný se sepjatýma rukama a dívá se do objektivu",
                en: "Black-and-white portrait of Matthew Grygar in glasses and a black suit, sitting on a tubular steel chair, leaning forward with hands clasped, looking into the camera",
              }}
            />
          </div>
        </figure>
      </div>
    </div>
  );
}
