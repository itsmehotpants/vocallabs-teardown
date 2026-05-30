import { useState } from "react";

const insights = [
  {
    id: "01",
    tag: "GTM / ICP",
    priority: "Critical",
    title: "No ICP clarity above the fold — the homepage tries to speak to everyone and converts no one",
    observed: `Vocallabs' homepage headline reads: "Transform your business with intelligent AI voice agents. Automate calls, boost sales, and enhance customer support." Three different jobs-to-be-done are stacked in a single sentence. The nav bar lists Solutions and Industries as dropdown items but the hero section makes no role-based distinction — a sales head, a CX ops manager, and a startup founder all see the same message. There is no "Book a demo" with a friction qualifier, no social proof visible above the fold, and no differentiation from Retell, Vapi, or Bland that a first-time visitor could immediately grasp.`,
    problem: `B2B voice AI is a high-consideration purchase — the buyer is typically a VP Sales, Head of CX, or a technical co-founder. Each of these personas has fundamentally different success metrics: the Sales VP cares about SQLs per day and pickup rate; the CX Head cares about containment rate and CSAT; the founder cares about pricing per minute and integration time. A homepage that averages across all three gives a decisive reason to none of them. Retell AI's homepage, by contrast, opens with a single statement ("AI phone agents for your business") and immediately segments visitors by use case. Vocallabs' multi-message hero likely creates high bounce rates among high-intent visitors who can't self-identify in the first 10 seconds — directly hurting demo-booking conversion, which is the single most valuable metric for an early-stage B2B startup.`,
    ship: `Replace the multi-purpose hero with a role-based segmentation approach: a single primary headline ("India's AI Voice Agent for B2B Sales & Support") followed by three compact ICP-selector cards ("I run a sales team", "I lead customer support", "I'm building a product"). Each card routes to a tailored landing page with persona-specific metrics, testimonials, and CTAs. This mirrors how Intercom and Drift handle multi-persona traffic without hiding the product's core capability. Additionally, place one concrete proof point in the hero — a single number like "₹8 per call. 24×7. Zero missed leads." — that anchors value before asking for a demo.`,
    impact: "Conversion uplift — Demo bookings, Bounce rate reduction"
  },
  {
    id: "02",
    tag: "Pricing & Acquisition",
    priority: "High",
    title: "Zero public pricing creates a buy-side trust gap that hands leads to better-documented competitors",
    observed: `Vocallabs has no public pricing page. The only call to action across the entire website is "GET STARTED ⚡ 2 mins" which routes to a contact form. There is no free tier, no trial, no pricing table, and no mention of whether billing is per-minute, per-call, or per-seat. The documentation portal (docs.vocallabs.ai) exists, but the product cannot be self-explored without going through a human sales touchpoint. Competitors Retell AI ($0.07/min), Bland AI ($0.09/min), and Vapi ($0.05/min orchestration) all publish pricing publicly and offer free credits to start building immediately.`,
    problem: `In the voice AI category, the buyer evaluation process almost always starts with a self-serve experiment. A developer or startup founder will sign up, place a test call, and judge latency and voice quality before ever talking to sales. When Vocallabs requires a form fill just to understand pricing, it filters out the segment of buyers with the highest propensity to convert — technically-capable early adopters who would become word-of-mouth champions. More critically, the absence of pricing creates a perception of being "enterprise-expensive," which is fatal for the Indian SMB and startup segment where Vocallabs holds a natural moat due to local language support. Bolna AI, a direct Indian competitor, offers per-minute INR pricing and a playground — Vocallabs is losing these comparisons before the conversation even begins.`,
    ship: `Introduce a three-tier public pricing structure: a Starter tier (e.g., ₹500 free credits, no card required) that allows any developer to place 50 test calls; a Growth tier (transparent per-minute pricing in INR) for SMBs scaling to thousands of calls; and an Enterprise tier (custom, contact sales) for BFSI and large deployments. Place this page at /pricing with a comparison table against the standard per-minute costs of building on Vapi + ElevenLabs + Twilio to demonstrate India-specific cost savings. The Starter tier functions as a product-led acquisition channel that compounds over time — every developer who tests the product is a potential champion inside their next employer.`,
    impact: "Revenue — Top-of-funnel activation, Developer adoption"
  },
  {
    id: "03",
    tag: "Product Feature",
    priority: "High",
    title: "The 'India moat' is claimed but not demonstrated — language depth and accent handling are invisible to prospects",
    observed: `Vocallabs' documented competitive advantage is its India-specific optimization: multilingual support, local accents, and Hinglish conversational capability. The website and careers page mention this, and the founder's background (IIT Madras, ISRO AI experience) reinforces it. However, there is no public-facing demo call, no sample audio comparison (Vocallabs Hindi vs. generic TTS Hindi), no language coverage matrix showing which of India's 22 scheduled languages are supported at what confidence level, and no case study quantifying the impact of regional language support on conversion rates versus English-only agents. A prospect visiting the site has no way to verify the India moat — they must take it on faith.`,
    problem: `Voice quality and language naturalness are the number-one evaluation criterion for AI voice agents — buyers literally need to hear before they buy. When this is not demonstrable on the website, Vocallabs loses two high-value segments simultaneously: (1) Indian enterprises in Tier 2/3 cities running vernacular outbound campaigns who need hard evidence that Hinglish handling is production-ready, and (2) global companies targeting the Indian market who need a credible multilingual partner. The India moat, which is Vocallabs' most defensible differentiator against global players like Vapi and Retell (who have weak Hindi support), is effectively invisible to the buyer. This is a positioning failure of a genuine technical strength.`,
    ship: `Build an interactive "Try a Call" experience directly on the homepage: a web-based demo where a visitor can select a use case (lead qualification, appointment booking, loan collection) and a language (English, Hindi, Hinglish, Tamil, Telugu), then receive a live inbound call from the Vocallabs agent on their phone within 30 seconds. This converts the India moat into a tactile experience. Separately, publish a Language Capability Matrix (language, supported accent variants, sample audio, benchmark WER score vs. Deepgram/Google) as a dedicated page. Competitors cannot copy this asset because it requires the underlying model quality to back it up — Vocallabs only wins by making the strength visible.`,
    impact: "Activation — Trial-to-paid conversion, Enterprise pipeline"
  },
  {
    id: "04",
    tag: "UX / Trust",
    priority: "Medium-High",
    title: "No ROI framing or social proof for a high-stakes purchase — the site reads like a product brochure, not a business case",
    observed: `Vocallabs' website does not contain a single customer name, logo, case study, or quantified business outcome. The Medium articles written about the product (likely influenced by the team) reference emotional analytics and voice dashboards, but no specific company has been named as a customer. The site shows security badges and mentions BFSI deployments, but there are no testimonials, no "X calls handled," no "Y% reduction in cost per contact" metric, and no customer video. Given that Vocallabs has been recognised as a Top 5 AI Startup in Karnataka and reportedly works with BFSI organizations, this evidence exists but is not deployed commercially.`,
    problem: `Buying an AI voice agent is a high-trust purchase. The decision-maker — typically a VP or C-suite — is not buying software; they are handing over customer interactions to an AI system. The two questions they need answered before a demo are: "Has anyone like me trusted this, and what happened?" Without social proof, even a technically superior product sits in the evaluation stage indefinitely. The absence of customer logos is particularly costly in the BFSI segment, where proof of peer adoption is a prerequisite for internal procurement approval. Retell AI and Vapi prominently feature hundreds of company logos on their homepages. This is not a vanity metric — it is a conversion mechanism. Vocallabs' credibility signal is currently limited to government recognition, which is necessary but insufficient for enterprise B2B sales.`,
    ship: `Launch a structured social proof programme immediately: (1) Identify 3-5 current customers willing to be referenced and draft a single-paragraph outcome quote attributable to a named person with a title and company. (2) Create a "Results" page with three mini case studies structured as: Industry | Use case | Before | After | Metric. Example: "BFSI Collections | Outbound loan reminder calls | 40 agents, ₹18/call | 1 AI agent, ₹6/call, 94% answer rate." (3) Add a live call counter ("X million calls processed") to the hero as a volume signal. Social proof does not require large customers — a testimonial from a Series A startup's Head of Growth carries more conversion weight than a government award citation.`,
    impact: "Retention — Sales cycle length, Enterprise conversion rate"
  },
  {
    id: "05",
    tag: "Competitor / Strategic",
    priority: "Strategic",
    title: "Vocallabs is positioned as a platform when its real GTM leverage is a vertical-specific agent — the CRM-native play is unoccupied",
    observed: `Vocallabs markets itself as a horizontal platform for "sales, support, and bookings" — identical positioning to Retell, Vapi, and Bland. Its documented integrations include an SDK, n8n, and a Chrome extension. Yet looking at the company's actual traction (BFSI enterprise deployments, IIT Madras founder with ISRO background, India-first voice models) and the competitive landscape, there is a clear unoccupied position: CRM-native AI voice agents pre-integrated for specific Indian verticals — real estate, BFSI collections, D2C e-commerce. No competitor in India has gone deep on pre-built, compliance-ready voice agents with native integrations for LeadSquared, Salesforce India, or Zoho CRM.`,
    problem: `A horizontal platform strategy requires deep developer marketing, extensive documentation, and a long self-serve funnel — resources a bootstrapped early-stage startup cannot match against well-funded global platforms. Meanwhile, the vertical-specific play is underserved: a real estate company using LeadSquared as their CRM needs an AI voice agent that logs call outcomes directly, schedules site visits automatically, and handles Hinglish negotiations — today they would need to stitch this together using Vocallabs' SDK plus their own engineers. The value is locked behind integration friction. This means Vocallabs' India moat (language + local workflow knowledge) is not delivering its maximum commercial impact because there is no pre-packaged path to value for the vertical buyer who doesn't have a tech team.`,
    ship: `Build and launch two "Vocallabs for [Vertical]" packages before the next funding round: starting with (1) Vocallabs for Real Estate — pre-built agent for lead qualification + site visit booking + CRM sync with LeadSquared/Salesforce, priced per-seat per-month; and (2) Vocallabs for Collections — BFSI-specific agent with RBI compliance guardrails, Hindi/Hinglish negotiation flows, and automatic settlement offer escalation. Price these as SaaS seats (₹15,000-₹40,000/month depending on call volume) rather than pure per-minute usage — predictable revenue for Vocallabs, predictable cost for the buyer. This changes the GTM from "build with our API" to "deploy in 48 hours with our vertical template," dramatically reducing the sales cycle and competing on zero overlap with Vapi/Retell.`,
    impact: "Revenue — ARR growth, Reduced sales cycle, Defensibility"
  }
];

const priorityColors = {
  "Critical": { bg: "#fef2f2", text: "#b91c1c", border: "#fca5a5" },
  "High": { bg: "#fff7ed", text: "#c2410c", border: "#fdba74" },
  "Medium-High": { bg: "#fefce8", text: "#92400e", border: "#fde68a" },
  "Strategic": { bg: "#f0fdf4", text: "#166534", border: "#86efac" },
};

const tagColors = {
  "GTM / ICP": "#6366f1",
  "Pricing & Acquisition": "#0891b2",
  "Product Feature": "#7c3aed",
  "UX / Trust": "#db2777",
  "Competitor / Strategic": "#16a34a",
};

export default function App() {
  const [active, setActive] = useState(0);
  const [section, setSection] = useState("observed");

  const insight = insights[active];
  const pc = priorityColors[insight.priority];

  return (
    <div style={{
      fontFamily: "'DM Serif Display', 'Georgia', serif",
      background: "#0e0e12",
      minHeight: "100vh",
      color: "#e8e6df",
      padding: "0",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500&display=swap');
        * { box-sizing: border-box; }
        .sans { font-family: 'DM Sans', sans-serif; }
        .tab-btn { background: none; border: none; cursor: pointer; font-family: 'DM Sans', sans-serif; font-size: 12px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; padding: 8px 18px; border-radius: 4px; transition: all 0.2s; color: #888; }
        .tab-btn.active { background: #1e1e28; color: #e8e6df; }
        .tab-btn:hover:not(.active) { color: #bbb; }
        .insight-nav { background: none; border: none; cursor: pointer; width: 100%; text-align: left; padding: 14px 20px; border-radius: 8px; transition: all 0.2s; display: flex; align-items: flex-start; gap: 14px; }
        .insight-nav:hover { background: rgba(255,255,255,0.04); }
        .insight-nav.sel { background: rgba(255,255,255,0.07); }
        .scrollbar::-webkit-scrollbar { width: 4px; }
        .scrollbar::-webkit-scrollbar-track { background: transparent; }
        .scrollbar::-webkit-scrollbar-thumb { background: #333; border-radius: 2px; }
        .body-copy { font-family: 'DM Sans', sans-serif; font-size: 15px; line-height: 1.8; color: #c8c6bf; font-weight: 300; }
        .section-header { font-family: 'DM Sans', sans-serif; font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: #555; margin-bottom: 12px; font-weight: 500; }
        .impact-pill { display: inline-block; font-family: 'DM Sans', sans-serif; font-size: 11px; font-weight: 500; padding: 4px 12px; border-radius: 20px; background: rgba(255,255,255,0.06); color: #aaa; margin-right: 8px; margin-bottom: 6px; border: 1px solid rgba(255,255,255,0.08); }
        .divider { height: 1px; background: rgba(255,255,255,0.06); margin: 24px 0; }
      `}</style>

      {/* Cover header */}
      <div style={{
        padding: "56px 56px 40px",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        background: "linear-gradient(135deg, #0e0e12 60%, #13111e 100%)",
      }}>
        <div className="sans" style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "#555", marginBottom: 20, fontWeight: 500 }}>
          Product Teardown · May 2026
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 20 }}>
          <div>
            <h1 style={{ fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 400, margin: "0 0 8px", lineHeight: 1.1, letterSpacing: "-0.02em" }}>
              Vocallabs.ai
            </h1>
            <p className="sans" style={{ fontSize: 16, color: "#777", fontWeight: 300, margin: 0 }}>
              5 High-Impact Product Insights
            </p>
          </div>
          <div style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
            {[
              ["Category", "AI Voice Agents"],
              ["Founded", "2024, Bengaluru"],
              ["Stage", "Early-stage, bootstrapped"],
              ["Moat Claim", "India-first, full-stack"],
            ].map(([k, v]) => (
              <div key={k}>
                <div className="sans" style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "#444", marginBottom: 4 }}>{k}</div>
                <div className="sans" style={{ fontSize: 14, color: "#bbb", fontWeight: 400 }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Context strip */}
      <div style={{ padding: "20px 56px", background: "#121218", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        <p className="sans" style={{ fontSize: 13, color: "#666", fontWeight: 300, lineHeight: 1.7, margin: 0, maxWidth: 900 }}>
          Vocallabs builds AI voice agents that automate business calls for sales, support, and appointment booking — with a stated focus on Indian languages and accents. Founded in 2024 by IIT Madras alumnus Mritunjoy Das (formerly ISRO), the company has been recognized among Karnataka's Top 5 AI Startups and reports BFSI enterprise deployments. It competes directly with Retell AI, Vapi, Bland AI, and India-native players like Bolna AI and Ringg. The following five insights are ordered by revenue impact and prioritized for the 0-to-1 growth phase.
        </p>
      </div>

      {/* Main body */}
      <div style={{ display: "flex", minHeight: "calc(100vh - 220px)" }}>
        {/* Left nav */}
        <div style={{
          width: 320,
          minWidth: 260,
          borderRight: "1px solid rgba(255,255,255,0.06)",
          padding: "28px 16px",
          flexShrink: 0,
        }} className="scrollbar">
          <div className="sans" style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "#444", padding: "0 8px", marginBottom: 12, fontWeight: 500 }}>
            Insights
          </div>
          {insights.map((ins, i) => (
            <button
              key={i}
              className={`insight-nav ${active === i ? "sel" : ""}`}
              onClick={() => { setActive(i); setSection("observed"); }}
            >
              <span className="sans" style={{
                fontSize: 11,
                fontWeight: 500,
                color: active === i ? "#e8e6df" : "#444",
                minWidth: 22,
                paddingTop: 2,
              }}>{ins.id}</span>
              <div>
                <div className="sans" style={{ fontSize: 11, fontWeight: 500, marginBottom: 4, padding: "3px 8px", borderRadius: 3, display: "inline-block", background: tagColors[ins.tag] + "22", color: tagColors[ins.tag], letterSpacing: "0.04em" }}>
                  {ins.tag}
                </div>
                <div className="sans" style={{ fontSize: 13, color: active === i ? "#e8e6df" : "#888", lineHeight: 1.4, fontWeight: active === i ? 400 : 300 }}>
                  {ins.title.split("—")[0]}
                </div>
              </div>
            </button>
          ))}

          <div style={{ marginTop: 40, padding: "0 8px" }}>
            <div className="sans" style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "#333", marginBottom: 12, fontWeight: 500 }}>
              Frameworks used
            </div>
            {["Jobs-to-be-Done (JTBD)", "SWOT Analysis", "PLG vs SLG GTM", "Competitive benchmarking", "Porter's Five Forces (moat)"].map(f => (
              <div key={f} className="sans" style={{ fontSize: 12, color: "#555", padding: "5px 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>{f}</div>
            ))}
          </div>
        </div>

        {/* Right content */}
        <div style={{ flex: 1, padding: "36px 56px 56px", overflowY: "auto" }} className="scrollbar">
          {/* Priority + tag */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
            <span className="sans" style={{
              fontSize: 11, fontWeight: 500, letterSpacing: "0.06em",
              padding: "4px 12px", borderRadius: 4,
              background: pc.bg, color: pc.text,
              border: `1px solid ${pc.border}`,
            }}>{insight.priority}</span>
            <span className="sans" style={{
              fontSize: 11, fontWeight: 500, padding: "4px 12px", borderRadius: 4,
              background: tagColors[insight.tag] + "18", color: tagColors[insight.tag],
              border: `1px solid ${tagColors[insight.tag]}44`,
            }}>{insight.tag}</span>
            <span className="sans" style={{ fontSize: 11, color: "#444" }}>Insight {insight.id} of 05</span>
          </div>

          {/* Title */}
          <h2 style={{ fontSize: "clamp(20px, 2.5vw, 28px)", fontWeight: 400, lineHeight: 1.3, letterSpacing: "-0.01em", margin: "0 0 32px", maxWidth: 760 }}>
            {insight.title}
          </h2>

          {/* Section tabs */}
          <div style={{ display: "flex", gap: 4, marginBottom: 28, background: "#17171f", padding: 4, borderRadius: 6, width: "fit-content" }}>
            {["observed", "problem", "ship"].map(s => (
              <button key={s} className={`tab-btn ${section === s ? "active" : ""}`} onClick={() => setSection(s)}>
                {s === "observed" ? "A. Observed" : s === "problem" ? "B. Problem" : "C. Ship instead"}
              </button>
            ))}
          </div>

          {/* Content */}
          <div style={{ maxWidth: 760 }}>
            {section === "observed" && (
              <div>
                <div className="section-header">What exactly was observed</div>
                <p className="body-copy">{insight.observed}</p>
              </div>
            )}
            {section === "problem" && (
              <div>
                <div className="section-header">Why this matters — user pain, revenue impact</div>
                <p className="body-copy">{insight.problem}</p>
              </div>
            )}
            {section === "ship" && (
              <div>
                <div className="section-header">Concrete recommendation</div>
                <p className="body-copy">{insight.ship}</p>
              </div>
            )}
          </div>

          <div className="divider" />

          {/* Impact tags */}
          <div>
            <div className="section-header">Business impact area</div>
            {insight.impact.split(", ").map(i => (
              <span key={i} className="impact-pill">{i}</span>
            ))}
          </div>

          {/* Navigation arrows */}
          <div style={{ display: "flex", gap: 12, marginTop: 40 }}>
            <button
              disabled={active === 0}
              onClick={() => { setActive(a => a - 1); setSection("observed"); }}
              className="sans"
              style={{
                background: "none", border: "1px solid rgba(255,255,255,0.1)", color: active === 0 ? "#333" : "#888",
                padding: "10px 20px", borderRadius: 6, cursor: active === 0 ? "default" : "pointer", fontSize: 13,
                fontFamily: "'DM Sans', sans-serif",
              }}
            >← Previous</button>
            <button
              disabled={active === insights.length - 1}
              onClick={() => { setActive(a => a + 1); setSection("observed"); }}
              className="sans"
              style={{
                background: active === insights.length - 1 ? "none" : "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: active === insights.length - 1 ? "#333" : "#e8e6df",
                padding: "10px 20px", borderRadius: 6,
                cursor: active === insights.length - 1 ? "default" : "pointer", fontSize: 13,
                fontFamily: "'DM Sans', sans-serif",
              }}
            >Next Insight →</button>
          </div>

          {/* Summary table on last insight */}
          {active === 4 && (
            <div style={{ marginTop: 56, padding: "32px", background: "#121218", borderRadius: 12, border: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="section-header" style={{ marginBottom: 20 }}>Priority matrix — all 5 insights</div>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "'DM Sans', sans-serif", fontSize: 13 }}>
                  <thead>
                    <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                      {["#", "Insight", "Area", "Priority", "Key metric"].map(h => (
                        <th key={h} style={{ padding: "8px 12px", textAlign: "left", color: "#444", fontWeight: 500, fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {insights.map((ins, i) => (
                      <tr key={i} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)", cursor: "pointer" }} onClick={() => { setActive(i); setSection("observed"); }}>
                        <td style={{ padding: "12px", color: "#555" }}>{ins.id}</td>
                        <td style={{ padding: "12px", color: "#c8c6bf", maxWidth: 260 }}>{ins.title.split("—")[0].trim()}</td>
                        <td style={{ padding: "12px" }}>
                          <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 3, background: tagColors[ins.tag] + "18", color: tagColors[ins.tag] }}>{ins.tag}</span>
                        </td>
                        <td style={{ padding: "12px" }}>
                          <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 3, background: priorityColors[ins.priority].bg, color: priorityColors[ins.priority].text }}>{ins.priority}</span>
                        </td>
                        <td style={{ padding: "12px", color: "#666", fontSize: 12 }}>{ins.impact.split("—")[0].trim()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
