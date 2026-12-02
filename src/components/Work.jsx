import { Img, MagneticButton, SectionHead } from "./shared.jsx";
import { ToolWall } from "./Logos.jsx";

const PROJECTS = [
  { id:"phi", client:"Phi Designs", title:"Premium office interiors — marketing site.", sub:"A marketing engagement focused on Webflow CMS migration and portfolio architecture across 13 collections.", tags:["Webflow","CMS","Integrations & Automations"], year:"2025", metric:"90+ PageSpeed · 150+ pages", img:"work-phi", alt:"Phi Designs marketing website homepage built in Webflow, shown in a browser window", url:"https://www.phidesigns.in/" },
  { id:"devx", client:"DevX", title:"Managed office spaces — marketing website.", sub:"Landing page optimisation and GTM setup for call-button conversion tracking across campaigns.", tags:["Webflow","CMS","Integrations & Automations"], year:"2025", metric:"250+ blogs · 200+ pages", img:"work-devx", alt:"DevX managed office spaces website homepage built in Webflow, shown in a browser window", url:"https://www.devx.work" },
  { id:"momentum91", client:"Momentum91", title:"Digital product agency — marketing site.", sub:"Webflow site build, CMS structure and brand presence for the agency — plus client projects delivered across Webflow, automation and growth.", tags:["Webflow","Custom Code","Integrations & Automations"], year:"2026", metric:"90+ PageSpeed · 5+ client projects", img:"work-momentum91", alt:"Momentum91 digital product agency website homepage built in Webflow, shown in a browser window", url:"https://www.momentum91.com" },
  { id:"allevents", client:"AllEvents", title:"Ad landing page for global events platform.", sub:"A conversion-focused landing page built on Webflow for paid ad campaigns, optimised for speed and lead capture.", tags:["Webflow","Landing Page","Ads"], year:"2025", metric:"90+ PageSpeed", img:"work-allevents", alt:"AllEvents paid-ads landing page built in Webflow, shown in a browser window", url:"https://allevents-landing-page.webflow.io/" },
  { id:"shree", client:"Shree Air Compressors", title:"Industrial air compressor manufacturer — website.", sub:"A hand-coded website for an ISO 9001:2015 certified manufacturer and exporter of air compressors, vacuum pumps and air dryers, based in Ahmedabad.", tags:["HTML","CSS","JavaScript"], metric:"Custom code · no site builder", img:"work-shree", alt:"Shree Air Compressors homepage: 'Industrial Air Compressor Manufacturer in India' with reciprocating and screw compressors and key stats", url:"https://shreeaircompressors.com/" },
];

// Rendered width of the screenshot column in the stacked card (1.1fr of a 1344px row).
const SHOT_SIZES = "(max-width: 880px) calc(100vw - 40px), min(52vw, 704px)";

function WorkStacked() {
  return (
    <div className="mosaic stacked reveal" style={{ gap:28 }}>
      {PROJECTS.map(p =>
        <a className="m" key={p.id} href={p.url} target="_blank" rel="nofollow noopener noreferrer">
          <div className="img" style={{ aspectRatio:"16/9" }}>
            <Img name={p.img} alt={p.alt} sizes={SHOT_SIZES} style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }} />
          </div>
          <div className="meta">
            <span className="mono">{p.client}{p.year && ` · ${p.year}`}</span>
            <h3 style={{ fontSize:"clamp(20px,2.4vw,36px)" }}>{p.title}</h3>
            <p style={{ margin:0, color:"var(--muted)", fontSize:15, maxWidth:460 }}>{p.sub}</p>
            <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>{p.tags.map(t => <span key={t} className="tag">{t}</span>)}</div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", paddingTop:16, borderTop:"0.5px solid var(--line)", marginTop:8, gap:16 }}>
              <span className="mono" style={{ color:"var(--accent)", letterSpacing:"0.02em" }}>{p.metric}</span>
              <span style={{ fontFamily:"var(--font-display)", fontSize:14, color:"var(--accent)", whiteSpace:"nowrap" }}>View project ↗</span>
            </div>
          </div>
        </a>
      )}
    </div>
  );
}

export default function Work() {
  return (
    <section id="work" className="section" style={{ borderTop:"0.5px solid var(--line)" }}>
      <div className="wrap">
        <SectionHead index="/ 03" label="Selected work" title={<>Things I've built<br />lately<span style={{ color:"var(--accent)" }}>.</span></>} sub="A cross-section of the past three years across enterprise CMS, marketing sites, landing pages, and platform migrations." />
        <WorkStacked />
        {/* Tools & platforms */}
        <ToolWall style={{ marginTop:72 }} />

        <div className="reveal" style={{ marginTop:40, display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:16 }}>
          <span className="mono">Working with: Solo founders → Series C → Enterprise</span>
          <MagneticButton href="#contact" className="btn btn-secondary">Discuss your project <span className="arrow">↗</span></MagneticButton>
        </div>
      </div>
    </section>
  );
}
