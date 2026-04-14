"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ─── live world clocks ─────────────────────────────────────────
function useLiveTimes() {
  const [times, setTimes] = useState({ ny: "", lon: "", tok: "", syd: "" });
  useEffect(() => {
    const fmt = (tz: string) =>
      new Date().toLocaleTimeString("en-US", { timeZone: tz, hour: "2-digit", minute: "2-digit", second: "2-digit" });
    const tick = () => setTimes({ ny: fmt("America/New_York"), lon: fmt("Europe/London"), tok: fmt("Asia/Tokyo"), syd: fmt("Australia/Sydney") });
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return times;
}

// ─── side nav dots ─────────────────────────────────────────────
const DOT_SECTIONS = ["Hero", "Markets", "Deploy", "Alpha", "Chains"];
function NavDots({ active }: { active: number }) {
  return (
    <div style={{ position: "fixed", right: 24, top: "50%", transform: "translateY(-50%)", zIndex: 100, display: "flex", flexDirection: "column", gap: 16, alignItems: "center" }}>
      {DOT_SECTIONS.map((label, i) => (
        <button key={label} title={label}
          onClick={() => document.getElementById(`s-${i}`)?.scrollIntoView({ behavior: "smooth" })}
          style={{
            width: i === active ? 8 : 6, height: i === active ? 8 : 6,
            borderRadius: "50%", border: "none", cursor: "pointer", padding: 0,
            background: i === active ? "#1199FA" : "rgba(255,255,255,0.22)",
            boxShadow: i === active ? "0 0 12px #1199FA" : "none",
            transition: "all 0.35s",
          }}
        />
      ))}
    </div>
  );
}

export default function Home() {
  const [active, setActive] = useState(0);
  const times = useLiveTimes();

  useEffect(() => {
    // ── hero video parallax ──
    gsap.to("[data-video]", {
      y: 180, ease: "none",
      scrollTrigger: { trigger: "#s-0", start: "top top", end: "bottom top", scrub: true },
    });
    gsap.to("[data-hero-content]", {
      opacity: 0, y: -60, ease: "none",
      scrollTrigger: { trigger: "#s-0", start: "50% top", end: "bottom top", scrub: true },
    });

    // ── differential parallax on full-height sections ──
    // bg moves slow (like Nike: /7), fg moves faster (/2.6)
    ["markets", "deploy", "alpha"].forEach((id) => {
      gsap.fromTo(`[data-bg="${id}"]`, { y: "-10%" }, {
        y: "10%", ease: "none",
        scrollTrigger: { trigger: `#s-${id}`, start: "top bottom", end: "bottom top", scrub: true },
      });
      gsap.fromTo(`[data-fg="${id}"]`, { y: "15%" }, {
        y: "-15%", ease: "none",
        scrollTrigger: { trigger: `#s-${id}`, start: "top bottom", end: "bottom top", scrub: true },
      });
    });

    // ── text reveals ──
    document.querySelectorAll("[data-r]").forEach((el) => {
      gsap.fromTo(el, { y: 44, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 87%", toggleActions: "play none none none" },
      });
    });
    document.querySelectorAll("[data-s]").forEach((g) => {
      gsap.fromTo(g.children, { y: 32, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, stagger: 0.14, ease: "power2.out",
        scrollTrigger: { trigger: g, start: "top 85%", toggleActions: "play none none none" },
      });
    });

    // ── counter animations ──
    document.querySelectorAll("[data-count]").forEach((el) => {
      const raw = el.getAttribute("data-count") || "0";
      const target = parseFloat(raw.replace(/[^0-9.]/g, ""));
      const prefix = raw.match(/^\D+/)?.[0] ?? "";
      const suffix = raw.match(/[^0-9.]+$/)?.[0] ?? "";
      const isFloat = raw.includes(".");
      const obj = { v: 0 };
      gsap.to(obj, {
        v: target, duration: 2.2, ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" },
        onUpdate() {
          el.textContent = prefix + (isFloat ? obj.v.toFixed(1) : Math.round(obj.v).toLocaleString()) + suffix;
        },
      });
    });

    // ── chart draw ──
    const p = document.getElementById("chart-path") as SVGPathElement | null;
    if (p) {
      const len = p.getTotalLength();
      p.style.strokeDasharray = `${len}`;
      p.style.strokeDashoffset = `${len}`;
      gsap.to(p, {
        strokeDashoffset: 0, duration: 2.4, ease: "power3.inOut",
        scrollTrigger: { trigger: "#s-alpha", start: "top 65%", toggleActions: "play none none none" },
      });
    }

    // ── section tracking for nav dots ──
    ["0","markets","deploy","alpha","chains"].forEach((id, i) => {
      const el = document.getElementById(id === "0" ? "s-0" : `s-${id}`);
      if (!el) return;
      ScrollTrigger.create({
        trigger: el, start: "top 55%", end: "bottom 55%",
        onEnter: () => setActive(i), onEnterBack: () => setActive(i),
      });
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <div style={{ background: "#080D1B", color: "#F7F9FA", fontFamily: "'Inter', system-ui, sans-serif", overflowX: "hidden" }}>
      <NavDots active={active} />

      {/* ═══ NAV ═══════════════════════════════════════════════ */}
      <nav style={{ position: "fixed", inset: "0 0 auto 0", zIndex: 50, padding: "22px 48px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 18, fontWeight: 800, letterSpacing: "-0.02em" }}>
            Block-Trader-365<span style={{ color: "#1199FA" }}>.ai</span>
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
            {["Trade", "Agents", "Earn", "About"].map((l) => (
              <a key={l} href="#" style={{ fontSize: 14, color: "#7A8BA3", textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#F7F9FA")}
                onMouseLeave={e => (e.currentTarget.style.color = "#7A8BA3")}>{l}</a>
            ))}
          </div>
          <a href="#" style={{
            background: "rgba(17,153,250,0.12)", border: "1px solid rgba(17,153,250,0.28)",
            borderRadius: 10, padding: "10px 22px", fontSize: 14, fontWeight: 600,
            color: "#92D1FF", textDecoration: "none", transition: "all 0.25s",
          }}
            onMouseEnter={e => (e.currentTarget.style.background = "rgba(17,153,250,0.22)")}
            onMouseLeave={e => (e.currentTarget.style.background = "rgba(17,153,250,0.12)")}
          >Launch App</a>
        </div>
      </nav>

      {/* ═══ S0: HERO ═══════════════════════════════════════════ */}
      <section id="s-0" style={{ position: "relative", minHeight: "100dvh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <video data-video
          style={{ position: "absolute", inset: 0, width: "100%", height: "130%", objectFit: "cover" }}
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260217_030345_246c0224-10a4-422c-b324-070b7c0eceda.mp4"
          autoPlay loop muted playsInline
        />
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, rgba(8,13,27,0) 0%, #080D1B 70%)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(8,13,27,0.4), transparent 40%, #080D1B 100%)" }} />

        {/* hero content */}
        <div data-hero-content style={{ position: "relative", zIndex: 10, maxWidth: 700, padding: "0 24px", textAlign: "center" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 28,
            borderRadius: 999, border: "1px solid rgba(17,153,250,0.3)",
            background: "rgba(17,153,250,0.08)", padding: "7px 18px",
          }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#1199FA", display: "inline-block", animation: "pulse 2s infinite" }} />
            <span style={{ fontSize: 12, fontWeight: 600, color: "#92D1FF", letterSpacing: "0.04em" }}>LIVE ON BASE · ETHEREUM · ARBITRUM · SOLANA</span>
          </div>
          <h1 style={{ fontSize: "clamp(38px, 6vw, 66px)", fontWeight: 900, lineHeight: 1.1, letterSpacing: "-0.035em", margin: 0 }}>
            Self-Improving AI<br />
            <span style={{ background: "linear-gradient(135deg, #1199FA 0%, #58C8FF 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Trading Agents
            </span>
          </h1>
          <p style={{ margin: "24px auto 0", maxWidth: 480, fontSize: 18, lineHeight: "30px", color: "#7A8BA3" }}>
            Deploy autonomous agents that learn from every trade and compound returns — 24/7 across 4 chains.
          </p>
          <div style={{ marginTop: 40, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 14 }}>
            <a href="/app" style={{
              background: "#1199FA", borderRadius: 10, padding: "14px 30px",
              fontSize: 15, fontWeight: 700, color: "#fff", textDecoration: "none",
              boxShadow: "0 0 40px rgba(17,153,250,0.45)", transition: "all 0.25s",
            }}
              onMouseEnter={e => (e.currentTarget.style.background = "#0d88e0")}
              onMouseLeave={e => (e.currentTarget.style.background = "#1199FA")}
            >Start Trading</a>
            <a href="#s-markets" style={{
              borderRadius: 10, border: "1px solid rgba(255,255,255,0.13)",
              background: "rgba(255,255,255,0.05)", padding: "14px 30px",
              fontSize: 15, fontWeight: 600, color: "#F7F9FA", textDecoration: "none", transition: "all 0.25s",
            }}
              onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.09)")}
              onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.05)")}
            >See How It Works ↓</a>
          </div>
        </div>
      </section>

      {/* ═══ S1: MARKETS NEVER SLEEP ════════════════════════════ */}
      <section id="s-markets" style={{ position: "relative", minHeight: "100dvh", overflow: "hidden", display: "flex", alignItems: "center" }}>
        {/* parallax background — moves slow */}
        <div data-bg="markets" style={{
          position: "absolute", inset: "-15% 0", zIndex: 0,
          background: "#080D1B",
        }}>
          {/* subtle SVG dot-grid */}
          <svg style={{ width: "100%", height: "100%", opacity: 0.18 }} xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <circle cx="1" cy="1" r="1" fill="#1199FA" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dots)" />
          </svg>
        </div>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, #080D1B 35%, transparent 65%, #080D1B 100%)", zIndex: 1 }} />

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "100px 48px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center", position: "relative", zIndex: 2, width: "100%" }}>
          {/* left: text */}
          <div>
            <div data-r style={{ fontSize: 11, fontWeight: 700, color: "#1199FA", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 20 }}>The Reality</div>
            <h2 data-r style={{ fontSize: "clamp(42px, 6vw, 76px)", fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.04em", margin: "0 0 28px" }}>
              Markets<br />never<br />sleep.
            </h2>
            <p data-r style={{ fontSize: 18, lineHeight: "32px", color: "#7A8BA3", maxWidth: 400, marginBottom: 24 }}>
              Every hour your portfolio sits unmanaged is an opportunity missed — or a loss uncaught. Crypto never closes.
            </p>
            <p data-r style={{ fontSize: 22, fontWeight: 700, color: "#F7F9FA" }}>
              Neither does your agent.
            </p>
          </div>

          {/* right: live timezone cards (parallax foreground) */}
          <div data-fg="markets" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              { city: "New York", tz: "EST", time: times.ny, flag: "🇺🇸", status: "NYSE Open", dot: "#34D399" },
              { city: "London", tz: "GMT", time: times.lon, flag: "🇬🇧", status: "LSE Active", dot: "#34D399" },
              { city: "Tokyo", tz: "JST", time: times.tok, flag: "🇯🇵", status: "Nikkei Futures", dot: "#1199FA" },
              { city: "Sydney", tz: "AEDT", time: times.syd, flag: "🇦🇺", status: "ASX Pre-market", dot: "#7A8BA3" },
            ].map((tz, i) => (
              <div key={tz.city} style={{
                background: "rgba(14,22,40,0.75)", backdropFilter: "blur(24px)",
                border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14,
                padding: "18px 24px", display: "flex", alignItems: "center", justifyContent: "space-between",
                transform: `translateX(${i % 2 === 0 ? 0 : 24}px)`,
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <span style={{ fontSize: 24 }}>{tz.flag}</span>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700 }}>{tz.city}</div>
                    <div style={{ fontSize: 12, color: "#7A8BA3", marginTop: 2 }}>
                      <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: tz.dot, marginRight: 6, verticalAlign: "middle" }} />
                      {tz.status}
                    </div>
                  </div>
                </div>
                <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums" }}>
                  {tz.time || "--:--"}
                </div>
              </div>
            ))}
            <div style={{ textAlign: "center", marginTop: 8, fontSize: 12, color: "#7A8BA3" }}>
              Your agent operates across all time zones, simultaneously.
            </div>
          </div>
        </div>
      </section>

      {/* ═══ S2: DEPLOY YOUR AGENT ══════════════════════════════ */}
      <section id="s-deploy" style={{ position: "relative", minHeight: "100dvh", overflow: "hidden", display: "flex", alignItems: "center", background: "#0B1020" }}>
        {/* parallax background */}
        <div data-bg="deploy" style={{ position: "absolute", inset: "-15% 0", zIndex: 0 }}>
          <svg style={{ width: "100%", height: "100%", opacity: 0.12 }} xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#1199FA" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to left, #0B1020 30%, transparent 70%, #0B1020 100%)", zIndex: 1 }} />

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "100px 48px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center", position: "relative", zIndex: 2, width: "100%" }}>
          {/* left: agent card (parallax fg) */}
          <div data-fg="deploy">
            <div style={{
              background: "rgba(14,22,40,0.9)", backdropFilter: "blur(32px)",
              border: "1px solid rgba(17,153,250,0.2)", borderRadius: 20,
              padding: "32px", boxShadow: "0 40px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(17,153,250,0.08)",
            }}>
              {/* card header */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "#7A8BA3", textTransform: "uppercase", letterSpacing: "0.1em" }}>AI Agent</div>
                  <div style={{ fontSize: 20, fontWeight: 800, marginTop: 4 }}>ETH Momentum #7</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, background: "rgba(52,211,153,0.1)", border: "1px solid rgba(52,211,153,0.2)", borderRadius: 999, padding: "6px 14px" }}>
                  <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#34D399", display: "inline-block", animation: "pulse 1.5s infinite" }} />
                  <span style={{ fontSize: 12, fontWeight: 700, color: "#34D399" }}>LIVE</span>
                </div>
              </div>
              {/* divider */}
              <div style={{ height: 1, background: "rgba(255,255,255,0.06)", marginBottom: 24 }} />
              {/* stats row */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 24 }}>
                {[
                  { label: "Win Rate", value: "72.4%", color: "#34D399" },
                  { label: "Total P&L", value: "+$14.2K", color: "#1199FA" },
                  { label: "Trades", value: "847", color: "#F7F9FA" },
                ].map(s => (
                  <div key={s.label} style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 20, fontWeight: 800, color: s.color, letterSpacing: "-0.03em" }}>{s.value}</div>
                    <div style={{ fontSize: 11, color: "#7A8BA3", marginTop: 4 }}>{s.label}</div>
                  </div>
                ))}
              </div>
              {/* mini chart */}
              <div style={{ background: "rgba(8,13,27,0.6)", borderRadius: 10, padding: "12px 16px", marginBottom: 20 }}>
                <svg viewBox="0 0 260 60" style={{ width: "100%", height: 60 }} preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1199FA" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#1199FA" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M0,50 L20,46 L40,42 L60,38 L80,30 L100,26 L120,20 L140,16 L160,12 L180,9 L200,6 L220,4 L240,3 L260,2 L260,60 L0,60 Z" fill="url(#cg)" />
                  <path d="M0,50 L20,46 L40,42 L60,38 L80,30 L100,26 L120,20 L140,16 L160,12 L180,9 L200,6 L220,4 L240,3 L260,2" fill="none" stroke="#1199FA" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              {/* chain + strategy */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontSize: 13, color: "#7A8BA3" }}>
                  Chain: <span style={{ color: "#F7F9FA", fontWeight: 600 }}>Base</span>
                </div>
                <div style={{ fontSize: 13, color: "#7A8BA3" }}>
                  Capital: <span style={{ color: "#F7F9FA", fontWeight: 600 }}>$10,000</span>
                </div>
                <div style={{ background: "rgba(17,153,250,0.12)", border: "1px solid rgba(17,153,250,0.25)", borderRadius: 999, padding: "4px 12px", fontSize: 12, fontWeight: 700, color: "#92D1FF" }}>
                  Momentum
                </div>
              </div>
            </div>
          </div>

          {/* right: text */}
          <div>
            <div data-r style={{ fontSize: 11, fontWeight: 700, color: "#1199FA", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 20 }}>Deploy</div>
            <h2 data-r style={{ fontSize: "clamp(38px, 5.5vw, 68px)", fontWeight: 900, lineHeight: 1.08, letterSpacing: "-0.04em", margin: "0 0 28px" }}>
              Your agent,<br />live in<br />60 seconds.
            </h2>
            <div data-s style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 36 }}>
              {[
                { n: "01", text: "Connect your wallet to any supported chain" },
                { n: "02", text: "Pick a strategy or configure your own parameters" },
                { n: "03", text: "Deploy — your agent starts trading immediately" },
              ].map(step => (
                <div key={step.n} style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                  <span style={{ fontSize: 13, fontWeight: 800, color: "rgba(17,153,250,0.5)", minWidth: 28, paddingTop: 2 }}>{step.n}</span>
                  <span style={{ fontSize: 16, color: "#7A8BA3", lineHeight: "26px" }}>{step.text}</span>
                </div>
              ))}
            </div>
            <a href="#" data-r style={{
              display: "inline-flex", alignItems: "center", gap: 10,
              background: "#1199FA", borderRadius: 10, padding: "14px 28px",
              fontSize: 15, fontWeight: 700, color: "#fff", textDecoration: "none",
              boxShadow: "0 0 40px rgba(17,153,250,0.4)", transition: "all 0.25s",
            }}
              onMouseEnter={e => (e.currentTarget.style.background = "#0d88e0")}
              onMouseLeave={e => (e.currentTarget.style.background = "#1199FA")}
            >Start Trading</a>
          </div>
        </div>
      </section>

      {/* ═══ S3: ALPHA SECTION ══════════════════════════════════ */}
      <section id="s-alpha" style={{ position: "relative", minHeight: "100dvh", overflow: "hidden", display: "flex", alignItems: "center" }}>
        <div data-bg="alpha" style={{ position: "absolute", inset: "-15% 0", zIndex: 0, background: "#080D1B" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 60% 50%, rgba(17,153,250,0.06) 0%, transparent 60%)" }} />
        </div>
        <div style={{ position: "absolute", inset: 0, zIndex: 1, background: "linear-gradient(to bottom, #080D1B 5%, transparent 25%, transparent 75%, #080D1B 95%)" }} />

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "100px 48px", position: "relative", zIndex: 2, width: "100%" }}>
          {/* text */}
          <div style={{ maxWidth: 620, marginBottom: 72 }}>
            <div data-r style={{ fontSize: 11, fontWeight: 700, color: "#1199FA", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 20 }}>Performance</div>
            <h2 data-r style={{ fontSize: "clamp(38px, 5.5vw, 68px)", fontWeight: 900, lineHeight: 1.08, letterSpacing: "-0.04em", margin: "0 0 24px" }}>
              Every trade<br />
              <span style={{ background: "linear-gradient(135deg, #1199FA 0%, #58C8FF 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                makes it smarter.
              </span>
            </h2>
            <p data-r style={{ fontSize: 18, lineHeight: "32px", color: "#7A8BA3", maxWidth: 480 }}>
              Reinforcement learning from every execution. Each trade outcome refines strategy parameters. Your edge compounds over time.
            </p>
          </div>

          {/* chart + stats (parallax fg) */}
          <div data-fg="alpha" style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 40, alignItems: "start" }}>
            {/* chart */}
            <div style={{
              background: "rgba(14,22,40,0.8)", backdropFilter: "blur(24px)",
              border: "1px solid rgba(255,255,255,0.07)", borderRadius: 20, padding: "32px",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
                <div>
                  <div style={{ fontSize: 13, color: "#7A8BA3" }}>Cumulative P&L</div>
                  <div style={{ fontSize: 32, fontWeight: 900, letterSpacing: "-0.04em", marginTop: 4 }}>
                    <span style={{ color: "#34D399" }}>+</span>
                    <span data-count="142.6" style={{ color: "#34D399" }}>0</span>%
                  </div>
                </div>
                <div style={{ background: "rgba(52,211,153,0.1)", border: "1px solid rgba(52,211,153,0.2)", borderRadius: 999, padding: "6px 14px", fontSize: 12, fontWeight: 700, color: "#34D399" }}>
                  Last 16 weeks
                </div>
              </div>
              <svg viewBox="0 0 400 120" style={{ width: "100%", height: 120, display: "block" }} preserveAspectRatio="none">
                <defs>
                  <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1199FA" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#1199FA" stopOpacity="0" />
                  </linearGradient>
                  <clipPath id="chartClip">
                    <rect x="0" y="0" width="400" height="120" />
                  </clipPath>
                </defs>
                {/* fill area */}
                <path
                  d="M0,110 C20,108 35,102 50,94 S80,82 100,70 S130,55 150,46 S180,34 200,26 S230,16 250,12 S280,6 300,5 S340,3 370,2 L400,1 L400,120 L0,120 Z"
                  fill="url(#chartGrad)"
                />
                {/* animated line */}
                <path
                  id="chart-path"
                  d="M0,110 C20,108 35,102 50,94 S80,82 100,70 S130,55 150,46 S180,34 200,26 S230,16 250,12 S280,6 300,5 S340,3 370,2 L400,1"
                  fill="none" stroke="#1199FA" strokeWidth="2.5" strokeLinecap="round"
                />
                {/* data points */}
                {[[50,94],[100,70],[150,46],[200,26],[250,12],[400,1]].map(([x,y], i) => (
                  <circle key={i} cx={x} cy={y} r={3} fill="#1199FA" style={{ opacity: 0.8 }} />
                ))}
              </svg>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, fontSize: 11, color: "#7A8BA3" }}>
                {["Wk 1","Wk 4","Wk 8","Wk 12","Wk 16"].map(w => <span key={w}>{w}</span>)}
              </div>
            </div>

            {/* right: stat column */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16, minWidth: 200 }}>
              {[
                { label: "Win Rate", value: "68.4", suffix: "%", color: "#34D399" },
                { label: "Avg Trade", value: "847", suffix: "", color: "#1199FA" },
                { label: "Latency", value: "<50ms", color: "#F7F9FA", static: true },
                { label: "Uptime", value: "99.97%", color: "#F7F9FA", static: true },
              ].map(s => (
                <div key={s.label} style={{ background: "rgba(14,22,40,0.8)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: "20px 24px" }}>
                  <div style={{ fontSize: 11, color: "#7A8BA3", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>{s.label}</div>
                  {s.static ? (
                    <div style={{ fontSize: 24, fontWeight: 900, letterSpacing: "-0.03em", color: s.color }}>{s.value}</div>
                  ) : (
                    <div style={{ fontSize: 24, fontWeight: 900, letterSpacing: "-0.03em", color: s.color }}>
                      <span data-count={s.value}>0</span>{s.suffix}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ S4: CHAINS ════════════════════════════════════════ */}
      <section id="s-chains" style={{ background: "#0B1020", padding: "120px 48px", borderTop: "1px solid rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div data-r style={{ textAlign: "center", maxWidth: 520, margin: "0 auto 72px" }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#1199FA", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 16 }}>Multichain</div>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 900, lineHeight: 1.15, letterSpacing: "-0.03em", margin: "0 0 16px" }}>Supported chains</h2>
            <p style={{ fontSize: 17, lineHeight: "30px", color: "#7A8BA3", margin: 0 }}>Trade across multiple networks from a single platform</p>
          </div>
          <div data-s style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
            {[
              { n: "Ethereum", color: "#627EEA", logo: "https://assets.coingecko.com/coins/images/279/large/ethereum.png" },
              { n: "Solana",   color: "#9945FF", logo: "https://assets.coingecko.com/coins/images/4128/large/solana.png" },
              { n: "Arbitrum", color: "#28A0F0", logo: "https://assets.coingecko.com/coins/images/16547/large/photo_2023-03-29_21.47.00.jpeg" },
              { n: "Base",     color: "#0052FF", logo: "https://assets.coingecko.com/coins/images/35893/large/base.jpeg" },
            ].map((ch) => (
              <div key={ch.n} style={{
                background: "#0E1628", border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 14, padding: "40px 24px", display: "flex",
                flexDirection: "column", alignItems: "center", gap: 16, transition: "all 0.35s", cursor: "pointer",
              }}
                onMouseEnter={e => { const el = e.currentTarget; el.style.borderColor = `${ch.color}44`; el.style.transform = "translateY(-5px)"; el.style.boxShadow = `0 24px 50px rgba(0,0,0,0.4), 0 0 0 1px ${ch.color}22`; }}
                onMouseLeave={e => { const el = e.currentTarget; el.style.borderColor = "rgba(255,255,255,0.07)"; el.style.transform = "translateY(0)"; el.style.boxShadow = "none"; }}
              >
                <div style={{ width: 64, height: 64, borderRadius: "50%", overflow: "hidden", boxShadow: `0 8px 30px ${ch.color}55`, background: "#0B1020" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={ch.logo} alt={ch.n} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <span style={{ fontSize: 17, fontWeight: 700 }}>{ch.n}</span>
                <span style={{ borderRadius: 999, background: "rgba(52,211,153,0.1)", padding: "4px 14px", fontSize: 11, fontWeight: 700, color: "#34D399", letterSpacing: "0.05em" }}>LIVE</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA ════════════════════════════════════════════════ */}
      <section style={{ position: "relative", padding: "140px 48px 160px", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, rgba(17,153,250,0.08) 0%, transparent 60%)", pointerEvents: "none" }} />
        <div data-r style={{ position: "relative", maxWidth: 620, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(32px, 5vw, 54px)", fontWeight: 900, lineHeight: 1.1, letterSpacing: "-0.035em", margin: "0 0 20px" }}>
            Start trading<br />smarter today
          </h2>
          <p style={{ maxWidth: 420, margin: "0 auto 44px", fontSize: 18, lineHeight: "30px", color: "#7A8BA3" }}>
            Deploy your first AI agent in minutes. On-chain, non-custodial, always running.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 14 }}>
            <a href="/app" style={{ background: "#1199FA", borderRadius: 10, padding: "15px 32px", fontSize: 16, fontWeight: 700, color: "#fff", textDecoration: "none", boxShadow: "0 0 50px rgba(17,153,250,0.4)", transition: "all 0.25s" }}
              onMouseEnter={e => (e.currentTarget.style.background = "#0d88e0")}
              onMouseLeave={e => (e.currentTarget.style.background = "#1199FA")}
            >Start Trading</a>
            <a href="https://t.me/blocktrader365official" target="_blank" rel="noopener noreferrer"
              style={{ borderRadius: 10, border: "1px solid rgba(255,255,255,0.13)", background: "rgba(255,255,255,0.05)", padding: "15px 32px", fontSize: 16, fontWeight: 600, color: "#F7F9FA", textDecoration: "none", transition: "all 0.25s" }}
              onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.09)")}
              onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.05)")}
            >Join Community</a>
          </div>
        </div>
      </section>

      {/* ═══ FOOTER ═════════════════════════════════════════════ */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "60px 48px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 48, marginBottom: 52 }}>
            <div>
              <span style={{ fontSize: 18, fontWeight: 800 }}>Block-Trader-365<span style={{ color: "#1199FA" }}>.ai</span></span>
              <p style={{ marginTop: 12, maxWidth: 260, fontSize: 14, lineHeight: "24px", color: "#7A8BA3" }}>Self-improving AI trading agents. Built on Base.</p>
            </div>
            <div style={{ display: "flex", gap: 64 }}>
              {[
                { heading: "Products", links: ["Trading", "Agents", "Liquidity", "Bridge"] },
                { heading: "Company", links: ["About", "Docs", "Terms", "Privacy"] },
                { heading: "Community", links: ["Twitter", "Telegram", "Medium", "Discord"] },
              ].map(col => (
                <div key={col.heading} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: "#7A8BA3", textTransform: "uppercase", letterSpacing: "0.1em" }}>{col.heading}</span>
                  {col.links.map(l => (
                    <a key={l} href="#" style={{ fontSize: 14, color: "rgba(247,249,250,0.5)", textDecoration: "none", transition: "color 0.2s" }}
                      onMouseEnter={e => (e.currentTarget.style.color = "#F7F9FA")}
                      onMouseLeave={e => (e.currentTarget.style.color = "rgba(247,249,250,0.5)")}
                    >{l}</a>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div style={{ paddingTop: 24, borderTop: "1px solid rgba(255,255,255,0.06)", fontSize: 13, color: "#7A8BA3" }}>
            © 2026 Block-Trader-365.ai. All rights reserved.
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.35} }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 0; }
        ::selection { background: rgba(17,153,250,0.25); }
        html { scroll-behavior: smooth; }
      `}</style>
    </div>
  );
}
