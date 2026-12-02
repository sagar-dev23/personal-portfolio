import { Img } from "./shared.jsx";

// Client logos, shown in one colour so the row reads as a set
// (the Phi Designs logo is white, so it needs the filter to show at all).
const CLIENTS = [
  { name: "DevX",                  img: "client-devx",      h: 28 },
  { name: "Phi Designs",           img: "client-phi",       h: 40 },
  { name: "AltiusHub",             img: "client-altiushub", h: 18 },
  { name: "BestBid",               img: "client-bestbid",   h: 28 },
  { name: "Shree Air Compressors", img: "client-shree",     h: 36 },
  { name: "Momentum91",            img: "client-momentum91", h: 22 },
  { name: "Flow Unbounded",        img: "client-flowunbounded", h: 28 },
  { name: "Downdating",            img: "client-downdating", h: 26, text: "Downdating" },
  { name: "Dhyanam",               img: "client-dhyanam",   h: 28 },
  { name: "Ironman Lifestyle",     img: "client-ironman",   h: 24 },
  { name: "Knockout Fight Club",   img: "client-knockout",  h: 30 },
];

export function ClientLogos({ style }) {
  return (
    <div className="reveal" style={{ borderTop:"0.5px solid var(--line)", borderBottom:"0.5px solid var(--line)", padding:"40px 0", overflow:"hidden", ...style }}>
      <span className="mono" style={{ display:"block", marginBottom:32, textAlign:"center" }}>Clients &amp; brands I've worked with</span>
      <div style={{ overflow:"hidden", maskImage:"linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)", WebkitMaskImage:"linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)" }}>
        <div style={{ display:"flex", gap:0, animation:"marquee 55s linear infinite", width:"max-content" }}>
          {[0, 1].map(ri =>
            // Repeated copies only exist to make the loop seamless, so hide them from assistive tech.
            <div key={ri} aria-hidden={ri ? "true" : undefined} style={{ display:"flex", alignItems:"center", gap:0 }}>
              {CLIENTS.map(c =>
                <div key={c.name} style={{ display:"flex", alignItems:"center", justifyContent:"center", padding:"0 56px", height:64, borderRight:"0.5px solid var(--line)" }}>
                  {c.text
                    ? <span style={{ display:"inline-flex", alignItems:"center", gap:8, fontFamily:"var(--font-display)", fontWeight:600, fontSize:20, letterSpacing:"-0.02em", color:"var(--fg)", opacity:0.8, whiteSpace:"nowrap" }}>
                        <Img name={c.img} alt="" style={{ width:"auto", height:c.h, display:"block", filter:"brightness(0)" }} />
                        {c.text}
                      </span>
                    : <Img name={c.img} alt={ri ? "" : `${c.name} logo`} style={{ width:"auto", height:c.h, objectFit:"contain", display:"block", filter:"brightness(0)", opacity:0.8 }} />}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const TOOLS = [
  { name: "Webflow",   img: "logo-webflow" },
  { name: "GitHub",    img: "logo-github" },
  { name: "ClickUp",   img: "logo-clickup" },
  { name: "Notion",    img: "logo-notion" },
  { name: "Microsoft Clarity", img: "logo-clarity" },
  { name: "HubSpot",   img: "logo-hubspot" },
  { name: "Zapier",    img: "logo-zapier" },
  { name: "Make.com",  img: "logo-make" },
  { name: "n8n",       img: "logo-n8n" },
  { name: "Google Analytics 4", img: "logo-ga4" },
  { name: "Google Tag Manager", img: "logo-gtm" },
  { name: "Figma",     img: "logo-figma" },
];

export function ToolWall({ style }) {
  return (
    <div className="reveal" style={style}>
      <div style={{ marginBottom:20 }}>
        <span className="mono">Stack · tools &amp; platforms</span>
      </div>
      <div className="tools">
        {TOOLS.map(t =>
          <div className="tool" key={t.name}>
            <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", padding: "12px 16px" }}>
              <Img name={t.img} alt={`${t.name} logo`} style={{ width: "100%", maxWidth: 150, height: 56, objectFit: "contain", display: "block" }} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
