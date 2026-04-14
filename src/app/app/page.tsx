"use client";

import { useState } from "react";
import Link from "next/link";

// ─── mock agent data (matching the screenshot structure) ──────
const AGENTS = [
  { rank: 1,  avatar: "🤖", name: "OIL AGENT 2",       addr: "0x8e2A...Cf75", strategy: "Perpetual Futures Trader", roi: +71.84, trades: 128,  winRate: 56, age: "1 month",   status: "ACTIVE" },
  { rank: 2,  avatar: "🤖", name: "CRUDE OIL AGENT",   addr: "0xbE7A...D9e0", strategy: "Perpetual Futures Trader", roi: +45.51, trades: 206,  winRate: 58, age: "1 month",   status: "ACTIVE" },
  { rank: 3,  avatar: "🤖", name: "BTC TRADER AGENT",  addr: "0x1444...2aeD", strategy: "Perpetual Futures Trader", roi: +5.92,  trades: 80,   winRate: 54, age: "7 days",    status: "ACTIVE" },
  { rank: 4,  avatar: "🧠", name: "ETH MOMENTUM #7",   addr: "0x9f3B...8aC1", strategy: "Momentum Strategy",        roi: +38.20, trades: 847,  winRate: 72, age: "3 months",  status: "ACTIVE" },
  { rank: 5,  avatar: "⚡", name: "SOL SNIPER",         addr: "0x2d1E...7bF9", strategy: "DEX Arbitrage",            roi: +22.10, trades: 1240, winRate: 68, age: "2 months",  status: "ACTIVE" },
  { rank: 6,  avatar: "📈", name: "ARB SCALPER",        addr: "0x6c8A...3eD2", strategy: "Scalping Strategy",        roi: +18.70, trades: 2100, winRate: 61, age: "4 months",  status: "PAUSED" },
  { rank: 7,  avatar: "🌊", name: "DEFI YIELD BOT",    addr: "0x4f9C...1aB5", strategy: "Yield Optimization",       roi: +12.30, trades: 340,  winRate: 55, age: "2 weeks",   status: "ACTIVE" },
  { rank: 8,  avatar: "🔮", name: "BASE ALPHA",         addr: "0x7b2D...9cF8", strategy: "Momentum Strategy",        roi: +9.40,  trades: 183,  winRate: 60, age: "3 weeks",   status: "ACTIVE" },
  { rank: 9,  avatar: "🎯", name: "LINK ORACLE BOT",   addr: "0x3e5A...4dB7", strategy: "News-driven Strategy",     roi: +7.82,  trades: 95,   winRate: 58, age: "2 weeks",   status: "ACTIVE" },
  { rank: 10, avatar: "🛡", name: "HEDGE MASTER",       addr: "0x1c9F...6aE3", strategy: "Delta Neutral",            roi: +4.21,  trades: 420,  winRate: 64, age: "5 months",  status: "ACTIVE" },
];

const TOKENS = [
  { sym: "ETH",  name: "Ethereum",   price: "$2,481.00", change: "+8.7%",  vol: "$12.4B", up: true },
  { sym: "BTC",  name: "Bitcoin",    price: "$68,240",   change: "+5.2%",  vol: "$28.0B", up: true },
  { sym: "SOL",  name: "Solana",     price: "$148.20",   change: "+12.3%", vol: "$3.1B",  up: true },
  { sym: "ARB",  name: "Arbitrum",   price: "$0.847",    change: "+18.4%", vol: "$540M",  up: true },
  { sym: "PEPE", name: "Pepe",       price: "$0.0000128",change: "+48.2%", vol: "$2.8B",  up: true },
  { sym: "WIF",  name: "dogwifhat",  price: "$2.38",     change: "+32.7%", vol: "$1.2B",  up: true },
  { sym: "AVAX", name: "Avalanche",  price: "$33.10",    change: "-5.1%",  vol: "$740M",  up: false },
  { sym: "MATIC",name: "Polygon",    price: "$0.621",    change: "-2.3%",  vol: "$480M",  up: false },
];

const TABS = ["AGENTS", "TOKENS", "PORTFOLIO", "LIQUIDITY", "SMART MONEY"] as const;
type Tab = typeof TABS[number];
const SOON_TABS: Tab[] = ["LIQUIDITY", "SMART MONEY"];

const PROMPTS = [
  "Buy me 1,000 BT365",
  "What's the price of ETH?",
  "What is smart money buying?",
];

export default function AppPage() {
  const [tab, setTab] = useState<Tab>("AGENTS");
  const [input, setInput] = useState("");

  return (
    <div style={{
      background: "#080D1B", color: "#F7F9FA",
      fontFamily: "'Inter', system-ui, sans-serif",
      minHeight: "100dvh", display: "flex", flexDirection: "column",
      position: "relative",
    }}>

      {/* ─── VIDEO BACKGROUND ─── */}
      <video
        style={{ position: "fixed", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 0, opacity: 1, pointerEvents: "none" }}
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260217_030345_246c0224-10a4-422c-b324-070b7c0eceda.mp4"
        autoPlay loop muted playsInline
      />
      {/* dark overlay to keep content readable */}
      <div style={{ position: "fixed", inset: 0, zIndex: 1, background: "rgba(8,13,27,0.45)", pointerEvents: "none" }} />

      {/* ─── NAV ─── */}
      <nav style={{
        padding: "0 32px", height: 68,
        borderBottom: "1px solid rgba(255,255,255,0.07)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        position: "sticky", top: 0, zIndex: 50,
        background: "rgba(8,13,27,0.75)", backdropFilter: "blur(20px)",
      }}>
        <Link href="/" style={{ textDecoration: "none" }}>
          <span style={{ fontSize: 20, fontWeight: 900, letterSpacing: "0.12em", color: "#F7F9FA" }}>
            BLOCK-TRADER-<span style={{ color: "#1199FA" }}>365</span>
          </span>
        </Link>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button style={{
            display: "flex", alignItems: "center", gap: 10,
            background: "#1199FA", border: "none", borderRadius: 10,
            padding: "10px 22px", fontSize: 14, fontWeight: 700, color: "#fff",
            cursor: "pointer", letterSpacing: "0.04em", transition: "all 0.25s",
          }}
            onMouseEnter={e => (e.currentTarget.style.background = "#0d88e0")}
            onMouseLeave={e => (e.currentTarget.style.background = "#1199FA")}
          >
            CONNECT WALLET <span style={{ opacity: 0.7 }}>▾</span>
          </button>
          <button style={{
            display: "flex", alignItems: "center", gap: 8,
            background: "transparent", border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 10, padding: "10px 18px",
            fontSize: 14, fontWeight: 600, color: "#F7F9FA", cursor: "pointer",
          }}>
            MENU <span style={{ fontSize: 18, lineHeight: 1 }}>≡</span>
          </button>
        </div>
      </nav>

      {/* ─── MAIN ─── */}
      <div style={{ flex: 1, padding: "40px 32px 48px", maxWidth: 1280, width: "100%", margin: "0 auto", position: "relative", zIndex: 2 }}>

        {/* AI Chat Widget */}
        <div style={{
          maxWidth: 800, margin: "0 auto 48px",
          background: "rgba(14,22,40,0.85)", backdropFilter: "blur(24px)",
          border: "1px solid rgba(255,255,255,0.09)", borderRadius: 20,
          padding: "32px 32px 20px",
          boxShadow: "0 40px 80px rgba(0,0,0,0.4), 0 0 0 1px rgba(17,153,250,0.06)",
        }}>
          <p style={{ textAlign: "center", fontSize: 17, fontWeight: 600, marginBottom: 28, color: "#F7F9FA" }}>
            What would you like to trade?
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 28 }}>
            {PROMPTS.map((p) => (
              <button key={p} onClick={() => setInput(p)} style={{
                display: "flex", alignItems: "center", gap: 12,
                background: "transparent", border: "none", cursor: "pointer",
                textAlign: "left", padding: "2px 0",
              }}>
                <span style={{ color: "#1199FA", fontWeight: 700, fontSize: 15 }}>&gt;</span>
                <span style={{ fontSize: 15, color: "rgba(247,249,250,0.65)", transition: "color 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#F7F9FA")}
                  onMouseLeave={e => (e.currentTarget.style.color = "rgba(247,249,250,0.65)")}
                >{p}</span>
              </button>
            ))}
          </div>
          {/* input */}
          <div style={{
            display: "flex", alignItems: "center", gap: 12,
            background: "rgba(8,13,27,0.6)", border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 12, padding: "10px 14px 10px 20px",
          }}>
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Connect wallet to start trading..."
              style={{
                flex: 1, background: "transparent", border: "none", outline: "none",
                fontSize: 15, color: "#F7F9FA",
              }}
            />
            <button style={{
              width: 36, height: 36, borderRadius: 8, flexShrink: 0,
              background: "#1199FA", border: "none", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 16, color: "#fff", transition: "all 0.2s",
            }}
              onMouseEnter={e => (e.currentTarget.style.background = "#0d88e0")}
              onMouseLeave={e => (e.currentTarget.style.background = "#1199FA")}
            >▶</button>
          </div>
        </div>

        {/* Tab bar + Search */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28, gap: 16 }}>
          <div style={{ display: "flex", gap: 6 }}>
            {TABS.map(t => {
              const soon = SOON_TABS.includes(t);
              const active = tab === t && !soon;
              return (
                <button key={t} onClick={() => !soon && setTab(t)} style={{
                  display: "flex", alignItems: "center", gap: 8,
                  borderRadius: 10, padding: "9px 18px",
                  background: active ? "#1199FA" : "rgba(255,255,255,0.04)",
                  border: `1px solid ${active ? "#1199FA" : "rgba(255,255,255,0.08)"}`,
                  color: active ? "#fff" : soon ? "#7A8BA3" : "#F7F9FA",
                  fontSize: 13, fontWeight: 700, cursor: soon ? "default" : "pointer",
                  letterSpacing: "0.04em", transition: "all 0.2s",
                }}>
                  {t}
                  {soon && (
                    <span style={{
                      fontSize: 9, fontWeight: 700, letterSpacing: "0.06em",
                      background: "rgba(255,255,255,0.1)", borderRadius: 4,
                      padding: "2px 6px", color: "#7A8BA3",
                    }}>SOON</span>
                  )}
                </button>
              );
            })}
          </div>
          <button style={{
            display: "flex", alignItems: "center", gap: 10,
            background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 10, padding: "9px 16px", fontSize: 13, color: "#7A8BA3", cursor: "pointer",
          }}>
            <span style={{ fontSize: 15 }}>⌕</span>
            Search
            <span style={{ fontSize: 10, background: "rgba(255,255,255,0.08)", borderRadius: 4, padding: "2px 6px", fontFamily: "monospace" }}>⌘K</span>
          </button>
        </div>

        {/* ─── AGENTS TAB ─── */}
        {tab === "AGENTS" && (
          <>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
              <h2 style={{ fontSize: 18, fontWeight: 800, letterSpacing: "-0.02em" }}>
                Discover Agents <span style={{ color: "#7A8BA3", fontSize: 15, fontWeight: 500 }}>({AGENTS.length})</span>
              </h2>
              <button style={{
                display: "flex", alignItems: "center", gap: 8,
                background: "#1199FA", border: "none", borderRadius: 10,
                padding: "10px 20px", fontSize: 14, fontWeight: 700,
                color: "#fff", cursor: "pointer", transition: "all 0.25s",
              }}
                onMouseEnter={e => (e.currentTarget.style.background = "#0d88e0")}
                onMouseLeave={e => (e.currentTarget.style.background = "#1199FA")}
              >
                <span>+</span> Create Agent
              </button>
            </div>

            <div style={{ background: "rgba(14,22,40,0.6)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                    {["#", "Agent", "Strategy", "ROI", "Trades", "Age", "Status"].map((h, i) => (
                      <th key={h} style={{
                        padding: "14px 20px",
                        textAlign: i === 0 ? "center" : i >= 3 ? "right" : "left",
                        fontSize: 12, fontWeight: 700, color: "#7A8BA3",
                        textTransform: "uppercase", letterSpacing: "0.07em",
                      }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {AGENTS.map((a, idx) => (
                    <tr key={a.rank}
                      style={{ borderBottom: "1px solid rgba(255,255,255,0.04)", transition: "background 0.15s", cursor: "pointer" }}
                      onMouseEnter={e => (e.currentTarget.style.background = "rgba(17,153,250,0.04)")}
                      onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                    >
                      {/* rank */}
                      <td style={{ padding: "18px 20px", textAlign: "center" }}>
                        {idx < 3
                          ? <span style={{ fontSize: 18 }}>🏆</span>
                          : <span style={{ color: "#7A8BA3", fontSize: 13 }}>{a.rank}</span>
                        }
                      </td>

                      {/* agent */}
                      <td style={{ padding: "18px 20px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                          <div style={{
                            width: 42, height: 42, borderRadius: "50%", flexShrink: 0,
                            background: "rgba(17,153,250,0.1)", border: "1px solid rgba(17,153,250,0.2)",
                            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20,
                          }}>{a.avatar}</div>
                          <div>
                            <div style={{ fontWeight: 700, fontSize: 14, letterSpacing: "0.02em" }}>{a.name}</div>
                            <div style={{ fontSize: 12, color: "#7A8BA3", marginTop: 3, fontFamily: "monospace" }}>{a.addr}</div>
                          </div>
                        </div>
                      </td>

                      {/* strategy */}
                      <td style={{ padding: "18px 20px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <span style={{ fontSize: 13, color: "#1199FA" }}>↗</span>
                          <span style={{ fontSize: 14, color: "#7A8BA3" }}>{a.strategy}</span>
                          <div style={{ display: "flex", gap: 3, marginLeft: 4 }}>
                            {[0,1,2].map(i => (
                              <span key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: i < 2 ? "#1199FA" : "rgba(255,255,255,0.2)" }} />
                            ))}
                          </div>
                        </div>
                      </td>

                      {/* roi */}
                      <td style={{ padding: "18px 20px", textAlign: "right" }}>
                        <span style={{
                          fontSize: 16, fontWeight: 800, letterSpacing: "-0.02em",
                          color: a.roi >= 0 ? "#34D399" : "#F87171",
                        }}>
                          {a.roi >= 0 ? "+" : ""}{a.roi.toFixed(2)}%
                        </span>
                      </td>

                      {/* trades */}
                      <td style={{ padding: "18px 20px", textAlign: "right" }}>
                        <div style={{ fontSize: 14, fontWeight: 600 }}>{a.trades.toLocaleString()}</div>
                        <div style={{ fontSize: 12, color: "#7A8BA3", marginTop: 2 }}>{a.winRate}% win</div>
                      </td>

                      {/* age */}
                      <td style={{ padding: "18px 20px", textAlign: "right", color: "#7A8BA3", fontSize: 14 }}>{a.age}</td>

                      {/* status */}
                      <td style={{ padding: "18px 20px", textAlign: "right" }}>
                        <span style={{
                          display: "inline-block", borderRadius: 6, padding: "5px 12px",
                          fontSize: 11, fontWeight: 800, letterSpacing: "0.07em",
                          background: a.status === "ACTIVE" ? "rgba(52,211,153,0.12)" : "rgba(250,200,50,0.1)",
                          color: a.status === "ACTIVE" ? "#34D399" : "#FBBF24",
                          border: `1px solid ${a.status === "ACTIVE" ? "rgba(52,211,153,0.25)" : "rgba(250,200,50,0.2)"}`,
                        }}>{a.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* ─── TOKENS TAB ─── */}
        {tab === "TOKENS" && (
          <>
            <h2 style={{ fontSize: 18, fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 20 }}>
              Token Markets <span style={{ color: "#7A8BA3", fontSize: 15, fontWeight: 500 }}>({TOKENS.length})</span>
            </h2>
            <div style={{ background: "rgba(14,22,40,0.6)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                    {["Token", "Price", "24h Change", "24h Volume", "Action"].map((h, i) => (
                      <th key={h} style={{
                        padding: "14px 20px",
                        textAlign: i === 0 ? "left" : i === 4 ? "right" : "right",
                        fontSize: 12, fontWeight: 700, color: "#7A8BA3",
                        textTransform: "uppercase", letterSpacing: "0.07em",
                      }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {TOKENS.map(t => (
                    <tr key={t.sym}
                      style={{ borderBottom: "1px solid rgba(255,255,255,0.04)", transition: "background 0.15s", cursor: "pointer" }}
                      onMouseEnter={e => (e.currentTarget.style.background = "rgba(17,153,250,0.04)")}
                      onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                    >
                      <td style={{ padding: "18px 20px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                          <div style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(17,153,250,0.1)", border: "1px solid rgba(17,153,250,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 800 }}>{t.sym[0]}</div>
                          <div>
                            <div style={{ fontWeight: 700 }}>{t.sym}</div>
                            <div style={{ fontSize: 12, color: "#7A8BA3", marginTop: 2 }}>{t.name}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: "18px 20px", textAlign: "right", fontWeight: 600 }}>{t.price}</td>
                      <td style={{ padding: "18px 20px", textAlign: "right" }}>
                        <span style={{ color: t.up ? "#34D399" : "#F87171", fontWeight: 700 }}>{t.change}</span>
                      </td>
                      <td style={{ padding: "18px 20px", textAlign: "right", color: "#7A8BA3" }}>{t.vol}</td>
                      <td style={{ padding: "18px 20px", textAlign: "right" }}>
                        <button style={{ background: "rgba(17,153,250,0.12)", border: "1px solid rgba(17,153,250,0.25)", borderRadius: 8, padding: "7px 16px", fontSize: 13, fontWeight: 600, color: "#92D1FF", cursor: "pointer" }}>Trade</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* ─── PORTFOLIO TAB ─── */}
        {tab === "PORTFOLIO" && (
          <div style={{ textAlign: "center", padding: "80px 0" }}>
            <div style={{ fontSize: 48, marginBottom: 20 }}>📊</div>
            <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>Connect your wallet</h3>
            <p style={{ color: "#7A8BA3", fontSize: 16, marginBottom: 32 }}>Connect your wallet to view your portfolio and deployed agents.</p>
            <button style={{ background: "#1199FA", border: "none", borderRadius: 10, padding: "14px 32px", fontSize: 15, fontWeight: 700, color: "#fff", cursor: "pointer" }}>
              Connect Wallet
            </button>
          </div>
        )}
      </div>

      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        input::placeholder { color: rgba(122,139,163,0.6); }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }
        ::selection { background: rgba(17,153,250,0.25); }
      `}</style>
    </div>
  );
}
