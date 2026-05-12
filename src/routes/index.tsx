import { createFileRoute } from "@tanstack/react-router";
import {
  CheckCircle2,
  PlayCircle,
  Zap,
  Target,
  Rocket,
  ShieldCheck,
  Sparkles,
  Clock,
  TrendingUp,
  Star,
  ArrowRight,
  XCircle,
  Calendar,
  Workflow,
  LineChart,
  Plus,
  Minus,
} from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Done-For-You GHL Lead Engine | Built In 7 Days" },
      {
        name: "description",
        content:
          "We build your entire GoHighLevel lead-gen system end-to-end. Funnels, automations, pipelines, follow-ups — installed in 7 days. Just focus on closing.",
      },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-primary/30">
      <Nav />
      <Hero />
      <LogosBar />
      <Problem />
      <Solution />
      <Process />
      <Results />
      <Testimonials />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}

/* ---------- NAV ---------- */
function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/50 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2.5">
          <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary font-display text-lg font-extrabold text-primary-foreground">
            G
          </div>
          <span className="font-display text-lg font-bold tracking-tight">
            GHL Engine<span className="text-primary">.</span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <a href="#process" className="transition hover:text-foreground">Process</a>
          <a href="#results" className="transition hover:text-foreground">Results</a>
          <a href="#pricing" className="transition hover:text-foreground">Pricing</a>
          <a href="#faq" className="transition hover:text-foreground">FAQ</a>
        </nav>
        <a
          href="#cta"
          className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground transition hover:brightness-110"
        >
          Book A Call
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
        </a>
      </div>
    </header>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ background: "var(--gradient-hero)" }}
    >
      <div className="absolute inset-0 grid-bg" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[1000px] -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 left-1/4 h-[300px] w-[600px] rounded-full bg-primary/10 blur-3xl animate-float" />

      <div className="relative mx-auto max-w-6xl px-6 pb-28 pt-14 text-center sm:pt-20">
        {/* Pre-headline pill */}
        <div className="mx-auto mb-8 inline-flex items-center gap-2.5 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-primary backdrop-blur">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          Attention: Coaches & Agency Owners Tired of Chasing Leads
        </div>

        {/* Main headline */}
        <h1 className="font-display mx-auto max-w-5xl text-[2.6rem] font-extrabold leading-[1.02] sm:text-6xl md:text-7xl">
          We Build Your Entire{" "}
          <span className="text-gradient-green">GHL Lead Engine</span>{" "}
          <span className="text-muted-foreground/80">FOR YOU</span>
          <span className="text-primary">.</span>
          <br className="hidden sm:block" />
          So You Can Just Focus On{" "}
          <span className="relative whitespace-nowrap">
            Closing Deals
            <svg
              className="absolute -bottom-2 left-0 w-full text-primary"
              viewBox="0 0 300 12"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M2 9 Q 75 2, 150 6 T 298 5"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </span>
          .
        </h1>

        {/* Sub-headline */}
        <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
          No tech setup. No complex ad funnels. No hiring required. We handle
          the heavy lifting —{" "}
          <span className="font-semibold text-foreground">
            funnels, automations, pipelines, follow-ups
          </span>{" "}
          — while you reap the rewards.
        </p>

        {/* VSL */}
        <div className="mx-auto mt-12 max-w-3xl">
          <div className="relative rounded-3xl border border-primary/25 bg-card/80 p-2.5 shadow-[var(--shadow-glow)] backdrop-blur">
            <div className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-primary px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-primary-foreground shadow-lg">
              ▶ Watch This First · 5 Min
            </div>
            <div className="group relative flex aspect-video w-full cursor-pointer items-center justify-center overflow-hidden rounded-2xl bg-secondary">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,oklch(0.78_0.19_145/0.18),transparent_70%)]" />
              <div className="absolute inset-0 grid-bg opacity-40" />
              <div className="relative flex flex-col items-center gap-4 text-center">
                <div className="relative">
                  <div className="absolute inset-0 animate-pulse-ring rounded-full" />
                  <div className="relative grid h-20 w-20 place-items-center rounded-full bg-primary text-primary-foreground transition group-hover:scale-110">
                    <PlayCircle className="h-10 w-10" strokeWidth={1.5} />
                  </div>
                </div>
                <div>
                  <p className="text-base font-bold text-foreground">
                    The Lead Engine Mechanism — Revealed
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Embed your VSL here · 5–10 min
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div id="cta" className="mt-14">
          <a
            href="#book"
            className="group relative inline-flex items-center justify-center gap-3 rounded-2xl px-12 py-6 text-base font-extrabold uppercase tracking-[0.12em] text-primary-foreground shadow-[var(--shadow-glow)] transition hover:scale-[1.02] active:scale-[0.99] sm:text-lg"
            style={{ background: "var(--gradient-green)" }}
          >
            <Sparkles className="h-5 w-5" />
            YES! Build My System Now
            <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
          </a>
          <p className="mt-5 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            <Clock className="h-3.5 w-3.5 text-primary" />
            Limited to 5 new builds per month · 2 spots left
          </p>
        </div>

        {/* Trust row */}
        <div className="mt-14 grid grid-cols-2 gap-3 text-sm text-muted-foreground sm:flex sm:flex-wrap sm:justify-center sm:gap-x-8 sm:gap-y-3">
          {[
            "Built in 7 days",
            "100% Done-For-You",
            "GHL Certified Partner",
            "30-Day Guarantee",
          ].map((t) => (
            <div key={t} className="flex items-center justify-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
              <span className="font-medium">{t}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- LOGO MARQUEE ---------- */
function LogosBar() {
  const logos = [
    "AGENCY CO.",
    "COACH LAB",
    "GROWTH HQ",
    "REVENUE OS",
    "FUNNEL FORGE",
    "SCALE STUDIO",
    "CLOSE LOOP",
    "PIPELINE PRO",
  ];
  return (
    <section className="border-y border-border/50 bg-card/40 py-10">
      <p className="mb-6 text-center text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">
        Trusted by 200+ operators scaling on GHL
      </p>
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        <div className="flex w-max animate-marquee gap-16 pr-16">
          {[...logos, ...logos].map((l, i) => (
            <span
              key={i}
              className="font-display whitespace-nowrap text-2xl font-extrabold tracking-widest text-muted-foreground/50"
            >
              {l}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- PROBLEM ---------- */
function Problem() {
  const pains = [
    "Spending $5k+/mo on ads with nothing to show",
    "Drowning in tech: Zapier, calendars, CRM duct tape",
    "Hiring VAs who break more than they fix",
    "Inconsistent leads — feast or famine every month",
    "No follow-up = 80% of leads ghost forever",
    "You're the bottleneck. Growth has stalled.",
  ];
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-14 text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
          The Real Problem
        </p>
        <h2 className="font-display mx-auto max-w-3xl text-4xl font-extrabold sm:text-5xl">
          You don't need another <span className="line-through text-muted-foreground/60">course</span>.
          You need a <span className="text-gradient-green">working system</span>.
        </h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {pains.map((p) => (
          <div
            key={p}
            className="flex items-start gap-3 rounded-2xl border border-border bg-card/60 p-5"
          >
            <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
            <p className="text-sm leading-relaxed text-muted-foreground">{p}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- SOLUTION / WHAT'S INCLUDED ---------- */
function Solution() {
  const items = [
    {
      icon: Target,
      title: "High-Converting Funnels",
      body: "Battle-tested landing pages, opt-ins, and booking flows wired into your GHL sub-account from day one.",
    },
    {
      icon: Workflow,
      title: "Smart Automations",
      body: "SMS + email + voicemail follow-up sequences that nurture leads 24/7 — even while you sleep.",
    },
    {
      icon: Calendar,
      title: "Booking & Calendars",
      body: "Friction-free scheduling with reminders, no-show recovery, and round-robin team routing.",
    },
    {
      icon: LineChart,
      title: "Pipelines & Reporting",
      body: "Crystal-clear dashboards so you always know where every deal stands — and which lever to pull next.",
    },
    {
      icon: Zap,
      title: "Reactivation Engine",
      body: "We mine your old database for warm leads — most clients book deals in week 1 from this alone.",
    },
    {
      icon: ShieldCheck,
      title: "Lifetime Support",
      body: "Direct Slack access to our build team. Updates, tweaks, and new automations — covered.",
    },
  ];
  return (
    <section className="relative border-y border-border/50 bg-card/30 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
            What You Get
          </p>
          <h2 className="font-display mx-auto max-w-3xl text-4xl font-extrabold sm:text-5xl">
            A complete lead machine —{" "}
            <span className="text-gradient-green">installed.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
            Six interlocking systems that turn cold traffic into booked
            appointments on autopilot.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7 transition hover:-translate-y-1 hover:border-primary/50 hover:shadow-[var(--shadow-glow)]"
            >
              <div
                className="absolute inset-x-0 top-0 h-px opacity-0 transition group-hover:opacity-100"
                style={{ background: "var(--gradient-green)" }}
              />
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary ring-1 ring-primary/20">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="font-display mb-2 text-xl font-bold">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- PROCESS ---------- */
function Process() {
  const steps = [
    {
      n: "01",
      title: "Strategy Call",
      body: "30-min deep dive into your offer, audience, and current stack. We map your custom build.",
    },
    {
      n: "02",
      title: "We Build (Days 1–7)",
      body: "Funnels, automations, pipelines, integrations. You stay in your zone of genius. Daily updates.",
    },
    {
      n: "03",
      title: "Launch & Optimize",
      body: "Go-live walkthrough, team training, and 30 days of optimization. Then you scale.",
    },
  ];
  return (
    <section id="process" className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-14 text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
          How It Works
        </p>
        <h2 className="font-display mx-auto max-w-3xl text-4xl font-extrabold sm:text-5xl">
          From signed-up to <span className="text-gradient-green">scaling</span>{" "}
          in 7 days.
        </h2>
      </div>
      <div className="relative grid gap-6 md:grid-cols-3">
        <div
          aria-hidden
          className="absolute left-0 right-0 top-12 hidden h-px md:block"
          style={{
            background:
              "linear-gradient(to right, transparent, oklch(0.78 0.19 145 / 0.4), transparent)",
          }}
        />
        {steps.map((s) => (
          <div
            key={s.n}
            className="relative rounded-2xl border border-border bg-card p-7"
          >
            <div className="font-display mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-xl font-extrabold text-primary-foreground shadow-[var(--shadow-glow)]">
              {s.n}
            </div>
            <h3 className="font-display mb-2 text-xl font-bold">{s.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {s.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- RESULTS ---------- */
function Results() {
  const stats = [
    { v: "200+", l: "Systems Built" },
    { v: "$47M", l: "Pipeline Generated" },
    { v: "7 days", l: "Avg Build Time" },
    { v: "4.9/5", l: "Client Rating" },
  ];
  return (
    <section
      id="results"
      className="relative overflow-hidden border-y border-primary/20 py-24"
      style={{ background: "var(--gradient-hero)" }}
    >
      <div className="absolute inset-0 grid-bg" />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mb-14 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
            The Numbers
          </p>
          <h2 className="font-display mx-auto max-w-3xl text-4xl font-extrabold sm:text-5xl">
            Real systems. Real <span className="text-gradient-green">revenue</span>.
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.l}
              className="rounded-2xl border border-primary/20 bg-card/60 p-8 text-center backdrop-blur"
            >
              <div className="font-display text-5xl font-extrabold text-gradient-green sm:text-6xl">
                {s.v}
              </div>
              <div className="mt-3 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- TESTIMONIALS ---------- */
function Testimonials() {
  const items = [
    {
      quote:
        "We went from 4 to 23 booked calls/week in the first 14 days. The reactivation campaign alone paid for the entire build 3x over.",
      name: "Marcus Chen",
      role: "Founder, Apex Coaching",
    },
    {
      quote:
        "I stopped touching tech. Period. Their team rebuilt our entire backend in a week — what my last 'agency' couldn't do in 6 months.",
      name: "Sarah Liang",
      role: "CEO, Growth Lab Agency",
    },
    {
      quote:
        "ROI in 11 days. The follow-up automations are insane — leads I'd written off are now closing $8k packages.",
      name: "DeAndre Wallace",
      role: "Owner, Wallace Fitness",
    },
  ];
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-14 text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
          What Clients Say
        </p>
        <h2 className="font-display mx-auto max-w-3xl text-4xl font-extrabold sm:text-5xl">
          Operators who stopped <span className="text-gradient-green">fighting their tech</span>.
        </h2>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {items.map((t) => (
          <figure
            key={t.name}
            className="flex h-full flex-col rounded-2xl border border-border bg-card p-7"
          >
            <div className="mb-4 flex gap-0.5 text-primary">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <blockquote className="flex-1 text-base leading-relaxed text-foreground/90">
              "{t.quote}"
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
              <div
                className="grid h-11 w-11 place-items-center rounded-full font-display text-sm font-extrabold text-primary-foreground"
                style={{ background: "var(--gradient-green)" }}
              >
                {t.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <div>
                <div className="text-sm font-bold">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ---------- PRICING ---------- */
function Pricing() {
  const features = [
    "Custom GHL sub-account build",
    "3 high-converting funnels",
    "12+ automation workflows",
    "SMS, email & voicemail sequences",
    "Calendar & booking system",
    "Sales pipeline + reporting",
    "Database reactivation campaign",
    "Team training (2 sessions)",
    "30 days post-launch optimization",
    "Lifetime Slack support",
  ];
  return (
    <section id="pricing" className="mx-auto max-w-4xl px-6 py-24">
      <div className="mb-14 text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
          Investment
        </p>
        <h2 className="font-display mx-auto max-w-3xl text-4xl font-extrabold sm:text-5xl">
          One build. <span className="text-gradient-green">Zero guesswork</span>.
        </h2>
      </div>
      <div
        className="relative overflow-hidden rounded-3xl border border-primary/40 bg-card p-1 shadow-[var(--shadow-glow)]"
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{ background: "var(--gradient-green)" }}
        />
        <div className="relative rounded-[1.4rem] bg-card p-10 sm:p-14">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div>
              <div className="mb-2 inline-block rounded-full bg-primary/15 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-primary">
                Most Popular
              </div>
              <h3 className="font-display text-3xl font-extrabold">
                The Full Build
              </h3>
              <p className="mt-2 text-muted-foreground">
                Everything done-for-you. Live in 7 days.
              </p>
            </div>
            <div className="text-right">
              <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground line-through">
                $9,800
              </div>
              <div className="font-display text-5xl font-extrabold text-gradient-green sm:text-6xl">
                $4,997
              </div>
              <div className="text-xs text-muted-foreground">
                or 3× $1,797
              </div>
            </div>
          </div>

          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span className="text-sm text-foreground/90">{f}</span>
              </li>
            ))}
          </ul>

          <a
            href="#book"
            className="mt-10 flex w-full items-center justify-center gap-3 rounded-2xl px-8 py-5 text-base font-extrabold uppercase tracking-[0.12em] text-primary-foreground shadow-[var(--shadow-glow)] transition hover:scale-[1.01]"
            style={{ background: "var(--gradient-green)" }}
          >
            Claim My Build Slot
            <ArrowRight className="h-5 w-5" />
          </a>
          <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-primary" />
            30-day results guarantee · 2 spots left this month
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
function FAQ() {
  const faqs = [
    {
      q: "Do I need an existing GHL account?",
      a: "No. We can set you up with a fresh account or work inside your existing one. We'll recommend the best plan during your strategy call.",
    },
    {
      q: "How is this different from hiring a VA or freelancer?",
      a: "VAs need management. Freelancers disappear. We're a full team of GHL specialists with 200+ builds under our belt — and you get a written 7-day SLA.",
    },
    {
      q: "What if I don't see results?",
      a: "30-day results guarantee. If your system isn't generating qualified leads in the first 30 days post-launch, we keep working free until it does.",
    },
    {
      q: "Will I be locked in?",
      a: "Never. You own everything — the account, the assets, the automations. Walk away any time, the system stays yours.",
    },
    {
      q: "How fast can we start?",
      a: "Most clients kick off within 48 hours of their strategy call. With only 5 builds per month, slots fill fast.",
    },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="border-y border-border/50 bg-card/30 py-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
            FAQ
          </p>
          <h2 className="font-display text-4xl font-extrabold sm:text-5xl">
            Questions, <span className="text-gradient-green">answered</span>.
          </h2>
        </div>
        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className="overflow-hidden rounded-2xl border border-border bg-card transition hover:border-primary/40"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-base font-bold sm:text-lg">
                    {f.q}
                  </span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                <div
                  className="grid transition-all duration-300 ease-out"
                  style={{
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                  }}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-sm leading-relaxed text-muted-foreground">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- FINAL CTA ---------- */
function FinalCTA() {
  return (
    <section id="book" className="mx-auto max-w-5xl px-6 py-24">
      <div
        className="relative overflow-hidden rounded-3xl border border-primary/30 p-10 text-center sm:p-16"
        style={{ background: "var(--gradient-hero)" }}
      >
        <div className="absolute inset-0 grid-bg" />
        <div className="pointer-events-none absolute -top-20 left-1/2 h-72 w-[600px] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative">
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-primary">
            <TrendingUp className="h-3.5 w-3.5" />
            Only 2 Build Slots Left This Month
          </div>
          <h3 className="font-display mx-auto max-w-3xl text-4xl font-extrabold sm:text-6xl">
            Stop building. <span className="text-gradient-green">Start closing.</span>
          </h3>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">
            We deliver your entire GHL system in 7 days — backed by a 30-day
            results guarantee.
          </p>
          <a
            href="#"
            className="mt-10 inline-flex items-center justify-center gap-3 rounded-2xl px-12 py-6 text-base font-extrabold uppercase tracking-[0.12em] text-primary-foreground shadow-[var(--shadow-glow)] transition hover:scale-[1.02] sm:text-lg"
            style={{ background: "var(--gradient-green)" }}
          >
            <Rocket className="h-5 w-5" />
            Build My System Now
            <ArrowRight className="h-5 w-5" />
          </a>
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            No contracts · Cancel any time · Lifetime support
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------- FOOTER ---------- */
function Footer() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-10 sm:flex-row">
        <div className="flex items-center gap-2.5">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-primary font-display text-sm font-extrabold text-primary-foreground">
            G
          </div>
          <span className="font-display font-bold">
            GHL Engine<span className="text-primary">.</span>
          </span>
        </div>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} GHL Engine. All rights reserved. Not affiliated with HighLevel Inc.
        </p>
        <div className="flex gap-5 text-xs text-muted-foreground">
          <a href="#" className="hover:text-foreground">Privacy</a>
          <a href="#" className="hover:text-foreground">Terms</a>
          <a href="#" className="hover:text-foreground">Contact</a>
        </div>
      </div>
    </footer>
  );
}
