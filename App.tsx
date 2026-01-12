import React from "react";

type BulletGroup = {
  title: string;
  items: string[];
};

type Section = {
  id: string;
  title: string;
  summary: string;
  groups: BulletGroup[];
};

const tokens = {
  color: {
    bg: "#0b0f1a",
    panel: "#111827",
    panelAlt: "#0f172a",
    text: "#e5e7eb",
    textMuted: "#9ca3af",
    accent: "#38bdf8",
    border: "#1f2937",
    success: "#22c55e",
    warning: "#f59e0b",
  },
  space: {
    xs: 6,
    sm: 10,
    md: 16,
    lg: 24,
    xl: 32,
  },
  radius: {
    sm: 10,
    md: 14,
  },
  font: {
    mono: "ui-monospace, SFMono-Regular, SF Mono, Menlo, monospace",
    sans: "Inter, system-ui, -apple-system, sans-serif",
  },
} as const;

const sections: Section[] = [
  {
    id: "business-model",
    title: "Business Model: Lead Arbitrage With Recurring Delivery",
    summary:
      "Sell qualified leads to B2B service providers on subscription + usage tiers, with automated sourcing, scoring, and delivery.",
    groups: [
      {
        title: "Why high-profit, low-risk",
        items: [
          "Digital-only delivery, no inventory or payroll exposure.",
          "Recurring revenue via contracted lead volume + performance credits.",
          "Multi-tenant data pipeline amortizes acquisition cost across niches.",
          "Risk caps via automated CAC/LTV gating and kill-switches.",
        ],
      },
      {
        title: "Primary offer",
        items: [
          "Qualified lead bundles with verified contact, intent score, and context.",
          "Optional appointment booking for premium tier.",
          "Real-time lead delivery via webhook, CRM push, or secure portal.",
        ],
      },
    ],
  },
  {
    id: "niche-discovery",
    title: "Automated Niche Discovery & Validation",
    summary:
      "Continuously scan demand signals, pricing benchmarks, and outreach gaps to find niches with high intent and weak incumbent coverage.",
    groups: [
      {
        title: "Discovery signals",
        items: [
          "Search volume + CPC deltas (high CPC, low ad density).",
          "Marketplace listings with slow response or low review velocity.",
          "Public RFP feeds, permits, hiring signals, and funding events.",
          "CRM enrichment APIs for firmographic clustering.",
        ],
      },
      {
        title: "Validation logic (automated)",
        items: [
          "Score = (Avg contract value × close rate estimate) − CAC.",
          "Require ≥3 independent intent sources before activating a niche.",
          "Fail fast if 7-day CAC > 30-day projected LTV.",
        ],
      },
    ],
  },
  {
    id: "client-acquisition",
    title: "Autonomous Client Acquisition Engine",
    summary:
      "Acquire buyers for the lead service using automated outbound + inbound funnels with compliance gating and self-serve checkout.",
    groups: [
      {
        title: "Acquisition channels",
        items: [
          "Email + LinkedIn ads targeting role and firmographic filters.",
          "Search + retargeting to niche-specific landing pages.",
          "Marketplaces and directory listings with automated responses.",
          "Founder-letter style newsletter funnel to build retargetable audiences.",
        ],
      },
      {
        title: "Conversion mechanics",
        items: [
          "Self-serve pricing calculator with guaranteed lead volume ranges.",
          "Instant trial: 3 sample leads + SLA preview before checkout.",
          "Automated contract + payment via Stripe; no human touch.",
          "Onboarding wizard to select niche, geo, and delivery method.",
        ],
      },
    ],
  },
  {
    id: "lead-generation",
    title: "Lead-Generation Engine (For Clients)",
    summary:
      "Multi-channel acquisition for end-customer leads with scoring, enrichment, and qualification before delivery.",
    groups: [
      {
        title: "Channels",
        items: [
          "Search ads + SEO landing pages with dynamic niche templates.",
          "Paid social with lookalike audiences from converted lead cohorts.",
          "Compliance-approved outbound to opted-in or legitimate interest lists.",
          "Partnership swaps: directory embeds and newsletter placements.",
        ],
      },
      {
        title: "Qualification",
        items: [
          "Intent scoring: form depth, behavioral signals, and enrichment fit.",
          "Verification: email/phone validation, firmographic match, geo match.",
          "Routing: real-time distribution to buyers by niche + SLA priority.",
        ],
      },
    ],
  },
  {
    id: "automation-stack",
    title: "Automation Stack & Agent Roles",
    summary:
      "Composable agent system with deterministic workflows and observability.",
    groups: [
      {
        title: "Core services",
        items: [
          "Data ingestion: scheduled crawlers, ad APIs, intent sources.",
          "Enrichment: email/phone validation, company data APIs.",
          "Scoring: rules + lightweight ML for intent and quality.",
          "Delivery: CRM connectors, webhooks, and secure client portal.",
        ],
      },
      {
        title: "Agent roles",
        items: [
          "Research Agent: niche scanning and score computation.",
          "Acquisition Agent: campaign creation, copy testing, budget tuning.",
          "Qualification Agent: lead scoring, validation, and routing.",
          "Revenue Ops Agent: pricing adjustments, churn prediction, retention.",
          "Compliance Agent: policy checks, consent audit, and suppression.",
        ],
      },
    ],
  },
  {
    id: "monetization",
    title: "Monetization & Pricing Mechanics",
    summary:
      "Tiered subscriptions + usage-based lead overage with SLA-backed quality.",
    groups: [
      {
        title: "Pricing tiers",
        items: [
          "Starter: 30 leads/month, limited geo, async delivery.",
          "Growth: 100 leads/month, priority routing, CRM sync.",
          "Scale: 300+ leads/month, dedicated intent filters, SLA credits.",
        ],
      },
      {
        title: "Revenue levers",
        items: [
          "Dynamic pricing by niche LTV and lead scarcity.",
          "Quality-based credits to protect churn and improve retention.",
          "Annual prepay discounts to reduce cash-flow risk.",
        ],
      },
    ],
  },
  {
    id: "risk-controls",
    title: "Risk Controls, Compliance & Kill-Switches",
    summary:
      "Built-in legal and operational safeguards with automated rollback.",
    groups: [
      {
        title: "Compliance safeguards",
        items: [
          "Consent tracking, suppression lists, and audit trails.",
          "Jurisdictional rules for CAN-SPAM, GDPR, CCPA.",
          "Automated legal review gates before campaign activation.",
        ],
      },
      {
        title: "Kill-switches",
        items: [
          "Pause any channel if bounce rate > 5% or spam complaints spike.",
          "Stop spend if 7-day CAC exceeds 30-day LTV forecast.",
          "Disable sources with invalid rate > 8% or fraud detection alerts.",
        ],
      },
    ],
  },
  {
    id: "scaling",
    title: "Scaling & Reinvestment Loops",
    summary:
      "Auto-scale winning niches, reinvest margin, and expand channels safely.",
    groups: [
      {
        title: "Scale logic",
        items: [
          "Increase budget +20% weekly for channels with ROI > 2.5x.",
          "Clone top funnels into adjacent niches with ≥70% fit score.",
          "Allocate 10% of margin to experimental channels.",
        ],
      },
      {
        title: "Feedback loops",
        items: [
          "Client conversion feedback tunes lead scoring weights weekly.",
          "Multi-armed bandit tests for copy and landing pages.",
          "Churn signals trigger pricing or quality adjustments.",
        ],
      },
    ],
  },
];

const rules = [
  "Deploy parallel acquisition experiments; auto-scale winners, terminate losers.",
  "Use multi-channel outreach with adaptive copy and attribution.",
  "Auto-qualify leads via enrichment and intent scoring.",
  "Close deals via automated funnels, contracts, and payments.",
  "Deliver leads programmatically and collect performance feedback.",
  "Continuously retrain targeting, messaging, and pricing by ROI.",
];

const failurePrevention = [
  "Pre-send compliance checks for consent and jurisdictional rules.",
  "Rate limits, reputation monitoring, and lawful domain rotation.",
  "Automatic rollback when CAC exceeds LTV thresholds.",
  "Redundant channels to prevent single-point failure.",
  "Stop conditions for legal, financial, or performance risk.",
];

const assumptions = [
  "Access to standard email/SMS/ad/CRM/payment APIs.",
  "Ability to deploy landing pages and automation pipelines.",
  "No proprietary data at start; all data sourced lawfully.",
];

const containerStyle: React.CSSProperties = {
  minHeight: "100vh",
  background: `radial-gradient(1200px circle at 10% 10%, ${tokens.color.panel} 0%, ${tokens.color.bg} 40%)`,
  color: tokens.color.text,
  fontFamily: tokens.font.sans,
  padding: tokens.space.xl,
  boxSizing: "border-box",
};

const headerStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: tokens.space.md,
  marginBottom: tokens.space.xl,
};

const titleStyle: React.CSSProperties = {
  fontSize: 32,
  fontWeight: 700,
  letterSpacing: "-0.02em",
};

const subtitleStyle: React.CSSProperties = {
  color: tokens.color.textMuted,
  maxWidth: 900,
  lineHeight: 1.6,
};

const badgeStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: tokens.space.sm,
  padding: `${tokens.space.xs}px ${tokens.space.md}px`,
  borderRadius: 999,
  background: tokens.color.panelAlt,
  border: `1px solid ${tokens.color.border}`,
  color: tokens.color.text,
  fontSize: 12,
  fontFamily: tokens.font.mono,
  width: "fit-content",
};

const gridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: tokens.space.lg,
};

const cardStyle: React.CSSProperties = {
  borderRadius: tokens.radius.md,
  background: tokens.color.panel,
  border: `1px solid ${tokens.color.border}`,
  padding: tokens.space.lg,
  display: "flex",
  flexDirection: "column",
  gap: tokens.space.md,
  boxShadow: "0 16px 40px rgba(0,0,0,0.25)",
};

const sectionTitleStyle: React.CSSProperties = {
  fontSize: 18,
  fontWeight: 600,
  letterSpacing: "-0.01em",
};

const sectionSummaryStyle: React.CSSProperties = {
  color: tokens.color.textMuted,
  lineHeight: 1.6,
};

const groupTitleStyle: React.CSSProperties = {
  fontSize: 14,
  textTransform: "uppercase",
  letterSpacing: "0.08em",
  color: tokens.color.accent,
  fontWeight: 600,
};

const listStyle: React.CSSProperties = {
  margin: 0,
  paddingLeft: tokens.space.md,
  display: "grid",
  gap: tokens.space.xs,
};

const panelStyle: React.CSSProperties = {
  borderRadius: tokens.radius.sm,
  background: tokens.color.panelAlt,
  padding: tokens.space.md,
  border: `1px solid ${tokens.color.border}`,
  display: "grid",
  gap: tokens.space.sm,
};

const App = () => {
  return (
    <div style={containerStyle}>
      <header style={headerStyle}>
        <span style={badgeStyle}>Autonomous Growth System · Production Blueprint</span>
        <h1 style={titleStyle}>Aggressive, Fully Automated Lead-Generation System</h1>
        <p style={subtitleStyle}>
          End-to-end system for autonomous client acquisition and lead delivery with compliance-first controls,
          predictable scaling, and profit-focused decision rules.
        </p>
      </header>

      <section style={{ ...panelStyle, marginBottom: tokens.space.xl }}>
        <h2 style={sectionTitleStyle}>Assumptions</h2>
        <ul style={listStyle}>
          {assumptions.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <main style={gridStyle}>
        {sections.map((section) => (
          <article key={section.id} style={cardStyle}>
            <div style={{ display: "grid", gap: tokens.space.sm }}>
              <h2 style={sectionTitleStyle}>{section.title}</h2>
              <p style={sectionSummaryStyle}>{section.summary}</p>
            </div>
            {section.groups.map((group) => (
              <div key={group.title} style={panelStyle}>
                <span style={groupTitleStyle}>{group.title}</span>
                <ul style={listStyle}>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </article>
        ))}
      </main>

      <section
        style={{
          marginTop: tokens.space.xl,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: tokens.space.lg,
        }}
      >
        <div style={cardStyle}>
          <h2 style={sectionTitleStyle}>Execution Logic</h2>
          <ul style={listStyle}>
            {rules.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div style={cardStyle}>
          <h2 style={sectionTitleStyle}>Failure Prevention</h2>
          <ul style={listStyle}>
            {failurePrevention.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};

export default App;
