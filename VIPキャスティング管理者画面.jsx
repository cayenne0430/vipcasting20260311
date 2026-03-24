import React, { useState, useEffect } from "react";
import { supabase, isSupabaseConfigured } from "./src/lib/supabase";

function GlobalStyle() {
  return (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600;700&family=Noto+Sans+JP:wght@300;400;500;700&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --navy:       #0d1b4b;
      --navy-light: #1a2d6d;
      --navy-dark:  #08102e;
      --gold:       #c9a84c;
      --gold-light: #f0d080;
      --gold-pale:  #fdf4dc;
      --cream:      #faf8f2;
      --text:       #1a1a2e;
      --muted:      #6b7280;
      --border:     #e5dfc8;
      --white:      #ffffff;
      --sidebar-w:  220px;
    }

    html { scroll-behavior: smooth; }
    body {
      font-family: 'Noto Sans JP', sans-serif;
      background: var(--cream);
      color: var(--text);
      -webkit-font-smoothing: antialiased;
    }
    .font-serif { font-family: 'Cormorant Garamond', serif; }
    /* Use standard numerals (not decorative) for data values */
    .num-display { font-family: 'Noto Sans JP', sans-serif; font-feature-settings: "tnum"; }

    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: #f0ece0; }
    ::-webkit-scrollbar-thumb { background: var(--gold); border-radius: 3px; }

    @keyframes fadeUp  { from { opacity:0; transform:translateY(24px);} to { opacity:1; transform:translateY(0);} }
    @keyframes fadeIn  { from { opacity:0;} to { opacity:1;} }
    @keyframes float   { 0%,100%{ transform:translateY(0);} 50%{ transform:translateY(-8px);} }
    @keyframes slideIn { from { opacity:0; transform:translateX(-12px);} to { opacity:1; transform:translateX(0);} }
    @keyframes notifDrop { from { opacity:0; transform:translateY(-8px) scale(0.97);} to { opacity:1; transform:translateY(0) scale(1);} }

    .animate-fadeUp  { animation: fadeUp  0.6s ease both; }
    .animate-fadeIn  { animation: fadeIn  0.4s ease both; }
    .animate-float   { animation: float   4s ease-in-out infinite; }
    .animate-slideIn { animation: slideIn 0.4s ease both; }
    .delay-100 { animation-delay:.1s; } .delay-200 { animation-delay:.2s; }
    .delay-300 { animation-delay:.3s; } .delay-400 { animation-delay:.4s; }

    .btn-gold {
      background: linear-gradient(135deg,#b8901f 0%,#e4c46a 40%,#c9a84c 60%,#9a7520 100%);
      background-size: 200% auto;
      color: var(--navy-dark);
      font-weight: 700; letter-spacing: 0.07em;
      border: none; cursor: pointer;
      transition: background-position .4s, transform .2s, box-shadow .2s;
      font-family: 'Noto Sans JP', sans-serif;
      display: inline-flex; align-items: center; justify-content: center;
      min-height: 38px; box-sizing: border-box; white-space: nowrap;
    }
    .btn-gold:hover { background-position: right center; transform: translateY(-2px); box-shadow: 0 8px 28px rgba(201,168,76,.45); }

    .btn-outline {
      background: transparent; border: 1.5px solid var(--gold); color: var(--gold);
      font-weight: 500; letter-spacing: 0.06em; cursor: pointer;
      transition: all .2s; font-family: 'Noto Sans JP', sans-serif;
    }
    .btn-outline:hover { background: var(--gold); color: var(--navy-dark); transform: translateY(-1px); }

    .btn-navy {
      background: var(--navy); color: var(--white); font-weight: 600;
      letter-spacing: 0.06em; border: none; cursor: pointer;
      transition: all .2s; font-family: 'Noto Sans JP', sans-serif;
      display: inline-flex; align-items: center; justify-content: center;
      min-height: 38px; box-sizing: border-box; white-space: nowrap;
    }
    .btn-navy:hover { background: var(--navy-light); transform: translateY(-2px); box-shadow: 0 8px 24px rgba(13,27,75,.3); }

    .btn-ghost {
      background: transparent; border: 1px solid var(--border); color: var(--muted);
      font-weight: 400; cursor: pointer; transition: all .2s;
      font-family: 'Noto Sans JP', sans-serif;
      display: inline-flex; align-items: center; justify-content: center;
      min-height: 38px; box-sizing: border-box; white-space: nowrap;
    }
    .btn-ghost:hover { background: var(--cream); border-color: var(--gold); color: var(--gold); }

    .input-field {
      width: 100%; border: 1.5px solid var(--border); border-radius: 8px;
      padding: 10px 14px; font-size: 13px; font-family: 'Noto Sans JP', sans-serif; height: 40px; box-sizing: border-box;
      background: var(--white); color: var(--text); outline: none;
      transition: border-color .2s, box-shadow .2s;
    }
    .input-field:focus { border-color: var(--gold); box-shadow: 0 0 0 3px rgba(201,168,76,.15); }
    .input-field::placeholder { color:#bbb; }
    textarea.input-field { height: auto; }

    .card-glass {
      background: rgba(255,255,255,.94);
      border: 1px solid rgba(201,168,76,.18);
      border-radius: 14px;
      box-shadow: 0 4px 24px rgba(13,27,75,.07);
    }
    .card-hover { transition: transform .25s, box-shadow .25s; }
    .card-hover:hover { transform: translateY(-4px); box-shadow: 0 16px 40px rgba(13,27,75,.13); }

    .gold-divider { height:1px; background: linear-gradient(90deg,transparent,var(--gold),transparent); }

    .badge-gold {
      background: linear-gradient(135deg,#c9a84c,#e4c46a);
      color: var(--navy-dark); font-size:10px; font-weight:700;
      padding: 3px 9px; border-radius: 20px; letter-spacing:.1em;
      display: inline-block;
    }
    .badge-status {
      font-size: 11px; font-weight: 600; padding: 3px 10px; border-radius: 20px; display: inline-block;
    }

    .form-label {
      font-size: 11px; font-weight: 600; color: var(--muted);
      letter-spacing: .08em; margin-bottom: 5px; display: block; text-transform: uppercase;
    }

    /* App shell */
    .app-shell { display: flex; min-height: 100vh; }

    /* Sidebar */
    .sidebar {
      width: var(--sidebar-w); height: 100vh;
      background: var(--navy-dark);
      border-right: 1px solid rgba(201,168,76,.12);
      position: fixed; top:0; left:0; z-index: 50;
      display: flex; flex-direction: column;
      overflow: hidden;
      transition: transform .3s;
    }
    .sidebar-item {
      display: flex; align-items: center; gap: 10px;
      padding: 11px 20px; color: rgba(255,255,255,.6);
      font-size: 13px; cursor: pointer;
      transition: all .2s; border-left: 3px solid transparent;
      letter-spacing: .02em;
    }
    .sidebar-item:hover { color: #fff; background: rgba(255,255,255,.05); }
    .sidebar-item.active { color: var(--gold-light); border-left-color: var(--gold); background: rgba(201,168,76,.08); font-weight:600; }
    .sidebar-section { padding: 14px 20px 6px; font-size:10px; color: rgba(255,255,255,.25); letter-spacing:.15em; font-weight:600; }

    .main-content { margin-left: var(--sidebar-w); flex:1; min-height:100vh; }

    /* Top bar */
    .topbar {
      height: 60px; background: rgba(255,255,255,.97);
      border-bottom: 1px solid var(--border);
      display: flex; align-items: center; justify-content: space-between;
      padding: 0 28px; position: sticky; top:0; z-index:40;
      backdrop-filter: blur(8px);
    }

    /* Tag chip */
    .tag-chip {
      background: rgba(13,27,75,.07); border: 1px solid rgba(13,27,75,.12);
      color: var(--navy); font-size:11px; padding: 4px 10px;
      border-radius: 20px; cursor: pointer; transition: all .2s; white-space: nowrap;
      font-weight: 500;
    }
    .tag-chip:hover, .tag-chip.selected {
      background: var(--navy); color: #fff; border-color: var(--navy);
    }

    /* Influencer card */
    .inf-card {
      background: #fff; border: 1px solid var(--border); border-radius: 14px;
      overflow: hidden; cursor: pointer; transition: all .25s;
    }
    .inf-card:hover { border-color: var(--gold); transform: translateY(-4px); box-shadow: 0 16px 40px rgba(13,27,75,.12); }

    /* Star rating */
    .star { color: #f0b429; font-size: 14px; }
    .star-empty { color: #ddd; font-size: 14px; }

    /* Notification dot */
    .notif-dot {
      width: 8px; height: 8px; background: #ef4444;
      border-radius: 50%; position: absolute; top:2px; right:2px;
      border: 2px solid #fff;
    }

    /* Toast */
    .toast {
      position: fixed; bottom:28px; right:28px; z-index:9999;
      background: var(--navy); color:#fff; padding:12px 20px; border-radius:10px;
      font-size:13px; border-left:3px solid var(--gold);
      animation: fadeUp .4s ease; box-shadow:0 8px 28px rgba(0,0,0,.2);
    }

    /* Nav tab */
    .nav-tab {
      padding: 8px 18px; font-size:13px; font-weight:500; cursor:pointer;
      border-bottom: 2px solid transparent; color: var(--muted);
      transition: all .2s; white-space:nowrap; flex-shrink: 0;
    }
    .nav-tab.active { color: var(--navy); border-bottom-color: var(--gold); font-weight:700; }
    .nav-tab:hover:not(.active) { color: var(--navy); }
    /* Tab row: scrollable on mobile */
    .tab-row {
      display: flex;
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
      border-bottom: 1px solid var(--border);
      gap: 0;
      margin-bottom: 22px;
      scrollbar-width: none; /* Firefox */
    }
    .tab-row::-webkit-scrollbar { display: none; }

    /* LP nav link */
    .nav-link { color:rgba(255,255,255,.85); font-size:13px; font-weight:400; letter-spacing:.05em; cursor:pointer; transition:color .2s; }
    .nav-link:hover { color:var(--gold-light); }
    .hero-geo { position:absolute; border:1px solid rgba(201,168,76,.15); border-radius:50%; pointer-events:none; }
    .feature-card { transition:transform .3s,box-shadow .3s; }
    .feature-card:hover { transform:translateY(-6px); box-shadow:0 20px 48px rgba(13,27,75,.14); }

    /* ─── Base scroll handling ─── */
    /* Only prevent body-level horizontal scrollbar on desktop; content areas handle their own scroll */
    html { overflow-x: hidden; }
    body { overflow-x: hidden; min-width: 0; }

    /* Page scroll area: vertical scroll, no horizontal clip on content */
    .page-scroll { height: calc(100vh - 60px); overflow-y: auto; overflow-x: hidden; }

    /* ─── Table horizontal-scroll wrappers ─── */
    /* Any div containing a table should use overflow-x: auto, NOT hidden */
    .table-wrap {
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
      width: 100%;
      border-radius: 12px;
      border: 1px solid var(--border);
      background: #fff;
    }
    .table-wrap table { min-width: 600px; width: 100%; border-collapse: collapse; }

    /* ─── Search layout: filter sidebar + results ─── */
    .search-layout {
      display: grid;
      grid-template-columns: 280px 1fr;
      gap: 20px;
      align-items: start;
    }
    .filter-panel { position: sticky; top: 16px; }

    /* ─── KPI grids ─── */
    .kpi-grid-auto { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 14px; }

    /* ─── Mobile Responsive ─── */
    @media (max-width: 768px) {
      :root { --sidebar-w: 0px; }

      /* ── Shell / Sidebar ── */
      .sidebar { width: 240px !important; transform: translateX(-240px); }
      .sidebar.open { transform: translateX(0); }
      .main-content { margin-left: 0 !important; }
      .topbar { padding: 0 12px !important; }
      .sidebar-item .sidebar-label { display: flex; }

      /* ── Generic helpers ── */
      .mobile-stack  { flex-direction: column !important; }
      .mobile-full   { width: 100% !important; max-width: 100% !important; }
      .mobile-hide   { display: none !important; }
      .mobile-show   { display: flex !important; }

      /* ── Deal layout ── */
      .deal-body    { flex-direction: column !important; }
      .deal-sidebar { width: 100% !important; min-height: auto !important; border-right: none !important; border-bottom: 1px solid var(--border) !important; }

      /* ── Grid layouts ── */
      .kpi-grid     { grid-template-columns: repeat(2, 1fr) !important; }
      .kpi-grid-auto{ grid-template-columns: repeat(2, 1fr) !important; }
      .feature-grid { grid-template-columns: 1fr !important; }

      /* ── Search layout: stack filter above results ── */
      .search-layout { grid-template-columns: 1fr !important; }
      .filter-panel  { position: static !important; }

      /* ── Auth ── */
      .auth-card { margin: 12px !important; padding: 24px 18px !important; }

      /* ── Page content padding reduction ── */
      .page-inner { padding: 14px 12px !important; }
      .page-inner[style*="maxWidth"], .page-inner { max-width: 100% !important; box-sizing: border-box !important; }
      [data-page] { padding: 14px 12px !important; max-width: 100% !important; }

      /* ── Tables: must scroll horizontally ── */
      .table-wrap { border-radius: 8px !important; }
      .table-wrap table { min-width: 560px; }

      /* ── Cards ── */
      .card-glass { border-radius: 10px !important; }

      /* ── Any fixed-width two-column grid → single column ── */
      .two-col { grid-template-columns: 1fr !important; }
      .two-col-left { width: 100% !important; min-width: 0 !important; }

      /* ── Prevent the direct page content div from overflowing ── */
      /* (table wrappers inside handle their own scrolling) */
      .page-scroll > .page-inner { max-width: 100%; overflow-x: visible; }
    }

    @media (max-width: 480px) {
      .kpi-grid     { grid-template-columns: 1fr 1fr !important; }
      .kpi-grid-auto{ grid-template-columns: 1fr 1fr !important; }
      .topbar-breadcrumb { display: none; }
      .toast { bottom: 14px; right: 14px; left: 14px; font-size: 12px; }
      [data-page] { padding: 10px 10px !important; }
    }

    /* Mobile menu toggle button */
    .mobile-menu-btn {
      display: none;
      width: 36px; height: 36px; border-radius: 8px;
      background: var(--cream); border: 1px solid var(--border);
      align-items: center; justify-content: center;
      font-size: 18px; cursor: pointer; flex-shrink: 0;
    }
    @media (max-width: 768px) { .mobile-menu-btn { display: flex; } }

    /* Sidebar overlay for mobile */
    .sidebar-overlay {
      display: none; position: fixed; inset: 0;
      background: rgba(0,0,0,.5); z-index: 49;
    }
    @media (max-width: 768px) {
      .sidebar-overlay.open { display: block; }
      .sidebar { z-index: 100; }
      .topbar { z-index: 99; }
    }

    /* ─── Filter drawer toggle (all screen sizes) ─── */
    .filter-drawer-toggle {
      display: flex;
      padding: 9px 16px;
      background: var(--cream); color: var(--navy);
      border: 1.5px solid var(--border); border-radius: 9px;
      font-size: 12px; font-weight: 700;
      cursor: pointer; align-items: center; gap: 8px;
      font-family: 'Noto Sans JP', sans-serif;
      margin-bottom: 12px; transition: all .15s;
    }
    .filter-drawer-toggle:hover { background: rgba(201,168,76,.12); border-color: var(--gold); }
    .filter-drawer { display: block; }
    .filter-drawer.closed { display: none; }
    /* When filter is closed, search-layout goes full-width */
    .search-layout.filter-collapsed { grid-template-columns: 1fr !important; }
    .filter-panel.filter-collapsed { display: none; }
  `}</style>
);
}

function Logo({ dark, size, onClick }) {
  const safe_dark = dark !== undefined ? dark : false;
  const safe_size = size !== undefined ? size : "md";
  const textSize = size === "lg" ? "28px" : size === "sm" ? "15px" : "19px";
  const circleSize = size === "lg" ? 40 : size === "sm" ? 24 : 30;
  return (
    <div onClick={onClick} style={{ display:"flex", alignItems:"center", gap:8, cursor:"pointer" }}>
      <div style={{
        width: circleSize, height: circleSize,
        background: "linear-gradient(135deg,#c9a84c,#e4c46a)",
        borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center",
        fontFamily:"'Cormorant Garamond',serif", fontWeight:700,
        fontSize: circleSize*0.45, color:"#0d1b4b", flexShrink:0,
      }}>V</div>
      <span style={{
        fontFamily:"'Cormorant Garamond',serif", fontSize: textSize,
        fontWeight:700, letterSpacing:"0.05em",
        color: dark ? "#0d1b4b" : "#fff", lineHeight:1,
      }}>
        VIP<span style={{ color:"#c9a84c" }}>キャスティング</span>
      </span>
    </div>
  );
};

function GoldDivider({ my }) {
  var _my = my !== undefined ? my : 24;
  return (<div className="gold-divider" style={{ margin: _my + "px 0" }} />);
}

function StarRating({ value, size }) {
  var _s = size !== undefined ? size : 14;
  return (<span style={{ fontSize: _s }}>{[1,2,3,4,5].map(function(i){return (<span key={i} style={{ color: i <= Math.round(value) ? "#f0b429" : "#ddd" }}>★</span>);})}</span>);
}

function PlatformBadge({ platform }) {
  const map = {
    Instagram: { bg:"#e1306c", color:"#fff", icon:"📷" },
    TikTok:    { bg:"#000",    color:"#fff", icon:"🎵" },
    YouTube:   { bg:"#ff0000", color:"#fff", icon:"▶" },
    X:         { bg:"#1DA1F2", color:"#fff", icon:"𝕏" },
  };
  const s = map[platform] || { bg:"#888", color:"#fff", icon:"🌐" };
  return (
    <span style={{
      background: s.bg, color: s.color, fontSize:10, fontWeight:700,
      padding:"2px 8px", borderRadius:20, letterSpacing:".05em",
      display:"inline-flex", alignItems:"center", gap:3,
    }}>
      {s.icon} {platform}
    </span>
  );
};

function Toast({ msg }) {
  return (<div className="toast">{msg}</div>);
}

function AuthLayout({ children, title, subtitle, type, navigate }) {
  var _type = type !== undefined ? type : "buyer";
  return (
  <div style={{ minHeight:"100vh", background: _type==="buyer" ? "linear-gradient(135deg,#08102e,#0d1b4b,#1a2d6d)" : "linear-gradient(135deg,#1a1a1a,#2d2010,#4a3518)", display:"flex", flexDirection:"column" }}>
    <header style={{ padding:"20px 32px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
      <div onClick={function() { return navigate("admin-login"); }} style={{ cursor:"pointer" }}><Logo /></div>
      <span style={{ color:"rgba(255,255,255,.4)", fontSize:11, background:"rgba(255,255,255,.07)", padding:"4px 12px", borderRadius:20, border:"1px solid rgba(255,255,255,.1)" }}>
        {_type==="buyer" ? "発注者ポータル" : "受注者ポータル"}
      </span>
    </header>
    <div style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center", padding:"24px" }}>
      <div style={{ width:"100%", maxWidth:440 }}>
        <div style={{ height:4, background:"linear-gradient(90deg,#c9a84c,#f0d080,#c9a84c)", borderRadius:"4px 4px 0 0" }} />
        <div className="card-glass animate-fadeUp" style={{ padding:"36px 40px 32px", borderRadius:"0 0 14px 14px" }}>
          <div style={{ textAlign:"center", marginBottom:24 }}>
            <h2 className="font-serif" style={{ fontSize:26, fontWeight:600, color:"var(--navy)", marginBottom:6 }}>{title}</h2>
            <p style={{ color:"var(--muted)", fontSize:12, lineHeight:1.6 }}>{subtitle}</p>
          </div>
          <GoldDivider />
          {children}
        </div>
      </div>
    </div>
    <div style={{ textAlign:"center", padding:"16px", color:"rgba(255,255,255,.25)", fontSize:11 }}>© 2026 VIPキャスティング</div>
  </div>
);
}

const ADMIN_ROLES = ["Owner","Admin","Engineer"];
const ROLE_COLOR  = { Owner:"#7c3aed", Admin:"#0d1b4b", Engineer:"#0891b2" };
const ROLE_BG     = { Owner:"rgba(124,58,237,.1)", Admin:"rgba(13,27,75,.08)", Engineer:"rgba(8,145,178,.08)" };

const ADMIN_USERS = [
  { id:"U001", name:"田中 ゆか",     email:"yuka@example.com",       type:"受注者", joinDate:"2025-08-12", status:"アクティブ", kyc:"完了",   phone:"090-****-1234", bank:"三菱UFJ **** 5821", reports:0,  fee:30, adminScore:80, visibility:"公開",       goodBadge:false, vipBadge:true,  hiddenVipBadge:false },
  { id:"U002", name:"中村 健二",     email:"kenji@example.com",      type:"受注者", joinDate:"2025-09-03", status:"アクティブ", kyc:"完了",   phone:"080-****-9876", bank:"みずほ **** 4412",  reports:0,  fee:30, adminScore:65, visibility:"公開",       goodBadge:true,  vipBadge:false, hiddenVipBadge:false },
  { id:"U003", name:"株式会社サンプル", email:"admin@sample.co.jp",  type:"発注者", joinDate:"2025-07-20", status:"アクティブ", kyc:"未申請", phone:"03-****-5678",  bank:"—",               reports:0,  plan:"Business",    totalPayment:1850000, monthPayment:420000 },
  { id:"U004", name:"林 美沙",       email:"misa@example.com",       type:"受注者", joinDate:"2025-10-15", status:"一時停止",  kyc:"完了",   phone:"070-****-3322", bank:"楽天 **** 7743",   reports:2,  fee:30, adminScore:30, visibility:"非表示",     goodBadge:false, vipBadge:false, hiddenVipBadge:false },
  { id:"U005", name:"松本 りょう",   email:"ryo@example.com",        type:"受注者", joinDate:"2025-11-01", status:"アクティブ", kyc:"審査中", phone:"090-****-6677", bank:"ゆうちょ **** 9901", reports:0, fee:25, adminScore:55, visibility:"限定公開",   goodBadge:false, vipBadge:false, hiddenVipBadge:true  },
  { id:"U006", name:"ビューティJP",  email:"biz@beauty-jp.co.jp",    type:"発注者", joinDate:"2025-06-08", status:"アクティブ", kyc:"未申請", phone:"03-****-1100",  bank:"—",               reports:0,  plan:"Enterprise",  totalPayment:6200000, monthPayment:980000 },
  { id:"U007", name:"吉田 あかね",   email:"akane@example.com",      type:"受注者", joinDate:"2026-01-22", status:"アクティブ", kyc:"申請中", phone:"080-****-5544", bank:"—",               reports:1,  fee:30, adminScore:70, visibility:"シークレット", goodBadge:false, vipBadge:false, hiddenVipBadge:false },
];

const ADMIN_DEALS = [
  { id:"D001", campaign:"春季スキンケアキャンペーン",      buyer:"ビューティJP",   seller:"田中 ゆか",   amount:120000, status:"検収中",   statusColor:"#f59e0b", mediation:false, escrow:"保留中" },
  { id:"D002", campaign:"新商品コスメブラシPR",            buyer:"コスメブランドA", seller:"田中 ゆか",   amount:95000,  status:"進行中",   statusColor:"#3b82f6", mediation:false, escrow:"正常" },
  { id:"D003", campaign:"グルメレポート 銀座",             buyer:"GINZA社",        seller:"林 美沙",     amount:60000,  status:"調停中",   statusColor:"#dc2626", mediation:true,  escrow:"保留中" },
  { id:"D004", campaign:"TripNavi ダウンロード促進",       buyer:"トラベルX",       seller:"松本 りょう", amount:40000,  status:"完了",     statusColor:"#6b7280", mediation:false, escrow:"決済済" },
  { id:"D005", campaign:"スマートデスク X1 レビュー",      buyer:"テックB",         seller:"中村 健二",   amount:200000, status:"進行中",   statusColor:"#3b82f6", mediation:false, escrow:"正常" },
  { id:"D006", campaign:"プロテインMAXGAIN PR",            buyer:"フィットネス社",  seller:"吉田 あかね", amount:150000, status:"通報あり", statusColor:"#ef4444", mediation:true,  escrow:"保留中" },
];

// ═══════════════════════════════════════════════════════════
// REF-001 紹介プログラム データ初期値 (Phase2 Mock)
// ═══════════════════════════════════════════════════════════
const REF_SELLERS_INIT = [
  { id:"T001", displayName:"nanase",       email:"nanase@example.com",  payoutBalance:120000, referralBalance:0,     referrerTalentId:null,  adminUserId:"U001" },
  { id:"T002", displayName:"中村 健二",     email:"kenji@example.com",   payoutBalance:85000,  referralBalance:6000,  referrerTalentId:"T001", adminUserId:"U002" },
  { id:"T003", displayName:"林 美沙",       email:"misa@example.com",    payoutBalance:30000,  referralBalance:0,     referrerTalentId:"T001", adminUserId:"U004" },
  { id:"T004", displayName:"松本 りょう",   email:"ryo@example.com",     payoutBalance:55000,  referralBalance:0,     referrerTalentId:null,  adminUserId:"U005" },
  { id:"T005", displayName:"吉田 あかね",   email:"akane@example.com",   payoutBalance:75000,  referralBalance:3600,  referrerTalentId:"T002", adminUserId:"U007" },
];
const REF_DEALS_INIT = [
  { id:"RD001", sellerTalentId:"T002", sellerDisplayName:"中村 健二",   campaign:"スマートデスク X1 レビュー",      buyer:"テックB",         sellerAmount:200000, status:"in_progress", referralRewardApplied:false },
  { id:"RD002", sellerTalentId:"T002", sellerDisplayName:"中村 健二",   campaign:"新商品コスメブラシPR",            buyer:"コスメブランドA", sellerAmount:95000,  status:"completed",   referralRewardApplied:true  },
  { id:"RD003", sellerTalentId:"T003", sellerDisplayName:"林 美沙",     campaign:"グルメレポート 銀座",             buyer:"GINZA社",         sellerAmount:60000,  status:"in_progress", referralRewardApplied:false },
  { id:"RD004", sellerTalentId:"T001", sellerDisplayName:"nanase",       campaign:"春コレクション ファッションPR",   buyer:"トレンドメディア", sellerAmount:80000, status:"completed",   referralRewardApplied:false },
  { id:"RD005", sellerTalentId:"T005", sellerDisplayName:"吉田 あかね", campaign:"TripNavi ダウンロード促進",       buyer:"トラベルX",       sellerAmount:40000,  status:"completed",   referralRewardApplied:true  },
  { id:"RD006", sellerTalentId:"T004", sellerDisplayName:"松本 りょう", campaign:"プロテインMAXGAIN PR",            buyer:"フィットネス社",  sellerAmount:150000, status:"in_progress", referralRewardApplied:false },
];
const REF_LEDGER_INIT = [
  { id:"RL001", dealId:"RD002", referrerTalentId:"T001", referredTalentId:"T002", platformFee:28500, rewardAmount:5700,  status:"confirmed", createdAt:"2026-03-02 11:00", note:"新商品コスメブラシPR取引完了" },
  { id:"RL002", dealId:"RD005", referrerTalentId:"T002", referredTalentId:"T005", platformFee:12000, rewardAmount:2400,  status:"confirmed", createdAt:"2026-03-03 09:30", note:"TripNavi取引完了" },
];
const REF_SETTINGS_INIT = { feeRate:0.30, referralShareRate:0.20 };

const BADGE_REQUESTS = [
  { id:"BR001", user:"田中 ゆか",   handle:"@yuka_beauty",    platform:"Instagram", followers:"284,000", eng:"4.2%", submittedAt:"2026-02-28", evidence:"📊", status:"審査中" },
  { id:"BR002", user:"中村 健二",   handle:"@kenji_fitness",  platform:"YouTube",   followers:"412,000", eng:"6.1%", submittedAt:"2026-03-01", evidence:"📊", status:"審査中" },
  { id:"BR003", user:"吉田 あかね", handle:"@akane_travel",   platform:"Instagram", followers:"342,000", eng:"4.9%", submittedAt:"2026-03-02", evidence:"📊", status:"審査中" },
  { id:"BR004", user:"松本 りょう", handle:"@ryo_tech_life",  platform:"TikTok",    followers:"64,000",  eng:"5.3%", submittedAt:"2026-03-02", evidence:"📊", status:"審査中" },
];

const RETURN_TEMPLATES = ["ご提出の証憑が不鮮明です。再度インサイト全体が映るスクリーンショットを提出してください。","フォロワー数が基準（10万人以上）を満たしていないため差し戻します。","エンゲージメント率が確認できませんでした。投稿一覧とインサイト両方の証憑をご提出ください。","その他（下記に自由記述）"];

const AUDIT_LOGS_INIT = [
  { id:"AL001", at:"2026-03-03 14:22", op:"AdminA",   type:"ユーザー停止",    target:"林 美沙 (U004)",           detail:"通報件数超過のため一時停止処理を実行" },
  { id:"AL002", at:"2026-03-03 12:10", op:"Owner",    type:"調停処理",        target:"取引 D003",                 detail:"部分返金（¥30,000）を実行" },
  { id:"AL003", at:"2026-03-03 10:05", op:"AdminB",   type:"バッジ承認",      target:"中村 健二 (U002)",           detail:"Instagram認証バッジを付与" },
  { id:"AL004", at:"2026-03-02 18:33", op:"Engineer", type:"スコア変更",      target:"田中 ゆか (U001)",           detail:"優先表示スコア 80 → 95 に変更" },
  { id:"AL005", at:"2026-03-02 16:20", op:"Owner",    type:"KYC承認",         target:"田中 ゆか (U001)",           detail:"本人確認書類（運転免許証）を承認" },
  { id:"AL006", at:"2026-03-02 11:45", op:"AdminA",   type:"バッジ差し戻し",  target:"松本 りょう (U005)",         detail:"証憑不鮮明のため差し戻し" },
  { id:"AL007", at:"2026-03-01 15:10", op:"AdminB",   type:"通報確認",        target:"取引 D006",                 detail:"通報内容を確認・調停フラグを設定" },
  { id:"AL008", at:"2026-03-01 09:00", op:"Owner",    type:"権限変更",        target:"AdminA",                    detail:"権限を Admin に変更" },
];

const RANKING_TALENT_INIT = [
  { id:1,  displayName:"田中 ゆか",   handle:"@yuka_beauty",    platform:"Instagram", followers:284000, badgeList:["VIP","認証"],    visibilityStatus:"公開",        kycStatus:"承認済", avatarColor:"linear-gradient(135deg,#f093fb,#f5576c)", baseScore:80, manualPriorityScore:10,  updatedBy:"Owner",    updatedAt:"2026-03-05 14:22", lastReason:"春季キャンペーン優先枠" },
  { id:2,  displayName:"中村 健二",   handle:"@kenji_fitness",  platform:"YouTube",   followers:412000, badgeList:["VIP","認証"],    visibilityStatus:"公開",        kycStatus:"承認済", avatarColor:"linear-gradient(135deg,#4facfe,#00f2fe)", baseScore:85, manualPriorityScore:5,   updatedBy:"Engineer", updatedAt:"2026-03-04 11:00", lastReason:"フィットネス特集対応" },
  { id:3,  displayName:"林 美沙",     handle:"@misa_foodie",    platform:"Instagram", followers:521000, badgeList:["認証","優良"],    visibilityStatus:"公開",        kycStatus:"承認済", avatarColor:"linear-gradient(135deg,#fa709a,#fee140)", baseScore:90, manualPriorityScore:0,   updatedBy:"",         updatedAt:"",              lastReason:"" },
  { id:4,  displayName:"松本 りょう", handle:"@ryo_tech_life",  platform:"YouTube",   followers:187000, badgeList:["優良"],          visibilityStatus:"公開",        kycStatus:"承認済", avatarColor:"linear-gradient(135deg,#43e97b,#38f9d7)", baseScore:72, manualPriorityScore:15,  updatedBy:"Owner",    updatedAt:"2026-03-03 09:15", lastReason:"テック特集対応" },
  { id:5,  displayName:"吉田 あかね", handle:"@akane_travel",   platform:"Instagram", followers:342000, badgeList:["VIP","認証"],    visibilityStatus:"公開",        kycStatus:"承認済", avatarColor:"linear-gradient(135deg,#a18cd1,#fbc2eb)", baseScore:88, manualPriorityScore:0,   updatedBy:"",         updatedAt:"",              lastReason:"" },
  { id:6,  displayName:"佐藤 みゆき", handle:"@miyuki_style",   platform:"TikTok",    followers:956000, badgeList:["超VIP","認証"],  visibilityStatus:"公開",        kycStatus:"承認済", avatarColor:"linear-gradient(135deg,#f7971e,#ffd200)", baseScore:95, manualPriorityScore:-5,  updatedBy:"Owner",    updatedAt:"2026-03-02 16:40", lastReason:"スパム報告精査中" },
  { id:7,  displayName:"山本 大輝",   handle:"@daiki_gaming",   platform:"YouTube",   followers:623000, badgeList:["認証"],          visibilityStatus:"公開",        kycStatus:"承認済", avatarColor:"linear-gradient(135deg,#667eea,#764ba2)", baseScore:78, manualPriorityScore:0,   updatedBy:"",         updatedAt:"",              lastReason:"" },
  { id:8,  displayName:"田村 なな",   handle:"@nana_cosme",     platform:"Instagram", followers:198000, badgeList:["優良"],          visibilityStatus:"公開",        kycStatus:"審査中", avatarColor:"linear-gradient(135deg,#fd7043,#ff8a65)", baseScore:65, manualPriorityScore:20,  updatedBy:"Engineer", updatedAt:"2026-03-01 10:30", lastReason:"美容特集向けに優先表示" },
  { id:9,  displayName:"加藤 たける", handle:"@takeru_run",     platform:"X",         followers:87000,  badgeList:[],               visibilityStatus:"公開",        kycStatus:"未提出", avatarColor:"linear-gradient(135deg,#c471f5,#fa71cd)", baseScore:55, manualPriorityScore:0,   updatedBy:"",         updatedAt:"",              lastReason:"" },
  { id:10, displayName:"橋本 りな",   handle:"@rina_interior",  platform:"Instagram", followers:144000, badgeList:["優良"],          visibilityStatus:"シークレット",kycStatus:"承認済", avatarColor:"linear-gradient(135deg,#30cfd0,#667eea)", baseScore:68, manualPriorityScore:0,   updatedBy:"",         updatedAt:"",              lastReason:"" },
  { id:11, displayName:"石井 まさと", handle:"@masato_photo",   platform:"Instagram", followers:231000, badgeList:["認証"],          visibilityStatus:"公開",        kycStatus:"差戻し", avatarColor:"linear-gradient(135deg,#a1c4fd,#c2e9fb)", baseScore:60, manualPriorityScore:-10, updatedBy:"Owner",    updatedAt:"2026-02-28 13:00", lastReason:"KYC差戻し中のため一時降順" },
  { id:12, displayName:"木村 さくら", handle:"@sakura_dance",   platform:"TikTok",    followers:445000, badgeList:["VIP"],           visibilityStatus:"公開",        kycStatus:"承認済", avatarColor:"linear-gradient(135deg,#fccb90,#d57eeb)", baseScore:82, manualPriorityScore:5,   updatedBy:"Engineer", updatedAt:"2026-03-01 18:45", lastReason:"ダンス動画特集対応" },
  { id:13, displayName:"野口 はるか", handle:"@haruka_pet",     platform:"Instagram", followers:178000, badgeList:[],               visibilityStatus:"非公開",      kycStatus:"審査中", avatarColor:"linear-gradient(135deg,#89f7fe,#66a6ff)", baseScore:50, manualPriorityScore:0,   updatedBy:"",         updatedAt:"",              lastReason:"" },
];

const RANKING_AUDIT_INIT = [
  { id:1, datetime:"2026-03-05 14:22", operatorRole:"Owner",    operatorName:"Owner（田中）",    target:"田中 ゆか",   targetHandle:"@yuka_beauty",   before:0,  after:10,  diff:10,  reason:"春季キャンペーン優先枠" },
  { id:2, datetime:"2026-03-04 11:00", operatorRole:"Engineer", operatorName:"Engineer（鈴木）", target:"中村 健二",   targetHandle:"@kenji_fitness", before:0,  after:5,   diff:5,   reason:"フィットネス特集対応" },
  { id:3, datetime:"2026-03-03 09:15", operatorRole:"Owner",    operatorName:"Owner（田中）",    target:"松本 りょう", targetHandle:"@ryo_tech_life", before:0,  after:15,  diff:15,  reason:"テック特集対応" },
  { id:4, datetime:"2026-03-02 16:40", operatorRole:"Owner",    operatorName:"Owner（田中）",    target:"佐藤 みゆき", targetHandle:"@miyuki_style",  before:0,  after:-5,  diff:-5,  reason:"スパム報告精査中" },
  { id:5, datetime:"2026-03-01 18:45", operatorRole:"Engineer", operatorName:"Engineer（鈴木）", target:"木村 さくら", targetHandle:"@sakura_dance",  before:0,  after:5,   diff:5,   reason:"ダンス動画特集対応" },
  { id:6, datetime:"2026-03-01 10:30", operatorRole:"Engineer", operatorName:"Engineer（鈴木）", target:"田村 なな",   targetHandle:"@nana_cosme",    before:0,  after:20,  diff:20,  reason:"美容特集向けに優先表示" },
  { id:7, datetime:"2026-02-28 13:00", operatorRole:"Owner",    operatorName:"Owner（田中）",    target:"石井 まさと", targetHandle:"@masato_photo",  before:0,  after:-10, diff:-10, reason:"KYC差戻し中のため一時降順" },
];

// ═══════════════════════════════════════════════════════════

// ADMIN SHELL
// ═══════════════════════════════════════════════════════════
function AdminShell({ children, navigate, activePage, role, setRole }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const adminNotifs = [
    { id:1, icon:"🚨", text:"新しい通報が届きました（取引 D006）", time:"10分前", unread:true },
    { id:2, icon:"⚖️", text:"調停リクエストが届きました（取引 D003）", time:"1時間前", unread:true },
    { id:3, icon:"🏅", text:"認証バッジ申請が4件あります", time:"3時間前", unread:false },
    { id:4, icon:"🪪", text:"KYC審査が6件未処理です", time:"昨日", unread:false },
  ];
  const [notifs, setNotifs] = useState(adminNotifs);
  const unreadCount = notifs.filter(function(n) { return n.unread; }).length;

  const navItems = [
    { key:"admin-dashboard", icon:"🏠", label:"ダッシュボード" },
    { key:"admin-users",     icon:"👥", label:"ユーザー管理" },
    { key:"admin-deals",     icon:"💼", label:"案件・取引管理" },
    { key:"admin-reviews",   icon:"🏅", label:"審査キュー" },
    { key:"admin-audit",     icon:"📋", label:"監査ログ" },
    { key:"admin-ranking",   icon:"📈", label:"検索順位管理" },
  ];

  const allowed = {
    Owner:    ["admin-dashboard","admin-users","admin-deals","admin-reviews","admin-audit","admin-ranking"],
    Admin:    ["admin-dashboard","admin-users","admin-deals","admin-reviews","admin-audit"],
    Engineer: ["admin-dashboard","admin-ranking","admin-audit"],
  };

  return (
    <div className="app-shell">
      <div className={`sidebar-overlay${menuOpen?" open":""}`} onClick={function() { return setMenuOpen(false); }} />
      <div className={`sidebar${menuOpen?" open":""}`} style={{
        background:"linear-gradient(180deg,#1a0535 0%,#0d1030 60%,#060b1e 100%)",
        borderRight:"1px solid rgba(124,58,237,.18)",
      }}>
        <div style={{ padding:"18px 16px 10px" }}>
          <Logo onClick={function() { return navigate("admin-login"); }} />
          <div style={{ marginTop:6, fontSize:9, color:"rgba(255,255,255,.3)", letterSpacing:".12em", paddingLeft:2, textTransform:"uppercase" }}>Admin Console</div>
        </div>
        <div style={{ height:1, background:"linear-gradient(90deg,transparent,rgba(124,58,237,.5),transparent)", margin:"0 14px 8px" }} />

        {/* Role toggle */}
        <div style={{ padding:"10px 14px", margin:"0 10px 10px", background:"rgba(124,58,237,.1)", borderRadius:10, border:"1px solid rgba(124,58,237,.2)" }}>
          <div style={{ fontSize:9, color:"rgba(255,255,255,.4)", letterSpacing:".12em", marginBottom:7, textTransform:"uppercase" }}>権限切替（モック）</div>
          <div style={{ display:"flex", gap:4 }}>
            {ADMIN_ROLES.map(function(r) { return (
              <div key={r} onClick={function(){setRole(r);}} style={{
                flex:1, textAlign:"center", padding:"5px 2px", borderRadius:6, fontSize:10, cursor:"pointer", fontWeight:600,
                background: role===r ? ROLE_COLOR[r] : "transparent",
                color: role===r ? "#fff" : "rgba(255,255,255,.35)",
                border: role===r ? "none" : "1px solid rgba(255,255,255,.08)",
                transition:"all .2s",
              }}>{r}</div>
            ); })}
          </div>
          <div style={{ marginTop:6, fontSize:9, color:"rgba(255,255,255,.3)", lineHeight:1.5 }}>
            {role==="Owner" ? "全機能・機微情報を閲覧可" : role==="Admin" ? "ランキング操作・KYC・機微情報除く" : "スコア操作・監査ログのみ"}
          </div>
        </div>

        <div style={{ padding:"2px 0", flex:1 }}>
          {navItems.map(function(item) {
            const disabled = !allowed[role].includes(item.key);
            return (
              <div key={item.key}
                className={`sidebar-item${activePage===item.key?" active":""}`}
                onClick={function() { if(!disabled){ navigate(item.key); setMenuOpen(false); } }}
                style={{ opacity:disabled ? 0.35 : 1, cursor:disabled?"not-allowed":"pointer" }}
              >
                <span style={{ fontSize:14 }}>{item.icon}</span>
                <span className="sidebar-label">{item.label}</span>
                {disabled && <span style={{ marginLeft:"auto", fontSize:9, color:"rgba(255,255,255,.2)" }}>🔒</span>}
              </div>
            );
          })}
        </div>
        <div style={{ padding:"14px 16px" }}>
          <div style={{ fontSize:10, color:"rgba(255,255,255,.3)", cursor:"pointer" }} onClick={function() { return navigate("admin-login"); }}>← サイトトップへ戻る</div>
        </div>
      </div>
      <div className="main-content">
        <div className="topbar">
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div className="mobile-menu-btn" onClick={function() { return setMenuOpen(function(v) { return !v; }); }}>☰</div>
            <div style={{ display:"flex", alignItems:"center", gap:8 }} className="topbar-breadcrumb">
              <span style={{ fontSize:11, color:"var(--muted)" }}>Admin</span>
              <span style={{ color:"var(--border)" }}>/</span>
              <span style={{ fontSize:13, fontWeight:600, color:"var(--navy)" }}>
                {(navItems.find(function(n) { return n.key===activePage; }) || {label:""}).label}
              </span>
            </div>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            {/* Notification bell */}
            <div style={{ position:"relative", cursor:"pointer" }} onClick={function() { return setShowNotif(function(v) { return !v; }); }}>
              <div style={{ width:36, height:36, borderRadius:8, background:showNotif?"rgba(124,58,237,.1)":"var(--cream)", border:`1px solid ${showNotif?"rgba(124,58,237,.4)":"var(--border)"}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, transition:"all .2s" }}>🔔</div>
              {unreadCount > 0 && <div style={{ position:"absolute", top:-4, right:-4, width:18, height:18, background:"#ef4444", borderRadius:"50%", border:"2px solid #fff", fontSize:9, fontWeight:700, color:"#fff", display:"flex", alignItems:"center", justifyContent:"center" }}>{unreadCount}</div>}
              {showNotif && (
                <div style={{ position:"absolute", top:44, right:0, width:300, background:"#fff", borderRadius:12, border:"1px solid var(--border)", boxShadow:"0 16px 48px rgba(13,27,75,.14)", animation:"notifDrop .25s ease", zIndex:200 }}>
                  <div className="tab-row" style={{ padding:"12px 16px 8px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                    <span style={{ fontWeight:700, fontSize:13, color:"var(--navy)" }}>管理通知</span>
                    <span style={{ fontSize:11, color:"var(--gold)", cursor:"pointer" }} onClick={function(e) {e.stopPropagation();setNotifs(function(ns) { return ns.map(function(n) { return ({...n,unread:false}); }); })}}>すべて既読</span>
                  </div>
                  {notifs.map(function(n) { return (
                    <div key={n.id} style={{ display:"flex", alignItems:"flex-start", gap:10, padding:"10px 16px", background:n.unread?"rgba(124,58,237,.04)":"transparent", borderBottom:"1px solid var(--border)", cursor:"pointer" }}
                      onClick={function() { return setNotifs(function(ns) { return ns.map(function(x) { return x.id===n.id?{...x,unread:false}:x; }); }); }}>
                      <span style={{ fontSize:18 }}>{n.icon}</span>
                      <div style={{ flex:1 }}>
                        <div style={{ fontSize:12, color:"var(--text)", lineHeight:1.5 }}>{n.text}</div>
                        <div style={{ fontSize:10, color:"var(--muted)", marginTop:2 }}>{n.time}</div>
                      </div>
                      {n.unread && <div style={{ width:7, height:7, background:"#ef4444", borderRadius:"50%", marginTop:4, flexShrink:0 }} />}
                    </div>
                  ); })}
                </div>
              )}
            </div>
            <div style={{ padding:"4px 12px", borderRadius:20, background:ROLE_BG[role], border:`1px solid ${ROLE_COLOR[role]}40`, fontSize:11, fontWeight:700, color:ROLE_COLOR[role] }} className="mobile-hide">
              {role}権限
            </div>
            <div style={{ width:32, height:32, borderRadius:"50%", background:ROLE_COLOR[role], display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:700, color:"#fff" }}>
              {role[0]}
            </div>
            <div className="mobile-hide">
              <div style={{ fontSize:12, fontWeight:600, color:"var(--navy)" }}>管理者</div>
              <div style={{ fontSize:10, color:"var(--muted)" }}>admin@vipcasting.jp</div>
            </div>
          </div>
        </div>
        <div style={{ background:"#f5f3ee" }}>{children}</div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════

// PAGE: Admin Login
// ═══════════════════════════════════════════════════════════
function AdminLoginPage({ navigate, setRole: setGlobalRole }) {
  const [email,setEmail]=useState(""); const [pass,setPass]=useState(""); const [role,setRole]=useState("Admin");
  const [error,setError]=useState(""); const [loading,setLoading]=useState(false);
  const isMock = !isSupabaseConfigured();
  var handleLogin = async function() {
    setError("");
    if (!email || !pass) { setError("メールアドレスとパスワードを入力してください"); return; }
    if (isMock) { if(setGlobalRole) setGlobalRole(role); navigate("admin-dashboard"); return; }
    setLoading(true);
    try {
      var result = await supabase.auth.signInWithPassword({ email: email, password: pass });
      if (result.error) throw result.error;
      // Verify admin role from profile
      var profileResult = await supabase.from("profiles").select("role").eq("id", result.data.user.id).single();
      if (profileResult.data && profileResult.data.role !== "admin") { throw new Error("管理者権限がありません"); }
      if(setGlobalRole) setGlobalRole(role);
      navigate("admin-dashboard");
    } catch (e) {
      setError(e.message === "Invalid login credentials" ? "メールアドレスまたはパスワードが正しくありません" : e.message);
    } finally { setLoading(false); }
  };
  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(135deg,#060b1e,#1a0535)", display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div className="card-glass animate-fadeUp" style={{ padding:"44px 48px", maxWidth:420, width:"100%", background:"rgba(255,255,255,.04)", border:"1px solid rgba(124,58,237,.25)" }}>
        <div style={{ textAlign:"center", marginBottom:32 }}>
          <div style={{ fontSize:28, marginBottom:8 }}>⚡</div>
          <h2 className="font-serif" style={{ fontSize:26, fontWeight:600, color:"#fff", marginBottom:6 }}>VIPキャスティング</h2>
          <div style={{ fontSize:12, color:"rgba(255,255,255,.45)", letterSpacing:".1em" }}>ADMIN CONSOLE</div>
        </div>
        <div style={{ height:1, background:"linear-gradient(90deg,transparent,rgba(124,58,237,.6),transparent)", marginBottom:28 }} />
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <div>
            <label className="form-label" style={{ color:"rgba(255,255,255,.5)" }}>メールアドレス</label>
            <input className="input-field" type="email" placeholder="admin@vipcasting.jp" value={email} onChange={function(e) { return setEmail(e.target.value); }} onKeyDown={function(e) { if(e.key==="Enter") handleLogin(); }} style={{ background:"rgba(255,255,255,.06)", border:"1.5px solid rgba(124,58,237,.3)", color:"#fff" }} />
          </div>
          <div>
            <label className="form-label" style={{ color:"rgba(255,255,255,.5)" }}>パスワード</label>
            <input className="input-field" type="password" placeholder="••••••••" value={pass} onChange={function(e) { return setPass(e.target.value); }} onKeyDown={function(e) { if(e.key==="Enter") handleLogin(); }} style={{ background:"rgba(255,255,255,.06)", border:"1.5px solid rgba(124,58,237,.3)", color:"#fff" }} />
          </div>
          <div>
            <label className="form-label" style={{ color:"rgba(255,255,255,.5)" }}>権限{isMock ? "（モック用）" : ""}</label>
            <select className="input-field" value={role} onChange={function(e) { return setRole(e.target.value); }} style={{ background:"rgba(255,255,255,.06)", border:"1.5px solid rgba(124,58,237,.3)", color:"#fff" }}>
              {ADMIN_ROLES.map(function(r) { return <option key={r} value={r}>{r}</option>; })}
            </select>
          </div>
          {error && <div style={{ background:"rgba(239,68,68,.15)", border:"1px solid rgba(239,68,68,.3)", borderRadius:8, padding:"8px 12px", color:"#fca5a5", fontSize:12 }}>{error}</div>}
          <button className="btn-gold" style={{ padding:"13px", borderRadius:8, fontSize:14, marginTop:6, opacity:loading?.6:1 }}
            onClick={handleLogin} disabled={loading}>{loading ? "ログイン中..." : "管理画面へログイン →"}</button>
        </div>
        {isMock && <div style={{ marginTop:18, background:"rgba(124,58,237,.1)", border:"1px solid rgba(124,58,237,.2)", borderRadius:8, padding:"8px 12px", fontSize:11, color:"rgba(255,255,255,.4)", textAlign:"center" }}>
          ⚠️ モックモード：Supabase未接続のため任意の入力でログインできます
        </div>}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════

// PAGE: Admin Dashboard
// ═══════════════════════════════════════════════════════════
function AdminDashboardPage({ navigate, role, setRole }) {
  const kpi = [
    { label:"総ユーザー数",    value:"1,284", icon:"👥", color:"#7c3aed", delta:"+24 今月" },
    { label:"月間取引数",      value:"342",   icon:"💼", color:"#0d1b4b", delta:"+18% 前月比" },
    { label:"月間GMV",         value:"¥34.2M",icon:"💴", color:"#10b981", delta:"+22% 前月比" },
    { label:"未解決通報",      value:"7",     icon:"🚨", color:"#ef4444", delta:"要対応" },
    { label:"未対応調停",      value:"3",     icon:"⚖️", color:"#f59e0b", delta:"進行中" },
  ];
  const queue = [
    { type:"通報",   count:7,  color:"#ef4444", bg:"rgba(239,68,68,.08)",   icon:"🚨", target:"admin-deals" },
    { type:"調停",   count:3,  color:"#f59e0b", bg:"rgba(245,158,11,.08)",  icon:"⚖️", target:"admin-deals" },
    { type:"バッジ審査", count:4, color:"#7c3aed", bg:"rgba(124,58,237,.08)", icon:"🏅", target:"admin-reviews" },
    { type:"KYC審査", count:6, color:"#0891b2", bg:"rgba(8,145,178,.08)",   icon:"🪪", target:"admin-users" },
  ];

  return (
    <AdminShell navigate={navigate} activePage="admin-dashboard" role={role} setRole={setRole}>
      <div className="page-inner" style={{ padding:"26px 30px", maxWidth:1300 }}>
        <div style={{ marginBottom:22 }}>
          <h1 className="font-serif" style={{ fontSize:27, fontWeight:600, color:"var(--navy)" }}>管理ダッシュボード</h1>
          <p style={{ color:"var(--muted)", fontSize:12, marginTop:2 }}>2026年3月3日 / {role}権限でログイン中</p>
        </div>

        {/* KPI */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:12, marginBottom:22 }}>
          {kpi.map(function(k,i) { return (
            <div key={i} className="card-glass animate-fadeUp" style={{ padding:"16px 18px", animationDelay:i*.06+"s" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                <div>
                  <div style={{ fontSize:10, color:"var(--muted)", letterSpacing:".07em", marginBottom:6, textTransform:"uppercase" }}>{k.label}</div>
                  <div className="num-display" style={{ fontSize:24, fontWeight:700, color:k.color, lineHeight:1 }}>{k.value}</div>
                  <div style={{ fontSize:10, color:k.color, marginTop:5, fontWeight:600 }}>{k.delta}</div>
                </div>
                <div style={{ width:36, height:36, borderRadius:10, background:k.color+"14", display:"flex", alignItems:"center", justifyContent:"center", fontSize:17 }}>{k.icon}</div>
              </div>
            </div>
          ); })}
        </div>

        <div className="search-layout" style={{ gap:18, alignItems:"start" }}>
          {/* Queue */}
          <div className="card-glass animate-fadeUp delay-200" style={{ padding:"20px" }}>
            <h3 style={{ fontSize:14, fontWeight:700, color:"var(--navy)", marginBottom:14 }}>⚡ 要対応キュー</h3>
            {queue.map(function(q,i) { return (
              <div key={i} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"11px 14px", borderRadius:9, background:q.bg, marginBottom:8, cursor:"pointer", border:`1px solid ${q.color}20` }}
                onClick={function() { return navigate(q.target); }}>
                <div style={{ display:"flex", alignItems:"center", gap:9 }}>
                  <span style={{ fontSize:18 }}>{q.icon}</span>
                  <span style={{ fontSize:13, fontWeight:600, color:"var(--navy)" }}>{q.type}</span>
                </div>
                <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <span style={{ fontSize:22, fontWeight:800, color:q.color, fontFamily:"Cormorant Garamond,serif" }}>{q.count}</span>
                  <span style={{ fontSize:11, color:q.color, fontWeight:600 }}>件</span>
                  <span style={{ fontSize:12, color:"var(--muted)" }}>→</span>
                </div>
              </div>
            ); })}
          </div>

          {/* Recent deals */}
          <div className="card-glass animate-fadeUp delay-300" style={{ padding:"20px" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
              <h3 style={{ fontSize:14, fontWeight:700, color:"var(--navy)" }}>最近の取引</h3>
              <span style={{ fontSize:12, color:"var(--gold)", cursor:"pointer", fontWeight:600 }} onClick={function() { return navigate("admin-deals"); }}>すべて見る →</span>
            </div>
            <div style={{ borderRadius:10, overflow:"auto", WebkitOverflowScrolling:"touch", border:"1px solid var(--border)" }}>
              <table style={{ width:"100%", minWidth:800, borderCollapse:"collapse", fontSize:12 }}>
                <thead>
                  <tr style={{ background:"var(--cream)" }}>
                    {["取引ID","案件名","発注者","受注者","金額","ステータス"].map(function(h) { return (
                      <th key={h} style={{ padding:"9px 12px", textAlign:"left", fontSize:10, color:"var(--muted)", fontWeight:600, letterSpacing:".07em", textTransform:"uppercase", borderBottom:"1px solid var(--border)" }}>{h}</th>
                    ); })}
                  </tr>
                </thead>
                <tbody>
                  {ADMIN_DEALS.slice(0,5).map(function(d,i) { return (
                    <tr key={d.id} style={{ borderBottom:i<4?"1px solid var(--border)":"none", background:"#fff", cursor:"pointer" }} onClick={function() { return navigate("admin-deals"); }}>
                      <td style={{ padding:"10px 12px", color:"var(--muted)", fontWeight:600 }}>#{d.id}</td>
                      <td style={{ padding:"10px 12px", color:"var(--text)", maxWidth:180, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{d.campaign}</td>
                      <td style={{ padding:"10px 12px", color:"var(--muted)" }}>{d.buyer}</td>
                      <td style={{ padding:"10px 12px", color:"var(--muted)" }}>{d.seller}</td>
                      <td style={{ padding:"10px 12px", fontWeight:700, color:"var(--navy)" }}>¥{d.amount.toLocaleString()}</td>
                      <td style={{ padding:"10px 12px" }}>
                        <span className="badge-status" style={{ background:d.statusColor+"18", color:d.statusColor, border:`1px solid ${d.statusColor}30`, fontSize:10 }}>{d.status}</span>
                      </td>
                    </tr>
                  ); })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
};

// ═══════════════════════════════════════════════════════════

// PAGE: Admin Users
// ═══════════════════════════════════════════════════════════
function AdminUsersPage({ navigate, role, setRole, refSellers, setRefSellers, refSettings, setRefSettings, addAuditLog }) {
  const safeRefSellers_u = refSellers || [];
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("すべて");
  const [statusFilter, setStatusFilter] = useState("すべて");
  const [visFilter, setVisFilter] = useState("すべて");
  const [detailUser, setDetailUser] = useState(null);
  const [editFee, setEditFee] = useState(null);
  const [feeInput, setFeeInput] = useState("");
  const [editScore, setEditScore] = useState(null);
  const [scoreInput, setScoreInput] = useState("");
  const [users, setUsers] = useState(ADMIN_USERS);
  const [toast, setToast] = useState("");
  const isMock = !isSupabaseConfigured();
  function showToast(msg) { setToast(msg); setTimeout(function() { return setToast(""); },2500); };
  // Load users from Supabase
  React.useEffect(function() {
    if (isMock) return;
    (async function() {
      try {
        const { data, error } = await supabase.from("profiles").select("*").order("created_at", { ascending: false });
        if (error) throw error;
        if (data && data.length) {
          setUsers(data.map(function(u) {
            return { id: u.id, name: u.display_name, email: u.email, type: u.role === "buyer" || u.role === "both" ? "発注者" : "受注者",
              joinDate: new Date(u.created_at).toLocaleDateString("ja-JP"), status: u.status === "active" ? "アクティブ" : "一時停止",
              kyc: u.kyc_status === "verified" ? "済" : "未", phone: u.phone || "", bank: "", reports: 0,
              fee: 0.20, adminScore: u.admin_score, visibility: u.visibility || "public",
              goodBadge: u.good_badge, vipBadge: u.vip_badge, hiddenVipBadge: u.hidden_vip_badge };
          }));
        }
      } catch (e) { console.error("Admin users load error:", e); }
    })();
  }, []);
  // REF-001 紹介者設定モーダル state
  const [referrerModal, setReferrerModal] = useState(null); // { userId, talentId }
  const [referrerInput, setReferrerInput] = useState("");

  const referrerPreview = referrerInput ? safeRefSellers_u.find(function(s) { return s.id === referrerInput; }) : null;
  function saveReferrer() {
    const target = safeRefSellers_u.find(function(s) { return s.id === referrerModal.talentId; });
    if (!target) return;
    const prev = safeRefSellers_u.find(function(s) { return s.id === target.referrerTalentId; });
    if (referrerInput && (referrerInput === referrerModal.talentId)) {
      showToast("❌ 自分自身は紹介者に設定できません"); return;
    }
    if (referrerInput && !safeRefSellers_u.find(function(s) { return s.id === referrerInput; })) {
      showToast("❌ 存在しないタレントIDです"); return;
    }
    setRefSellers(function(s) { return s.map(function(x) { return x.id === referrerModal.talentId ? { ...x, referrerTalentId: referrerInput || null } : x; }); });
    if (referrerInput) {
      const ref = safeRefSellers_u.find(function(s) { return s.id === referrerInput; });
      addAuditLog && addAuditLog({ type:"紹介者設定", target:`${target.displayName} (${target.id})`, detail:`紹介者を ${(ref ? ref.displayName : "?")}(${referrerInput}) に設定（SET_REFERRER）` });
      showToast(`✅ 紹介者を ${ref ? ref.displayName : "?"} に設定しました`);
    } else {
      addAuditLog && addAuditLog({ type:"紹介者解除", target:`${target.displayName} (${target.id})`, detail:`紹介者設定を解除（UNSET_REFERRER）` });
      showToast(`🔓 紹介者設定を解除しました`);
    }
    setReferrerModal(null);
    setReferrerInput("");
  };

  const filtered = users.filter(function(u) {
    if (search && !u.name.includes(search) && !u.email.includes(search)) return false;
    if (typeFilter!=="すべて" && u.type!==typeFilter) return false;
    if (statusFilter!=="すべて" && u.status!==statusFilter) return false;
    if (visFilter!=="すべて" && u.type==="受注者" && u.visibility!==visFilter) return false;
    return true;
  });

  async function toggleStatus(id) {
    const u = users.find(function(u) { return u.id===id; });
    const nextStatus = u.status==="一時停止" ? "アクティブ" : "一時停止";
    if (!isMock) {
      try {
        await supabase.from("profiles").update({ status: nextStatus === "アクティブ" ? "active" : "suspended" }).eq("id", id);
        await supabase.from("audit_logs").insert({ actor_role: role, operation_type: nextStatus==="一時停止"?"user_suspend":"user_reactivate", target_type:"user", target_id:id, detail:{ status: nextStatus } });
      } catch(e) { showToast("❌ 更新に失敗しました"); return; }
    }
    setUsers(function(prev) { return prev.map(function(u) { return u.id===id ? {...u, status:nextStatus} : u; }); });
    addAuditLog({ type:nextStatus==="一時停止"?"ユーザー停止":"ユーザー再開", target:`${u.name} (${u.id})`, detail:`ステータスを「${nextStatus}」に変更` });
    showToast(u.status==="一時停止" ? `✅ ${u.name} を再開しました` : `🚫 ${u.name} を一時停止しました`);
  };
  async function saveFee(id) {
    const u = users.find(function(u) { return u.id===id; });
    const oldFee = u ? u.fee : "?";
    if (!isMock) {
      try { await supabase.from("profiles").update({ fee: Number(feeInput) }).eq("id", id); } catch(e) { showToast("❌ 更新に失敗"); return; }
    }
    setUsers(function(prev) { return prev.map(function(u) { return u.id===id ? {...u, fee:Number(feeInput)} : u; }); });
    setEditFee(null);
    addAuditLog({ type:"手数料変更", target:`${u ? u.name : "?"} (${id})`, detail:`手数料率を ${oldFee}% → ${feeInput}% に変更` });
    showToast(`💰 手数料を ${feeInput}% に変更しました`);
  };
  async function saveScore(id) {
    const u = users.find(function(u) { return u.id===id; });
    const oldScore = u ? u.adminScore : "?";
    if (!isMock) {
      try { await supabase.from("profiles").update({ admin_score: Number(scoreInput) }).eq("id", id); } catch(e) { showToast("❌ 更新に失敗"); return; }
    }
    setUsers(function(prev) { return prev.map(function(u) { return u.id===id ? {...u, adminScore:Number(scoreInput)} : u; }); });
    setEditScore(null);
    addAuditLog({ type:"運営評価変更", target:`${u ? u.name : "?"} (${id})`, detail:`運営評価を ${oldScore} → ${scoreInput} に変更` });
    showToast(`📈 運営評価を ${scoreInput} に変更しました`);
  };
  function toggleGoodBadge(id) {
    setUsers(function(prev) { return prev.map(function(u) { return u.id===id ? {...u, goodBadge:!u.goodBadge} : u; }); });
    const u = users.find(function(u) { return u.id===id; });
    const next = !u.goodBadge;
    addAuditLog({ type:"バッジ変更", target:u.name, detail:`優良バッジを${next?"付与":"解除"}` });
    showToast(next ? `🏅 ${u.name} に優良バッジを付与しました` : `🔓 ${u.name} の優良バッジを解除しました`);
  };
  function toggleVipBadge(id) {
    setUsers(function(prev) { return prev.map(function(u) { return u.id===id ? {...u, vipBadge:!u.vipBadge} : u; }); });
    const u = users.find(function(u) { return u.id===id; });
    const next = !u.vipBadge;
    addAuditLog({ type:"バッジ変更", target:u.name, detail:`VIPバッジを${next?"付与":"解除"}` });
    showToast(next ? `✦ ${u.name} にVIPバッジを付与しました` : `🔓 ${u.name} のVIPバッジを解除しました`);
  };
  function toggleHiddenVipBadge(id) {
    setUsers(function(prev) { return prev.map(function(u) { return u.id===id ? {...u, hiddenVipBadge:!u.hiddenVipBadge} : u; }); });
    const u = users.find(function(u) { return u.id===id; });
    const next = !u.hiddenVipBadge;
    addAuditLog({ type:"バッジ変更", target:u.name, detail:`隠れVIPバッジを${next?"付与（発注者非表示）":"解除"}` });
    showToast(next ? `🔮 ${u.name} に隠れVIPバッジを付与しました（発注者非表示）` : `🔓 ${u.name} の隠れVIPバッジを解除しました`);
  };

  const MASK = "****";
  const canSeePrivate = role==="Owner";
  const VIS_OPTIONS = ["すべて","公開","限定公開","シークレット","非表示"];
  const VIS_COLOR = { "公開":"#10b981","限定公開":"#3b82f6","シークレット":"#7c3aed","非表示":"#ef4444" };

  return (
    <AdminShell navigate={navigate} activePage="admin-users" role={role} setRole={setRole}>
      {toast && <Toast msg={toast} />}
      {/* REF-001 紹介者設定モーダル */}
      {referrerModal && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.5)", zIndex:400, display:"flex", alignItems:"center", justifyContent:"center" }} onClick={function() { setReferrerModal(null); setReferrerInput(""); }}>
          <div className="card-glass animate-fadeUp" style={{ padding:"28px 32px", maxWidth:420, width:"100%" }} onClick={function(e) { return e.stopPropagation(); }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
              <h3 className="font-serif" style={{ fontSize:18, fontWeight:600, color:"var(--navy)" }}>🤝 紹介者を設定</h3>
              <span style={{ fontSize:10, color:"var(--muted)", background:"rgba(201,168,76,.1)", padding:"3px 8px", borderRadius:20, border:"1px solid rgba(201,168,76,.3)" }}>Phase2機能</span>
            </div>
            <div style={{ background:"var(--cream)", borderRadius:8, padding:"10px 14px", marginBottom:16, fontSize:12, color:"var(--muted)", lineHeight:1.7 }}>
              対象タレント：<strong style={{ color:"var(--navy)" }}>{(safeRefSellers_u.find(function(s) { return s.id === (referrerModal ? referrerModal.talentId : null); }) || {displayName:"—"}).displayName}（{referrerModal ? referrerModal.talentId : ""}）</strong>
            </div>
            <div style={{ marginBottom:14 }}>
              <label style={{ fontSize:11, color:"var(--muted)", display:"block", marginBottom:5, fontWeight:600 }}>紹介者タレントID</label>
              <input value={referrerInput} onChange={function(e) { return setReferrerInput(e.target.value); }}
                placeholder="例：T001"
                style={{ width:"100%", padding:"9px 12px", border:"1.5px solid var(--border)", borderRadius:7, fontSize:13, boxSizing:"border-box", fontFamily:"'Noto Sans JP',sans-serif", outline:"none" }} />
              {referrerInput && (
                <div style={{ marginTop:7, fontSize:12, padding:"6px 10px", borderRadius:6, background: referrerPreview ? "rgba(16,185,129,.08)" : "rgba(239,68,68,.08)", border:`1px solid ${referrerPreview ? "#10b98130" : "#ef444430"}`, color: referrerPreview ? "#10b981" : "#ef4444", fontWeight:600 }}>
                  {referrerPreview ? `✅ ${referrerPreview.displayName}（${referrerPreview.id}）` : referrerInput === (referrerModal ? referrerModal.talentId : null) ? "❌ 自分自身は設定できません" : "❌ 該当するタレントIDが見つかりません"}
                </div>
              )}
            </div>
            <div style={{ background:"var(--cream)", borderRadius:8, padding:"10px 14px", marginBottom:18, fontSize:11, color:"var(--muted)", lineHeight:1.8 }}>
              <div style={{ fontWeight:700, color:"var(--navy)", marginBottom:4 }}>現在の紹介者設定</div>
              {(safeRefSellers_u.find(function(s) { return s.id === (referrerModal ? referrerModal.talentId : null); }) || {}).referrerTalentId
                ? (function() { const ref = safeRefSellers_u.find(function(s) { return s.id === (safeRefSellers_u.find(function(x) { return x.id === (referrerModal ? referrerModal.talentId : null); }) || {}).referrerTalentId; }); return `${ref ? ref.displayName : "?"}（${ref ? ref.id : "?"}）`; })()
                : "未設定"}
            </div>
            <div style={{ display:"flex", gap:9, justifyContent:"flex-end", flexWrap:"wrap" }}>
              <button className="btn-ghost" style={{ padding:"9px 16px", borderRadius:7, fontSize:12 }}
                onClick={function() { 
                  const target = safeRefSellers_u.find(function(s) { return s.id === (referrerModal ? referrerModal.talentId : null); });
                  if (!target) return;
                  setRefSellers(function(s) { return s.map(function(x) { return x.id === referrerModal.talentId ? { ...x, referrerTalentId: null } : x; }); });
                  addAuditLog && addAuditLog({ type:"紹介者解除", target:`${target.displayName} (${target.id})`, detail:"紹介者設定を解除（UNSET_REFERRER）" });
                  showToast("🔓 紹介者設定を解除しました");
                  setReferrerModal(null); setReferrerInput("");
                }}>
                🔓 紹介者を解除
              </button>
              <button className="btn-ghost" style={{ padding:"9px 16px", borderRadius:7, fontSize:12 }} onClick={function() { setReferrerModal(null); setReferrerInput(""); }}>キャンセル</button>
              <button onClick={saveReferrer}
                disabled={!referrerInput || referrerInput === (referrerModal ? referrerModal.talentId : null) || !referrerPreview}
                style={{ padding:"9px 18px", borderRadius:7, fontSize:12, cursor: (!referrerInput || !referrerPreview) ? "not-allowed" : "pointer", opacity: (!referrerInput || !referrerPreview) ? 0.5 : 1, background:"linear-gradient(135deg,#c9a84c,#e4c46a)", color:"var(--navy-dark)", border:"none", fontWeight:700, fontFamily:"'Noto Sans JP',sans-serif" }}>
                保存する
              </button>
            </div>
          </div>
        </div>
      )}
      {detailUser && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.5)", zIndex:300, display:"flex", alignItems:"center", justifyContent:"center" }} onClick={function() { return setDetailUser(null); }}>
          <div className="card-glass animate-fadeUp" style={{ padding:"30px 34px", maxWidth:520, width:"100%" }} onClick={function(e) { return e.stopPropagation(); }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:18 }}>
              <div>
                <h3 className="font-serif" style={{ fontSize:20, fontWeight:600, color:"var(--navy)" }}>{detailUser.name}</h3>
                <div style={{ fontSize:12, color:"var(--muted)", marginTop:2 }}>{detailUser.email} · {detailUser.type}</div>
              </div>
              <span className="badge-status" style={{ background:detailUser.status==="アクティブ"?"rgba(16,185,129,.1)":"rgba(239,68,68,.1)", color:detailUser.status==="アクティブ"?"#10b981":"#ef4444", border:`1px solid ${detailUser.status==="アクティブ"?"#10b98140":"#ef444440"}` }}>{detailUser.status}</span>
            </div>
            <div className="gold-divider" style={{ marginBottom:18 }} />
            {!canSeePrivate && (
              <div style={{ background:"rgba(124,58,237,.07)", border:"1px solid rgba(124,58,237,.2)", borderRadius:8, padding:"9px 14px", marginBottom:16, fontSize:11, color:"#7c3aed" }}>
                🔒 Owner権限のみ機微情報を閲覧できます。現在の権限（{role}）ではマスクされています。
              </div>
            )}
            {(detailUser.type === "受注者" ? [
              { label:"ユーザーID",   value:detailUser.id,                    priv:false },
              { label:"KYC状態",      value:detailUser.kyc,                   priv:false },
              { label:"登録日",       value:detailUser.joinDate,              priv:false },
              { label:"手数料率",     value:`${detailUser.fee}%`,             priv:false },
              { label:"運営評価",     value:`${detailUser.adminScore}/100`,   priv:false },
              { label:"公開設定",     value:detailUser.visibility,            priv:false },
              { label:"タレントバッジ",value:detailUser.talentBadge||"—",    priv:false },
              { label:"隠れVIPバッジ", value:detailUser.hiddenVipBadge?"🔮 付与中（受注者のみ表示）":"—", priv:false },
              { label:"通報件数",     value:`${detailUser.reports}件`,        priv:false },
              { label:"電話番号",     value:detailUser.phone,                 priv:true  },
              { label:"銀行口座",     value:detailUser.bank,                  priv:true  },
            ] : [
              { label:"ユーザーID",       value:detailUser.id,               priv:false },
              { label:"プラン",           value:detailUser.plan||"—",        priv:false },
              { label:"合計決済金額",     value:detailUser.totalPayment ? `¥${detailUser.totalPayment.toLocaleString()}` : "—", priv:false },
              { label:"当月決済金額",     value:detailUser.monthPayment ? `¥${detailUser.monthPayment.toLocaleString()}` : "—", priv:false },
              { label:"KYC状態",          value:detailUser.kyc,              priv:false },
              { label:"登録日",           value:detailUser.joinDate,         priv:false },
              { label:"通報件数",         value:`${detailUser.reports}件`,   priv:false },
              { label:"電話番号",         value:detailUser.phone,            priv:true  },
            ]).map(function(item) { return (
              <div key={item.label} style={{ display:"flex", justifyContent:"space-between", padding:"9px 0", borderBottom:"1px solid var(--border)" }}>
                <span style={{ fontSize:12, color:"var(--muted)", fontWeight:600 }}>{item.label}</span>
                <span style={{ fontSize:12, color: item.priv&&!canSeePrivate ? "#9ca3af" : "var(--navy)", fontWeight:500, display:"flex", alignItems:"center", gap:5 }}>
                  {item.priv && !canSeePrivate ? <React.Fragment><span style={{ fontSize:10 }}>🔒</span> {MASK}</React.Fragment> : item.value}
                </span>
              </div>
            ); })}
            <div style={{ display:"flex", gap:9, marginTop:18, justifyContent:"flex-end" }}>
              <button className="btn-ghost" style={{ padding:"8px 16px", borderRadius:7, fontSize:12 }} onClick={function() { return setDetailUser(null); }}>閉じる</button>
              {role!=="Engineer" && (
                <button style={{ padding:"8px 16px", borderRadius:7, fontSize:12, cursor:"pointer", fontWeight:600, background:detailUser.status==="一時停止"?"rgba(16,185,129,.1)":"rgba(239,68,68,.1)", color:detailUser.status==="一時停止"?"#10b981":"#ef4444", border:`1px solid ${detailUser.status==="一時停止"?"#10b98140":"#ef444440"}`, fontFamily:"'Noto Sans JP',sans-serif" }}
                  onClick={function() {toggleStatus(detailUser.id);setDetailUser(null);}}>
                  {detailUser.status==="一時停止" ? "アカウントを再開" : "一時停止にする"}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="page-inner" style={{ padding:"24px 30px", maxWidth:1400 }}>
        <div style={{ marginBottom:20 }}>
          <h1 className="font-serif" style={{ fontSize:25, fontWeight:600, color:"var(--navy)" }}>ユーザー管理</h1>
        </div>
        {/* Filters */}
        <div style={{ display:"flex", gap:10, marginBottom:18, flexWrap:"wrap" }}>
          <input className="input-field" style={{ maxWidth:260 }} placeholder="名前・メールアドレスで検索" value={search} onChange={function(e) { return setSearch(e.target.value); }} />
          <select className="input-field" style={{ width:"auto" }} value={typeFilter} onChange={function(e) { return setTypeFilter(e.target.value); }}>
            <option>すべて</option><option>発注者</option><option>受注者</option>
          </select>
          <select className="input-field" style={{ width:"auto" }} value={statusFilter} onChange={function(e) { return setStatusFilter(e.target.value); }}>
            <option>すべて</option><option>アクティブ</option><option>一時停止</option>
          </select>
          <select className="input-field" style={{ width:"auto" }} value={visFilter} onChange={function(e) { return setVisFilter(e.target.value); }}>
            {VIS_OPTIONS.map(function(v) { return <option key={v}>{v}</option>; })}
          </select>
          <div style={{ marginLeft:"auto", fontSize:12, color:"var(--muted)", display:"flex", alignItems:"center" }}>{filtered.length} 件</div>
        </div>

        <div style={{ borderRadius:12, overflow:"auto", WebkitOverflowScrolling:"touch", border:"1px solid var(--border)", background:"#fff" }}>
          <table style={{ width:"100%", minWidth:960, borderCollapse:"collapse", fontSize:12 }}>
            <thead>
              <tr style={{ background:"var(--cream)" }}>
                {["ユーザーID","名前","種別","登録日","ステータス","公開設定","KYC","手数料","運営評価","優良","VIP","隠れVIP","紹介者","操作"].map(function(h) { return (
                  <th key={h} style={{ padding:"10px 12px", textAlign:"left", fontSize:10, color:"var(--muted)", fontWeight:600, letterSpacing:".07em", textTransform:"uppercase", borderBottom:"1px solid var(--border)", whiteSpace:"nowrap" }}>{h}</th>
                ); })}
              </tr>
            </thead>
            <tbody>
              {filtered.map(function(u,i) { return (
                <tr key={u.id} style={{ borderBottom:i<filtered.length-1?"1px solid var(--border)":"none", background:u.status==="一時停止"?"rgba(239,68,68,.02)":"#fff" }}>
                  <td style={{ padding:"10px 12px", color:"var(--muted)", fontWeight:600, fontSize:11 }}>{u.id}</td>
                  <td style={{ padding:"10px 12px" }}>
                    <div style={{ fontWeight:600, color:"var(--navy)" }}>{u.name}</div>
                    <div style={{ fontSize:11, color:"var(--muted)" }}>{u.email}</div>
                  </td>
                  <td style={{ padding:"10px 12px" }}>
                    <span style={{ background:u.type==="受注者"?"rgba(13,27,75,.07)":"rgba(201,168,76,.12)", color:u.type==="受注者"?"var(--navy)":"#92711a", fontSize:11, padding:"3px 9px", borderRadius:20, fontWeight:600 }}>{u.type}</span>
                    {u.type==="発注者" && u.plan && (
                      <div style={{ fontSize:10, color:"var(--muted)", marginTop:2 }}>{u.plan}</div>
                    )}
                  </td>
                  <td style={{ padding:"10px 12px", color:"var(--muted)", fontSize:11 }}>{u.joinDate}</td>
                  <td style={{ padding:"10px 12px" }}>
                    <span className="badge-status" style={{ background:u.status==="アクティブ"?"rgba(16,185,129,.1)":"rgba(239,68,68,.1)", color:u.status==="アクティブ"?"#10b981":"#ef4444", border:`1px solid ${u.status==="アクティブ"?"#10b98130":"#ef444430"}`, fontSize:11 }}>{u.status}</span>
                  </td>
                  <td style={{ padding:"10px 12px" }}>
                    {u.type==="受注者" ? (
                      <span style={{ fontSize:11, fontWeight:600, color:VIS_COLOR[u.visibility]||"var(--muted)" }}>{u.visibility}</span>
                    ) : (
                      <span style={{ color:"var(--muted)", fontSize:11 }}>—</span>
                    )}
                  </td>
                  <td style={{ padding:"10px 12px" }}>
                    <span style={{ fontSize:11, fontWeight:600, color:u.kyc==="完了"?"#10b981":u.kyc==="申請中"||u.kyc==="審査中"?"#f59e0b":"var(--muted)" }}>{u.kyc}</span>
                  </td>
                  <td style={{ padding:"10px 12px" }}>
                    {u.type==="受注者" ? (
                      editFee===u.id ? (
                        <div style={{ display:"flex", gap:4, alignItems:"center" }}>
                          <input type="number" min={0} value={feeInput} onChange={function(e) { return setFeeInput(e.target.value); }}
                            style={{ width:44, padding:"3px 6px", borderRadius:5, border:"1.5px solid var(--gold)", fontSize:11, textAlign:"center", outline:"none", fontFamily:"inherit" }} />
                          <span style={{ fontSize:10 }}>%</span>
                          <button onClick={function() { return saveFee(u.id); }} style={{ padding:"3px 8px", borderRadius:5, fontSize:10, cursor:"pointer", fontWeight:700, background:"var(--navy)", color:"#fff", border:"none", fontFamily:"inherit" }}>✓</button>
                          <button onClick={function() { return setEditFee(null); }} style={{ padding:"3px 6px", borderRadius:5, fontSize:10, cursor:"pointer", background:"transparent", color:"var(--muted)", border:"1px solid var(--border)", fontFamily:"inherit" }}>✕</button>
                        </div>
                      ) : (
                        <div style={{ display:"flex", alignItems:"center", gap:5 }}>
                          <span style={{ fontSize:12, fontWeight:700, color:"var(--navy)" }}>{u.fee}%</span>
                          {role!=="Engineer" && (
                            <button onClick={function() {setEditFee(u.id);setFeeInput(u.fee);}} style={{ padding:"2px 6px", borderRadius:4, fontSize:9, cursor:"pointer", color:"var(--muted)", border:"1px solid var(--border)", background:"transparent", fontFamily:"inherit" }}>編集</button>
                          )}
                        </div>
                      )
                    ) : <span style={{ color:"var(--muted)", fontSize:11 }}>—</span>}
                  </td>
                  <td style={{ padding:"10px 12px" }}>
                    {u.type==="受注者" ? (
                      editScore===u.id ? (
                        <div style={{ display:"flex", gap:4, alignItems:"center" }}>
                          <input type="number" min={0} max={100} value={scoreInput} onChange={function(e) { return setScoreInput(e.target.value); }}
                            style={{ width:44, padding:"3px 6px", borderRadius:5, border:"1.5px solid var(--gold)", fontSize:11, textAlign:"center", outline:"none", fontFamily:"inherit" }} />
                          <button onClick={function() { return saveScore(u.id); }} style={{ padding:"3px 8px", borderRadius:5, fontSize:10, cursor:"pointer", fontWeight:700, background:"var(--navy)", color:"#fff", border:"none", fontFamily:"inherit" }}>✓</button>
                          <button onClick={function() { return setEditScore(null); }} style={{ padding:"3px 6px", borderRadius:5, fontSize:10, cursor:"pointer", background:"transparent", color:"var(--muted)", border:"1px solid var(--border)", fontFamily:"inherit" }}>✕</button>
                        </div>
                      ) : (
                        <div style={{ display:"flex", alignItems:"center", gap:5 }}>
                          <div style={{ flex:1, height:5, background:"#f0ece0", borderRadius:3, width:40 }}>
                            <div style={{ width:`${u.adminScore}%`, height:"100%", background:`hsl(${u.adminScore*1.2},65%,48%)`, borderRadius:3 }} />
                          </div>
                          <span style={{ fontSize:11, fontWeight:700, color:"var(--navy)" }}>{u.adminScore}</span>
                          {role!=="Engineer" && (
                            <button onClick={function() {setEditScore(u.id);setScoreInput(u.adminScore);}} style={{ padding:"2px 6px", borderRadius:4, fontSize:9, cursor:"pointer", color:"var(--muted)", border:"1px solid var(--border)", background:"transparent", fontFamily:"inherit" }}>編集</button>
                          )}
                        </div>
                      )
                    ) : <span style={{ color:"var(--muted)", fontSize:11 }}>—</span>}
                  </td>
                  {/* 優良バッジ */}
                  <td style={{ padding:"10px 12px" }}>
                    {u.type==="受注者" ? (
                      <button onClick={function() { return role!=="Engineer"&&toggleGoodBadge(u.id); }}
                        title="優良バッジ：発注者から見えます"
                        style={{ padding:"3px 9px", borderRadius:8, fontSize:10, cursor:role!=="Engineer"?"pointer":"default", fontWeight:600, fontFamily:"inherit",
                          background:u.goodBadge?"rgba(16,185,129,.12)":"rgba(107,114,128,.07)",
                          color:u.goodBadge?"#059669":"var(--muted)",
                          border:`1px solid ${u.goodBadge?"rgba(16,185,129,.4)":"var(--border)"}` }}>
                        {u.goodBadge ? "🏅 付与" : "—"}
                      </button>
                    ) : <span style={{ color:"var(--muted)", fontSize:11 }}>—</span>}
                  </td>
                  {/* VIPバッジ */}
                  <td style={{ padding:"10px 12px" }}>
                    {u.type==="受注者" ? (
                      <button onClick={function() { return role!=="Engineer"&&toggleVipBadge(u.id); }}
                        title="VIPバッジ：発注者から見えます"
                        style={{ padding:"3px 9px", borderRadius:8, fontSize:10, cursor:role!=="Engineer"?"pointer":"default", fontWeight:600, fontFamily:"inherit",
                          background:u.vipBadge?"rgba(201,168,76,.15)":"rgba(107,114,128,.07)",
                          color:u.vipBadge?"var(--gold)":"var(--muted)",
                          border:`1px solid ${u.vipBadge?"rgba(201,168,76,.4)":"var(--border)"}` }}>
                        {u.vipBadge ? "✦ 付与" : "—"}
                      </button>
                    ) : <span style={{ color:"var(--muted)", fontSize:11 }}>—</span>}
                  </td>
                  {/* 隠れVIPバッジ — 受注者本人のみ見える、発注者非表示 */}
                  <td style={{ padding:"10px 12px" }}>
                    {u.type==="受注者" ? (
                      <button onClick={function() { return role!=="Engineer"&&toggleHiddenVipBadge(u.id); }}
                        title="隠れVIPバッジ：受注者本人には見えるが発注者側には表示されません"
                        style={{ padding:"3px 9px", borderRadius:8, fontSize:10, cursor:role!=="Engineer"?"pointer":"default", fontWeight:600, fontFamily:"inherit",
                          background:u.hiddenVipBadge?"rgba(124,58,237,.12)":"rgba(107,114,128,.07)",
                          color:u.hiddenVipBadge?"#7c3aed":"var(--muted)",
                          border:`1px solid ${u.hiddenVipBadge?"rgba(124,58,237,.35)":"var(--border)"}` }}>
                        {u.hiddenVipBadge ? "🔮 付与" : "—"}
                      </button>
                    ) : <span style={{ color:"var(--muted)", fontSize:11 }}>—</span>}
                  </td>
                  {/* REF-001 紹介者列 */}
                  <td style={{ padding:"10px 12px" }}>
                    {u.type==="受注者" ? (function() {
                      const talentEntry = safeRefSellers_u.find(function(s) { return s.adminUserId === u.id; });
                      const referrerEntry = (talentEntry && talentEntry.referrerTalentId) ? safeRefSellers_u.find(function(s) { return s.id === talentEntry.referrerTalentId; }) : null;
                      return (
                        <div style={{ minWidth:120 }}>
                          {referrerEntry ? (
                            <div style={{ marginBottom:4 }}>
                              <span style={{ fontSize:10, color:"#10b981", fontWeight:700 }}>🤝 {referrerEntry.displayName}</span>
                              <span style={{ fontSize:9, color:"var(--muted)", display:"block" }}>({referrerEntry.id})</span>
                            </div>
                          ) : (
                            <span style={{ fontSize:10, color:"var(--muted)" }}>未設定</span>
                          )}
                          {role!=="Engineer" && talentEntry && (
                            <button style={{ padding:"3px 8px", borderRadius:5, fontSize:10, cursor:"pointer", fontWeight:600, background:"rgba(201,168,76,.1)", color:"#92711a", border:"1px solid rgba(201,168,76,.3)", fontFamily:"'Noto Sans JP',sans-serif", marginTop:3 }}
                              onClick={function() { setReferrerModal({ userId:u.id, talentId:talentEntry.id }); setReferrerInput(talentEntry.referrerTalentId || ""); }}>
                              🔗 設定
                            </button>
                          )}
                        </div>
                      );
                    })() : <span style={{ color:"var(--muted)", fontSize:11 }}>—</span>}
                  </td>
                  <td style={{ padding:"10px 12px" }}>
                    <div style={{ display:"flex", gap:5 }}>
                      <button className="btn-ghost" style={{ padding:"5px 10px", borderRadius:6, fontSize:11 }} onClick={function() { return setDetailUser(u); }}>詳細</button>
                      {role!=="Engineer" && (
                        <button style={{ padding:"5px 10px", borderRadius:6, fontSize:11, cursor:"pointer", fontWeight:600, background:u.status==="一時停止"?"rgba(16,185,129,.08)":"rgba(239,68,68,.08)", color:u.status==="一時停止"?"#10b981":"#ef4444", border:`1px solid ${u.status==="一時停止"?"#10b98130":"#ef444430"}`, fontFamily:"'Noto Sans JP',sans-serif" }}
                          onClick={function() { return toggleStatus(u.id); }}>{u.status==="一時停止"?"再開":"停止"}</button>
                      )}
                    </div>
                  </td>
                </tr>
              ); })}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}

// ═══════════════════════════════════════════════════════════

// PAGE: Admin Deals (REF-001対応)
// ═══════════════════════════════════════════════════════════
function AdminDealsPage({ navigate, role, setRole, addAuditLog, refSellers, refDeals, refLedger, refSettings, setRefSettings, applyReferralReward, reverseReferralReward }) {
  const safeRefSellers = refSellers || [];
  const safeRefDeals = refDeals || [];
  const safeRefLedger_d = refLedger || [];
  const safeRefSettings = refSettings || {};
  const isMock = !isSupabaseConfigured();
  const [deals, setDeals] = useState(ADMIN_DEALS);
  const [mediationDeal, setMediationDeal] = useState(null);
  const [mediationResult, setMediationResult] = useState(null);
  const [showRefDeals, setShowRefDeals] = useState(true);
  useEffect(() => {
    if (isMock) return;
    (async function() {
      var { data } = await supabase.from("deals").select("*, projects(title, platform), buyer:buyer_id(display_name), seller:seller_id(display_name)").order("created_at", { ascending: false });
      if (data && data.length > 0) {
        var statusMap = { pending:"進行中", in_progress:"進行中", delivered:"検収中", completed:"完了", cancelled:"キャンセル", reported:"通報あり" };
        var colorMap = { pending:"#f59e0b", in_progress:"#3b82f6", delivered:"#7c3aed", completed:"#10b981", cancelled:"#ef4444", reported:"#ef4444" };
        setDeals(data.map(function(d) {
          return {
            id: d.id, campaign: d.projects?.title || "", buyer: d.buyer?.display_name || "",
            seller: d.seller?.display_name || "", amount: d.amount || 0,
            escrow: d.escrow_status || "正常",
            status: statusMap[d.status] || d.status, statusColor: colorMap[d.status] || "#6b7280",
            mediation: d.status === "reported",
          };
        }));
      }
    })();
  }, []);
  const [feeRateInput, setFeeRateInput] = useState(String(Math.round((safeRefSettings.feeRate||0.30)*100)));
  const [shareRateInput, setShareRateInput] = useState(String(Math.round((safeRefSettings.referralShareRate||0.20)*100)));
  const [toast, setToast] = useState("");
  function showToast(msg) { setToast(msg); setTimeout(function() { return setToast(""); },2500); };

  function calcFee(amount) { return Math.max(Math.floor(amount * (safeRefSettings.feeRate||0.30)), 3000); }
  function calcReward(amount) { return Math.floor(calcFee(amount) * (safeRefSettings.referralShareRate||0.20)); }

  async function doMediation(action) {
    const label = { hold:"支払い保留", partial:"部分返金", reset:"差戻しリセット", cancel:"強制キャンセル" }[action];
    setDeals(function(prev) { return prev.map(function(d) { return d.id===mediationDeal.id ? {...d, status:"調停処理済", statusColor:"#6b7280", mediation:false} : d; }); });
    if (!isMock) {
      var newStatus = action === "cancel" ? "cancelled" : "mediated";
      await supabase.from("deals").update({ status: newStatus, escrow_status: action === "hold" ? "保留中" : undefined }).eq("id", mediationDeal.id);
      await supabase.from("audit_logs").insert({ action: "調停処理", target: "取引 " + mediationDeal.id, detail: label + "を実行" });
    }
    addAuditLog({ type:"調停処理", target:`取引 ${mediationDeal.id}`, detail:`${label}を実行` });
    setMediationResult(label);
    setTimeout(function() { return setMediationResult(null); },2000);
    setMediationDeal(null);
    showToast(`⚖️ ${label} を実行しました`);
  };
  function saveRateSettings() {
    const fr = Number(feeRateInput) / 100;
    const sr = Number(shareRateInput) / 100;
    if (isNaN(fr) || fr <= 0 || fr > 1 || isNaN(sr) || sr <= 0 || sr > 1) { showToast("❌ 正しい数値を入力してください（1〜100）"); return; }
    setRefSettings({ feeRate: fr, referralShareRate: sr });
    addAuditLog({ type:"料率変更", target:"紹介プログラム設定", detail:`手数料率 ${Math.round(fr*100)}%、紹介還元率 ${Math.round(sr*100)}% に変更` });
    showToast("✅ 料率設定を保存しました");
  };

  return (
    <AdminShell navigate={navigate} activePage="admin-deals" role={role} setRole={setRole}>
      {toast && <Toast msg={toast} />}
      {mediationDeal && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.5)", zIndex:300, display:"flex", alignItems:"center", justifyContent:"center" }} onClick={function() { return setMediationDeal(null); }}>
          <div className="card-glass animate-fadeUp" style={{ padding:"28px 32px", maxWidth:440, width:"100%" }} onClick={function(e) { return e.stopPropagation(); }}>
            <h3 className="font-serif" style={{ fontSize:19, fontWeight:600, color:"var(--navy)", marginBottom:8 }}>⚖️ 調停処理：取引 #{mediationDeal.id}</h3>
            <div style={{ background:"var(--cream)", borderRadius:8, padding:"10px 14px", marginBottom:18, fontSize:12, lineHeight:1.7, color:"var(--muted)" }}>
              案件：{mediationDeal.campaign}<br/>
              発注者：{mediationDeal.buyer} ／ 受注者：{mediationDeal.seller}<br/>
              金額：¥{mediationDeal.amount.toLocaleString()} / Escrow：<strong style={{color:"#ef4444"}}>{mediationDeal.escrow}</strong>
            </div>
            <div style={{ fontSize:12, color:"var(--navy)", fontWeight:700, marginBottom:10 }}>処理を選択してください：</div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:9 }}>
              {[
                { key:"hold",    label:"💳 支払い保留",  color:"#f59e0b", bg:"rgba(245,158,11,.08)" },
                { key:"partial", label:"💴 部分返金",    color:"#3b82f6", bg:"rgba(59,130,246,.08)" },
                { key:"reset",   label:"🔄 差戻しリセット", color:"#7c3aed", bg:"rgba(124,58,237,.08)" },
                { key:"cancel",  label:"🚫 強制キャンセル", color:"#ef4444", bg:"rgba(239,68,68,.08)" },
              ].map(function(btn) { return (
                <button key={btn.key} onClick={function() { return doMediation(btn.key); }} style={{ padding:"13px 8px", borderRadius:9, fontSize:12, cursor:"pointer", fontWeight:700, background:btn.bg, color:btn.color, border:`1.5px solid ${btn.color}30`, fontFamily:"'Noto Sans JP',sans-serif", transition:"all .2s" }}
                  onMouseOver={function(e) {e.currentTarget.style.background=btn.bg.replace(".08",".18");}}
                  onMouseOut={function(e) {e.currentTarget.style.background=btn.bg;}}
                >{btn.label}</button>
              ); })}
            </div>
            <button className="btn-ghost" style={{ width:"100%", padding:"9px", borderRadius:7, fontSize:12, marginTop:14 }} onClick={function() { return setMediationDeal(null); }}>キャンセル</button>
          </div>
        </div>
      )}

      <div className="page-inner" style={{ padding:"24px 30px", maxWidth:1400 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:16, flexWrap:"wrap", gap:12 }}>
          <h1 className="font-serif" style={{ fontSize:25, fontWeight:600, color:"var(--navy)" }}>案件・取引管理</h1>
          <div style={{ display:"flex", gap:8 }}>
            <button style={{ padding:"7px 14px", borderRadius:7, fontSize:11, cursor:"pointer", fontWeight:600, background:showRefDeals?"var(--navy)":"var(--cream)", color:showRefDeals?"#fff":"var(--navy)", border:"1.5px solid var(--navy)", fontFamily:"'Noto Sans JP',sans-serif" }}
              onClick={function() { return setShowRefDeals(function(v) { return !v; }); }}>
              {showRefDeals ? "🤝 紹介取引表示中" : "🤝 紹介取引を表示"}
            </button>
          </div>
        </div>

        {/* REF-001 料率設定パネル */}
        <div style={{ background:"linear-gradient(135deg,rgba(201,168,76,.06),rgba(255,255,255,1))", border:"1.5px solid rgba(201,168,76,.3)", borderRadius:12, padding:"16px 20px", marginBottom:18 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:12 }}>
            <span style={{ fontSize:13, fontWeight:700, color:"var(--navy)" }}>⚙️ 紹介プログラム 料率設定</span>
            <span style={{ fontSize:10, color:"var(--muted)", background:"rgba(201,168,76,.1)", padding:"2px 8px", borderRadius:20, border:"1px solid rgba(201,168,76,.3)" }}>Phase2機能（モック）</span>
          </div>
          <div style={{ display:"flex", gap:16, flexWrap:"wrap", alignItems:"flex-end" }}>
            <div>
              <label style={{ fontSize:11, color:"var(--muted)", display:"block", marginBottom:4, fontWeight:600 }}>運営手数料率（fee_rate）</label>
              <div style={{ display:"flex", alignItems:"center", gap:4 }}>
                <input type="number" min="1" max="100" value={feeRateInput} onChange={function(e) { return setFeeRateInput(e.target.value); }}
                  style={{ width:56, padding:"6px 10px", border:"1.5px solid var(--border)", borderRadius:7, fontSize:13, textAlign:"center", fontFamily:"'Noto Sans JP',sans-serif", outline:"none" }} />
                <span style={{ fontSize:13, color:"var(--muted)" }}>%</span>
              </div>
              <div style={{ fontSize:10, color:"var(--muted)", marginTop:3 }}>現在: {Math.round((safeRefSettings.feeRate||0.30)*100)}%</div>
            </div>
            <div>
              <label style={{ fontSize:11, color:"var(--muted)", display:"block", marginBottom:4, fontWeight:600 }}>紹介還元率（referral_share_rate）</label>
              <div style={{ display:"flex", alignItems:"center", gap:4 }}>
                <input type="number" min="1" max="100" value={shareRateInput} onChange={function(e) { return setShareRateInput(e.target.value); }}
                  style={{ width:56, padding:"6px 10px", border:"1.5px solid var(--border)", borderRadius:7, fontSize:13, textAlign:"center", fontFamily:"'Noto Sans JP',sans-serif", outline:"none" }} />
                <span style={{ fontSize:13, color:"var(--muted)" }}>%</span>
              </div>
              <div style={{ fontSize:10, color:"var(--muted)", marginTop:3 }}>現在: {Math.round((safeRefSettings.referralShareRate||0.20)*100)}%</div>
            </div>
            <button className="btn-gold" style={{ padding:"9px 18px", borderRadius:7, fontSize:12 }} onClick={saveRateSettings}>保存</button>
            <div style={{ fontSize:11, color:"var(--muted)", lineHeight:1.7 }}>
              計算式：<code style={{ background:"#f5f3ee", padding:"1px 5px", borderRadius:4, fontSize:10 }}>platform_fee = max(floor(金額 × {Math.round((safeRefSettings.feeRate||0.30)*100)}%), ¥3,000)</code><br/>
              <code style={{ background:"#f5f3ee", padding:"1px 5px", borderRadius:4, fontSize:10 }}>reward = floor(platform_fee × {Math.round((safeRefSettings.referralShareRate||0.20)*100)}%)</code>
            </div>
          </div>
        </div>

        <div style={{ display:"flex", gap:8, marginBottom:18, flexWrap:"wrap" }}>
          <div style={{ background:"rgba(239,68,68,.08)", border:"1px solid rgba(239,68,68,.2)", borderRadius:8, padding:"8px 16px", fontSize:12, fontWeight:600, color:"#ef4444" }}>
            🚨 通報あり：{deals.filter(function(d) { return d.status==="通報あり"; }).length}件
          </div>
          <div style={{ background:"rgba(245,158,11,.08)", border:"1px solid rgba(245,158,11,.2)", borderRadius:8, padding:"8px 16px", fontSize:12, fontWeight:600, color:"#f59e0b" }}>
            ⚖️ 調停中：{deals.filter(function(d) { return d.mediation; }).length}件
          </div>
          {safeRefDeals.filter(function(d) { return d.status==="in_progress"; }).length > 0 && (
            <div style={{ background:"rgba(201,168,76,.08)", border:"1px solid rgba(201,168,76,.2)", borderRadius:8, padding:"8px 16px", fontSize:12, fontWeight:600, color:"#92711a" }}>
              🤝 紹介取引 進行中：{safeRefDeals.filter(function(d) { return d.status==="in_progress"; }).length}件
            </div>
          )}
        </div>

        {/* 既存取引テーブル */}
        <div style={{ fontWeight:700, fontSize:13, color:"var(--navy)", marginBottom:10 }}>📋 取引一覧（既存）</div>
        <div style={{ borderRadius:12, overflow:"auto", border:"1px solid var(--border)", background:"#fff", marginBottom:24 }}>
          <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12, minWidth:900 }}>
            <thead>
              <tr style={{ background:"var(--cream)" }}>
                {["取引ID","案件名","発注者","受注者","金額","Escrow","ステータス","調停","操作"].map(function(h) { return (
                  <th key={h} style={{ padding:"10px 12px", textAlign:"left", fontSize:10, color:"var(--muted)", fontWeight:600, letterSpacing:".07em", textTransform:"uppercase", borderBottom:"1px solid var(--border)", whiteSpace:"nowrap" }}>{h}</th>
                ); })}
              </tr>
            </thead>
            <tbody>
              {deals.map(function(d,i) { return (
                <tr key={d.id} style={{ borderBottom:i<deals.length-1?"1px solid var(--border)":"none", background:d.mediation?"rgba(239,68,68,.015)":"#fff" }}>
                  <td style={{ padding:"10px 12px", color:"var(--muted)", fontWeight:600, fontSize:11 }}>#{d.id}</td>
                  <td style={{ padding:"10px 12px", color:"var(--text)", maxWidth:180, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{d.campaign}</td>
                  <td style={{ padding:"10px 12px", color:"var(--muted)" }}>{d.buyer}</td>
                  <td style={{ padding:"10px 12px", color:"var(--muted)" }}>{d.seller}</td>
                  <td style={{ padding:"10px 12px", fontWeight:700, color:"var(--navy)" }}>¥{d.amount.toLocaleString()}</td>
                  <td style={{ padding:"10px 12px" }}>
                    <span style={{ fontSize:11, fontWeight:600, color:d.escrow==="正常"?"#10b981":d.escrow==="保留中"?"#f59e0b":"var(--muted)" }}>{d.escrow}</span>
                  </td>
                  <td style={{ padding:"10px 12px" }}>
                    <span className="badge-status" style={{ background:d.statusColor+"18", color:d.statusColor, border:`1px solid ${d.statusColor}30`, fontSize:10 }}>{d.status}</span>
                  </td>
                  <td style={{ padding:"10px 12px" }}>
                    {d.mediation ? <span style={{ color:"#ef4444", fontSize:11, fontWeight:700 }}>⚠️ 要対応</span> : <span style={{ color:"var(--muted)", fontSize:11 }}>—</span>}
                  </td>
                  <td style={{ padding:"10px 12px" }}>
                    {(d.mediation || d.status==="通報あり") && role!=="Engineer" ? (
                      <button style={{ padding:"5px 10px", borderRadius:6, fontSize:11, cursor:"pointer", fontWeight:700, background:"rgba(239,68,68,.08)", color:"#ef4444", border:"1px solid rgba(239,68,68,.3)", fontFamily:"'Noto Sans JP',sans-serif" }}
                        onClick={function() { return setMediationDeal(d); }}>⚖️ 調停</button>
                    ) : (
                      <button className="btn-ghost" style={{ padding:"5px 10px", borderRadius:6, fontSize:11 }}>詳細</button>
                    )}
                  </td>
                </tr>
              ); })}
            </tbody>
          </table>
        </div>

        {/* REF-001 紹介プログラム取引テーブル */}
        {showRefDeals && (
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:12 }}>
              <div style={{ fontWeight:700, fontSize:13, color:"var(--navy)" }}>🤝 紹介プログラム取引一覧</div>
              <span style={{ fontSize:10, color:"var(--muted)", background:"rgba(201,168,76,.1)", padding:"2px 8px", borderRadius:20, border:"1px solid rgba(201,168,76,.3)" }}>Phase2機能（モック）</span>
            </div>
            <div style={{ borderRadius:12, overflow:"auto", border:"1.5px solid rgba(201,168,76,.3)", background:"#fff" }}>
              <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12, minWidth:1000 }}>
                <thead>
                  <tr style={{ background:"rgba(201,168,76,.06)" }}>
                    {["取引ID","案件名","発注者","受注者","受注者金額","運営手数料","紹介者","紹介報酬","紹介状態","ステータス","操作"].map(function(h) { return (
                      <th key={h} style={{ padding:"10px 12px", textAlign:"left", fontSize:10, color:"var(--muted)", fontWeight:600, letterSpacing:".07em", textTransform:"uppercase", borderBottom:"1px solid rgba(201,168,76,.2)", whiteSpace:"nowrap" }}>{h}</th>
                    ); })}
                  </tr>
                </thead>
                <tbody>
                  {safeRefDeals.map(function(d,i) {
                    const seller = safeRefSellers.find(function(s) { return s.id === d.sellerTalentId; });
                    const referrer = (seller && seller.referrerTalentId) ? safeRefSellers.find(function(s) { return s.id === seller.referrerTalentId; }) : null;
                    const platformFee = calcFee(d.sellerAmount);
                    const reward = referrer ? calcReward(d.sellerAmount) : 0;
                    const statusLabel = d.status === "in_progress" ? "進行中" : d.status === "completed" ? "完了" : "返金";
                    const statusColor = d.status === "in_progress" ? "#3b82f6" : d.status === "completed" ? "#10b981" : "#ef4444";
                    return (
                      <tr key={d.id} style={{ borderBottom:i<safeRefDeals.length-1?"1px solid var(--border)":"none", background:d.status==="refunded"?"rgba(239,68,68,.02)":d.status==="completed"?"rgba(16,185,129,.01)":"#fff" }}>
                        <td style={{ padding:"10px 12px", color:"var(--muted)", fontWeight:600, fontSize:11 }}>#{d.id}</td>
                        <td style={{ padding:"10px 12px", color:"var(--text)", maxWidth:150, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{d.campaign}</td>
                        <td style={{ padding:"10px 12px", color:"var(--muted)", fontSize:11 }}>{d.buyer}</td>
                        <td style={{ padding:"10px 12px" }}>
                          <div style={{ fontWeight:600, color:"var(--navy)", fontSize:12 }}>{d.sellerDisplayName}</div>
                          <div style={{ fontSize:10, color:"var(--muted)" }}>{d.sellerTalentId}</div>
                        </td>
                        <td style={{ padding:"10px 12px", fontWeight:700, color:"var(--navy)" }}>¥{d.sellerAmount.toLocaleString()}</td>
                        <td style={{ padding:"10px 12px" }}>
                          <span style={{ fontSize:12, fontWeight:700, color:"#7c3aed" }}>¥{platformFee.toLocaleString()}</span>
                          <span style={{ fontSize:9, color:"var(--muted)", display:"block" }}>{Math.round((safeRefSettings.feeRate||0.30)*100)}% of ¥{d.sellerAmount.toLocaleString()}</span>
                        </td>
                        <td style={{ padding:"10px 12px" }}>
                          {referrer ? (
                            <div>
                              <div style={{ fontWeight:600, color:"#10b981", fontSize:12 }}>🤝 {referrer.displayName}</div>
                              <div style={{ fontSize:10, color:"var(--muted)" }}>{referrer.id}</div>
                            </div>
                          ) : <span style={{ color:"var(--muted)", fontSize:11 }}>なし</span>}
                        </td>
                        <td style={{ padding:"10px 12px" }}>
                          {referrer ? (
                            <span style={{ fontSize:13, fontWeight:700, color:"#c9a84c" }}>¥{reward.toLocaleString()}</span>
                          ) : <span style={{ color:"var(--muted)", fontSize:11 }}>—</span>}
                        </td>
                        <td style={{ padding:"10px 12px" }}>
                          {referrer ? (
                            <span style={{ fontSize:10, fontWeight:600, padding:"3px 8px", borderRadius:20, background:d.referralRewardApplied?"rgba(16,185,129,.1)":"rgba(245,158,11,.1)", color:d.referralRewardApplied?"#10b981":"#f59e0b", border:`1px solid ${d.referralRewardApplied?"#10b98130":"#f59e0b30"}` }}>
                              {d.referralRewardApplied ? "✓ 付与済" : "未付与"}
                            </span>
                          ) : <span style={{ color:"var(--muted)", fontSize:11 }}>対象外</span>}
                        </td>
                        <td style={{ padding:"10px 12px" }}>
                          <span className="badge-status" style={{ background:statusColor+"18", color:statusColor, border:`1px solid ${statusColor}30`, fontSize:10 }}>{statusLabel}</span>
                        </td>
                        <td style={{ padding:"10px 12px" }}>
                          <div style={{ display:"flex", gap:5, flexWrap:"wrap" }}>
                            {d.status === "in_progress" && role!=="Engineer" && (
                              <button style={{ padding:"5px 10px", borderRadius:6, fontSize:11, cursor:"pointer", fontWeight:700, background:"rgba(16,185,129,.08)", color:"#10b981", border:"1px solid rgba(16,185,129,.3)", fontFamily:"'Noto Sans JP',sans-serif", whiteSpace:"nowrap" }}
                                onClick={function() { applyReferralReward(d.id); showToast(`✅ 取引 ${d.id} を完了にしました${referrer ? `（紹介報酬 ¥${reward.toLocaleString()} を付与）` : ""}`); }}>
                                ✓ 完了
                              </button>
                            )}
                            {d.status !== "refunded" && role!=="Engineer" && (
                              <button style={{ padding:"5px 10px", borderRadius:6, fontSize:11, cursor:"pointer", fontWeight:700, background:"rgba(239,68,68,.08)", color:"#ef4444", border:"1px solid rgba(239,68,68,.3)", fontFamily:"'Noto Sans JP',sans-serif", whiteSpace:"nowrap" }}
                                onClick={function() { reverseReferralReward(d.id); showToast(`🔄 取引 ${d.id} を返金処理しました${d.referralRewardApplied ? `（紹介報酬 ¥${reward.toLocaleString()} を取消）` : ""}`); }}>
                                ↩ 返金
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* 紹介報酬台帳 */}
            {safeRefLedger_d.length > 0 && (
              <div style={{ marginTop:20 }}>
                <div style={{ fontWeight:700, fontSize:13, color:"var(--navy)", marginBottom:10 }}>📒 紹介報酬台帳（referral ledger）</div>
                <div style={{ borderRadius:10, overflow:"auto", border:"1px solid var(--border)", background:"#fff" }}>
                  <table style={{ width:"100%", borderCollapse:"collapse", fontSize:11, minWidth:800 }}>
                    <thead>
                      <tr style={{ background:"var(--cream)" }}>
                        {["台帳ID","取引ID","紹介者","被紹介者","運営手数料","紹介報酬","ステータス","日時","備考"].map(function(h) { return (
                          <th key={h} style={{ padding:"8px 12px", textAlign:"left", fontSize:10, color:"var(--muted)", fontWeight:600, letterSpacing:".07em", borderBottom:"1px solid var(--border)", whiteSpace:"nowrap" }}>{h}</th>
                        ); })}
                      </tr>
                    </thead>
                    <tbody>
                      {safeRefLedger_d.map(function(l,i) { return (
                        <tr key={l.id} style={{ borderBottom:i<safeRefLedger_d.length-1?"1px solid var(--border)":"none", background:l.status==="reversed"?"rgba(239,68,68,.02)":"#fff" }}>
                          <td style={{ padding:"8px 12px", color:"var(--muted)", fontWeight:600 }}>{l.id}</td>
                          <td style={{ padding:"8px 12px", color:"var(--muted)" }}>{l.dealId}</td>
                          <td style={{ padding:"8px 12px" }}>
                            <div style={{ fontWeight:600, color:"#10b981" }}>{(safeRefSellers.find(function(s) { return s.id===l.referrerTalentId; }) || {displayName:l.referrerTalentId}).displayName}</div>
                          </td>
                          <td style={{ padding:"8px 12px" }}>
                            <div style={{ color:"var(--navy)" }}>{(safeRefSellers.find(function(s) { return s.id===l.referredTalentId; }) || {displayName:l.referredTalentId}).displayName}</div>
                          </td>
                          <td style={{ padding:"8px 12px", fontWeight:700, color:"#7c3aed" }}>¥{l.platformFee.toLocaleString()}</td>
                          <td style={{ padding:"8px 12px", fontWeight:700, color:l.rewardAmount<0?"#ef4444":"#c9a84c" }}>
                            {l.rewardAmount < 0 ? "-" : ""}¥{Math.abs(l.rewardAmount).toLocaleString()}
                          </td>
                          <td style={{ padding:"8px 12px" }}>
                            <span style={{ fontSize:10, fontWeight:600, padding:"2px 7px", borderRadius:20, background:l.status==="confirmed"?"rgba(16,185,129,.1)":"rgba(239,68,68,.1)", color:l.status==="confirmed"?"#10b981":"#ef4444", border:`1px solid ${l.status==="confirmed"?"#10b98130":"#ef444430"}` }}>
                              {l.status}
                            </span>
                          </td>
                          <td style={{ padding:"8px 12px", color:"var(--muted)", whiteSpace:"nowrap" }}>{l.createdAt}</td>
                          <td style={{ padding:"8px 12px", color:"var(--muted)", maxWidth:160, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{l.note}</td>
                        </tr>
                      ); })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 紹介者別残高サマリー */}
            <div style={{ marginTop:20 }}>
              <div style={{ fontWeight:700, fontSize:13, color:"var(--navy)", marginBottom:10 }}>💰 紹介者別 残高サマリー</div>
              <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
                {safeRefSellers.filter(function(s) { return s.referralBalance > 0 || safeRefLedger_d.some(function(l) { return l.referrerTalentId === s.id; }); }).map(function(s) { return (
                  <div key={s.id} className="card-glass" style={{ padding:"14px 18px", minWidth:180, border:"1.5px solid rgba(201,168,76,.25)" }}>
                    <div style={{ fontWeight:700, color:"var(--navy)", marginBottom:4 }}>{s.displayName}</div>
                    <div style={{ fontSize:10, color:"var(--muted)", marginBottom:8 }}>{s.id}</div>
                    <div style={{ fontSize:11, display:"flex", justifyContent:"space-between", marginBottom:3 }}>
                      <span style={{ color:"var(--muted)" }}>紹介報酬（未出金）</span>
                      <span style={{ fontWeight:700, color:"#c9a84c" }}>¥{s.referralBalance.toLocaleString()}</span>
                    </div>
                    <div style={{ fontSize:11, display:"flex", justifyContent:"space-between" }}>
                      <span style={{ color:"var(--muted)" }}>合計残高</span>
                      <span style={{ fontWeight:700, color:"var(--navy)" }}>¥{s.payoutBalance.toLocaleString()}</span>
                    </div>
                  </div>
                ); })}
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminShell>
  );
}

// ═══════════════════════════════════════════════════════════

// PAGE: Admin Badge Reviews (審査キュー)
// ═══════════════════════════════════════════════════════════
function AdminReviewsPage({ navigate, role, setRole, addAuditLog }) {
  var isMock = !isSupabaseConfigured();
  const [requests, setRequests] = useState(BADGE_REQUESTS);
  const [returnModal, setReturnModal] = useState(null);
  const [returnReason, setReturnReason] = useState(RETURN_TEMPLATES[0]);
  const [toast, setToast] = useState("");
  function showToast(msg) { setToast(msg); setTimeout(function() { return setToast(""); },2500); };
  useEffect(function() {
    if (isMock) return;
    (async function() {
      var { data } = await supabase.from("badge_requests").select("*, profiles(display_name, handle)").order("created_at", { ascending: false });
      if (data && data.length > 0) {
        setRequests(data.map(function(r) {
          return {
            id: r.id, user: r.profiles?.display_name || "", handle: r.profiles?.handle || "",
            platform: r.platform || "Instagram", followers: r.follower_count || "0",
            eng: r.engagement_rate || "0%", evidence: "📸",
            status: r.status === "approved" ? "承認済み" : r.status === "rejected" ? "差し戻し" : "審査中",
            submittedAt: new Date(r.created_at).toLocaleDateString("ja-JP"),
          };
        }));
      }
    })();
  }, []);

  async function approve(id) {
    const req = requests.find(function(r) { return r.id===id; });
    setRequests(function(prev) { return prev.map(function(r) { return r.id===id ? {...r, status:"承認済み"} : r; }); });
    if (!isMock) {
      await supabase.from("badge_requests").update({ status: "approved" }).eq("id", id);
      await supabase.from("audit_logs").insert({ action: "badge_approve", target: req.user + " (" + req.platform + ")", detail: req.platform + "認証バッジを付与" });
    }
    addAuditLog({ type:"バッジ承認", target:`${req.user} (${req.platform})`, detail:`${req.platform}認証バッジを付与` });
    showToast(`✅ ${req.user} の認証バッジを承認しました`);
  };
  async function doReturn() {
    const req = requests.find(function(r) { return r.id===returnModal; });
    setRequests(function(prev) { return prev.map(function(r) { return r.id===returnModal ? {...r, status:"差し戻し"} : r; }); });
    if (!isMock) {
      await supabase.from("badge_requests").update({ status: "rejected", return_reason: returnReason }).eq("id", returnModal);
      await supabase.from("audit_logs").insert({ action: "badge_reject", target: req.user + " (" + req.platform + ")", detail: "差し戻し: " + returnReason.substring(0, 30) + "…" });
    }
    addAuditLog({ type:"バッジ差し戻し", target:`${req.user} (${req.platform})`, detail:`差し戻し: ${returnReason.substring(0,30)}…` });
    setReturnModal(null);
    showToast(`📩 ${req.user} に差し戻しを通知しました`);
  };

  return (
    <AdminShell navigate={navigate} activePage="admin-reviews" role={role} setRole={setRole}>
      {toast && <Toast msg={toast} />}
      {returnModal && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.5)", zIndex:300, display:"flex", alignItems:"center", justifyContent:"center" }} onClick={function() { return setReturnModal(null); }}>
          <div className="card-glass animate-fadeUp" style={{ padding:"28px 32px", maxWidth:480, width:"100%" }} onClick={function(e) { return e.stopPropagation(); }}>
            <h3 className="font-serif" style={{ fontSize:19, fontWeight:600, color:"var(--navy)", marginBottom:14 }}>差し戻し理由を選択</h3>
            <div style={{ marginBottom:14 }}>
              {RETURN_TEMPLATES.map(function(t,i) { return (
                <div key={i} style={{ display:"flex", gap:10, alignItems:"flex-start", padding:"10px 12px", borderRadius:8, marginBottom:8, cursor:"pointer", border:`1.5px solid ${returnReason===t?"var(--navy)":"var(--border)"}`, background:returnReason===t?"rgba(13,27,75,.04)":"#fff", transition:"all .2s" }}
                  onClick={function() { return setReturnReason(t); }}>
                  <div style={{ width:16, height:16, borderRadius:"50%", border:`2px solid ${returnReason===t?"var(--navy)":"var(--border)"}`, marginTop:1, flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
                    {returnReason===t && <div style={{ width:7, height:7, borderRadius:"50%", background:"var(--navy)" }} />}
                  </div>
                  <span style={{ fontSize:12, color:"var(--text)", lineHeight:1.6 }}>{t}</span>
                </div>
              ); })}
            </div>
            {returnReason === "その他（下記に自由記述）" && (
              <div style={{ marginBottom:14 }}>
                <label className="form-label">自由記述（差し戻し理由）</label>
                <textarea
                  className="input-field"
                  rows={3}
                  placeholder="差し戻しの詳細な理由をご記入ください..."
                  id="freeReturnReason"
                  style={{ resize:"vertical" }}
                />
              </div>
            )}
            <div style={{ display:"flex", gap:9, justifyContent:"flex-end" }}>
              <button className="btn-ghost" style={{ padding:"9px 18px", borderRadius:7, fontSize:12 }} onClick={function() { return setReturnModal(null); }}>キャンセル</button>
              <button className="btn-navy" style={{ padding:"9px 18px", borderRadius:7, fontSize:12 }} onClick={doReturn}>差し戻す</button>
            </div>
          </div>
        </div>
      )}

      <div className="page-inner" style={{ padding:"24px 30px", maxWidth:1100 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:22 }}>
          <div>
            <h1 className="font-serif" style={{ fontSize:25, fontWeight:600, color:"var(--navy)" }}>審査キュー</h1>
            <p style={{ color:"var(--muted)", fontSize:12, marginTop:2 }}>認証バッジ申請 — 未処理 {requests.filter(function(r) { return r.status==="審査中"; }).length}件</p>
          </div>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          {requests.map(function(req) { return (
            <div key={req.id} className="card-glass" style={{ padding:"20px 24px", opacity:req.status!=="審査中" ? 0.55 : 1, transition:"opacity .2s" }}>
              <div style={{ display:"flex", gap:16, alignItems:"flex-start", flexWrap:"wrap" }}>
                {/* Evidence thumbnail */}
                <div style={{ width:72, height:72, borderRadius:10, background:"linear-gradient(135deg,var(--navy-dark),var(--navy))", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:3, flexShrink:0 }}>
                  <span style={{ fontSize:26 }}>{req.evidence}</span>
                  <span style={{ fontSize:9, color:"rgba(255,255,255,.5)" }}>証憑</span>
                </div>
                {/* Info */}
                <div style={{ flex:1, minWidth:200 }}>
                  <div style={{ display:"flex", gap:8, alignItems:"center", marginBottom:5, flexWrap:"wrap" }}>
                    <span style={{ fontWeight:700, fontSize:14, color:"var(--navy)" }}>{req.user}</span>
                    <span style={{ fontSize:12, color:"var(--muted)" }}>{req.handle}</span>
                    <PlatformBadge platform={req.platform} />
                    <span className="badge-status" style={{ background:req.status==="承認済み"?"rgba(16,185,129,.1)":req.status==="差し戻し"?"rgba(239,68,68,.1)":"rgba(245,158,11,.1)", color:req.status==="承認済み"?"#10b981":req.status==="差し戻し"?"#ef4444":"#f59e0b", border:`1px solid ${req.status==="承認済み"?"#10b98130":req.status==="差し戻し"?"#ef444430":"#f59e0b30"}`, fontSize:10 }}>{req.status}</span>
                  </div>
                  <div style={{ display:"flex", gap:14, fontSize:12, color:"var(--muted)" }}>
                    <span>👥 {req.followers}フォロワー</span>
                    <span>📊 ENG {req.eng}</span>
                    <span>📅 申請：{req.submittedAt}</span>
                  </div>
                </div>
                {/* Actions */}
                {req.status==="審査中" && role!=="Engineer" && (
                  <div style={{ display:"flex", gap:8, flexShrink:0 }}>
                    <button className="btn-ghost" style={{ padding:"8px 16px", borderRadius:7, fontSize:12 }} onClick={function() { return setReturnModal(req.id); }}>差し戻す</button>
                    <button className="btn-gold" style={{ padding:"8px 18px", borderRadius:7, fontSize:12 }} onClick={function() { return approve(req.id); }}>✓ 承認する</button>
                  </div>
                )}
              </div>
            </div>
          ); })}
        </div>
      </div>
    </AdminShell>
  );
};

// ═══════════════════════════════════════════════════════════

// PAGE: Admin Audit Log (監査ログ)
// ═══════════════════════════════════════════════════════════
function AdminAuditPage({ navigate, role, setRole, auditLogs, refLedger }) {
  var isMock = !isSupabaseConfigured();
  const safeRefLedger = refLedger || [];
  const [dateFrom, setDateFrom] = useState("");
  const [typeFilter, setTypeFilter] = useState("すべて");
  const [opFilter, setOpFilter] = useState("すべて");
  const [toast, setToast] = useState("");
  const [dbLogs, setDbLogs] = useState([]);
  function showToast(msg) { setToast(msg); setTimeout(function() { return setToast(""); },2500); };
  useEffect(function() {
    if (isMock) return;
    (async function() {
      var { data } = await supabase.from("audit_logs").select("*").order("created_at", { ascending: false }).limit(200);
      if (data && data.length > 0) {
        setDbLogs(data.map(function(l) {
          return {
            id: l.id, at: new Date(l.created_at).toLocaleString("ja-JP"),
            op: l.operator || "Admin", type: l.action || "",
            target: l.target || "", detail: l.detail || "",
          };
        }));
      }
    })();
  }, []);

  var effectiveLogs = dbLogs.length > 0 ? dbLogs : auditLogs;
  const allTypes = ["すべて", ...Array.from(new Set(effectiveLogs.map(function(l) { return l.type; })))];
  const allOps   = ["すべて", ...Array.from(new Set(effectiveLogs.map(function(l) { return l.op; })))];

  const filtered = effectiveLogs.filter(function(l) {
    if (typeFilter!=="すべて" && l.type!==typeFilter) return false;
    if (opFilter!=="すべて" && l.op!==opFilter) return false;
    return true;
  });

  const TYPE_COLOR = { "ユーザー停止":"#ef4444","ユーザー再開":"#10b981","調停処理":"#f59e0b","バッジ承認":"#10b981","バッジ変更":"#7c3aed","スコア変更":"#7c3aed","KYC承認":"#3b82f6","バッジ差し戻し":"#f59e0b","通報確認":"#ef4444","権限変更":"#7c3aed","紹介者設定":"#10b981","紹介者解除":"#6b7280","紹介報酬付与":"#c9a84c","紹介報酬取消":"#ef4444","料率変更":"#7c3aed","返金処理":"#ef4444","手数料変更":"#f59e0b","運営評価変更":"#3b82f6","取引完了":"#10b981" };

  return (
    <AdminShell navigate={navigate} activePage="admin-audit" role={role} setRole={setRole}>
      {toast && <Toast msg={toast} />}
      <div className="page-inner" style={{ padding:"24px 30px", maxWidth:1300 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:20, flexWrap:"wrap", gap:12 }}>
          <div>
            <h1 className="font-serif" style={{ fontSize:25, fontWeight:600, color:"var(--navy)" }}>監査ログ</h1>
            <p style={{ color:"var(--muted)", fontSize:12, marginTop:2 }}>{filtered.length}件のログ（全{effectiveLogs.length}件）</p>
          </div>
          <button className="btn-ghost" style={{ padding:"9px 18px", borderRadius:8, fontSize:12, display:"flex", gap:6, alignItems:"center" }}
            onClick={function() { return showToast("📥 CSVエクスポートを開始しました（モック）"); }}>
            ⬇️ CSVエクスポート
          </button>
        </div>

        {/* Filters */}
        <div style={{ display:"flex", gap:10, marginBottom:18, flexWrap:"wrap" }}>
          <div>
            <label className="form-label">日付（From）</label>
            <input className="input-field" type="date" value={dateFrom} onChange={function(e) { return setDateFrom(e.target.value); }} style={{ width:"auto" }} />
          </div>
          <div>
            <label className="form-label">操作種別</label>
            <select className="input-field" style={{ width:"auto" }} value={typeFilter} onChange={function(e) { return setTypeFilter(e.target.value); }}>
              {allTypes.map(function(t) { return <option key={t}>{t}</option>; })}
            </select>
          </div>
          <div>
            <label className="form-label">操作者</label>
            <select className="input-field" style={{ width:"auto" }} value={opFilter} onChange={function(e) { return setOpFilter(e.target.value); }}>
              {allOps.map(function(o) { return <option key={o}>{o}</option>; })}
            </select>
          </div>
        </div>

        <div style={{ borderRadius:12, overflow:"auto", WebkitOverflowScrolling:"touch", border:"1px solid var(--border)", background:"#fff" }}>
          <table style={{ width:"100%", minWidth:480, borderCollapse:"collapse", fontSize:12 }}>
            <thead>
              <tr style={{ background:"var(--cream)" }}>
                {["操作日時","操作者","操作種別","対象","詳細"].map(function(h) { return (
                  <th key={h} style={{ padding:"10px 14px", textAlign:"left", fontSize:10, color:"var(--muted)", fontWeight:600, letterSpacing:".07em", textTransform:"uppercase", borderBottom:"1px solid var(--border)" }}>{h}</th>
                ); })}
              </tr>
            </thead>
            <tbody>
              {filtered.map(function(log,i) { return (
                <tr key={log.id} style={{ borderBottom:i<filtered.length-1?"1px solid var(--border)":"none" }}>
                  <td style={{ padding:"10px 14px", color:"var(--muted)", whiteSpace:"nowrap", fontSize:11 }}>{log.at}</td>
                  <td style={{ padding:"10px 14px" }}>
                    <span style={{ fontSize:11, fontWeight:700, padding:"3px 9px", borderRadius:20, background:ROLE_BG[log.op]||"rgba(13,27,75,.07)", color:ROLE_COLOR[log.op]||"var(--navy)" }}>{log.op}</span>
                  </td>
                  <td style={{ padding:"10px 14px" }}>
                    <span style={{ fontSize:11, fontWeight:600, color:TYPE_COLOR[log.type]||"var(--muted)" }}>{log.type}</span>
                  </td>
                  <td style={{ padding:"10px 14px", color:"var(--navy)", fontSize:12, fontWeight:500 }}>{log.target}</td>
                  <td style={{ padding:"10px 14px", color:"var(--muted)", fontSize:12 }}>{log.detail}</td>
                </tr>
              ); })}
            </tbody>
          </table>
        </div>

        {/* REF-001: 紹介報酬台帳サマリー */}
        {safeRefLedger.length > 0 && (
          <div style={{ marginTop:28 }}>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:12 }}>
              <h2 style={{ fontSize:16, fontWeight:700, color:"var(--navy)" }}>🤝 紹介報酬ログ</h2>
              <span style={{ fontSize:10, color:"var(--muted)", background:"rgba(201,168,76,.1)", padding:"2px 8px", borderRadius:20, border:"1px solid rgba(201,168,76,.3)" }}>Phase2機能（モック）</span>
              <span style={{ fontSize:12, color:"var(--muted)" }}>{safeRefLedger.length}件</span>
            </div>
            <div style={{ borderRadius:12, overflow:"auto", border:"1.5px solid rgba(201,168,76,.3)", background:"#fff" }}>
              <table style={{ width:"100%", borderCollapse:"collapse", fontSize:11, minWidth:700 }}>
                <thead>
                  <tr style={{ background:"rgba(201,168,76,.06)" }}>
                    {["台帳ID","取引ID","紹介者","被紹介者","運営手数料","紹介報酬","ステータス","日時","備考"].map(function(h) { return (
                      <th key={h} style={{ padding:"8px 12px", textAlign:"left", fontSize:10, color:"var(--muted)", fontWeight:600, letterSpacing:".07em", borderBottom:"1px solid rgba(201,168,76,.2)", whiteSpace:"nowrap" }}>{h}</th>
                    ); })}
                  </tr>
                </thead>
                <tbody>
                  {safeRefLedger.map(function(l,i) { return (
                    <tr key={l.id} style={{ borderBottom:i<safeRefLedger.length-1?"1px solid var(--border)":"none", background:l.status==="reversed"?"rgba(239,68,68,.02)":"#fff" }}>
                      <td style={{ padding:"8px 12px", color:"var(--muted)", fontWeight:600 }}>{l.id}</td>
                      <td style={{ padding:"8px 12px", color:"var(--muted)" }}>{l.dealId}</td>
                      <td style={{ padding:"8px 12px", fontWeight:600, color:"#10b981" }}>{l.referrerTalentId}</td>
                      <td style={{ padding:"8px 12px", color:"var(--navy)" }}>{l.referredTalentId}</td>
                      <td style={{ padding:"8px 12px", fontWeight:700, color:"#7c3aed" }}>¥{l.platformFee.toLocaleString()}</td>
                      <td style={{ padding:"8px 12px", fontWeight:700, color:l.rewardAmount<0?"#ef4444":"#c9a84c" }}>
                        {l.rewardAmount<0?"-":""}¥{Math.abs(l.rewardAmount).toLocaleString()}
                      </td>
                      <td style={{ padding:"8px 12px" }}>
                        <span style={{ fontSize:10, fontWeight:600, padding:"2px 7px", borderRadius:20, background:l.status==="confirmed"?"rgba(16,185,129,.1)":"rgba(239,68,68,.1)", color:l.status==="confirmed"?"#10b981":"#ef4444", border:`1px solid ${l.status==="confirmed"?"#10b98130":"#ef444430"}` }}>{l.status}</span>
                      </td>
                      <td style={{ padding:"8px 12px", color:"var(--muted)", whiteSpace:"nowrap" }}>{l.createdAt}</td>
                      <td style={{ padding:"8px 12px", color:"var(--muted)", maxWidth:180, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{l.note}</td>
                    </tr>
                  ); })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </AdminShell>
  );
}

// ═══════════════════════════════════════════════════════════

// PAGE: Admin Ranking (検索順位管理)
// ═══════════════════════════════════════════════════════════
function AdminRankingPage({ navigate, role, setRole, addAuditLog }) {
  var isMock = !isSupabaseConfigured();
  var canEdit = role === "Owner" || role === "Engineer";

  var [talents, setTalents] = useState(RANKING_TALENT_INIT);
  var [drafts, setDrafts] = useState({});
  var [rankingLogs, setRankingLogs] = useState(RANKING_AUDIT_INIT);
  var [selectedId, setSelectedId] = useState(null);
  var [toast, setToast] = useState("");
  var [query, setQuery] = useState("");
  var [platFilter, setPlatFilter] = useState("");
  var [visFilter, setVisFilter] = useState("");
  useEffect(function() {
    if (isMock) return;
    (async function() {
      // Load ranking scores
      var { data: scores } = await supabase.from("ranking_scores").select("*, profiles(display_name, handle, platforms, gender, bio)").order("final_score", { ascending: false });
      if (scores && scores.length > 0) {
        setTalents(scores.map(function(s, i) {
          var p = s.profiles || {};
          var platform = (p.platforms && p.platforms[0]) ? p.platforms[0].name : "Instagram";
          return {
            id: s.id, profileId: s.profile_id, displayName: p.display_name || "",
            handle: p.handle || "", platform: platform, followers: s.follower_count || 0,
            baseScore: s.base_score || 0, manualPriorityScore: s.manual_priority_score || 0,
            visibilityStatus: s.visibility === "public" ? "公開" : s.visibility === "secret" ? "シークレット" : "非公開",
            badgeList: s.badges || [], kycStatus: s.kyc_status || "未提出",
            updatedBy: s.updated_by || "—", updatedAt: s.updated_at ? new Date(s.updated_at).toLocaleString("ja-JP") : "—",
            lastReason: s.last_reason || "",
          };
        }));
      }
    })();
  }, []);
  var [badgeFilter, setBadgeFilter] = useState("");
  var [kycFilter, setKycFilter] = useState("");
  var [sortBy, setSortBy] = useState("rank");
  var [logTarget, setLogTarget] = useState("");

  var showToast = function(msg) { setToast(msg); setTimeout(function(){ setToast(""); }, 2800); };

  var getDraftScore = function(id) {
    var d = drafts[id];
    if (d !== undefined) return d.manualPriorityScore;
    var t = talents.find(function(x){ return x.id === id; });
    return t ? t.manualPriorityScore : 0;
  };
  var getDraftReason = function(id) { return drafts[id] ? (drafts[id].reason || "") : ""; };
  var hasDraft = function(id) { return id in drafts; };
  var getFinalScore = function(t) { return t.baseScore + getDraftScore(t.id); };

  var filtered = talents.filter(function(t) {
    if (query && !t.displayName.includes(query) && !t.handle.includes(query) && !String(t.id).includes(query)) return false;
    if (platFilter && t.platform !== platFilter) return false;
    if (visFilter && t.visibilityStatus !== visFilter) return false;
    if (badgeFilter && !t.badgeList.includes(badgeFilter)) return false;
    if (kycFilter && t.kycStatus !== kycFilter) return false;
    return true;
  });
  var sorted = filtered.slice().sort(function(a, b) {
    if (sortBy === "rank" || sortBy === "score") return getFinalScore(b) - getFinalScore(a);
    if (sortBy === "manual") return getDraftScore(b.id) - getDraftScore(a.id);
    if (sortBy === "followers") return b.followers - a.followers;
    return 0;
  });

  var allSorted = talents.slice().sort(function(a, b) { return getFinalScore(b) - getFinalScore(a); });
  var getRank = function(id) { return allSorted.findIndex(function(t){ return t.id === id; }) + 1; };

  var handleQuick = function(id, delta) {
    if (!canEdit) return;
    var cur = getDraftScore(id);
    var ns = Math.max(-100, Math.min(100, cur + delta));
    var r = getDraftReason(id);
    setDrafts(function(prev) { var n = Object.assign({}, prev); n[id] = { manualPriorityScore: ns, reason: r }; return n; });
  };
  var handleScoreInput = function(id, val) {
    if (!canEdit) return;
    var ns = parseInt(val, 10);
    if (isNaN(ns)) ns = 0;
    ns = Math.max(-100, Math.min(100, ns));
    var r = getDraftReason(id);
    setDrafts(function(prev) { var n = Object.assign({}, prev); n[id] = { manualPriorityScore: ns, reason: r }; return n; });
  };
  var handleReason = function(id, reason) {
    if (!canEdit) return;
    var cur = getDraftScore(id);
    setDrafts(function(prev) { var n = Object.assign({}, prev); n[id] = { manualPriorityScore: cur, reason: reason }; return n; });
  };
  var handleReset = function(id) {
    if (!canEdit) return;
    var r = getDraftReason(id);
    setDrafts(function(prev) { var n = Object.assign({}, prev); n[id] = { manualPriorityScore: 0, reason: r }; return n; });
  };
  var handleCancel = function(id) {
    setDrafts(function(prev) { var n = Object.assign({}, prev); delete n[id]; return n; });
    if (selectedId === id) setSelectedId(null);
  };
  var handleSave = async function(id) {
    if (!canEdit) return;
    var d = drafts[id];
    if (!d) return;
    var reason = (d.reason || "").trim();
    if (!reason) { showToast("⚠️ 変更理由を入力してください"); return; }
    if (reason.length > 200) { showToast("⚠️ 理由は200文字以内です"); return; }
    var score = d.manualPriorityScore;
    if (!Number.isInteger(score) || score < -100 || score > 100) { showToast("⚠️ スコアは -100〜100 の整数で入力してください"); return; }
    var talent = talents.find(function(t){ return t.id === id; });
    var oldScore = talent.manualPriorityScore;
    var opName = role === "Owner" ? "Owner（田中）" : "Engineer（鈴木）";
    var now = "2026-03-06 " + ("0"+new Date().getHours()).slice(-2) + ":" + ("0"+new Date().getMinutes()).slice(-2);
    if (!isMock) {
      await supabase.from("ranking_scores").update({ manual_priority_score: score, last_reason: reason, updated_by: opName }).eq("id", id);
      await supabase.from("audit_logs").insert({ action: "スコア変更", target: talent.displayName + " (" + talent.handle + ")", detail: "優先表示スコア " + oldScore + " → " + score + "（理由: " + reason + "）", operator: opName });
    }
    setTalents(function(prev) {
      return prev.map(function(t) {
        if (t.id !== id) return t;
        return Object.assign({}, t, { manualPriorityScore: score, updatedBy: opName, updatedAt: now, lastReason: reason });
      });
    });
    var log = { id: Date.now(), datetime: now, operatorRole: role, operatorName: opName, target: talent.displayName, targetHandle: talent.handle, before: oldScore, after: score, diff: score - oldScore, reason: reason };
    setRankingLogs(function(prev) { return [log].concat(prev); });
    if (addAuditLog) addAuditLog({ type: "スコア変更", target: talent.displayName + " (" + talent.handle + ")", detail: "優先表示スコア " + oldScore + " → " + score + "（理由: " + reason + "）" });
    setDrafts(function(prev) { var n = Object.assign({}, prev); delete n[id]; return n; });
    setSelectedId(null);
    showToast("✅ " + talent.displayName + " のスコアを保存しました（監査ログに記録）");
  };

  var pendingCount = Object.keys(drafts).length;
  var todayCount = rankingLogs.filter(function(l){ return l.datetime.startsWith("2026-03-06"); }).length;
  var lastMod = rankingLogs.length > 0 ? rankingLogs[0].operatorName.replace("Owner（","").replace("Engineer（","").replace("）","") : "—";
  var filteredLogs = rankingLogs.filter(function(l) {
    return !logTarget || l.target.includes(logTarget) || l.targetHandle.includes(logTarget);
  });

  var getBadgeStyle = function(badge) {
    if (badge === "超VIP") return { bg:"rgba(201,168,76,.25)", color:"#7a5c00" };
    if (badge === "VIP")   return { bg:"rgba(201,168,76,.15)", color:"#8a6914" };
    if (badge === "認証")  return { bg:"rgba(59,130,246,.12)", color:"#1d4ed8" };
    if (badge === "優良")  return { bg:"rgba(16,185,129,.12)", color:"#047857" };
    return { bg:"#f3f4f6", color:"#6b7280" };
  };
  var getKycStyle = function(s) {
    if (s === "承認済")  return { bg:"rgba(16,185,129,.12)", color:"#047857" };
    if (s === "審査中")  return { bg:"rgba(245,158,11,.12)", color:"#b45309" };
    if (s === "差戻し")  return { bg:"rgba(239,68,68,.1)",  color:"#b91c1c" };
    return { bg:"rgba(107,114,128,.1)", color:"#6b7280" };
  };
  var getVisStyle = function(s) {
    if (s === "公開")        return { bg:"rgba(16,185,129,.12)", color:"#047857" };
    if (s === "シークレット") return { bg:"rgba(245,158,11,.12)", color:"#b45309" };
    return { bg:"rgba(107,114,128,.1)", color:"#6b7280" };
  };
  var Chip = function(props) {
    return (
      <span style={{ display:"inline-block", fontSize:9, fontWeight:700, padding:"2px 7px", borderRadius:10, background:props.style.bg, color:props.style.color, whiteSpace:"nowrap" }}>{props.text}</span>
    );
  };

  return (
    <AdminShell navigate={navigate} activePage="admin-ranking" role={role} setRole={setRole}>
      {toast && <Toast msg={toast} />}
      <div className="page-inner" style={{ padding:"24px 28px", maxWidth:1200 }}>

        {/* ── Header ── */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:20, flexWrap:"wrap", gap:10 }}>
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:4 }}>
              <h1 className="font-serif" style={{ fontSize:25, fontWeight:600, color:"var(--navy)" }}>検索順位管理</h1>
              <span style={{ fontSize:10, background:"rgba(124,58,237,.1)", color:"#7c3aed", border:"1px solid rgba(124,58,237,.25)", borderRadius:6, padding:"2px 8px", fontWeight:700 }}>A-S06</span>
            </div>
            <p style={{ color:"var(--muted)", fontSize:12 }}>優先表示スコア（manualPriorityScore）を調整して検索/一覧の表示順を管理します</p>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:6 }}>
            <span style={{ fontSize:11, color:"var(--muted)" }}>現在のロール：</span>
            <span style={{ fontSize:12, fontWeight:700, padding:"5px 14px", borderRadius:8,
              background: role==="Owner" ? "rgba(124,58,237,.12)" : role==="Engineer" ? "rgba(59,130,246,.12)" : "rgba(107,114,128,.1)",
              color: role==="Owner" ? "#7c3aed" : role==="Engineer" ? "#1d4ed8" : "#4b5563"
            }}>{role}</span>
          </div>
        </div>

        {/* ── 権限警告 ── */}
        {!canEdit && (
          <div style={{ background:"rgba(245,158,11,.08)", border:"1px solid rgba(245,158,11,.3)", borderRadius:10, padding:"10px 16px", marginBottom:16, fontSize:12, color:"#92400e", display:"flex", gap:8, alignItems:"center" }}>
            <span>🔒</span><span>このロール（Admin）では順位の編集はできません。閲覧のみ可能です。</span>
          </div>
        )}

        {/* ── サマリーカード ── */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))", gap:12, marginBottom:8 }}>
          {[
            { icon:"👥", label:"対象タレント",   value:talents.length+"名",                       accent:false },
            { icon:"✏️", label:"未保存変更",     value:pendingCount > 0 ? pendingCount+"件" : "なし", accent:pendingCount > 0 },
            { icon:"📅", label:"本日の変更",     value:todayCount+"件",                           accent:false },
            { icon:"👤", label:"直近変更者",     value:lastMod,                                   accent:false },
          ].map(function(c, i) {
            return (
              <div key={i} className="card-glass" style={{ padding:"14px 16px", borderLeft:c.accent ? "3px solid var(--gold)" : "none" }}>
                <div style={{ fontSize:11, color:"var(--muted)", marginBottom:4 }}>{c.icon} {c.label}</div>
                <div style={{ fontSize:18, fontWeight:700, color:c.accent ? "var(--gold)" : "var(--navy)" }}>{c.value}</div>
              </div>
            );
          })}
        </div>
        <div style={{ fontSize:10, color:"var(--muted)", marginBottom:18, textAlign:"right" }}>⚠️ 重要操作はすべて監査ログに記録されます</div>

        {/* ── フィルタバー ── */}
        <div className="card-glass" style={{ padding:"14px 16px", marginBottom:16 }}>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(155px,1fr))", gap:8, marginBottom:8 }}>
            <input className="input-field" style={{ fontSize:12 }} placeholder="名前 / ID / ハンドル" value={query} onChange={function(e){ setQuery(e.target.value); }} />
            <select className="input-field" style={{ fontSize:12 }} value={platFilter} onChange={function(e){ setPlatFilter(e.target.value); }}>
              <option value="">媒体：すべて</option>
              {["Instagram","TikTok","YouTube","X","その他"].map(function(p){ return <option key={p}>{p}</option>; })}
            </select>
            <select className="input-field" style={{ fontSize:12 }} value={visFilter} onChange={function(e){ setVisFilter(e.target.value); }}>
              <option value="">公開状態：すべて</option>
              {["公開","シークレット","非公開"].map(function(p){ return <option key={p}>{p}</option>; })}
            </select>
            <select className="input-field" style={{ fontSize:12 }} value={badgeFilter} onChange={function(e){ setBadgeFilter(e.target.value); }}>
              <option value="">バッジ：すべて</option>
              {["認証","優良","VIP","超VIP"].map(function(p){ return <option key={p}>{p}</option>; })}
            </select>
            <select className="input-field" style={{ fontSize:12 }} value={kycFilter} onChange={function(e){ setKycFilter(e.target.value); }}>
              <option value="">KYC：すべて</option>
              {["承認済","審査中","未提出","差戻し"].map(function(p){ return <option key={p}>{p}</option>; })}
            </select>
            <select className="input-field" style={{ fontSize:12 }} value={sortBy} onChange={function(e){ setSortBy(e.target.value); }}>
              <option value="rank">並び：現在順位</option>
              <option value="score">並び：優先スコア</option>
              <option value="manual">並び：手動スコア</option>
              <option value="followers">並び：フォロワー数</option>
            </select>
          </div>
          {(query || platFilter || visFilter || badgeFilter || kycFilter) && (
            <button className="btn-ghost" style={{ fontSize:11, padding:"4px 12px", borderRadius:6 }}
              onClick={function(){ setQuery(""); setPlatFilter(""); setVisFilter(""); setBadgeFilter(""); setKycFilter(""); }}>
              ✕ フィルタ解除
            </button>
          )}
        </div>

        {/* ── テーブル（PC）/ カード（モバイル） ── */}
        <div style={{ marginBottom:24 }}>
          {/* PC TABLE */}
          <div style={{ borderRadius:12, overflow:"hidden", border:"1px solid var(--border)", background:"#fff", display:"block" }}>
            <div style={{ overflowX:"auto", WebkitOverflowScrolling:"touch" }}>
              <table style={{ width:"100%", minWidth:820, borderCollapse:"collapse", fontSize:12 }}>
                <thead>
                  <tr style={{ background:"var(--cream)" }}>
                    {["順位","タレント","媒体","フォロワー","バッジ","公開","KYC","最終スコア","手動調整","最終更新","操作"].map(function(h){
                      return <th key={h} style={{ padding:"10px 12px", textAlign:"left", fontSize:10, color:"var(--muted)", fontWeight:700, letterSpacing:".06em", textTransform:"uppercase", borderBottom:"1px solid var(--border)", whiteSpace:"nowrap" }}>{h}</th>;
                    })}
                  </tr>
                </thead>
                <tbody>
                  {sorted.map(function(t, idx) {
                    var rank = getRank(t.id);
                    var isDraft = hasDraft(t.id);
                    var dScore = getDraftScore(t.id);
                    var finalScore = t.baseScore + dScore;
                    var isOpen = selectedId === t.id;
                    var rowBg = isDraft ? "rgba(201,168,76,.05)" : idx % 2 === 0 ? "#fff" : "rgba(13,27,75,.015)";
                    return [
                      <tr key={t.id}
                        style={{ borderBottom:"1px solid var(--border)", background:rowBg, cursor:"pointer", transition:"background .15s" }}
                        onClick={function(){ setSelectedId(isOpen ? null : t.id); }}>
                        <td style={{ padding:"11px 12px", whiteSpace:"nowrap" }}>
                          <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2 }}>
                            <div style={{ width:28, height:28, borderRadius:"50%",
                              background:rank===1 ? "linear-gradient(135deg,#f59e0b,#fde68a)" :
                                         rank===2 ? "linear-gradient(135deg,#94a3b8,#e2e8f0)" :
                                         rank===3 ? "linear-gradient(135deg,#b45309,#fcd34d)" : "var(--cream)",
                              display:"flex", alignItems:"center", justifyContent:"center",
                              fontWeight:700, fontSize:11, color:rank <= 3 ? "#fff" : "var(--muted)" }}>{rank}</div>
                            {isDraft && <div style={{ fontSize:8, color:"var(--gold)", fontWeight:700, background:"rgba(201,168,76,.15)", padding:"1px 5px", borderRadius:8 }}>未保存</div>}
                          </div>
                        </td>
                        <td style={{ padding:"11px 12px" }}>
                          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                            <div style={{ width:32, height:32, borderRadius:10, background:t.avatarColor, display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:700, color:"#fff", flexShrink:0 }}>{t.displayName[0]}</div>
                            <div>
                              <div style={{ fontWeight:700, color:"var(--navy)", fontSize:12 }}>{t.displayName}</div>
                              <div style={{ fontSize:10, color:"var(--muted)" }}>{t.handle}</div>
                            </div>
                          </div>
                        </td>
                        <td style={{ padding:"11px 12px" }}><PlatformBadge platform={t.platform} /></td>
                        <td style={{ padding:"11px 12px", fontWeight:600, color:"var(--navy)", whiteSpace:"nowrap" }}>
                          {t.followers >= 10000 ? (t.followers / 10000).toFixed(1) + "万" : t.followers.toLocaleString()}
                        </td>
                        <td style={{ padding:"11px 12px" }}>
                          <div style={{ display:"flex", flexWrap:"wrap", gap:3, minWidth:60 }}>
                            {t.badgeList.length > 0
                              ? t.badgeList.map(function(b){ var s = getBadgeStyle(b); return <Chip key={b} text={b} style={s} />; })
                              : <span style={{ color:"var(--muted)", fontSize:10 }}>—</span>}
                          </div>
                        </td>
                        <td style={{ padding:"11px 12px" }}><Chip text={t.visibilityStatus} style={getVisStyle(t.visibilityStatus)} /></td>
                        <td style={{ padding:"11px 12px" }}><Chip text={t.kycStatus} style={getKycStyle(t.kycStatus)} /></td>
                        <td style={{ padding:"11px 12px" }}>
                          <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                            <div style={{ width:44, height:6, background:"#f0ece0", borderRadius:3, flexShrink:0 }}>
                              <div style={{ width:Math.max(0, Math.min(100, (finalScore / 200 * 100))) + "%", height:"100%", background:"linear-gradient(90deg,var(--navy),#4a6cf7)", borderRadius:3, transition:"width .3s" }} />
                            </div>
                            <span style={{ fontWeight:700, color:"var(--navy)", fontSize:13, minWidth:22 }}>{finalScore}</span>
                          </div>
                        </td>
                        <td style={{ padding:"11px 12px" }}>
                          <span style={{ fontWeight:700, fontSize:13, color:dScore > 0 ? "#047857" : dScore < 0 ? "#b91c1c" : "var(--muted)" }}>
                            {dScore > 0 ? "+" : ""}{dScore}
                          </span>
                          {isDraft && <span style={{ marginLeft:4, fontSize:9, color:"var(--gold)", fontWeight:700 }}>*変更中</span>}
                        </td>
                        <td style={{ padding:"11px 12px" }}>
                          <div style={{ fontSize:10, color:"var(--navy)", fontWeight:600 }}>{t.updatedBy || "—"}</div>
                          <div style={{ fontSize:9, color:"var(--muted)" }}>{t.updatedAt || "—"}</div>
                          {t.lastReason && (
                            <div style={{ fontSize:9, color:"var(--muted)", maxWidth:120, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }} title={t.lastReason}>{t.lastReason}</div>
                          )}
                        </td>
                        <td style={{ padding:"11px 12px" }}>
                          <button style={{ fontSize:10, fontWeight:600, padding:"5px 12px", borderRadius:7, border:"1.5px solid", whiteSpace:"nowrap",
                            borderColor: isOpen ? "var(--navy)" : "var(--border)",
                            background: isOpen ? "var(--navy)" : "transparent",
                            color: isOpen ? "#fff" : "var(--navy)",
                            cursor:"pointer", fontFamily:"'Noto Sans JP',sans-serif" }}>
                            {isOpen ? "▲ 閉じる" : "✏️ 編集"}
                          </button>
                        </td>
                      </tr>,
                      isOpen ? (
                        <tr key={t.id + "-edit"} style={{ background:"rgba(13,27,75,.03)", borderBottom:"2px solid var(--gold)" }}>
                          <td colSpan={11} style={{ padding:"18px 20px" }}>
                            {/* Edit panel */}
                            <div style={{ maxWidth:680, display:"flex", flexDirection:"column", gap:14 }}>
                              {!canEdit && (
                                <div style={{ fontSize:12, color:"#92400e", background:"rgba(245,158,11,.08)", border:"1px solid rgba(245,158,11,.2)", borderRadius:8, padding:"10px 14px" }}>
                                  🔒 このロールでは順位編集できません（閲覧のみ）
                                </div>
                              )}
                              {/* Quick buttons */}
                              <div>
                                <div style={{ fontSize:10, fontWeight:700, color:"var(--muted)", letterSpacing:".07em", marginBottom:6 }}>QUICK ADJUST（現在：{dScore > 0 ? "+" : ""}{dScore}）</div>
                                <div style={{ display:"flex", gap:5, flexWrap:"wrap", alignItems:"center" }}>
                                  {[-10, -5, -1, 1, 5, 10].map(function(d) {
                                    return (
                                      <button key={d}
                                        style={{ padding:"5px 10px", borderRadius:6, fontSize:12, fontWeight:700, cursor:canEdit ? "pointer" : "not-allowed",
                                          border:"1.5px solid", fontFamily:"'Noto Sans JP',sans-serif", minWidth:40, transition:"all .15s",
                                          borderColor: d > 0 ? "rgba(16,185,129,.4)" : "rgba(239,68,68,.4)",
                                          background: d > 0 ? "rgba(16,185,129,.07)" : "rgba(239,68,68,.06)",
                                          color: d > 0 ? "#047857" : "#b91c1c" }}
                                        onClick={function(){ handleQuick(t.id, d); }}
                                        disabled={!canEdit}>
                                        {d > 0 ? "+" + d : d}
                                      </button>
                                    );
                                  })}
                                  <div style={{ width:1, height:26, background:"var(--border)", margin:"0 4px" }} />
                                  <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                                    <span style={{ fontSize:11, color:"var(--muted)" }}>直接入力：</span>
                                    <input type="number" min={-100} max={100}
                                      value={dScore}
                                      onChange={function(e){ handleScoreInput(t.id, e.target.value); }}
                                      disabled={!canEdit}
                                      style={{ width:68, padding:"5px 8px", borderRadius:7, border:"1.5px solid var(--border)", fontSize:14, fontWeight:700, color:"var(--navy)", textAlign:"center", fontFamily:"'Noto Sans JP',sans-serif" }}
                                    />
                                  </div>
                                  <button
                                    style={{ fontSize:10, padding:"5px 12px", borderRadius:6, border:"1px solid var(--border)", background:"transparent", color:"var(--muted)", cursor:canEdit ? "pointer" : "not-allowed", fontFamily:"'Noto Sans JP',sans-serif" }}
                                    onClick={function(){ handleReset(t.id); }}
                                    disabled={!canEdit}>0に戻す</button>
                                </div>
                              </div>
                              {/* Score preview */}
                              <div style={{ background:"rgba(13,27,75,.04)", borderRadius:8, padding:"10px 14px", fontSize:12 }}>
                                <span style={{ color:"var(--muted)" }}>finalScore = </span>
                                <strong style={{ color:"var(--navy)" }}>{t.baseScore}</strong>
                                <span style={{ color:"var(--muted)" }}>（base）</span>
                                <span style={{ color:dScore >= 0 ? "#047857" : "#b91c1c" }}> {dScore >= 0 ? "+" : ""}{dScore} </span>
                                <span style={{ color:"var(--muted)" }}>（手動）＝ </span>
                                <strong style={{ color:"var(--navy)", fontSize:14 }}>{t.baseScore + dScore}</strong>
                                <span style={{ color:"var(--muted)", marginLeft:10, fontSize:11 }}>→ 全体 {getRank(t.id)} 位</span>
                              </div>
                              {/* Reason textarea */}
                              <div>
                                <div style={{ fontSize:10, fontWeight:700, color:"var(--muted)", letterSpacing:".07em", marginBottom:6 }}>
                                  変更理由 <span style={{ color:"#b91c1c" }}>*必須（最大200文字）</span>
                                </div>
                                <textarea
                                  placeholder={canEdit ? "変更理由を入力してください（必須）" : "（閲覧のみ）"}
                                  value={getDraftReason(t.id)}
                                  onChange={function(e){ handleReason(t.id, e.target.value); }}
                                  disabled={!canEdit}
                                  rows={2}
                                  style={{ width:"100%", padding:"9px 12px", borderRadius:8, border:"1.5px solid var(--border)", fontSize:12, fontFamily:"'Noto Sans JP',sans-serif", resize:"vertical", color:"var(--text)", background:canEdit ? "#fff" : "#f9f9f9", boxSizing:"border-box" }}
                                />
                                {t.lastReason && (
                                  <div style={{ fontSize:10, color:"var(--muted)", marginTop:3 }}>前回理由：{t.lastReason}</div>
                                )}
                              </div>
                              {/* Action buttons */}
                              <div style={{ display:"flex", gap:8, alignItems:"center", flexWrap:"wrap" }}>
                                {canEdit && (
                                  <button className="btn-gold" style={{ padding:"9px 22px", borderRadius:8, fontSize:12, fontWeight:700 }}
                                    onClick={function(){ handleSave(t.id); }}>
                                    💾 保存する
                                  </button>
                                )}
                                <button className="btn-ghost" style={{ padding:"9px 18px", borderRadius:8, fontSize:12 }}
                                  onClick={function(){ handleCancel(t.id); }}>
                                  取消
                                </button>
                              </div>
                            </div>
                          </td>
                        </tr>
                      ) : null
                    ];
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* ── 順位変更ログ ── */}
        <div className="card-glass" style={{ padding:"20px 22px", marginBottom:20 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14, flexWrap:"wrap", gap:8 }}>
            <h2 style={{ fontSize:15, fontWeight:700, color:"var(--navy)" }}>📋 順位変更ログ</h2>
            <div style={{ display:"flex", alignItems:"center", gap:8 }}>
              <input className="input-field" style={{ fontSize:11, padding:"5px 10px", width:190 }} placeholder="タレント名・ハンドルで絞込" value={logTarget} onChange={function(e){ setLogTarget(e.target.value); }} />
              <span style={{ fontSize:11, color:"var(--muted)" }}>{filteredLogs.length}件</span>
            </div>
          </div>
          {filteredLogs.length === 0 ? (
            <div style={{ textAlign:"center", padding:"20px", color:"var(--muted)", fontSize:12 }}>ログがありません</div>
          ) : (
            <div style={{ overflowX:"auto" }}>
              <table style={{ width:"100%", minWidth:680, borderCollapse:"collapse", fontSize:12 }}>
                <thead>
                  <tr style={{ background:"rgba(13,27,75,.04)" }}>
                    {["日時","ロール","操作者","タレント","変更前","変更後","差分","理由"].map(function(h){
                      return <th key={h} style={{ padding:"8px 12px", textAlign:"left", fontSize:10, color:"var(--muted)", fontWeight:700, borderBottom:"1px solid var(--border)", whiteSpace:"nowrap" }}>{h}</th>;
                    })}
                  </tr>
                </thead>
                <tbody>
                  {filteredLogs.map(function(l, i) {
                    return (
                      <tr key={l.id} style={{ borderBottom:i < filteredLogs.length - 1 ? "1px solid var(--border)" : "none", background:i % 2 === 0 ? "#fff" : "rgba(13,27,75,.015)" }}>
                        <td style={{ padding:"8px 12px", color:"var(--muted)", whiteSpace:"nowrap" }}>{l.datetime}</td>
                        <td style={{ padding:"8px 12px" }}>
                          <span style={{ fontSize:10, padding:"2px 7px", borderRadius:6, fontWeight:700,
                            background: l.operatorRole === "Owner" ? "rgba(124,58,237,.12)" : l.operatorRole === "Engineer" ? "rgba(59,130,246,.12)" : "rgba(107,114,128,.1)",
                            color: l.operatorRole === "Owner" ? "#7c3aed" : l.operatorRole === "Engineer" ? "#1d4ed8" : "#4b5563"
                          }}>{l.operatorRole}</span>
                        </td>
                        <td style={{ padding:"8px 12px", color:"var(--navy)", fontWeight:600, fontSize:11 }}>
                          {l.operatorName.replace("Owner（","").replace("Engineer（","").replace("）","")}
                        </td>
                        <td style={{ padding:"8px 12px" }}>
                          <div style={{ fontWeight:600, color:"var(--navy)" }}>{l.target}</div>
                          <div style={{ fontSize:10, color:"var(--muted)" }}>{l.targetHandle}</div>
                        </td>
                        <td style={{ padding:"8px 12px", fontWeight:700, color:"var(--muted)", textAlign:"right" }}>{l.before}</td>
                        <td style={{ padding:"8px 12px", fontWeight:700, color:"var(--navy)", textAlign:"right" }}>{l.after}</td>
                        <td style={{ padding:"8px 12px", fontWeight:700, textAlign:"right", color:l.diff > 0 ? "#047857" : l.diff < 0 ? "#b91c1c" : "var(--muted)" }}>
                          {l.diff > 0 ? "+" : ""}{l.diff}
                        </td>
                        <td style={{ padding:"8px 12px", color:"var(--muted)", maxWidth:200 }}>
                          <div style={{ fontSize:11, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }} title={l.reason}>{l.reason}</div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* ── 将来拡張プレースホルダ ── */}
        <details style={{ marginBottom:20 }}>
          <summary style={{ fontSize:12, fontWeight:700, color:"var(--muted)", cursor:"pointer", padding:"10px 16px", background:"rgba(107,114,128,.06)", borderRadius:10, userSelect:"none", listStyle:"none", display:"flex", alignItems:"center", gap:6 }}>
            <span>🔮</span> 将来拡張：適用範囲ルール（仕様未確定）
          </summary>
          <div style={{ padding:"16px 20px", background:"rgba(107,114,128,.03)", borderRadius:"0 0 10px 10px", border:"1px solid var(--border)", borderTop:"none" }}>
            <p style={{ fontSize:12, color:"var(--muted)", marginBottom:12, lineHeight:1.7 }}>
              検索条件別・媒体別・カテゴリ別の順位制御は将来拡張として予定しています。現在は全体共通のグローバルスコアのみ管理可能です。
            </p>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:10 }}>
              {["検索キーワード別スコア","媒体カテゴリ別スコア","時間帯別ブースト","地域別スコア"].map(function(item){
                return (
                  <div key={item} style={{ padding:"10px 14px", background:"#fff", borderRadius:8, border:"1px dashed var(--border)" }}>
                    <div style={{ fontSize:11, fontWeight:600, color:"var(--muted)", marginBottom:6 }}>{item}</div>
                    <input disabled placeholder="（未実装）" style={{ width:"100%", padding:"5px 8px", borderRadius:6, border:"1px solid var(--border)", fontSize:11, color:"var(--muted)", background:"#f5f5f5", fontFamily:"'Noto Sans JP',sans-serif", boxSizing:"border-box" }} />
                  </div>
                );
              })}
            </div>
          </div>
        </details>

      </div>
    </AdminShell>
  );
};

// ═══════════════════════════════════════════════════════════


export default function App() {
  var _p = useState("admin-login"); var page = _p[0]; var setPage = _p[1];
  function navigate(p) { setPage(p); window.scrollTo(0,0); }
  var _ar = useState("Admin"); var adminRole = _ar[0]; var setAdminRole = _ar[1];
  var _al = useState(AUDIT_LOGS_INIT); var auditLogs = _al[0]; var setAuditLogs = _al[1];
  function addAuditLog(entry) {
    setAuditLogs(function(prev) {
      return [Object.assign({id:"AL"+String(prev.length+1).padStart(3,"0"),at:new Date().toLocaleString("ja-JP",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}),op:adminRole},entry)].concat(prev);
    });
  }
  var _rs = useState(REF_SELLERS_INIT); var refSellers = _rs[0]; var setRefSellers = _rs[1];
  var _rd = useState(REF_DEALS_INIT); var refDeals = _rd[0]; var setRefDeals = _rd[1];
  var _rl = useState(REF_LEDGER_INIT); var refLedger = _rl[0]; var setRefLedger = _rl[1];
  var _rst = useState(REF_SETTINGS_INIT); var refSettings = _rst[0]; var setRefSettings = _rst[1];
  function applyReferralReward(dealId) {
    var deal = refDeals.find(function(d){return d.id===dealId;});
    if (!deal || deal.referralRewardApplied) return;
    var seller = refSellers.find(function(s){return s.id===deal.sellerTalentId;});
    var hasReferrer = seller && seller.referrerTalentId;
    if (hasReferrer) {
      var pf = Math.max(Math.floor(deal.sellerAmount*refSettings.feeRate),3000);
      var rw = Math.floor(pf*refSettings.referralShareRate);
      var now = new Date().toLocaleString("ja-JP",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"});
      setRefSellers(function(prev){return prev.map(function(s){return s.id===seller.referrerTalentId?Object.assign({},s,{referralBalance:s.referralBalance+rw,payoutBalance:s.payoutBalance+rw}):s;});});
      var lid = "RL"+String(refLedger.length+1).padStart(3,"0");
      setRefLedger(function(prev){return prev.concat([{id:lid,dealId:dealId,referrerTalentId:seller.referrerTalentId,referredTalentId:deal.sellerTalentId,platformFee:pf,rewardAmount:rw,status:"confirmed",createdAt:now,note:deal.campaign+"取引完了"}]);});
      addAuditLog({type:"紹介報酬付与",target:"取引 "+dealId+" → "+seller.referrerTalentId,detail:"¥"+rw.toLocaleString()+" を付与"});
    }
    setRefDeals(function(prev){return prev.map(function(d){return d.id===dealId?Object.assign({},d,{status:"completed",referralRewardApplied:hasReferrer?true:false}):d;});});
    if (!hasReferrer) {
      addAuditLog({type:"取引完了",target:"取引 "+dealId,detail:"紹介者なし・完了処理のみ"});
    }
  }
  function reverseReferralReward(dealId) {
    var deal = refDeals.find(function(d){return d.id===dealId;});
    if (!deal || !deal.referralRewardApplied) {
      setRefDeals(function(prev){return prev.map(function(d){return d.id===dealId?Object.assign({},d,{status:"refunded"}):d;});});
      addAuditLog({type:"返金処理",target:"取引 "+dealId,detail:"紹介報酬なし・返金のみ"});
      return;
    }
    var seller = refSellers.find(function(s){return s.id===deal.sellerTalentId;});
    var pf = Math.max(Math.floor(deal.sellerAmount*refSettings.feeRate),3000);
    var rw = Math.floor(pf*refSettings.referralShareRate);
    var now = new Date().toLocaleString("ja-JP",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"});
    if (seller && seller.referrerTalentId) {
      setRefSellers(function(prev){return prev.map(function(s){return s.id===seller.referrerTalentId?Object.assign({},s,{referralBalance:Math.max(0,s.referralBalance-rw),payoutBalance:Math.max(0,s.payoutBalance-rw)}):s;});});
    }
    setRefDeals(function(prev){return prev.map(function(d){return d.id===dealId?Object.assign({},d,{status:"refunded"}):d;});});
    var lid = "RL"+String(refLedger.length+1).padStart(3,"0");
    setRefLedger(function(prev){return prev.concat([{id:lid,dealId:dealId,referrerTalentId:(seller?seller.referrerTalentId:null)||null,referredTalentId:deal.sellerTalentId,platformFee:pf,rewardAmount:-rw,status:"reversed",createdAt:now,note:deal.campaign+"返金による取消"}]);});
    addAuditLog({type:"紹介報酬取消",target:"取引 "+dealId+" → "+(seller?seller.referrerTalentId:""),detail:"-¥"+rw.toLocaleString()+" を取消"});
  }
  function adminPage(Comp, extra) {
    var ep = extra || {};
    return React.createElement(Comp, Object.assign({navigate:navigate,role:adminRole,setRole:setAdminRole,addAuditLog:addAuditLog,auditLogs:auditLogs},ep));
  }
  var routes = {
    "admin-login":      React.createElement(AdminLoginPage, {navigate:navigate,setRole:setAdminRole}),
    "admin-dashboard":  adminPage(AdminDashboardPage),
    "admin-users":      adminPage(AdminUsersPage, {refSellers:refSellers,setRefSellers:setRefSellers,refSettings:refSettings,setRefSettings:setRefSettings}),
    "admin-deals":      adminPage(AdminDealsPage, {refSellers:refSellers,refDeals:refDeals,refLedger:refLedger,refSettings:refSettings,setRefSettings:setRefSettings,applyReferralReward:applyReferralReward,reverseReferralReward:reverseReferralReward}),
    "admin-reviews":    adminPage(AdminReviewsPage),
    "admin-audit":      adminPage(AdminAuditPage, {refLedger:refLedger}),
    "admin-ranking":    adminPage(AdminRankingPage),
  };
  return (<React.Fragment><GlobalStyle />{routes[page] || React.createElement(AdminLoginPage, {navigate:navigate,setRole:setAdminRole})}</React.Fragment>);
}
