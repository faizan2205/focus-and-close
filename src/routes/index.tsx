import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, PlayCircle, Zap, Target, Rocket } from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Done-For-You GHL Lead Systems | Built In 7 Days" },
      {
        name: "description",
        content:
          "We build your entire GoHighLevel lead-gen system for you. No tech setup, no ads chaos, no hiring. Just booked appointments on autopilot.",
      },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      {/* Nav */}
      <header className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-primary-foreground font-black">
            G
          </div>
          <span className="text-lg font-bold tracking-tight">GHL Engine<span className="text-primary">.</span></span>
        </div>
        <a
          href="#cta"
          className="hidden rounded-full border border-primary/40 bg-primary/10 px-5 py-2 text-sm font-semibold text-primary transition hover:bg-primary/20 sm:inline-block"
        >
          Book A Call
        </a>
      </header>

      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{ background: "var(--gradient-hero)" }}
      >
        {/* glow */}
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />

        <div className="relative mx-auto max-w-5xl px-6 pb-24 pt-12 text-center sm:pt-20">
          {/* Pre-headline */}
          <div className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            <Zap className="h-3.5 w-3.5" />
            Attention: Coaches & Agency Owners Tired of Chasing Leads
          </div>

          {/* Main headline */}
          <h1 className="mx-auto max-w-4xl text-4xl font-black leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
            We Build Your Entire{" "}
            <span className="relative inline-block">
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: "var(--gradient-green)" }}
              >
                GHL Lead Engine
              </span>
            </span>{" "}
            <span className="text-muted-foreground">FOR YOU</span>...
            <br className="hidden sm:block" />
            So You Can Just Focus On{" "}
            <span className="underline decoration-primary decoration-4 underline-offset-8">
              Closing Deals.
            </span>
          </h1>

          {/* Sub-headline */}
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            No tech setup. No complex ad funnels. No hiring required. We handle
            the heavy lifting — funnels, automations, pipelines, follow-ups —
            while <span className="text-foreground font-semibold">you reap the rewards.</span>
          </p>

          {/* VSL */}
          <div className="mx-auto mt-12 max-w-3xl">
            <div className="relative rounded-2xl border border-primary/20 bg-card p-2 shadow-[var(--shadow-glow)]">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-[11px] font-bold uppercase tracking-widest text-primary-foreground">
                ▶ Watch This First
              </div>
              <div className="group relative flex aspect-video w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl bg-secondary">
                {/* Replace with iframe when you have the video URL */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,oklch(0.78_0.19_145/0.15),transparent_70%)]" />
                <div className="relative flex flex-col items-center gap-3 text-center">
                  <PlayCircle className="h-20 w-20 text-primary transition group-hover:scale-110" strokeWidth={1.2} />
                  <p className="text-sm font-semibold text-foreground">
                    5-Min Mechanism Reveal
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Embed your VSL here
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div id="cta" className="mt-12">
            <a
              href="#book"
              className="group relative inline-flex items-center justify-center gap-3 rounded-xl px-10 py-5 text-base font-black uppercase tracking-wider text-primary-foreground shadow-[var(--shadow-glow)] transition hover:scale-[1.02] sm:text-lg"
              style={{ background: "var(--gradient-green)" }}
            >
              YES! BUILD MY SYSTEM NOW
              <Rocket className="h-5 w-5 transition group-hover:translate-x-1" />
            </a>
            <p className="mt-4 text-xs uppercase tracking-widest text-muted-foreground">
              ⚡ Limited to 5 new builds per month
            </p>
          </div>

          {/* Trust row */}
          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
            {[
              "Built in 7 days",
              "100% Done-For-You",
              "GHL Certified",
              "30-Day Guarantee",
            ].map((t) => (
              <div key={t} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span className="font-medium">{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's included */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-14 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-primary">
            What You Get
          </p>
          <h2 className="text-3xl font-black tracking-tight sm:text-5xl">
            A Complete Lead Machine —{" "}
            <span className="text-primary">Installed.</span>
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Target,
              title: "High-Converting Funnels",
              body: "Battle-tested landing pages and booking flows wired into your GHL sub-account.",
            },
            {
              icon: Zap,
              title: "Smart Automations",
              body: "SMS + email follow-up sequences that nurture leads while you sleep.",
            },
            {
              icon: Rocket,
              title: "Pipelines & Reporting",
              body: "Crystal-clear dashboards so you always know where every deal stands.",
            },
          ].map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="group rounded-2xl border border-border bg-card p-7 transition hover:-translate-y-1 hover:border-primary/50"
            >
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-xl font-bold">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>

        {/* Final CTA */}
        <div className="mt-20 rounded-3xl border border-primary/30 bg-card p-10 text-center sm:p-16">
          <h3 className="mx-auto max-w-2xl text-3xl font-black tracking-tight sm:text-4xl">
            Stop building. Start closing.
          </h3>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            We'll deliver your entire GHL system in 7 days — or you don't pay.
          </p>
          <a
            href="#book"
            className="mt-8 inline-flex items-center justify-center gap-3 rounded-xl px-10 py-5 text-base font-black uppercase tracking-wider text-primary-foreground shadow-[var(--shadow-glow)] transition hover:scale-[1.02]"
            style={{ background: "var(--gradient-green)" }}
          >
            Build My System Now
            <Rocket className="h-5 w-5" />
          </a>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} GHL Engine. All rights reserved.
      </footer>
    </div>
  );
}
