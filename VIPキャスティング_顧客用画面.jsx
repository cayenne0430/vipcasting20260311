import React, { useState, useEffect } from "react";
import { supabase, isSupabaseConfigured } from "./src/lib/supabase";
import { useAuth } from "./src/contexts/AuthContext";
import { uploadDeliverable, uploadReportScreenshot, uploadAvatar, uploadKycDocument, selectFile } from "./src/lib/storage";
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
    .app-shell { display: flex; min-height: 100vh; }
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
    .topbar {
      height: 60px; background: rgba(255,255,255,.97);
      border-bottom: 1px solid var(--border);
      display: flex; align-items: center; justify-content: space-between;
      padding: 0 28px; position: sticky; top:0; z-index:40;
      backdrop-filter: blur(8px);
    }
    .tag-chip {
      background: rgba(13,27,75,.07); border: 1px solid rgba(13,27,75,.12);
      color: var(--navy); font-size:11px; padding: 4px 10px;
      border-radius: 20px; cursor: pointer; transition: all .2s; white-space: nowrap;
      font-weight: 500;
    }
    .tag-chip:hover, .tag-chip.selected {
      background: var(--navy); color: #fff; border-color: var(--navy);
    }
    .inf-card {
      background: #fff; border: 1px solid var(--border); border-radius: 14px;
      overflow: hidden; cursor: pointer; transition: all .25s;
    }
    .inf-card:hover { border-color: var(--gold); transform: translateY(-4px); box-shadow: 0 16px 40px rgba(13,27,75,.12); }
    .star { color: #f0b429; font-size: 14px; }
    .star-empty { color: #ddd; font-size: 14px; }
    .notif-dot {
      width: 8px; height: 8px; background: #ef4444;
      border-radius: 50%; position: absolute; top:2px; right:2px;
      border: 2px solid #fff;
    }
    .toast {
      position: fixed; bottom:28px; right:28px; z-index:9999;
      background: var(--navy); color:#fff; padding:12px 20px; border-radius:10px;
      font-size:13px; border-left:3px solid var(--gold);
      animation: fadeUp .4s ease; box-shadow:0 8px 28px rgba(0,0,0,.2);
    }
    .nav-tab {
      padding: 8px 18px; font-size:13px; font-weight:500; cursor:pointer;
      border-bottom: 2px solid transparent; color: var(--muted);
      transition: all .2s; white-space:nowrap; flex-shrink: 0;
    }
    .nav-tab.active { color: var(--navy); border-bottom-color: var(--gold); font-weight:700; }
    .nav-tab:hover:not(.active) { color: var(--navy); }
    .tab-row {
      display: flex;
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
      border-bottom: 1px solid var(--border);
      gap: 0;
      margin-bottom: 22px;
      scrollbar-width: none;
    }
    .tab-row::-webkit-scrollbar { display: none; }
    .nav-link { color:rgba(255,255,255,.85); font-size:13px; font-weight:400; letter-spacing:.05em; cursor:pointer; transition:color .2s; }
    .nav-link:hover { color:var(--gold-light); }
    .hero-geo { position:absolute; border:1px solid rgba(201,168,76,.15); border-radius:50%; pointer-events:none; }
    .feature-card { transition:transform .3s,box-shadow .3s; }
    .feature-card:hover { transform:translateY(-6px); box-shadow:0 20px 48px rgba(13,27,75,.14); }
    html { overflow-x: hidden; }
    body { overflow-x: hidden; min-width: 0; }
    .page-scroll { height: calc(100vh - 60px); overflow-y: auto; overflow-x: hidden; }
    .table-wrap {
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
      width: 100%;
      border-radius: 12px;
      border: 1px solid var(--border);
      background: #fff;
    }
    .table-wrap table { min-width: 600px; width: 100%; border-collapse: collapse; }
    .search-layout {
      display: grid;
      grid-template-columns: 280px 1fr;
      gap: 20px;
      align-items: start;
    }
    .filter-panel { position: sticky; top: 16px; }
    .kpi-grid-auto { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 14px; }
    @media (max-width: 768px) {
      :root { --sidebar-w: 0px; }
      .sidebar { width: 240px !important; transform: translateX(-240px); }
      .sidebar.open { transform: translateX(0); }
      .main-content { margin-left: 0 !important; }
      .topbar { padding: 0 12px !important; }
      .sidebar-item .sidebar-label { display: flex; }
      .mobile-stack  { flex-direction: column !important; }
      .mobile-full   { width: 100% !important; max-width: 100% !important; }
      .mobile-hide   { display: none !important; }
      .mobile-show   { display: flex !important; }
      .deal-body    { flex-direction: column !important; }
      .deal-sidebar { width: 100% !important; min-height: auto !important; border-right: none !important; border-bottom: 1px solid var(--border) !important; }
      .kpi-grid     { grid-template-columns: repeat(2, 1fr) !important; }
      .kpi-grid-auto{ grid-template-columns: repeat(2, 1fr) !important; }
      .feature-grid { grid-template-columns: 1fr !important; }
      .search-layout { grid-template-columns: 1fr !important; }
      .filter-panel  { position: static !important; }
      .auth-card { margin: 12px !important; padding: 24px 18px !important; }
      .page-inner { padding: 14px 12px !important; }
      .page-inner[style*="maxWidth"], .page-inner { max-width: 100% !important; box-sizing: border-box !important; }
      [data-page] { padding: 14px 12px !important; max-width: 100% !important; }
      .table-wrap { border-radius: 8px !important; }
      .table-wrap table { min-width: 560px; }
      .card-glass { border-radius: 10px !important; }
      .two-col { grid-template-columns: 1fr !important; }
      .two-col-left { width: 100% !important; min-width: 0 !important; }
      .page-scroll > .page-inner { max-width: 100%; overflow-x: visible; }
    }
    @media (max-width: 480px) {
      .kpi-grid     { grid-template-columns: 1fr 1fr !important; }
      .kpi-grid-auto{ grid-template-columns: 1fr 1fr !important; }
      .topbar-breadcrumb { display: none; }
      .toast { bottom: 14px; right: 14px; left: 14px; font-size: 12px; }
      [data-page] { padding: 10px 10px !important; }
    }
    .mobile-menu-btn {
      display: none;
      width: 36px; height: 36px; border-radius: 8px;
      background: var(--cream); border: 1px solid var(--border);
      align-items: center; justify-content: center;
      font-size: 18px; cursor: pointer; flex-shrink: 0;
    }
    @media (max-width: 768px) { .mobile-menu-btn { display: flex; } }
    .sidebar-overlay {
      display: none; position: fixed; inset: 0;
      background: rgba(0,0,0,.5); z-index: 49;
    }
    @media (max-width: 768px) {
      .sidebar-overlay.open { display: block; }
      .sidebar { z-index: 100; }
      .topbar { z-index: 99; }
    }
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
    .search-layout.filter-collapsed { grid-template-columns: 1fr !important; }
    .filter-panel.filter-collapsed { display: none; }
  `}</style>
);
}
const INFLUENCERS = [
  {
    id: 1,
    name: "nanase",
    handle: "@nanaseven7_u_u",
    avatar: "n",
    avatarBg: "linear-gradient(135deg,#a18cd1,#fbc2eb)",
    bio: "わーすたのリーダー・廣川奈々聖です🩰 かわいいもの・カフェ・お洋服が好き。ファッション/グルメ/ライフスタイル系の案件歓迎です！",
    platforms: ["Instagram", "TikTok", "X", "YouTube"],
    mainPlatform: "Instagram",
    followers: { Instagram: 54000, TikTok: 0, X: 0, YouTube: 0 },
    engagement: 3.8,
    gender: "女性",
    age: 26,
    location: "東京都",
    genres: ["ファッション", "美容・コスメ", "グルメ", "ライフスタイル", "エンタメ・芸能"],
    verified: true,
    deals: 23,
    rating: 4.9,
    price: 120000,
    products: [
      { id: "p1", name: "Instagramフィード投稿（1枚）", platform: "Instagram", type: "フィード", price: 120000 },
      { id: "p2", name: "Instagramリール（30秒）", platform: "Instagram", type: "リール", price: 180000 },
      { id: "p3", name: "TikTok動画（60秒）", platform: "TikTok", type: "動画", price: 95000 },
    ],
    reviews: [
      { rating: 5, comment: "レスポンスが早く、投稿クオリティも非常に高かった。次回もぜひお願いしたい。", date: "2026-01-15" },
      { rating: 5, comment: "ブランドの世界観を完璧に表現してくれた。フォロワーからの反応も抜群。", date: "2025-12-20" },
      { rating: 4, comment: "修正対応も丁寧で助かりました。", date: "2025-11-08" },
    ],
  },
  {
    id: 2,
    name: "Kenji Nakamura",
    handle: "@kenji_fitness",
    avatar: "KN",
    avatarBg: "linear-gradient(135deg,#4facfe,#00f2fe)",
    bio: "フィットネス・筋トレ系インフルエンサー。元プロアスリート。サプリ・ジム・ウェア系案件を得意とし、説得力のある実体験レビューが好評。",
    platforms: ["YouTube", "Instagram", "X"],
    mainPlatform: "YouTube",
    followers: { YouTube: 412000, Instagram: 156000, X: 89000 },
    engagement: 6.1,
    gender: "男性",
    age: 31,
    location: "大阪府",
    genres: ["フィットネス", "スポーツ", "ヘルス・ウェルネス"],
    verified: true,
    deals: 63,
    rating: 4.9,
    price: 200000,
    products: [
      { id: "p4", name: "YouTube動画内紹介（5分〜）", platform: "YouTube", type: "動画", price: 250000 },
      { id: "p5", name: "Instagramフィード投稿", platform: "Instagram", type: "フィード", price: 130000 },
    ],
    reviews: [
      { rating: 5, comment: "実体験に基づいたレビューで視聴者の信頼度が高く、CVRが過去最高でした。", date: "2026-01-22" },
      { rating: 5, comment: "プロ意識が高く、修正ゼロで完璧な仕上がり。", date: "2025-12-05" },
      { rating: 5, comment: "フォロワーとのエンゲージメントが本当に高い。", date: "2025-10-18" },
    ],
  },
  {
    id: 3,
    name: "Misa Hayashi",
    handle: "@misa_foodie",
    avatar: "MH",
    avatarBg: "linear-gradient(135deg,#fa709a,#fee140)",
    bio: "グルメ・料理系インフルエンサー。食べ歩きから家庭料理まで。撮影技術に定評があり、飲食店・食品ブランドからの依頼が絶えない。",
    platforms: ["Instagram", "YouTube"],
    mainPlatform: "Instagram",
    followers: { Instagram: 521000, YouTube: 73000 },
    engagement: 3.8,
    gender: "女性",
    age: 29,
    location: "神奈川県",
    genres: ["グルメ", "料理・レシピ", "ライフスタイル"],
    verified: true,
    deals: 89,
    rating: 4.7,
    price: 180000,
    products: [
      { id: "p6", name: "Instagramフィード（料理・グルメ特化）", platform: "Instagram", type: "フィード", price: 180000 },
      { id: "p7", name: "ストーリーズ（3枚セット）", platform: "Instagram", type: "ストーリーズ", price: 80000 },
    ],
    reviews: [
      { rating: 5, comment: "写真のクオリティが圧倒的。料理の魅力を最大限に引き出してくれた。", date: "2026-01-18" },
      { rating: 4, comment: "スケジュール調整も柔軟で助かりました。", date: "2025-12-10" },
    ],
  },
  {
    id: 4,
    name: "Ryo Matsumoto",
    handle: "@ryo_tech_life",
    avatar: "RM",
    avatarBg: "linear-gradient(135deg,#43e97b,#38f9d7)",
    bio: "テック・ガジェット系インフルエンサー。最新スマホ・PCレビューを中心に、BtoBサービスのレビューも積極展開中。ITリテラシー高めの層に強い影響力。",
    platforms: ["YouTube", "X", "TikTok"],
    mainPlatform: "YouTube",
    followers: { YouTube: 187000, X: 142000, TikTok: 64000 },
    engagement: 5.3,
    gender: "男性",
    age: 33,
    location: "東京都",
    genres: ["テック・ガジェット", "BtoB", "ライフスタイル"],
    verified: false,
    deals: 31,
    rating: 4.6,
    price: 150000,
    products: [
      { id: "p8", name: "YouTube詳細レビュー動画（10分〜）", platform: "YouTube", type: "動画", price: 200000 },
      { id: "p9", name: "Xでのスレッド投稿（5ツイート）", platform: "X", type: "テキスト", price: 60000 },
    ],
    reviews: [
      { rating: 5, comment: "テック系フォロワーへのリーチが抜群。想定以上の反響でした。", date: "2026-01-05" },
      { rating: 4, comment: "専門知識に基づいたレビューで信頼性が高い。", date: "2025-11-20" },
    ],
  },
  {
    id: 5,
    name: "Akane Yoshida",
    handle: "@akane_travel",
    avatar: "AY",
    avatarBg: "linear-gradient(135deg,#a18cd1,#fbc2eb)",
    bio: "旅行・ホテル専門インフルエンサー。年間50泊以上のホテル宿泊経験。高級ホテル・リゾートとの継続パートナーシップ実績あり。撮影・編集はすべて自前。",
    platforms: ["Instagram", "YouTube", "TikTok"],
    mainPlatform: "Instagram",
    followers: { Instagram: 342000, YouTube: 95000, TikTok: 178000 },
    engagement: 4.9,
    gender: "女性",
    age: 26,
    location: "東京都",
    genres: ["旅行・ホテル", "ライフスタイル", "グルメ"],
    verified: true,
    deals: 55,
    rating: 4.9,
    price: 160000,
    products: [
      { id: "p10", name: "Instagramフィード（旅行・ホテル特化）", platform: "Instagram", type: "フィード", price: 160000 },
      { id: "p11", name: "TikTok旅行動画（60秒）", platform: "TikTok", type: "動画", price: 120000 },
      { id: "p12", name: "YouTube旅行Vlog（フル尺）", platform: "YouTube", type: "動画", price: 320000 },
    ],
    reviews: [
      { rating: 5, comment: "ホテルの魅力を余すことなく表現。宿泊予約が急増しました。", date: "2026-01-20" },
      { rating: 5, comment: "撮影クオリティが本当にプロ級。再依頼確定です。", date: "2025-12-28" },
      { rating: 5, comment: "フォロワーとの交流も活発で、コメント欄が非常に盛り上がった。", date: "2025-11-15" },
    ],
  },
];
const DUMMY_DEALS = [
  { id: "D001", cast: "nanase", platform: "Instagram", campaign: "春コレクション ファッションPR", status: "検収中", statusColor: "#f59e0b", deadline: "2026-03-15", amount: 80000 },
  { id: "D002", cast: "Kenji Nakamura", platform: "YouTube", campaign: "新作プロテイン紹介", status: "進行中", statusColor: "#10b981", deadline: "2026-02-28", amount: 250000 },
  { id: "D003", cast: "Misa Hayashi", platform: "Instagram", campaign: "新メニューPR", status: "納品待ち", statusColor: "#3b82f6", deadline: "2026-03-05", amount: 180000 },
];
const DUMMY_NOTIFS = [
  { id: 1, icon: "✅", text: "nanase から納品が届きました", time: "10分前", unread: true },
  { id: 2, icon: "💬", text: "Kenji Nakamura からチャットメッセージが届きました", time: "1時間前", unread: true },
  { id: 3, icon: "📋", text: "「春季スキンケアキャンペーン」の応募が50件を突破しました", time: "3時間前", unread: false },
  { id: 4, icon: "🔔", text: "Misa Hayashi が取引を承諾しました", time: "昨日", unread: false },
  { id: 5, icon: "⭐", text: "新しいレビューが1件届きました", time: "2日前", unread: false },
];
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
  return <div className="gold-divider" style={{ margin: _my + "px 0" }} />;
}
function StarRating({ value, size }) {
  var _size = size !== undefined ? size : 14;
  return (
    <span style={{ fontSize: _size }}>
      {[1,2,3,4,5].map(function(i) { return (
        <span key={i} style={{ color: i <= Math.round(value) ? "#f0b429" : "#ddd" }}>★</span>
      );})}
    </span>
  );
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
  return <div className="toast">{msg}</div>;
}
function BuyerShell({ children, navigate, activePage, notifCount, menuOpenState, setMenuOpenState }) {
  const safe_notifCount = notifCount !== undefined ? notifCount : 2;
  const [showNotif, setShowNotif] = useState(false);
  const [notifs, setNotifs] = useState(DUMMY_NOTIFS);
  const [_menuOpen, _setMenuOpen] = useState(false);
  const menuOpen = menuOpenState !== undefined ? menuOpenState : _menuOpen;
  const setMenuOpen = menuOpenState !== undefined ? setMenuOpenState : _setMenuOpen;
  const navItems = [
    { key:"buyer-dashboard",    icon:"🏠", label:"ダッシュボード" },
    { key:"buyer-search",       icon:"🔍", label:"タレント検索" },
    { key:"buyer-projects",     icon:"📋", label:"案件管理" },
    { key:"buyer-project-new",  icon:"✏️", label:"案件掲載" },
    { key:"buyer-deals",        icon:"💼", label:"取引管理" },
    { key:"buyer-dm",           icon:"💬", label:"DM" },
    { key:"buyer-schedule",     icon:"📅", label:"スケジュール" },
    { key:"buyer-subaccounts",  icon:"🏢", label:"アカウント管理" },
    { key:"buyer-profile",      icon:"👤", label:"プロフィール" },
    { key:"buyer-settings",     icon:"⚙️", label:"設定" },
  ];
  const unreadCount = notifs.filter(n => n.unread).length;
  return (
    <div className="app-shell">
      {}
      <div className={`sidebar-overlay${menuOpen?" open":""}`} onClick={() => setMenuOpen(false)} />
      {}
      <div className={`sidebar${menuOpen?" open":""}`}>
        <div style={{ padding:"20px 16px 16px" }}>
          <Logo onClick={() => navigate("lp")} />
          <div style={{ marginTop:10, fontSize:10, color:"rgba(255,255,255,.35)", letterSpacing:".1em", paddingLeft:2 }}>発注者ポータル</div>
        </div>
        <div className="gold-divider" style={{ margin:"0 16px" }} />
        <div style={{ padding:"8px 0", flex:1, overflowY:"auto", minHeight:0 }}>
          <div className="sidebar-section">メインメニュー</div>
          {navItems.map(item => (
            <div key={item.key} className={`sidebar-item${activePage===item.key?" active":""}`}
              onClick={() => navigate(item.key)}>
              <span style={{ fontSize:15, position:"relative" }}>
                {item.icon}
                {item.key==="buyer-dm" && <span style={{ position:"absolute", top:-4, right:-6, width:8, height:8, background:"#ef4444", borderRadius:"50%" }} />}
              </span>
              <span className="sidebar-label" style={{ display:"flex", alignItems:"center", gap:6 }}>
                {item.label}
                {item.key==="buyer-dm" && <span style={{ fontSize:9, background:"#ef4444", color:"#fff", borderRadius:8, padding:"1px 5px", fontWeight:700 }}>2</span>}
              </span>
            </div>
          ))}
        </div>
        <div style={{ padding:"16px" }}>
          <div style={{ background:"rgba(201,168,76,.08)", border:"1px solid rgba(201,168,76,.2)", borderRadius:10, padding:"12px", cursor:"pointer", transition:"all .2s" }}
            onMouseOver={e=>{e.currentTarget.style.background="rgba(201,168,76,.16)";}}
            onMouseOut={e=>{e.currentTarget.style.background="rgba(201,168,76,.08)";}}
            onClick={() => navigate("buyer-settings")}>
            <div style={{ fontSize:11, color:"var(--gold-light)", fontWeight:600, marginBottom:4 }}>✦ Businessプラン契約中</div>
            <div style={{ fontSize:11, color:"rgba(255,255,255,.5)", lineHeight:1.6 }}>無制限スカウト<br />優先表示スコア付き</div>
            <div style={{ marginTop:6, fontSize:10, color:"var(--gold)", fontWeight:600 }}>アップグレード →</div>
          </div>
          <div style={{ marginTop:12, fontSize:12, color:"rgba(255,255,255,.4)", cursor:"pointer", padding:"6px 4px" }} onClick={() => navigate("lp")}>← サイトトップへ</div>
        </div>
      </div>
      {}
      <div className="main-content">
        {}
        <div className="topbar">
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div className="mobile-menu-btn" onClick={() => setMenuOpen(v => !v)}>☰</div>
            <div style={{ display:"flex", alignItems:"center", gap:6 }} className="topbar-breadcrumb">
              <span style={{ fontSize:12, color:"var(--muted)" }}>発注者</span>
              <span style={{ color:"var(--border)", fontSize:12 }}>/</span>
              <span style={{ fontSize:13, fontWeight:600, color:"var(--navy)" }}>
                {(navItems.find(n => n.key === activePage) || {label:""}).label}
              </span>
            </div>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:16 }}>
            {}
            <div style={{ position:"relative", cursor:"pointer" }} onClick={() => setShowNotif(v => !v)}>
              <div style={{
                width:36, height:36, borderRadius:8,
                background: showNotif ? "#fff5d6" : "var(--cream)",
                border:`1px solid ${showNotif ? "var(--gold)" : "var(--border)"}`,
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:16, transition:"all .2s",
              }}>🔔</div>
              {unreadCount > 0 && (
                <div style={{
                  position:"absolute", top:-4, right:-4,
                  width:18, height:18, background:"#ef4444",
                  borderRadius:"50%", border:"2px solid #fff",
                  fontSize:9, fontWeight:700, color:"#fff",
                  display:"flex", alignItems:"center", justifyContent:"center",
                }}>{unreadCount}</div>
              )}
              {}
              {showNotif && (
                <div style={{
                  position:"absolute", top:44, right:0,
                  width:320, background:"#fff",
                  borderRadius:12, border:"1px solid var(--border)",
                  boxShadow:"0 16px 48px rgba(13,27,75,.14)",
                  animation:"notifDrop .25s ease",
                  zIndex:200,
                }}>
                  <div className="tab-row" style={{ padding:"14px 16px 10px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                    <span style={{ fontWeight:700, fontSize:13, color:"var(--navy)" }}>通知</span>
                    <span style={{ fontSize:11, color:"var(--gold)", cursor:"pointer" }}
                      onClick={() => setNotifs(ns => ns.map(n => ({...n, unread:false})))}>
                      すべて既読
                    </span>
                  </div>
                  {notifs.map(n => (
                    <div key={n.id} style={{
                      display:"flex", alignItems:"flex-start", gap:10,
                      padding:"10px 16px",
                      background: n.unread ? "rgba(201,168,76,.05)" : "transparent",
                      borderBottom:"1px solid var(--border)",
                      cursor:"pointer",
                    }} onClick={() => setNotifs(ns => ns.map(x => x.id===n.id ? {...x,unread:false} : x))}>
                      <span style={{ fontSize:18 }}>{n.icon}</span>
                      <div style={{ flex:1 }}>
                        <div style={{ fontSize:12, color:"var(--text)", lineHeight:1.5 }}>{n.text}</div>
                        <div style={{ fontSize:10, color:"var(--muted)", marginTop:2 }}>{n.time}</div>
                      </div>
                      {n.unread && <div style={{ width:7, height:7, background:"#ef4444", borderRadius:"50%", marginTop:4, flexShrink:0 }} />}
                    </div>
                  ))}
                </div>
              )}
            </div>
            {}
            <div style={{ display:"flex", alignItems:"center", gap:8, cursor:"pointer" }}>
              <div style={{
                width:32, height:32, borderRadius:"50%",
                background:"linear-gradient(135deg,var(--navy),var(--navy-light))",
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:13, fontWeight:700, color:"#fff",
              }}>山</div>
              <div>
                <div style={{ fontSize:12, fontWeight:600, color:"var(--navy)" }}>山田 太郎</div>
                <div style={{ fontSize:10, color:"var(--muted)" }}>株式会社サンプル · Admin</div>
              </div>
            </div>
          </div>
        </div>
        {}
        <div className="page-scroll" style={{ background:"#f5f3ee" }}>
          {children}
        </div>
      </div>
    </div>
  );
};
function BuyerDashboardPage({ navigate }) {
  const isMock = !isSupabaseConfigured();
  const [kpiCards, setKpiCards] = useState([
    { label:"進行中の取引", value:"3", icon:"💼", color:"#3b82f6" },
    { label:"今月の支出", value:"¥550,000", icon:"💰", color:"#10b981" },
    { label:"募集中の案件", value:"2", icon:"📢", color:"#f59e0b" },
    { label:"承認待ち納品", value:"1", icon:"📦", color:"#ef4444" },
  ]);
  const [deals, setDeals] = useState(DUMMY_DEALS);
  const [notifs, setNotifs] = useState(DUMMY_NOTIFS);
  const [userName, setUserName] = useState("山田");
  useEffect(() => {
    if (isMock) return;
    (async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;
        const { data: profile } = await supabase.from("profiles").select("display_name").eq("id", user.id).single();
        if (profile) setUserName(profile.display_name || "ユーザー");
        // Load active deals
        const { data: dealData } = await supabase.from("deals").select("*, seller:profiles!seller_id(display_name, handle)").eq("buyer_id", user.id).neq("status", "completed").neq("status", "cancelled").order("created_at", { ascending: false }).limit(5);
        if (dealData && dealData.length) {
          const statusMap = { pending:"承認待ち", accepted:"承認済み", in_progress:"進行中", delivered:"納品済み", revision:"差戻し", reviewing:"検収中" };
          const colorMap = { pending:"#6b7280", accepted:"#10b981", in_progress:"#3b82f6", delivered:"#8b5cf6", revision:"#ef4444", reviewing:"#f59e0b" };
          setDeals(dealData.map(d => ({ id: d.id.slice(0,8), campaign: d.project?.title || "取引", cast: d.seller?.display_name || "", platform: d.platform || "Instagram", status: statusMap[d.status] || d.status, statusColor: colorMap[d.status] || "#6b7280", amount: d.amount, deadline: d.deadline ? new Date(d.deadline).toLocaleDateString("ja-JP") : "" })));
        }
        // Load KPIs
        const { count: activeDeals } = await supabase.from("deals").select("*", { count: "exact", head: true }).eq("buyer_id", user.id).in("status", ["in_progress", "delivered", "reviewing"]);
        const { count: openProjects } = await supabase.from("projects").select("*", { count: "exact", head: true }).eq("buyer_id", user.id).eq("status", "open");
        const { count: pendingDelivery } = await supabase.from("deals").select("*", { count: "exact", head: true }).eq("buyer_id", user.id).eq("status", "reviewing");
        setKpiCards([
          { label:"進行中の取引", value: String(activeDeals || 0), icon:"💼", color:"#3b82f6" },
          { label:"今月の支出", value:"¥0", icon:"💰", color:"#10b981" },
          { label:"募集中の案件", value: String(openProjects || 0), icon:"📢", color:"#f59e0b" },
          { label:"承認待ち納品", value: String(pendingDelivery || 0), icon:"📦", color:"#ef4444" },
        ]);
        // Load notifications
        const { data: notifData } = await supabase.from("notifications").select("*").eq("user_id", user.id).order("created_at", { ascending: false }).limit(5);
        if (notifData && notifData.length) {
          setNotifs(notifData.map(n => ({ id: n.id, text: n.title, time: new Date(n.created_at).toLocaleString("ja-JP"), unread: !n.read })));
        }
      } catch (e) { console.error("Dashboard load error:", e); }
    })();
  }, []);
  return (
    <BuyerShell navigate={navigate} activePage="buyer-dashboard">
      <div className="page-inner" style={{ padding:"28px 32px", maxWidth:1200 }}>
        {}
        <div className="animate-fadeUp" style={{ marginBottom:28 }}>
          <h1 className="font-serif" style={{ fontSize:28, fontWeight:600, color:"var(--navy)", letterSpacing:".02em" }}>
            おはようございます、{userName}様 ✦
          </h1>
          <p style={{ color:"var(--muted)", fontSize:13, marginTop:4 }}>
            2026年3月3日（火）｜進行中の取引が3件あります
          </p>
        </div>
        {}
        <div className="animate-fadeUp delay-100" style={{
          display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",
          gap:16, marginBottom:28,
        }}>
          {kpiCards.map((k,i) => (
            <div key={i} className="card-glass" style={{ padding:"20px 22px" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                <div>
                  <div style={{ fontSize:11, color:"var(--muted)", letterSpacing:".08em", marginBottom:8, textTransform:"uppercase" }}>
                    {k.label}
                  </div>
                  <div className="num-display" style={{ fontSize:28, fontWeight:700, color:"var(--navy)", lineHeight:1 }}>
                    {k.value}
                  </div>
                </div>
                <div style={{
                  width:40, height:40, borderRadius:10, fontSize:18,
                  background: k.color+"18", display:"flex", alignItems:"center", justifyContent:"center",
                }}>{k.icon}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 340px", gap:20, alignItems:"start" }}>
          {}
          <div className="animate-fadeUp delay-200">
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
              <h2 style={{ fontSize:15, fontWeight:700, color:"var(--navy)" }}>進行中の取引</h2>
              <span
                style={{ fontSize:12, color:"var(--gold)", cursor:"pointer", fontWeight:600 }}
                onClick={() => navigate("buyer-deals")}
              >すべて見る →</span>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
              {deals.map((d,i) => (
                <div key={i} className="card-glass card-hover" style={{ padding:"18px 20px" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                    <div style={{ flex:1 }}>
                      <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:6 }}>
                        <span style={{ fontSize:12, color:"var(--muted)", fontWeight:600 }}>#{d.id}</span>
                        <span className="badge-status" style={{
                          background: d.statusColor+"18", color: d.statusColor,
                          border:`1px solid ${d.statusColor}40`,
                        }}>{d.status}</span>
                      </div>
                      <div style={{ fontWeight:600, fontSize:14, color:"var(--navy)", marginBottom:4 }}>
                        {d.campaign}
                      </div>
                      <div style={{ display:"flex", alignItems:"center", gap:10, fontSize:12, color:"var(--muted)" }}>
                        <span>👤 {d.cast}</span>
                        <PlatformBadge platform={d.platform} />
                      </div>
                    </div>
                    <div style={{ textAlign:"right" }}>
                      <div style={{ fontSize:14, fontWeight:700, color:"var(--navy)" }}>
                        ¥{d.amount.toLocaleString()}
                      </div>
                      <div style={{ fontSize:11, color:"var(--muted)", marginTop:2 }}>
                        期限 {d.deadline}
                      </div>
                      <button
                        className="btn-outline"
                        style={{ marginTop:8, padding:"5px 14px", borderRadius:6, fontSize:11 }}
                        onClick={() => navigate("buyer-deal-detail")}
                      >詳細</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {}
          <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
            {}
            <div className="card-glass animate-fadeUp delay-300" style={{ padding:"20px" }}>
              <h3 style={{ fontSize:13, fontWeight:700, color:"var(--navy)", marginBottom:14 }}>クイックアクション</h3>
              <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                <button
                  className="btn-gold"
                  style={{ width:"100%", padding:"11px", borderRadius:8, fontSize:13 }}
                  onClick={() => navigate("buyer-project-new")}
                >
                  ＋ 新規案件を作成
                </button>
                <button
                  className="btn-navy"
                  style={{ width:"100%", padding:"11px", borderRadius:8, fontSize:13 }}
                  onClick={() => navigate("buyer-search")}
                >
                  🔍 キャストを探す
                </button>
              </div>
            </div>
            {}
            <div className="card-glass animate-fadeUp delay-400" style={{ padding:"20px" }}>
              <h3 style={{ fontSize:13, fontWeight:700, color:"var(--navy)", marginBottom:14 }}>最近の通知</h3>
              <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                {notifs.slice(0,4).map(n => (
                  <div key={n.id} style={{
                    display:"flex", gap:10, padding:"8px 0",
                    borderBottom:"1px solid var(--border)",
                    opacity: n.unread ? 1 : 0.6,
                  }}>
                    <span style={{ fontSize:16 }}>{n.icon}</span>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:11, lineHeight:1.5, color:"var(--text)", fontWeight: n.unread ? 600 : 400 }}>
                        {n.text}
                      </div>
                      <div style={{ fontSize:10, color:"var(--muted)", marginTop:2 }}>{n.time}</div>
                    </div>
                    {n.unread && <div style={{ width:6, height:6, background:"#ef4444", borderRadius:"50%", marginTop:4, flexShrink:0 }} />}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </BuyerShell>
  );
};
function CastSearchPage({ navigate }) {
  const [tab, setTab] = useState("cast");
  const ALL_PREFS = [
    "北海道","青森県","岩手県","宮城県","秋田県","山形県","福島県",
    "茨城県","栃木県","群馬県","埼玉県","千葉県","東京都","神奈川県",
    "新潟県","富山県","石川県","福井県","山梨県","長野県","岐阜県",
    "静岡県","愛知県","三重県","滋賀県","京都府","大阪府","兵庫県",
    "奈良県","和歌山県","鳥取県","島根県","岡山県","広島県","山口県",
    "徳島県","香川県","愛媛県","高知県","福岡県","佐賀県","長崎県",
    "熊本県","大分県","宮崎県","鹿児島県","沖縄県","海外"
  ];
  const allGenres = [
    "美容・コスメ","スキンケア","ファッション","グルメ","料理・レシピ",
    "旅行・ホテル","ライフスタイル","フィットネス","スポーツ","ヘルス・ウェルネス",
    "テック・ガジェット","ゲーム","エンタメ・芸能","音楽","BtoB",
    "育児・子育て","ペット","ビジネス・マネー","教育","アウトドア",
    "インテリア・DIY","アート・クリエイティブ","車・バイク","その他",
  ];
  const FOLLOW_PLATFORMS = ["合計","Instagram","TikTok","YouTube","X"];
  const MEDIA_OPTIONS = ["Instagram","X","TikTok","YouTube","その他"];
  const IMP_ENG_PLATFORMS = ["合計","Instagram","X","TikTok","YouTube","その他"];
  const REQUEST_CATEGORIES = [
    { value:"sns",        label:"SNS投稿",            icon:"📱" },
    { value:"photo",      label:"撮影・写真",          icon:"📸" },
    { value:"interview",  label:"取材・インタビュー",  icon:"🎤" },
    { value:"tv",         label:"番組出演・タレント",  icon:"📺" },
    { value:"event",      label:"イベント出演・登壇",  icon:"🎪" },
    { value:"live",       label:"ライブ配信・コラボ",  icon:"🎥" },
    { value:"ambassador", label:"アンバサダー・長期",  icon:"✦"  },
    { value:"other",      label:"その他",              icon:"📋" },
  ];
  const POST_FREQ_OPTIONS = ["毎日","週2〜3回以上","月2〜3回以上","月1回以下"];
  const TALENT_BADGE_OPTIONS = [
    { value:"",      label:"すべて" },
    { value:"VIP",   label:"✦ VIPのみ" },
    { value:"優良",  label:"🏅 優良のみ" },
  ];
  const isPro = true; // mock: assume pro+ plan
  const [filters, setFilters] = useState({
    gender:"", ageMin:"", ageMax:"",
    mediaPlatforms:[],    // 対応媒体 (multi)
    locations:[],         // 地域 (multi)
    requestCategories:[], // 依頼カテゴリ (multi)
    genres:[],
    followPlatform:"合計", followMin:"", followMax:"",
    impPlatform:"合計", impMin:"", impMax:"",
    engPlatform:"合計", engMin:"", engMax:"",
    priceMin:"", priceMax:"",
    availability:"",
    postFreq:"",
    talentBadge:"",
  });
  const setF = (k,v) => setFilters(f=>({...f,[k]:v}));
  const toggleArr = (k,v) => setF(k, filters[k].includes(v) ? filters[k].filter(x=>x!==v) : [...filters[k],v]);
  const [results, setResults] = useState(INFLUENCERS);
  const [searchLoading, setSearchLoading] = useState(false);
  const isMock = !isSupabaseConfigured();
  function applyFilters() {
    if (isMock) {
      // Mock mode: filter local data
      let r = [...INFLUENCERS];
      if (filters.gender) r = r.filter(inf => inf.gender === filters.gender);
      if (filters.locations.length) r = r.filter(inf => filters.locations.includes(inf.location));
      if (filters.genres.length) r = r.filter(inf => filters.genres.some(g => inf.genres.includes(g)));
      if (filters.mediaPlatforms.length) r = r.filter(inf => filters.mediaPlatforms.some(p => Object.keys(inf.followers).includes(p)));
      if (filters.followMin || filters.followMax) {
        r = r.filter(inf => {
          let val = filters.followPlatform === "合計" ? Object.values(inf.followers).reduce((a,b)=>a+b,0) : (inf.followers[filters.followPlatform]||0);
          if (filters.followMin && val < Number(filters.followMin)) return false;
          if (filters.followMax && val > Number(filters.followMax)) return false;
          return true;
        });
      }
      if (filters.engMin) r = r.filter(inf => inf.engagement >= Number(filters.engMin));
      if (filters.engMax) r = r.filter(inf => inf.engagement <= Number(filters.engMax));
      setResults(r);
      return;
    }
    // Real mode: query Supabase
    setSearchLoading(true);
    (async () => {
      try {
        let q = supabase.from("profiles").select("*, products(*), ranking_scores(base_score, manual_score)")
          .in("role", ["seller", "both"]).eq("status", "active").eq("visibility", "public");
        const genderMap = {"男性":"male","女性":"female","その他":"other"};
        if (filters.gender && genderMap[filters.gender]) q = q.eq("gender", genderMap[filters.gender]);
        if (filters.locations.length) q = q.in("location", filters.locations);
        if (filters.genres.length) q = q.overlaps("genres", filters.genres);
        if (filters.ageMin) q = q.gte("age", parseInt(filters.ageMin));
        if (filters.ageMax) q = q.lte("age", parseInt(filters.ageMax));
        q = q.order("created_at", { ascending: false }).limit(50);
        const { data, error } = await q;
        if (error) throw error;
        // Transform DB profiles to match existing UI format
        const mapped = (data || []).map(p => {
          const plats = p.platforms || [];
          const followers = {};
          let totalFollowers = 0;
          let totalEng = 0;
          let engCount = 0;
          plats.forEach(pl => {
            followers[pl.platform === "instagram" ? "Instagram" : pl.platform === "tiktok" ? "TikTok" : pl.platform === "youtube" ? "YouTube" : "X"] = pl.followers || 0;
            totalFollowers += pl.followers || 0;
            if (pl.engagement) { totalEng += pl.engagement; engCount++; }
          });
          return {
            id: p.id, name: p.display_name, handle: p.handle || "", avatar: p.avatar_url || "",
            bio: p.bio || "", platforms: plats.map(pl => pl.platform), followers,
            engagement: engCount ? totalEng / engCount : 0,
            gender: p.gender === "male" ? "男性" : p.gender === "female" ? "女性" : "その他",
            age: p.age || 0, location: p.location || "", genres: p.genres || [],
            verified: p.verified_badge, deals: p.total_deals, rating: p.avg_rating || 0,
            price: (p.products || [])[0]?.price || 0,
            products: (p.products || []).map(pr => ({ id: pr.id, name: pr.name, platform: pr.platform, type: pr.type, price: pr.price, desc: pr.description, delivery: pr.delivery_days })),
            reviews: [],
          };
        });
        setResults(mapped);
      } catch (e) { console.error("Search error:", e); }
      finally { setSearchLoading(false); }
    })();
  };
  const allSlots = INFLUENCERS.flatMap(inf => inf.products.map(p => ({ ...p, influencer: inf })));
  const filteredSlots = allSlots.filter(s => {
    if (filters.mediaPlatforms.length && !filters.mediaPlatforms.includes(s.platform)) return false;
    if (filters.priceMin && s.price*1.3 < Number(filters.priceMin)) return false;
    if (filters.priceMax && s.price*1.3 > Number(filters.priceMax)) return false;
    return true;
  });
  const [filtersOpen, setFiltersOpen] = useState(true);
  const renderFilters = (isSlotTab) => (
    <div>
      <button className="filter-drawer-toggle" onClick={() => setFiltersOpen(v=>!v)}>
        <span>{filtersOpen ? "⊟ 絞り込みを閉じる" : "⊞ 絞り込みを開く"}</span>
      </button>
      <div className={"card-glass filter-drawer" + (filtersOpen ? "" : " closed")} style={{ padding:"20px" }}>
      <h3 style={{ fontSize:13, fontWeight:700, color:"var(--navy)", marginBottom:16 }}>絞り込み条件</h3>
      <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
        {}
        {!isSlotTab && (
          <div>
            <label className="form-label">性別</label>
            <select className="input-field" value={filters.gender} onChange={e=>setF("gender",e.target.value)}>
              <option value="">指定なし</option><option>男性</option><option>女性</option><option>その他</option>
            </select>
          </div>
        )}
        {}
        {!isSlotTab && (
          <div>
            <label className="form-label">年齢</label>
            <div style={{ display:"flex", gap:6, alignItems:"center" }}>
              <input className="input-field" placeholder="20" style={{ width:64 }} value={filters.ageMin} onChange={e=>setF("ageMin",e.target.value)} />
              <span style={{ color:"var(--muted)", fontSize:12 }}>〜</span>
              <input className="input-field" placeholder="40" style={{ width:64 }} value={filters.ageMax} onChange={e=>setF("ageMax",e.target.value)} />
              <span style={{ color:"var(--muted)", fontSize:12 }}>歳</span>
            </div>
          </div>
        )}
        {}
        <div>
          <label className="form-label">対応媒体</label>
          <div style={{ display:"flex", flexWrap:"wrap", gap:4, marginTop:4 }}>
            {MEDIA_OPTIONS.map(p => (
              <span key={p} onClick={() => toggleArr("mediaPlatforms",p)}
                style={{ fontSize:10, padding:"4px 10px", borderRadius:12, cursor:"pointer", fontWeight:600, fontFamily:"inherit",
                  background:filters.mediaPlatforms.includes(p)?"var(--navy)":"var(--cream)",
                  color:filters.mediaPlatforms.includes(p)?"#fff":"var(--text)",
                  border:`1px solid ${filters.mediaPlatforms.includes(p)?"var(--navy)":"var(--border)"}`,
                  transition:"all .15s" }}>
                {p}
              </span>
            ))}
          </div>
          {filters.mediaPlatforms.length > 0 && (
            <div style={{ fontSize:9, color:"var(--muted)", marginTop:3 }}>複数選択中：{filters.mediaPlatforms.join("・")}</div>
          )}
        </div>
        {}
        <div>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:4 }}>
            <label className="form-label" style={{ marginBottom:0 }}>フォロワー数</label>
            <select value={filters.followPlatform} onChange={e=>setF("followPlatform",e.target.value)}
              style={{ fontSize:10, padding:"2px 6px", borderRadius:5, border:"1px solid var(--border)", color:"var(--navy)", fontWeight:600, background:"#fff", cursor:"pointer", outline:"none" }}>
              {FOLLOW_PLATFORMS.map(p => <option key={p}>{p}</option>)}
            </select>
          </div>
          <div style={{ fontSize:10, color:"var(--muted)", marginBottom:5 }}>
            {filters.followPlatform === "合計" ? "全媒体フォロワーの合計値" : `${filters.followPlatform} のフォロワー数`}
          </div>
          <div style={{ display:"flex", gap:6, alignItems:"center" }}>
            <input className="input-field" placeholder="10,000" style={{ width:88 }} value={filters.followMin} onChange={e=>setF("followMin",e.target.value)} />
            <span style={{ color:"var(--muted)", fontSize:12 }}>〜</span>
            <input className="input-field" placeholder="500,000" style={{ width:88 }} value={filters.followMax} onChange={e=>setF("followMax",e.target.value)} />
          </div>
        </div>
        {}
        <div style={{ background:"rgba(13,27,75,.03)", borderRadius:8, padding:"10px 12px", border:"1px solid rgba(13,27,75,.07)" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
            <label className="form-label" style={{ marginBottom:0, fontSize:11 }}>月間IMP・ENG（媒体指定）</label>
            <select value={filters.impPlatform} onChange={e=>{ setF("impPlatform",e.target.value); setF("engPlatform",e.target.value); }}
              style={{ fontSize:10, padding:"2px 6px", borderRadius:5, border:"1px solid var(--border)", color:"var(--navy)", fontWeight:700, background:"#fff", cursor:"pointer", outline:"none" }}>
              {IMP_ENG_PLATFORMS.map(p => <option key={p}>{p}</option>)}
            </select>
          </div>
          <div style={{ fontSize:10, color:"var(--muted)", marginBottom:8 }}>{filters.impPlatform} のデータで絞り込みます</div>
          <label className="form-label" style={{ fontSize:10 }}>月間IMP数</label>
          <div style={{ display:"flex", gap:5, alignItems:"center", marginBottom:8 }}>
            <input className="input-field" placeholder="50,000" style={{ width:80 }} value={filters.impMin} onChange={e=>setF("impMin",e.target.value)} />
            <span style={{ color:"var(--muted)", fontSize:11 }}>〜</span>
            <input className="input-field" placeholder="500,000" style={{ width:80 }} value={filters.impMax} onChange={e=>setF("impMax",e.target.value)} />
          </div>
          <label className="form-label" style={{ fontSize:10 }}>平均エンゲージメント率（%）</label>
          <div style={{ display:"flex", gap:5, alignItems:"center" }}>
            <input className="input-field" placeholder="1.0" style={{ width:68 }} value={filters.engMin} onChange={e=>setF("engMin",e.target.value)} />
            <span style={{ color:"var(--muted)", fontSize:11 }}>〜</span>
            <input className="input-field" placeholder="10.0" style={{ width:68 }} value={filters.engMax} onChange={e=>setF("engMax",e.target.value)} />
            <span style={{ color:"var(--muted)", fontSize:11 }}>%</span>
          </div>
        </div>
        {}
        <div>
          <label className="form-label">価格レンジ（円・発注者表示額）</label>
          <div style={{ display:"flex", gap:6, alignItems:"center" }}>
            <input className="input-field" placeholder="50,000" style={{ width:82 }} value={filters.priceMin} onChange={e=>setF("priceMin",e.target.value)} />
            <span style={{ color:"var(--muted)", fontSize:12 }}>〜</span>
            <input className="input-field" placeholder="300,000" style={{ width:82 }} value={filters.priceMax} onChange={e=>setF("priceMax",e.target.value)} />
          </div>
          <div style={{ fontSize:10, color:"var(--muted)", marginTop:3 }}>※手数料30%上乗せ後の発注者表示額</div>
        </div>
        {}
        <div>
          <label className="form-label">地域（複数選択可）</label>
          <div style={{ maxHeight:140, overflowY:"auto", display:"flex", flexWrap:"wrap", gap:3, marginTop:4,
            padding:"6px", borderRadius:6, border:"1px solid var(--border)", background:"#fafaf8" }}>
            {ALL_PREFS.map(p => (
              <span key={p} onClick={() => toggleArr("locations",p)}
                style={{ fontSize:9, padding:"3px 7px", borderRadius:10, cursor:"pointer", fontWeight:600, fontFamily:"inherit",
                  background:filters.locations.includes(p)?"var(--navy)":"transparent",
                  color:filters.locations.includes(p)?"#fff":"var(--text)",
                  border:`1px solid ${filters.locations.includes(p)?"var(--navy)":"transparent"}`,
                  transition:"all .12s" }}>
                {p}
              </span>
            ))}
          </div>
          {filters.locations.length > 0 && (
            <div style={{ fontSize:9, color:"var(--gold)", marginTop:4, fontWeight:600 }}>{filters.locations.length}件選択中</div>
          )}
        </div>
        {}
        <div>
          <label className="form-label">依頼カテゴリ（複数選択可）</label>
          <div style={{ display:"flex", flexWrap:"wrap", gap:4, marginTop:4 }}>
            {REQUEST_CATEGORIES.map(c => (
              <span key={c.value} onClick={() => toggleArr("requestCategories",c.value)}
                style={{ fontSize:10, padding:"4px 9px", borderRadius:12, cursor:"pointer", fontWeight:600, fontFamily:"inherit",
                  background:filters.requestCategories.includes(c.value)?"var(--navy)":"var(--cream)",
                  color:filters.requestCategories.includes(c.value)?"#fff":"var(--text)",
                  border:`1px solid ${filters.requestCategories.includes(c.value)?"var(--navy)":"var(--border)"}`,
                  transition:"all .15s" }}>
                {c.icon} {c.label}
              </span>
            ))}
          </div>
        </div>
        {}
        <div>
          <label className="form-label">得意ジャンル</label>
          <div style={{ display:"flex", flexWrap:"wrap", gap:4, marginTop:4 }}>
            {allGenres.map(g => (
              <span key={g} className={`tag-chip${filters.genres.includes(g)?" selected":""}`} onClick={() => toggleArr("genres",g)} style={{ fontSize:10 }}>{g}</span>
            ))}
          </div>
        </div>
        {}
        <div>
          <label className="form-label">稼働状況</label>
          <div style={{ display:"flex", gap:5, flexWrap:"wrap" }}>
            {["すべて","対応可能","要相談","対応不可"].map(s => (
              <span key={s} onClick={() => setF("availability", s==="すべて"?"":s)}
                style={{ fontSize:10, padding:"4px 9px", borderRadius:10, cursor:"pointer", fontWeight:600,
                  background:(filters.availability===(s==="すべて"?"":s))?"var(--navy)":"var(--cream)",
                  color:(filters.availability===(s==="すべて"?"":s))?"#fff":"var(--text)",
                  border:"1px solid var(--border)", transition:"all .15s", fontFamily:"inherit" }}>{s}</span>
            ))}
          </div>
        </div>
        {}
        <div>
          <label className="form-label">投稿頻度</label>
          <select className="input-field" value={filters.postFreq} onChange={e=>setF("postFreq",e.target.value)}>
            <option value="">指定なし</option>
            {POST_FREQ_OPTIONS.map(o => <option key={o}>{o}</option>)}
          </select>
        </div>
        {}
        <div>
          <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:4 }}>
            <label className="form-label" style={{ marginBottom:0 }}>タレントバッジ</label>
            {!isPro && <span style={{ fontSize:9, background:"rgba(201,168,76,.15)", color:"var(--gold)", padding:"1px 6px", borderRadius:6, fontWeight:700 }}>Pro以上</span>}
          </div>
          {isPro ? (
            <div style={{ display:"flex", gap:5, flexWrap:"wrap" }}>
              {TALENT_BADGE_OPTIONS.map(b => (
                <span key={b.value} onClick={() => setF("talentBadge",b.value)}
                  style={{ fontSize:10, padding:"4px 10px", borderRadius:10, cursor:"pointer", fontWeight:600,
                    background:filters.talentBadge===b.value?"var(--navy)":"var(--cream)",
                    color:filters.talentBadge===b.value?"#fff":"var(--text)",
                    border:`1px solid ${filters.talentBadge===b.value?"var(--navy)":"var(--border)"}`,
                    transition:"all .15s", fontFamily:"inherit" }}>{b.label}</span>
              ))}
            </div>
          ) : (
            <div style={{ fontSize:11, color:"var(--muted)", padding:"8px 12px", borderRadius:7, border:"1px dashed var(--border)", textAlign:"center", cursor:"pointer" }}
              onClick={() => {}}>
              🔒 Proプランにアップグレードして利用
            </div>
          )}
          {isPro && filters.talentBadge && (
            <div style={{ fontSize:9, color:"var(--muted)", marginTop:3 }}>※タレントが露出を許可している場合のみ表示されます</div>
          )}
        </div>
      </div>
      <div style={{ display:"flex", gap:8, marginTop:18 }}>
        <button className="btn-gold" style={{ flex:1, padding:"10px", borderRadius:7, fontSize:12 }} onClick={applyFilters}>検索する</button>
        <button className="btn-ghost" style={{ padding:"10px 12px", borderRadius:7, fontSize:12 }} onClick={() => {
          setFilters({gender:"",ageMin:"",ageMax:"",mediaPlatforms:[],locations:[],requestCategories:[],genres:[],followPlatform:"合計",followMin:"",followMax:"",impPlatform:"合計",impMin:"",impMax:"",engPlatform:"合計",engMin:"",engMax:"",priceMin:"",priceMax:"",availability:"",postFreq:"",talentBadge:""});
          setResults(INFLUENCERS);
        }}>リセット</button>
      </div>
      </div>
    </div>
  );
  return (
    <BuyerShell navigate={navigate} activePage="buyer-search">
      <div className="page-inner" style={{ padding:"24px 28px", maxWidth:1300 }}>
        <div style={{ marginBottom:20 }}>
          <h1 className="font-serif" style={{ fontSize:26, fontWeight:600, color:"var(--navy)" }}>タレント検索</h1>
          <p style={{ color:"var(--muted)", fontSize:12, marginTop:2 }}>インフルエンサー・タレントを検索して最適なキャスティングを開始</p>
        </div>
        <div className="tab-row" style={{ display:"flex", marginBottom:22 }}>
          {[{k:"cast",label:"🔍 タレント検索"},{k:"slot",label:"📦 広告枠検索"}].map(t => (
            <div key={t.k} className={`nav-tab${tab===t.k?" active":""}`} onClick={() => setTab(t.k)}>{t.label}</div>
          ))}
        </div>
        {tab === "cast" ? (
          <div>
          {!filtersOpen && (
            <button className="filter-drawer-toggle" onClick={() => setFiltersOpen(true)} style={{ marginBottom:12 }}>
              <span>⊞ 絞り込みを開く</span>
            </button>
          )}
          <div className={"search-layout" + (filtersOpen ? "" : " filter-collapsed")}>
            <div className={"filter-panel" + (filtersOpen ? "" : " filter-collapsed")}>
              {renderFilters(false)}
            </div>
            <div style={{ minWidth:0 }}>
              <div style={{ marginBottom:12, fontSize:13, color:"var(--muted)" }}>
                <strong style={{ color:"var(--navy)", fontSize:16 }}>{results.length}</strong> 名のタレント
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))", gap:14 }}>
                {results.map(inf => (
                  <div key={inf.id} className="card-glass card-hover" style={{ padding:"20px", cursor:"pointer" }} onClick={() => navigate("buyer-cast-"+inf.id)}>
                    <div style={{ display:"flex", gap:12, marginBottom:12 }}>
                      <div style={{ width:52, height:52, borderRadius:14, background:inf.avatarBg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, fontWeight:700, color:"#fff", flexShrink:0 }}>{inf.avatar}</div>
                      <div style={{ flex:1, minWidth:0 }}>
                        <div style={{ display:"flex", gap:5, alignItems:"center", flexWrap:"wrap", marginBottom:3 }}>
                          <span style={{ fontWeight:700, fontSize:14, color:"var(--navy)" }}>{inf.name}</span>
                          {inf.verified && <span style={{ fontSize:10, background:"rgba(201,168,76,.15)", color:"var(--gold)", padding:"1px 6px", borderRadius:8, fontWeight:700 }}>✦ VIP</span>}
                        </div>
                        <div style={{ fontSize:11, color:"var(--muted)" }}>{inf.handle}</div>
                      </div>
                    </div>
                    <div style={{ display:"flex", gap:5, flexWrap:"wrap", marginBottom:10 }}>
                      {inf.genres.slice(0,2).map(g => (
                        <span key={g} style={{ fontSize:9, padding:"2px 7px", background:"rgba(201,168,76,.1)", color:"#92711a", borderRadius:10, fontWeight:600 }}>{g}</span>
                      ))}
                    </div>
                    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8, marginBottom:10 }}>
                      {Object.entries(inf.followers).map(([p, v]) => (
                        <div key={p} style={{ textAlign:"center" }}>
                          <div style={{ fontSize:12, fontWeight:700, color:"var(--navy)" }}>{v >= 10000 ? (v/10000).toFixed(1)+"万" : v.toLocaleString()}</div>
                          <div style={{ fontSize:9, color:"var(--muted)" }}>{p}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                      <div style={{ display:"flex", alignItems:"center", gap:4 }}>
                        <StarRating value={inf.rating} size={12} />
                        <span style={{ fontSize:11, fontWeight:600, color:"var(--navy)" }}>{inf.rating}</span>
                      </div>
                      <div style={{ fontSize:11, color:"#10b981", fontWeight:600 }}>ENG {inf.engagement}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          </div>
        ) : (
          <div>
          {!filtersOpen && (
            <button className="filter-drawer-toggle" onClick={() => setFiltersOpen(true)} style={{ marginBottom:12 }}>
              <span>⊞ 絞り込みを開く</span>
            </button>
          )}
          <div className={"search-layout" + (filtersOpen ? "" : " filter-collapsed")}>
            <div className={"filter-panel" + (filtersOpen ? "" : " filter-collapsed")}>
              {renderFilters(true)}
            </div>
            <div style={{ minWidth:0 }}>
              <div style={{ marginBottom:12 }}>
                <strong style={{ color:"var(--navy)", fontSize:16 }}>{filteredSlots.length}</strong>
                <span style={{ fontSize:13, color:"var(--muted)" }}> 件の広告枠</span>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:14 }}>
                {filteredSlots.map(slot => (
                  <div key={slot.id} className="card-glass card-hover" style={{ padding:"18px" }}>
                    <div style={{ display:"flex", gap:10, marginBottom:10 }}>
                      <div style={{ width:44, height:44, borderRadius:10, background:slot.influencer.avatarBg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, fontWeight:700, color:"#fff", flexShrink:0 }}>{slot.influencer.avatar}</div>
                      <div>
                        <div style={{ fontWeight:600, fontSize:13, color:"var(--navy)", lineHeight:1.3 }}>{slot.influencer.name}</div>
                        <div style={{ fontSize:11, color:"var(--muted)" }}>{slot.influencer.handle}</div>
                      </div>
                    </div>
                    <div style={{ fontWeight:600, fontSize:14, color:"var(--text)", marginBottom:8 }}>{slot.name}</div>
                    <div style={{ display:"flex", gap:6, marginBottom:10 }}>
                      <PlatformBadge platform={slot.platform} />
                      <span style={{ background:"rgba(201,168,76,.1)", color:"var(--gold)", fontSize:10, padding:"2px 8px", borderRadius:12, fontWeight:600 }}>{slot.type}</span>
                    </div>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                      <div>
                        <div className="num-display" style={{ fontSize:20, fontWeight:700, color:"var(--navy)" }}>¥{Math.floor(slot.price*1.3).toLocaleString()}</div>
                        <div style={{ fontSize:10, color:"var(--muted)" }}>（税込・手数料込）</div>
                      </div>
                      <button className="btn-gold" style={{ padding:"7px 14px", borderRadius:7, fontSize:11 }} onClick={() => navigate("buyer-cast-"+slot.influencer.id)}>購入する</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          </div>
        )}
      </div>
    </BuyerShell>
  );
};
function CastDetailPage({ navigate, castId }) {
  const inf = INFLUENCERS.find(i => i.id === castId) || INFLUENCERS[0];
  const [activeTab, setActiveTab] = useState("overview");
  const [toast, setToast] = useState("");
  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };
  return (
    <BuyerShell navigate={navigate} activePage="buyer-search">
      {toast && <Toast msg={toast} />}
      <div className="page-inner" style={{ padding:"24px 28px", maxWidth:1100 }}>
        {}
        <div
          style={{ display:"inline-flex", alignItems:"center", gap:6, marginBottom:20, cursor:"pointer", color:"var(--muted)", fontSize:13 }}
          onClick={() => navigate("buyer-search")}
        >
          ← キャスト検索に戻る
        </div>
        {}
        <div className="card-glass animate-fadeUp" style={{ marginBottom:20, borderRadius:16 }}>
          {}
          <div style={{ height:130, background: inf.avatarBg, borderRadius:"16px 16px 0 0", position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute", inset:0, background:"linear-gradient(to bottom, rgba(0,0,0,.05) 0%, rgba(0,0,0,.45) 100%)" }} />
            {}
            <div style={{ position:"absolute", right:-20, top:-20, width:200, height:200, borderRadius:"50%", background:"rgba(255,255,255,.06)" }} />
            <div style={{ position:"absolute", right:40, top:30, width:100, height:100, borderRadius:"50%", background:"rgba(255,255,255,.04)" }} />
          </div>
          {}
          <div style={{ padding:"0 24px 24px", position:"relative" }}>
            {}
            <div style={{
              width:88, height:88, borderRadius:"50%",
              background: inf.avatarBg,
              display:"flex", alignItems:"center", justifyContent:"center",
              fontSize:32, fontWeight:700, color:"#fff",
              border:"4px solid #fff", boxShadow:"0 4px 20px rgba(0,0,0,.18)",
              marginTop:-44, marginBottom:12,
            }}>{inf.avatar}</div>
            {}
            <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", flexWrap:"wrap", gap:14 }}>
              {}
              <div style={{ flex:"1 1 200px", minWidth:0 }}>
                <div style={{ display:"flex", alignItems:"center", gap:8, flexWrap:"wrap", marginBottom:4 }}>
                  <h1 style={{ fontSize:22, fontWeight:700, color:"var(--navy)", wordBreak:"break-word", lineHeight:1.3, margin:0 }}>{inf.name}</h1>
                  {inf.verified && <span className="badge-gold" style={{ flexShrink:0 }}>✦ VIP</span>}
                </div>
                <div style={{ fontSize:13, color:"var(--muted)", marginBottom:8, wordBreak:"break-all" }}>{inf.handle}</div>
                <div style={{ display:"flex", gap:5, flexWrap:"wrap" }}>
                  {inf.platforms.map(p => <PlatformBadge key={p} platform={p} />)}
                </div>
              </div>
              {}
              <div style={{ display:"flex", gap:9, flexWrap:"wrap", flexShrink:0, alignItems:"flex-start", paddingTop:4 }}>
                <button className="btn-outline" style={{ padding:"9px 16px", borderRadius:8, fontSize:13, whiteSpace:"nowrap" }}
                  onClick={() => showToast("📩 スカウトDM画面を開きます（モック）")}>
                  💬 スカウトDMを送る
                </button>
                <button className="btn-navy" style={{ padding:"9px 16px", borderRadius:8, fontSize:13, whiteSpace:"nowrap" }}
                  onClick={() => showToast("📋 案件招待画面を開きます（モック）")}>
                  📋 案件に招待する
                </button>
              </div>
            </div>
          </div>
        </div>
        {}
        <div className="animate-fadeUp delay-100" style={{
          display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))", gap:12, marginBottom:20,
        }}>
          {[
            { label:"総フォロワー数", value: Object.values(inf.followers).reduce((a,b)=>a+b,0).toLocaleString(), icon:"👥" },
            { label:"エンゲージメント率", value: inf.engagement+"%", icon:"📊" },
            { label:"累計取引件数", value: inf.deals+"件", icon:"🤝" },
            { label:"平均評価", value: inf.rating+"/5.0", icon:"⭐" },
            { label:"居住地", value: inf.location, icon:"📍" },
            { label:"年齢", value: inf.age+"歳", icon:"🎂" },
          ].map((m,i) => (
            <div key={i} className="card-glass" style={{ padding:"14px 16px", textAlign:"center" }}>
              <div style={{ fontSize:20, marginBottom:4 }}>{m.icon}</div>
              <div className="num-display" style={{ fontSize:18, fontWeight:700, color:"var(--navy)", lineHeight:1 }}>{m.value}</div>
              <div style={{ fontSize:10, color:"var(--muted)", marginTop:4 }}>{m.label}</div>
            </div>
          ))}
        </div>
        {}
        <div className="card-glass animate-fadeUp delay-200" style={{ padding:"20px 24px", marginBottom:20 }}>
          <h3 style={{ fontSize:13, fontWeight:700, color:"var(--navy)", marginBottom:14 }}>媒体別フォロワー数</h3>
          <div style={{ display:"flex", gap:14, flexWrap:"wrap" }}>
            {Object.entries(inf.followers).map(([platform, count]) => (
              <div key={platform} style={{
                background:"var(--cream)", borderRadius:10, padding:"12px 16px",
                display:"flex", alignItems:"center", gap:10, minWidth:160,
              }}>
                <PlatformBadge platform={platform} />
                <span className="num-display" style={{ fontSize:18, fontWeight:700, color:"var(--navy)" }}>
                  {count >= 10000 ? (count/10000).toFixed(1)+"万" : count.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
        {}
        <div className="tab-row" style={{ display:"flex", marginBottom:20 }}>
          {[
            {k:"overview", label:"プロフィール"},
            {k:"products", label:"広告枠商品"},
            {k:"reviews",  label:`レビュー（${inf.reviews.length}件）`},
          ].map(t => (
            <div key={t.k} className={`nav-tab${activeTab===t.k?" active":""}`} onClick={() => setActiveTab(t.k)}>
              {t.label}
            </div>
          ))}
        </div>
        {}
        {activeTab === "overview" && (
          <div className="animate-fadeIn">
            <div className="card-glass" style={{ padding:"24px" }}>
              <h3 style={{ fontSize:14, fontWeight:700, color:"var(--navy)", marginBottom:12 }}>自己紹介</h3>
              <p style={{ color:"var(--text)", fontSize:14, lineHeight:1.85, marginBottom:20 }}>{inf.bio}</p>
              <GoldDivider my={16} />
              <h3 style={{ fontSize:14, fontWeight:700, color:"var(--navy)", marginBottom:10 }}>得意ジャンル</h3>
              <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                {inf.genres.map(g => (
                  <span key={g} className="tag-chip">{g}</span>
                ))}
              </div>
            </div>
          </div>
        )}
        {}
        {activeTab === "products" && (
          <div className="animate-fadeIn" style={{ display:"flex", flexDirection:"column", gap:14 }}>
            {inf.products.map(p => (
              <div key={p.id} className="card-glass card-hover" style={{ padding:"20px 24px" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
                  <div>
                    <div style={{ display:"flex", gap:8, marginBottom:8, flexWrap:"wrap" }}>
                      <PlatformBadge platform={p.platform} />
                      <span style={{
                        background:"rgba(201,168,76,.1)", color:"var(--gold)", fontSize:10,
                        padding:"2px 8px", borderRadius:12, fontWeight:600,
                      }}>{p.type}</span>
                    </div>
                    <div style={{ fontWeight:600, fontSize:15, color:"var(--navy)" }}>{p.name}</div>
                  </div>
                  <div style={{ display:"flex", alignItems:"center", gap:16 }}>
                    <div style={{ textAlign:"right" }}>
                      <div className="font-serif" style={{ fontSize:22, fontWeight:700, color:"var(--navy)" }}>
                        ¥{Math.floor(p.price*1.3).toLocaleString()}
                      </div>
                      <div style={{ fontSize:10, color:"var(--muted)" }}>税込・手数料込・エスクロー決済</div>
                    </div>
                    <button
                      className="btn-gold"
                      style={{ padding:"10px 20px", borderRadius:8, fontSize:13 }}
                      onClick={() => showToast("🛒 購入フローへ進みます（モック）")}
                    >
                      広告枠を購入する
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        {}
        {activeTab === "reviews" && (
          <div className="animate-fadeIn">
            <div style={{
              display:"flex", gap:16, marginBottom:20, background:"#fff",
              borderRadius:14, border:"1px solid var(--border)", padding:"20px 24px",
              alignItems:"center",
            }}>
              <div style={{ textAlign:"center" }}>
                <div className="num-display" style={{ fontSize:52, fontWeight:700, color:"var(--navy)", lineHeight:1 }}>{inf.rating}</div>
                <StarRating value={inf.rating} size={18} />
                <div style={{ fontSize:11, color:"var(--muted)", marginTop:4 }}>{inf.reviews.length}件のレビュー</div>
              </div>
              <div className="gold-divider" style={{ width:1, height:60, margin:"0 8px", background:"var(--border)" }} />
              <div style={{ flex:1 }}>
                {[5,4,3,2,1].map(star => {
                  const count = inf.reviews.filter(r => r.rating === star).length;
                  const pct = inf.reviews.length ? (count/inf.reviews.length)*100 : 0;
                  return (
                    <div key={star} style={{ display:"flex", alignItems:"center", gap:8, marginBottom:4 }}>
                      <span style={{ fontSize:11, color:"var(--muted)", width:12 }}>{star}</span>
                      <span style={{ color:"#f0b429", fontSize:11 }}>★</span>
                      <div style={{ flex:1, height:6, background:"#f0ece0", borderRadius:3 }}>
                        <div style={{ width:pct+"%", height:"100%", background:"#f0b429", borderRadius:3, transition:"width .4s" }} />
                      </div>
                      <span style={{ fontSize:11, color:"var(--muted)", width:16 }}>{count}</span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
              {inf.reviews.map((r, i) => (
                <div key={i} className="card-glass" style={{ padding:"18px 22px" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:8 }}>
                    <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                      <div style={{
                        width:30, height:30, borderRadius:"50%",
                        background:"linear-gradient(135deg,var(--navy),var(--navy-light))",
                        display:"flex", alignItems:"center", justifyContent:"center",
                        fontSize:12, fontWeight:700, color:"#fff",
                      }}>匿</div>
                      <div>
                        <div style={{ fontSize:12, fontWeight:600, color:"var(--muted)" }}>匿名ユーザー</div>
                        <StarRating value={r.rating} size={12} />
                      </div>
                    </div>
                    <span style={{ fontSize:11, color:"var(--muted)" }}>{r.date}</span>
                  </div>
                  <p style={{ color:"var(--text)", fontSize:13, lineHeight:1.75 }}>{r.comment}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </BuyerShell>
  );
};
function LPPage({ navigate }) {
  const features = [
    { icon:"📢", tag:"募集型", title:"公募・選定型マッチング", desc:"案件を公開して応募者を募集。最大100名の応募者から最適なインフルエンサーを選定できます。" },
    { icon:"💎", tag:"指名型", title:"スカウトDM・指名契約",   desc:"気になるインフルエンサーへ直接スカウト。条件のすり合わせから契約まで一気通貫で管理。" },
    { icon:"🛒", tag:"購入型", title:"広告枠の即時購入",       desc:"インフルエンサーが出品した広告枠をECのように購入。迅速にキャンペーンをスタート。" },
  ];
  const stats = [
    { value:"12,000+", label:"登録インフルエンサー" },
    { value:"3,800+",  label:"成約取引件数" },
    { value:"98.2%",   label:"検収完了率" },
    { value:"¥0",      label:"初期費用" },
  ];
  return (
    <div style={{ background:"var(--cream)", minHeight:"100vh" }}>
      <header style={{ background:"var(--navy-dark)", position:"sticky", top:0, zIndex:100, borderBottom:"1px solid rgba(201,168,76,.2)" }}>
        <div style={{ maxWidth:1160, margin:"0 auto", padding:"0 24px", height:64, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <Logo />
          <div style={{ display:"flex", gap:10 }}>
            <button className="btn-outline" style={{ padding:"8px 20px", borderRadius:6, fontSize:13 }} onClick={() => navigate("buyer-login")}>発注者ログイン</button>
            <button className="btn-gold"    style={{ padding:"8px 20px", borderRadius:6, fontSize:13 }} onClick={() => navigate("seller-login")}>受注者ログイン</button>
          </div>
        </div>
      </header>
      <section style={{ background:"linear-gradient(145deg,#08102e 0%,#0d1b4b 50%,#1a2d6d 100%)", position:"relative", overflow:"hidden", padding:"100px 24px 90px" }}>
        {[400,600,800].map((s,i) => (
          <div key={i} className="hero-geo" style={{ width:s,height:s,top:"50%",left:"60%",transform:"translate(-50%,-50%)",opacity:.4-i*.12 }} />
        ))}
        <div className="animate-float" style={{ position:"absolute",right:"8%",top:"20%",width:120,height:120,background:"rgba(201,168,76,.1)",border:"1px solid rgba(201,168,76,.3)",transform:"rotate(45deg)",borderRadius:12 }} />
        <div style={{ maxWidth:720, margin:"0 auto", textAlign:"center", position:"relative" }}>
          <div className="animate-fadeUp" style={{ marginBottom:20 }}>
            <span className="badge-gold" style={{ fontSize:11, letterSpacing:".15em" }}>✦ PREMIUM INFLUENCER MARKETPLACE ✦</span>
          </div>
          <h1 className="animate-fadeUp delay-100 font-serif" style={{ fontSize:"clamp(36px,6vw,64px)", color:"#fff", lineHeight:1.15, fontWeight:600, marginBottom:24 }}>
            ブランドと<span style={{ background:"linear-gradient(135deg,#c9a84c,#f0d080,#c9a84c)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", padding:"0 8px" }}>VIP</span>インフルエンサーを<br />プレミアムにつなぐ
          </h1>
          <p className="animate-fadeUp delay-200" style={{ color:"rgba(255,255,255,.7)", fontSize:16, lineHeight:1.85, marginBottom:44 }}>
            VIPキャスティングは、企業と厳選されたインフルエンサーをつなぐ<br />プレミアム・マッチングプラットフォームです。
          </p>
          <div className="animate-fadeUp delay-300" style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
            <button className="btn-gold"    style={{ padding:"16px 40px", borderRadius:8, fontSize:15 }} onClick={() => navigate("buyer-register")}>発注者として無料登録 →</button>
            <button className="btn-outline" style={{ padding:"16px 40px", borderRadius:8, fontSize:15 }} onClick={() => navigate("seller-register")}>受注者として登録</button>
          </div>
        </div>
      </section>
      <section style={{ background:"var(--navy)", padding:"40px 24px", borderBottom:"1px solid rgba(201,168,76,.15)" }}>
        <div style={{ maxWidth:900, margin:"0 auto", display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:8 }}>
          {stats.map((s,i) => (
            <div key={i} style={{ textAlign:"center", padding:"12px 0" }}>
              <div className="font-serif" style={{ fontSize:34, fontWeight:600, color:"#c9a84c", lineHeight:1 }}>{s.value}</div>
              <div style={{ color:"rgba(255,255,255,.55)", fontSize:12, marginTop:6 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>
      <section style={{ padding:"80px 24px", maxWidth:1100, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:56 }}>
          <p style={{ color:"var(--gold)", fontSize:12, letterSpacing:".2em", fontWeight:500, marginBottom:12 }}>3 WAYS TO COLLABORATE</p>
          <h2 className="font-serif" style={{ fontSize:"clamp(28px,4vw,42px)", fontWeight:600, color:"var(--navy)" }}>3つの取引方式</h2>
          <div className="gold-divider" style={{ maxWidth:80, margin:"20px auto" }} />
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:24 }}>
          {features.map((f,i) => (
            <div key={i} className="feature-card card-glass" style={{ padding:"36px 32px" }}>
              <div style={{ fontSize:36, marginBottom:16 }}>{f.icon}</div>
              <div style={{ marginBottom:12 }}><span className="badge-gold" style={{ fontSize:10 }}>{f.tag}</span></div>
              <h3 className="font-serif" style={{ fontSize:22, fontWeight:600, color:"var(--navy)", marginBottom:14 }}>{f.title}</h3>
              <p style={{ color:"var(--muted)", fontSize:14, lineHeight:1.8 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <section style={{ padding:"60px 24px", textAlign:"center" }}>
        <div style={{ maxWidth:560, margin:"0 auto" }}>
          <h2 className="font-serif" style={{ fontSize:"clamp(26px,4vw,38px)", fontWeight:600, color:"var(--navy)", marginBottom:18 }}>今すぐ無料で始めましょう</h2>
          <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
            <button className="btn-gold"  style={{ padding:"14px 32px", borderRadius:8, fontSize:14 }} onClick={() => navigate("buyer-register")}>発注者として登録</button>
            <button className="btn-navy"  style={{ padding:"14px 32px", borderRadius:8, fontSize:14 }} onClick={() => navigate("seller-register")}>受注者として登録</button>
          </div>
        </div>
      </section>
      <footer style={{ background:"var(--navy-dark)", borderTop:"1px solid rgba(201,168,76,.15)", padding:"40px 24px 28px" }}>
        <div style={{ maxWidth:1100, margin:"0 auto", textAlign:"center" }}>
          <Logo />
          <div className="gold-divider" style={{ margin:"20px auto", maxWidth:400 }} />
          <div style={{ display:"flex", gap:20, justifyContent:"center", flexWrap:"wrap", marginBottom:16 }}>
            <span style={{ color:"rgba(255,255,255,.4)", fontSize:12, cursor:"pointer" }} onClick={() => navigate("buyer-login")}>発注者ログイン</span>
            <span style={{ color:"rgba(255,255,255,.4)", fontSize:12, cursor:"pointer" }} onClick={() => navigate("seller-login")}>受注者ログイン</span>
            <span style={{ color:"rgba(201,168,76,.5)", fontSize:12, cursor:"pointer", display:"flex", alignItems:"center", gap:4 }} onClick={() => navigate("screen-map")}>🗺 全画面一覧（開発者用）</span>
          </div>
          <div style={{ color:"rgba(255,255,255,.3)", fontSize:12 }}>© 2026 VIPキャスティング All Rights Reserved.</div>
        </div>
      </footer>
    </div>
  );
};
function AuthLayout({ children, title, subtitle, type, navigate }) {
  var _type = type !== undefined ? type : "buyer";
  return (
  <div style={{ minHeight:"100vh", background: _type==="buyer" ? "linear-gradient(135deg,#08102e,#0d1b4b,#1a2d6d)" : "linear-gradient(135deg,#1a1a1a,#2d2010,#4a3518)", display:"flex", flexDirection:"column" }}>
    <header style={{ padding:"20px 32px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
      <div onClick={() => navigate("lp")} style={{ cursor:"pointer" }}><Logo /></div>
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
function BuyerLoginPage({ navigate }) {
  const [email,setEmail]=useState(""); const [pass,setPass]=useState("");
  const [error,setError]=useState(""); const [loading,setLoading]=useState(false);
  const isMock = !isSupabaseConfigured();
  const handleLogin = async () => {
    setError("");
    if (!email || !pass) { setError("メールアドレスとパスワードを入力してください"); return; }
    if (isMock) { navigate("buyer-dashboard"); return; }
    setLoading(true);
    try {
      const { error: authError } = await supabase.auth.signInWithPassword({ email, password: pass });
      if (authError) throw authError;
      navigate("buyer-dashboard");
    } catch (e) {
      setError(e.message === "Invalid login credentials" ? "メールアドレスまたはパスワードが正しくありません" : e.message);
    } finally { setLoading(false); }
  };
  return (
    <AuthLayout title="発注者ログイン" subtitle="企業・発注代理店の方はこちらからログインしてください" type="buyer" navigate={navigate}>
      <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
        <div>
          <label className="form-label">メールアドレス</label>
          <input className="input-field" type="email" placeholder="company@example.com" value={email} onChange={e=>setEmail(e.target.value)} onKeyDown={e=>e.key==="Enter"&&handleLogin()} />
        </div>
        <div>
          <label className="form-label">パスワード</label>
          <input className="input-field" type="password" placeholder="••••••••" value={pass} onChange={e=>setPass(e.target.value)} onKeyDown={e=>e.key==="Enter"&&handleLogin()} />
          <div style={{ textAlign:"right", marginTop:6 }}><span style={{ color:"var(--gold)", fontSize:12, cursor:"pointer" }}>パスワードをお忘れですか？</span></div>
        </div>
        {error && <div style={{ background:"#fef2f2", border:"1px solid #fecaca", borderRadius:8, padding:"8px 12px", color:"#dc2626", fontSize:12 }}>{error}</div>}
        <button className="btn-gold" style={{ width:"100%", padding:"13px", borderRadius:8, fontSize:14, marginTop:4, opacity:loading?.6:1 }} onClick={handleLogin} disabled={loading}>{loading ? "ログイン中..." : "ログイン"}</button>
        <div style={{ textAlign:"center" }}>
          <span style={{ color:"var(--muted)", fontSize:13 }}>アカウントをお持ちでない方は </span>
          <span style={{ color:"var(--navy)", fontWeight:600, fontSize:13, cursor:"pointer", borderBottom:"1px solid var(--navy)" }} onClick={() => navigate("buyer-register")}>新規登録</span>
        </div>
        {isMock && <div style={{ background:"rgba(201,168,76,.08)", border:"1px solid rgba(201,168,76,.2)", borderRadius:8, padding:"8px 12px", color:"var(--muted)", fontSize:11, textAlign:"center" }}>⚠️ モックモード：Supabase未接続のため任意の入力でログインできます</div>}
      </div>
      <div style={{ marginTop:16, textAlign:"center" }}>
        <span style={{ color:"var(--muted)", fontSize:12, cursor:"pointer" }} onClick={() => navigate("seller-login")}>受注者の方はこちら →</span>
      </div>
    </AuthLayout>
  );
};
function BuyerRegisterPage({ navigate }) {
  const [form,setForm]=useState({company:"",name:"",email:"",phone:"",postal:"",address:"",pass:"",role:"企業（広告主）"});
  const [error,setError]=useState(""); const [loading,setLoading]=useState(false);
  const set=(k,v)=>setForm(f=>({...f,[k]:v}));
  const isMock = !isSupabaseConfigured();
  const handleRegister = async () => {
    setError("");
    if (!form.company || !form.name || !form.email || !form.phone || !form.postal || !form.address || !form.pass) { setError("必須項目をすべて入力してください"); return; }
    if (form.pass.length < 8) { setError("パスワードは8文字以上で入力してください"); return; }
    if (isMock) { navigate("buyer-dashboard"); return; }
    setLoading(true);
    try {
      const buyerType = form.role === "企業（広告主）" ? "advertiser" : "agency";
      const { error: authError } = await supabase.auth.signUp({
        email: form.email, password: form.pass,
        options: { data: { display_name: form.name, role: "buyer", company_name: form.company, buyer_type: buyerType, phone: form.phone, postal_code: form.postal, address: form.address } }
      });
      if (authError) throw authError;
      navigate("buyer-dashboard");
    } catch (e) {
      setError(e.message === "User already registered" ? "このメールアドレスは既に登録されています" : e.message);
    } finally { setLoading(false); }
  };
  return (
    <AuthLayout title="発注者 新規登録" subtitle="企業・代理店として無料でアカウントを作成します" type="buyer" navigate={navigate}>
      <div style={{ display:"flex", flexDirection:"column", gap:13 }}>
        <div><label className="form-label">アカウント種別</label><select className="input-field" value={form.role} onChange={e=>set("role",e.target.value)}><option>企業（広告主）</option><option>発注代理店</option></select></div>
        <div><label className="form-label">会社名 / 組織名 <span style={{ color:"#ef4444" }}>*</span></label><input className="input-field" placeholder="株式会社サンプル" value={form.company} onChange={e=>set("company",e.target.value)} /></div>
        <div><label className="form-label">担当者名 <span style={{ color:"#ef4444" }}>*</span></label><input className="input-field" placeholder="山田 太郎" value={form.name} onChange={e=>set("name",e.target.value)} /></div>
        <div><label className="form-label">メールアドレス <span style={{ color:"#ef4444" }}>*</span></label><input className="input-field" type="email" placeholder="admin@company.com" value={form.email} onChange={e=>set("email",e.target.value)} /></div>
        <div><label className="form-label">電話番号 <span style={{ color:"#ef4444" }}>*</span></label><input className="input-field" type="tel" placeholder="03-1234-5678" value={form.phone} onChange={e=>set("phone",e.target.value)} /></div>
        <div style={{ display:"flex", gap:10 }}>
          <div style={{ flex:"0 0 120px" }}><label className="form-label">郵便番号 <span style={{ color:"#ef4444" }}>*</span></label><input className="input-field" placeholder="100-0001" value={form.postal} onChange={e=>set("postal",e.target.value)} /></div>
          <div style={{ flex:1 }}><label className="form-label">住所 <span style={{ color:"#ef4444" }}>*</span></label><input className="input-field" placeholder="東京都千代田区丸の内1-1-1" value={form.address} onChange={e=>set("address",e.target.value)} /></div>
        </div>
        <div><label className="form-label">パスワード <span style={{ color:"#ef4444" }}>*</span></label><input className="input-field" type="password" placeholder="8文字以上" value={form.pass} onChange={e=>set("pass",e.target.value)} /></div>
        {error && <div style={{ background:"#fef2f2", border:"1px solid #fecaca", borderRadius:8, padding:"8px 12px", color:"#dc2626", fontSize:12 }}>{error}</div>}
        <button className="btn-gold" style={{ width:"100%", padding:"13px", borderRadius:8, fontSize:14, opacity:loading?.6:1 }} onClick={handleRegister} disabled={loading}>{loading ? "登録中..." : "無料で登録する →"}</button>
        <div style={{ textAlign:"center" }}><span style={{ color:"var(--muted)", fontSize:13 }}>すでにアカウントをお持ちの方は </span><span style={{ color:"var(--navy)", fontWeight:600, fontSize:13, cursor:"pointer", borderBottom:"1px solid var(--navy)" }} onClick={() => navigate("buyer-login")}>ログイン</span></div>
        {isMock && <div style={{ background:"rgba(201,168,76,.08)", border:"1px solid rgba(201,168,76,.2)", borderRadius:8, padding:"8px 12px", color:"var(--muted)", fontSize:11, textAlign:"center" }}>⚠️ モックモード：Supabase未接続</div>}
      </div>
    </AuthLayout>
  );
};
function Placeholder({ title, desc, navigate, backTo }) {
  return (
  <div style={{ minHeight:"100vh", background:"var(--cream)", display:"flex", alignItems:"center", justifyContent:"center" }}>
    <div className="card-glass animate-fadeUp" style={{ padding:"44px 48px", textAlign:"center", maxWidth:460, width:"100%" }}>
      <div style={{ fontSize:44, marginBottom:16 }}>🏗️</div>
      <h2 className="font-serif" style={{ fontSize:26, fontWeight:600, color:"var(--navy)", marginBottom:10 }}>{title}</h2>
      <p style={{ color:"var(--muted)", fontSize:13, lineHeight:1.8, marginBottom:28 }}>{desc}<br /><span style={{ fontSize:11, color:"var(--gold)" }}>（次フェーズで実装予定）</span></p>
      <GoldDivider />
      <div style={{ display:"flex", gap:10, justifyContent:"center", marginTop:20, flexWrap:"wrap" }}>
        <button className="btn-outline" style={{ padding:"10px 22px", borderRadius:6, fontSize:12 }} onClick={() => navigate(backTo)}>← 戻る</button>
        <button className="btn-gold"    style={{ padding:"10px 22px", borderRadius:6, fontSize:12 }} onClick={() => navigate("lp")}>LPへ戻る</button>
      </div>
    </div>
  </div>
);
}
const DUMMY_PROJECTS = [
  { id:"PRJ001", name:"春の美容キャンペーン2026 新商品スキンケアPR", format:"オンライン", platforms:["Instagram","TikTok"], postDate:"2026-03-20", reward:"有償", amount:80000, description:"春の新商品スキンケアラインのPR投稿をお願いします。自然な使用シーンの撮影・投稿が理想です。", prNote:"「PR」「広告」の表記必須", ngNote:"競合他社製品との比較・ディスり表現NG", vipOnly:true,  status:"募集中",  statusColor:"#10b981", applicants:23, deals:0 },
  { id:"PRJ002", name:"新作プロテイン「MAXGAIN」インフルエンサー紹介", format:"オンライン", platforms:["YouTube","Instagram"], postDate:"2026-04-05", reward:"有償", amount:150000, description:"新発売のプロテインを実際に使用した体験レビュー投稿をお願いします。栄養成分・味・使いやすさを中心に。", prNote:"「PR」「提供」表記必須", ngNote:"虚偽の健康効果の謳い・医薬品的表現NG", vipOnly:false, status:"選定中",  statusColor:"#f59e0b", applicants:67, deals:3 },
  { id:"PRJ003", name:"高級レストラン新メニュー グルメレポート", format:"オフライン", platforms:["Instagram"], postDate:"2026-02-28", reward:"有償", amount:60000, description:"東京・銀座の新レストランのオープン記念グルメレポート。試食会への参加（2時間程度）と投稿。", prNote:"「ご招待」または「PR」表記", ngNote:"料理・店舗・スタッフへの批判NG", vipOnly:false, status:"進行中",  statusColor:"#3b82f6", applicants:45, deals:5 },
  { id:"PRJ004", name:"旅行アプリ「TripNavi」ダウンロード促進施策", format:"オンライン", platforms:["TikTok","X"], postDate:"2026-03-15", reward:"有償", amount:40000, description:"旅行計画アプリの使い方・便利さを実演する投稿。アプリのダウンロードリンク・紹介コードの掲載必須。", prNote:"「PR」表記・紹介コード記載必須", ngNote:"競合アプリとの比較NG", vipOnly:false, status:"完了",    statusColor:"#6b7280", applicants:31, deals:8 },
  { id:"PRJ005", name:"新作ガジェット「SmartDesk X1」レビュー", format:"オンライン", platforms:["YouTube"], postDate:"2026-03-30", reward:"有償", amount:200000, description:"スマートデスクの開封レビュー・使用感を詳しく紹介する動画制作。10分以上の動画を希望。", prNote:"「提供品レビュー」または「PR」表記", ngNote:"製品の意図的な破損・過度なネガティブ表現NG", vipOnly:true,  status:"下書き",  statusColor:"#9ca3af", applicants:0,  deals:0 },
];
const DUMMY_APPLICANTS = [
  { id:1, inf:INFLUENCERS[0], appliedAt:"2026-02-10", note:"美容系の実績多数。フォロワーとのエンゲージメントが高く、スキンケア投稿は特に好評です。ぜひ担当させてください。", status:"pending" },
  { id:2, inf:INFLUENCERS[2], appliedAt:"2026-02-11", note:"グルメだけでなく美容・ライフスタイル全般に対応可能です。過去のコスメ投稿は5万インプレッション超でした。", status:"pending" },
  { id:3, inf:INFLUENCERS[4], appliedAt:"2026-02-12", note:"旅行×美容のコラボ投稿が得意です。ターゲット層（20代女性）との親和性が高いと自負しています。", status:"selected" },
  { id:4, inf:INFLUENCERS[1], appliedAt:"2026-02-13", note:"フィットネス系ですが美容にも造詣が深く、男性フォロワーへのリーチも強みです。", status:"rejected" },
  { id:5, inf:INFLUENCERS[3], appliedAt:"2026-02-14", note:"テック×美容の切り口で独自性を出せます。YouTube視聴者層は購買意欲が高いと感じています。", status:"pending" },
];
const DUMMY_CHAT = [
  { id:1, role:"buyer",  text:"はじめまして。この度は案件へのご応募ありがとうございます。取引を開始させていただきます。", time:"2026-02-18 10:32", masked:false },
  { id:2, role:"seller", text:"こちらこそよろしくお願いいたします！スキンケアの投稿は得意分野なので精一杯取り組みます。", time:"2026-02-18 11:05", masked:false },
  { id:3, role:"buyer",  text:"ありがとうございます。投稿方向性についてですが、「朝のルーティン」テイストで自然な感じでお願いできますか？ハッシュタグは #春スキンケア #PR を必ず含めてください。", time:"2026-02-18 14:20", masked:false },
  { id:4, role:"seller", text:"承知しました！朝のルーティン風、ナチュラルな仕上がりで進めます。ご連絡はこのチャットで引き続きお願いします。もし急ぎの場合は連絡先（***@gmail.com）へ…", time:"2026-02-19 09:15", masked:true, maskedText:"ご連絡はこのチャットで引き続きお願いします。もし急ぎの場合は連絡先（" },
  { id:5, role:"buyer",  text:"了解です。撮影素材（商品画像・ブランドガイドライン）を添付しますのでご確認ください。", time:"2026-02-20 10:00", masked:false },
  { id:6, role:"seller", text:"資料確認しました。投稿ドラフトが完成したら先にこちらでご確認いただけますか？修正があればお知らせください。", time:"2026-02-21 16:45", masked:false },
  { id:7, role:"buyer",  text:"もちろんです。ドラフト確認後にGoサインを出してから投稿をお願いします。よろしくお願いします！", time:"2026-02-22 09:30", masked:false },
];
const DUMMY_DELIVERY = {
  url:"https://www.instagram.com/p/sample_post_12345/",
  screenshot:"📸", submittedAt:"2026-03-05 14:22",
  note:"朝のスキンケアルーティンとして自然な雰囲気で投稿しました。ハッシュタグも指定通り含めています。",
  returnCount:1,
  returnHistory:[{ date:"2026-03-03 11:00", reason:"PR表記が見づらい位置にあります。キャプションの最初か最後に明確に記載をお願いします。" }],
};
function ProjectNewPage({ navigate }) {
  const [form, setForm] = useState({
    name:"", format:"オンライン", platforms:[], postDateType:"日付指定",
    postDate:"", postDeadline:"", appDeadline:"", eventDate:"",
    location:"", duration:"", transport:"自己負担",
    rewardType:"有償", rewardModel:"固定報酬", amount:"", followerUnit:"",
    description:"", prNote:"", ngNote:"", appCondition:"", remarks:"",
    vipOnly:false, draftConfirm:false,
  });
  const [step, setStep] = useState("edit");
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState("");
  const showToast = msg => { setToast(msg); setTimeout(() => setToast(""), 2500); };
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const togglePlatform = p => setForm(f => ({ ...f, platforms: f.platforms.includes(p) ? f.platforms.filter(x=>x!==p) : [...f.platforms, p] }));
  const PLATFORMS = ["Instagram","TikTok","YouTube","X","その他"];
  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "案件名は必須です";
    if (form.name.length > 60) e.name = "60文字以内で入力してください";
    if (form.platforms.length === 0) e.platforms = "媒体を1つ以上選択してください";
    if (!form.postDate && !form.eventDate) e.date = "実施日を入力してください";
    if (form.rewardType === "有償" && !form.amount) e.amount = "報酬金額を入力してください";
    if (!form.description.trim()) e.description = "案件説明は必須です";
    setErrors(e);
    return Object.keys(e).length === 0;
  };
  function SectionCard({ title, icon, children }) { return (
    <div className="card-glass" style={{ padding:"22px 26px", marginBottom:14 }}>
      <h3 style={{ fontSize:14, fontWeight:700, color:"var(--navy)", marginBottom:16, display:"flex", alignItems:"center", gap:7 }}>
        <span>{icon}</span>{title}
      </h3>
      {children}
    </div>
  ); }
  function Field({ label, required, error, children }) { return (
    <div style={{ marginBottom:14 }}>
      <label className="form-label">{label}{required && <span style={{ color:"#ef4444", marginLeft:3 }}>*</span>}</label>
      {children}
      {error && <div style={{ fontSize:11, color:"#ef4444", marginTop:4 }}>{error}</div>}
    </div>
  ); }
  function ToggleBtn({ value, current, onClick, label }) { return (
    <button onClick={() => onClick(value)} style={{ flex:1, padding:"10px 8px", borderRadius:8, fontSize:12, cursor:"pointer", fontWeight:600, border: current===value ? "2px solid var(--navy)" : "1.5px solid var(--border)", background: current===value ? "var(--navy)" : "#fff", color: current===value ? "#fff" : "var(--muted)", transition:"all .2s", fontFamily:"'Noto Sans JP',sans-serif" }}>{label}</button>
  ); }
  if (step === "preview") return (
    <BuyerShell navigate={navigate} activePage="buyer-projects">
      {toast && <Toast msg={toast} />}
      <div className="page-inner" style={{ padding:"24px 32px", maxWidth:800 }}>
        <div style={{ display:"flex", gap:12, alignItems:"center", marginBottom:20 }}>
          <button className="btn-ghost" style={{ padding:"8px 16px", borderRadius:6, fontSize:12 }} onClick={() => setStep("edit")}>← 編集に戻る</button>
          <span style={{ fontSize:12, color:"var(--muted)" }}>募集開始前プレビュー</span>
        </div>
        <div style={{ background:"rgba(201,168,76,.08)", border:"1px solid rgba(201,168,76,.3)", borderRadius:10, padding:"11px 16px", marginBottom:18, fontSize:12, color:"#92711a" }}>
          ✦ これはプレビューです。内容を確認して「募集を開始する」ボタンを押してください。
        </div>
        <div className="card-glass animate-fadeUp" style={{ padding:"30px 34px", marginBottom:18 }}>
          <div style={{ display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:12, marginBottom:18 }}>
            <div>
              <div style={{ display:"flex", gap:6, marginBottom:10, flexWrap:"wrap" }}>
                {form.vipOnly && <span className="badge-gold">✦ VIP限定</span>}
                <span style={{ background:"rgba(13,27,75,.08)", color:"var(--navy)", fontSize:11, padding:"3px 10px", borderRadius:12, fontWeight:600 }}>{form.format}</span>
                <span style={{ background: form.rewardType==="有償"?"rgba(16,185,129,.1)":"rgba(107,114,128,.1)", color: form.rewardType==="有償"?"#065f46":"var(--muted)", fontSize:11, padding:"3px 10px", borderRadius:12, fontWeight:600 }}>
                  {form.rewardType==="有償" ? `有償 ¥${Number(form.amount||0).toLocaleString()}` : "無償"}
                </span>
              </div>
              <h2 className="font-serif" style={{ fontSize:22, fontWeight:600, color:"var(--navy)", marginBottom:8 }}>{form.name||"（案件名）"}</h2>
              <div style={{ display:"flex", gap:5, flexWrap:"wrap" }}>{form.platforms.map(p => <PlatformBadge key={p} platform={p} />)}</div>
            </div>
            <div style={{ textAlign:"right" }}>
              <div style={{ fontSize:11, color:"var(--muted)" }}>実施日</div>
              <div style={{ fontSize:14, fontWeight:600, color:"var(--navy)" }}>{form.format==="オンライン" ? form.postDate : form.eventDate}</div>
            </div>
          </div>
          <div className="gold-divider" style={{ marginBottom:18 }} />
          <h3 style={{ fontSize:13, fontWeight:700, color:"var(--navy)", marginBottom:8 }}>案件説明</h3>
          <p style={{ fontSize:13, color:"var(--text)", lineHeight:1.85, marginBottom:16, whiteSpace:"pre-wrap" }}>{form.description}</p>
          {form.prNote && <React.Fragment><h3 style={{ fontSize:12, fontWeight:700, color:"var(--navy)", marginBottom:5 }}>PR表記要件</h3><p style={{ fontSize:12, color:"var(--muted)", lineHeight:1.7, marginBottom:14 }}>{form.prNote}</p></React.Fragment>}
          {form.ngNote && <React.Fragment><h3 style={{ fontSize:12, fontWeight:700, color:"#dc2626", marginBottom:5 }}>NG表現</h3><p style={{ fontSize:12, color:"#dc2626", lineHeight:1.7 }}>{form.ngNote}</p></React.Fragment>}
          {form.format==="オフライン" && (
            <div style={{ marginTop:14, background:"var(--cream)", borderRadius:8, padding:"12px 16px", fontSize:12, color:"var(--muted)", lineHeight:1.8 }}>
              <div style={{ fontWeight:700, color:"var(--navy)", marginBottom:6 }}>オフライン詳細</div>
              <div>📍 場所：{form.location||"未記入"}</div>
              <div>⏱ 拘束時間：{form.duration||"未記入"}</div>
              <div>🚃 交通費：{form.transport}</div>
            </div>
          )}
        </div>
        <div style={{ display:"flex", gap:10, justifyContent:"flex-end" }}>
          <button className="btn-ghost" style={{ padding:"11px 22px", borderRadius:8, fontSize:13 }} onClick={async () => {
            if (!isSupabaseConfigured()) { showToast("下書きを保存しました（モック）"); return; }
            try {
              const { data: { user } } = await supabase.auth.getUser();
              await supabase.from("projects").insert({
                buyer_id: user.id, title: form.name, description: form.description, type: "recruit", status: "draft",
                platforms: form.platforms, format: form.format, reward_type: form.rewardType === "有償" ? "fixed" : "negotiable",
                budget_min: parseInt(form.amount) || 0, budget_max: parseInt(form.amount) || 0,
                post_deadline: form.postDate || null, application_deadline: form.appDeadline || null,
                pr_notes: form.prNote, ng_notes: form.ngNote, vip_only: form.vipOnly,
              });
              showToast("✅ 下書きを保存しました");
            } catch(e) { showToast("❌ 保存に失敗: " + e.message); }
          }}>下書き保存</button>
          <button className="btn-gold" style={{ padding:"12px 30px", borderRadius:8, fontSize:14 }} onClick={async () => {
            if (!isSupabaseConfigured()) { showToast("🎉 案件を公開しました！"); setTimeout(() => navigate("buyer-projects"), 1200); return; }
            try {
              const { data: { user } } = await supabase.auth.getUser();
              await supabase.from("projects").insert({
                buyer_id: user.id, title: form.name, description: form.description, type: "recruit", status: "open",
                platforms: form.platforms, format: form.format, reward_type: form.rewardType === "有償" ? "fixed" : "negotiable",
                budget_min: parseInt(form.amount) || 0, budget_max: parseInt(form.amount) || 0,
                post_deadline: form.postDate || null, application_deadline: form.appDeadline || null,
                pr_notes: form.prNote, ng_notes: form.ngNote, vip_only: form.vipOnly,
              });
              showToast("🎉 案件を公開しました！"); setTimeout(() => navigate("buyer-projects"), 1200);
            } catch(e) { showToast("❌ 公開に失敗: " + e.message); }
          }}>✦ 募集を開始する</button>
        </div>
      </div>
    </BuyerShell>
  );
  return (
    <BuyerShell navigate={navigate} activePage="buyer-projects">
      {toast && <Toast msg={toast} />}
      <div className="page-inner" style={{ padding:"24px 32px", maxWidth:800 }}>
        <div style={{ marginBottom:22 }}>
          <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:4, fontSize:12, color:"var(--muted)" }}>
            <span style={{ cursor:"pointer" }} onClick={() => navigate("buyer-projects")}>案件管理</span>
            <span>›</span><span style={{ color:"var(--navy)", fontWeight:600 }}>新規案件を作成</span>
          </div>
          <h1 className="font-serif" style={{ fontSize:25, fontWeight:600, color:"var(--navy)" }}>新規案件を作成</h1>
        </div>
        {}
        <SectionCard title="基本情報" icon="📋">
          <Field label="案件名" required error={errors.name}>
            <div style={{ position:"relative" }}>
              <input className="input-field" placeholder="例：新商品スキンケアPR 春キャンペーン2026" value={form.name} maxLength={70} onChange={e => set("name", e.target.value)} style={{ borderColor:errors.name?"#ef4444":undefined }} />
              <span style={{ position:"absolute", right:12, top:"50%", transform:"translateY(-50%)", fontSize:11, color:form.name.length>60?"#ef4444":"var(--muted)" }}>{form.name.length}/60</span>
            </div>
          </Field>
          <Field label="掲載者名（Enterpriseプラン）">
            <div style={{ background:"rgba(201,168,76,.06)", border:"1px solid rgba(201,168,76,.25)", borderRadius:8, padding:"10px 14px" }}>
              <div style={{ fontSize:11, color:"#92711a", marginBottom:8 }}>広告代理店など他社案件を代理掲載する際にクライアント名を表示できます。</div>
              <div style={{ display:"flex", gap:10, alignItems:"center" }}>
                <div style={{ width:40, height:40, borderRadius:10, background:"linear-gradient(135deg,var(--navy),var(--navy-light))", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, fontWeight:700, color:"#fff", flexShrink:0, cursor:"pointer" }}>山</div>
                <div style={{ flex:1 }}>
                  <input className="input-field" placeholder="株式会社サンプル（デフォルト）" defaultValue="株式会社サンプル" />
                  <div style={{ fontSize:10, color:"var(--muted)", marginTop:3 }}>アイコン変更・名前変更（Enterpriseプラン限定）</div>
                </div>
                <button className="btn-outline" style={{ padding:"8px 12px", borderRadius:7, fontSize:11, flexShrink:0 }}>変更</button>
              </div>
            </div>
          </Field>
          <Field label="実施形式" required>
            <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
              {[
                { v:"sns",        label:"📱 SNS投稿",           desc:"Instagram/TikTok/X/YouTube等への投稿" },
                { v:"photo",      label:"📸 撮影・写真",         desc:"商品/サービスの撮影のみ" },
                { v:"interview",  label:"🎤 取材・インタビュー", desc:"メディア掲載・取材対応" },
                { v:"tv",         label:"📺 番組出演・タレント", desc:"TV/動画番組への出演" },
                { v:"event",      label:"🎪 イベント出演",       desc:"リアルイベント・登壇" },
                { v:"live",       label:"🎥 ライブ配信・コラボ", desc:"ライブコマース・コラボ配信" },
                { v:"ambassador", label:"✦ アンバサダー",        desc:"長期契約・ブランド大使" },
              ].map(opt => (
                <button key={opt.v} onClick={() => set("format",opt.v)} style={{ flex:"0 0 calc(50% - 4px)", padding:"10px 12px", borderRadius:8, fontSize:12, cursor:"pointer", fontWeight:600, textAlign:"left",
                  border: form.format===opt.v ? "2px solid var(--navy)" : "1.5px solid var(--border)",
                  background: form.format===opt.v ? "var(--navy)" : "#fff",
                  color: form.format===opt.v ? "#fff" : "var(--muted)",
                  transition:"all .2s", fontFamily:"'Noto Sans JP',sans-serif", lineHeight:1.4 }}>
                  <div>{opt.label}</div>
                  <div style={{ fontSize:9, opacity:.7, marginTop:2 }}>{opt.desc}</div>
                </button>
              ))}
            </div>
          </Field>
          <Field label="媒体指定" required error={errors.platforms}>
            <div style={{ display:"flex", gap:7, flexWrap:"wrap" }}>
              {PLATFORMS.map(p => (
                <button key={p} onClick={() => togglePlatform(p)} style={{ padding:"8px 16px", borderRadius:8, fontSize:12, cursor:"pointer", fontWeight:600, border: form.platforms.includes(p) ? "2px solid var(--navy)" : "1.5px solid var(--border)", background: form.platforms.includes(p) ? "var(--navy)" : "#fff", color: form.platforms.includes(p) ? "#fff" : "var(--muted)", transition:"all .2s", fontFamily:"'Noto Sans JP',sans-serif" }}>{p}</button>
              ))}
            </div>
          </Field>
          {}
          {["sns","photo","live","ambassador"].includes(form.format) && (
            <Field label="投稿日 / 投稿期日" required error={errors.date}>
              <div style={{ display:"flex", gap:6, marginBottom:8 }}>
                <button onClick={() => set("postDateType","日付指定")} style={{ flex:1, padding:"8px", borderRadius:7, fontSize:11, cursor:"pointer", fontWeight:600, border: form.postDateType==="日付指定"?"2px solid var(--navy)":"1.5px solid var(--border)", background: form.postDateType==="日付指定"?"var(--navy)":"#fff", color: form.postDateType==="日付指定"?"#fff":"var(--muted)", transition:"all .2s", fontFamily:"'Noto Sans JP',sans-serif" }}>📅 投稿日（日付指定）</button>
                <button onClick={() => set("postDateType","期日指定")} style={{ flex:1, padding:"8px", borderRadius:7, fontSize:11, cursor:"pointer", fontWeight:600, border: form.postDateType==="期日指定"?"2px solid var(--navy)":"1.5px solid var(--border)", background: form.postDateType==="期日指定"?"var(--navy)":"#fff", color: form.postDateType==="期日指定"?"#fff":"var(--muted)", transition:"all .2s", fontFamily:"'Noto Sans JP',sans-serif" }}>⏰ 投稿期日（期限内）</button>
              </div>
              <input className="input-field" type="date" value={form.postDateType==="日付指定"?form.postDate:form.postDeadline} onChange={e => set(form.postDateType==="日付指定"?"postDate":"postDeadline", e.target.value)} />
              <div style={{ fontSize:10, color:"var(--muted)", marginTop:3 }}>{form.postDateType==="日付指定"?"指定した日付に投稿してもらいます":"この日付までに投稿してもらいます"}</div>
            </Field>
          )}
          {}
          {["event","interview","tv","photo"].includes(form.format) && (
            <Field label="実施日" required>
              <input className="input-field" type="date" value={form.eventDate} onChange={e => set("eventDate", e.target.value)} />
            </Field>
          )}
          <Field label="応募期日">
            <input className="input-field" type="date" value={form.appDeadline} onChange={e => set("appDeadline", e.target.value)} />
            <div style={{ fontSize:10, color:"var(--muted)", marginTop:3 }}>応募期日を過ぎると自動で募集が締め切られます（空欄の場合は手動管理）</div>
          </Field>
        </SectionCard>
        {}
        {["event","interview","tv","live"].includes(form.format) && (
          <div className="animate-fadeIn">
            <SectionCard title="オフライン実施詳細（必須）" icon="📍">
              <div style={{ background:"rgba(201,168,76,.06)", border:"1px dashed rgba(201,168,76,.4)", borderRadius:8, padding:"10px 14px", marginBottom:14, fontSize:11, color:"#92711a" }}>
                {form.format === "live" ? "ライブ配信のため配信場所・拘束時間を記載してください。" : "現場に呼ぶ形式のため場所・拘束時間・交通費の記載が必須です。"}
              </div>
              <Field label="場所（都道府県・会場名）"><input className="input-field" placeholder="東京都渋谷区・〇〇スタジオ" value={form.location} onChange={e => set("location", e.target.value)} /></Field>
              <Field label="拘束時間（開始〜終了）"><input className="input-field" placeholder="例：13:00〜15:00（約2時間）" value={form.duration} onChange={e => set("duration", e.target.value)} /></Field>
              <Field label="交通費・宿泊費の扱い">
                <select className="input-field" value={form.transport} onChange={e => set("transport", e.target.value)}>
                  <option>自己負担</option><option>全額支給</option><option>上限あり支給（別途相談）</option><option>宿泊費込み（遠方の場合）</option>
                </select>
              </Field>
            </SectionCard>
          </div>
        )}
        {}
        <SectionCard title="報酬設定" icon="💰">
          <Field label="報酬種別" required>
            <div style={{ display:"flex", gap:8 }}>
              <ToggleBtn value="有償" current={form.rewardType} onClick={v => set("rewardType",v)} label="💴 有償（報酬あり）" />
              <ToggleBtn value="無償" current={form.rewardType} onClick={v => set("rewardType",v)} label="🎁 無償（提供品のみ）" />
            </div>
          </Field>
          {form.rewardType==="有償" && (
            <div>
              <Field label="報酬モデル">
                <div style={{ display:"flex", gap:8, marginBottom:4 }}>
                  <ToggleBtn value="固定報酬" current={form.rewardModel} onClick={v => set("rewardModel",v)} label="📌 固定報酬" />
                  <ToggleBtn value="フォロワー単価" current={form.rewardModel} onClick={v => set("rewardModel",v)} label="👤 フォロワー単価" />
                </div>
              </Field>
              {form.rewardModel!=="フォロワー単価" ? (
                <Field label="固定報酬金額（税込・円）" required error={errors.amount}>
                  <div style={{ position:"relative" }}>
                    <span style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", color:"var(--navy)", fontWeight:700 }}>¥</span>
                    <input className="input-field" type="number" placeholder="80000" value={form.amount} onChange={e => set("amount", e.target.value)} style={{ paddingLeft:28 }} />
                  </div>
                  {form.amount && <div style={{ fontSize:11, color:"var(--muted)", marginTop:3 }}>受注者受取額：¥{Number(form.amount).toLocaleString()}　／　発注者請求額：¥{Math.floor(Number(form.amount)*1.3).toLocaleString()}</div>}
                </Field>
              ) : (
                <Field label="フォロワー単価（1フォロワーあたり・円）" required error={errors.amount}>
                  <div style={{ position:"relative" }}>
                    <span style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", color:"var(--navy)", fontWeight:700 }}>¥</span>
                    <input className="input-field" type="number" placeholder="0.5" step="0.01" value={form.followerUnit} onChange={e => set("followerUnit", e.target.value)} style={{ paddingLeft:28 }} />
                  </div>
                  <div style={{ fontSize:11, color:"var(--muted)", marginTop:3 }}>例：@100,000フォロワーのタレントなら ¥{form.followerUnit ? Math.floor(Number(form.followerUnit)*100000).toLocaleString() : "—"} の固定報酬換算（手数料30%別途）</div>
                </Field>
              )}
            </div>
          )}
        </SectionCard>
        {}
        <SectionCard title="案件詳細" icon="📝">
          <Field label="案件説明" required error={errors.description}>
            <textarea className="input-field" rows={5} placeholder="案件の背景・目的・投稿内容のイメージ・ターゲット層などを詳しく記載してください。" value={form.description} onChange={e => set("description", e.target.value)} style={{ resize:"vertical", minHeight:100 }} />
          </Field>
          <Field label="応募条件（自由記述）">
            <textarea className="input-field" rows={3} placeholder="例：フォロワー1万人以上・美容アカウント・投稿スタイルが〇〇と親和性のある方" value={form.appCondition} onChange={e => set("appCondition", e.target.value)} style={{ resize:"vertical" }} />
          </Field>
          <Field label="PR表記要件">
            <input className="input-field" placeholder='例：「PR」「広告」のいずれかをキャプション先頭に記載必須' value={form.prNote} onChange={e => set("prNote", e.target.value)} />
          </Field>
          <Field label="NG表現・禁止事項">
            <textarea className="input-field" rows={3} placeholder="競合他社の言及・医薬品的効能の謳い・過度な加工・過激な表現 など" value={form.ngNote} onChange={e => set("ngNote", e.target.value)} style={{ resize:"vertical" }} />
          </Field>
          <Field label="備考">
            <textarea className="input-field" rows={2} placeholder="その他、連絡事項・補足がある場合にご記入ください" value={form.remarks} onChange={e => set("remarks", e.target.value)} style={{ resize:"vertical" }} />
          </Field>
        </SectionCard>
        {}
        <SectionCard title="公開・確認設定" icon="⚙️">
          <div style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 0", cursor:"pointer", borderBottom:"1px solid var(--border)" }} onClick={() => set("vipOnly", !form.vipOnly)}>
            <div style={{ width:44, height:24, borderRadius:12, position:"relative", flexShrink:0, background: form.vipOnly ? "var(--navy)" : "#ddd", transition:"background .2s" }}>
              <div style={{ position:"absolute", top:3, left: form.vipOnly?22:3, width:18, height:18, borderRadius:"50%", background:"#fff", boxShadow:"0 1px 4px rgba(0,0,0,.2)", transition:"left .2s" }} />
            </div>
            <div>
              <div style={{ fontSize:13, fontWeight:600, color:"var(--navy)", display:"flex", alignItems:"center", gap:6 }}><span className="badge-gold" style={{ fontSize:9 }}>VIP</span> VIP会員限定公開</div>
              <div style={{ fontSize:11, color:"var(--muted)", marginTop:1 }}>VIP認証済みのインフルエンサーのみが閲覧・応募できます</div>
            </div>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 0", cursor:"pointer" }} onClick={() => set("draftConfirm", !form.draftConfirm)}>
            <div style={{ width:44, height:24, borderRadius:12, position:"relative", flexShrink:0, background: form.draftConfirm ? "var(--navy)" : "#ddd", transition:"background .2s" }}>
              <div style={{ position:"absolute", top:3, left: form.draftConfirm?22:3, width:18, height:18, borderRadius:"50%", background:"#fff", boxShadow:"0 1px 4px rgba(0,0,0,.2)", transition:"left .2s" }} />
            </div>
            <div>
              <div style={{ fontSize:13, fontWeight:600, color:"var(--navy)" }}>📋 投稿前に下書き確認を要求</div>
              <div style={{ fontSize:11, color:"var(--muted)", marginTop:1 }}>インフルエンサーは投稿前に下書きを提出し、あなたの承認後に投稿できます</div>
            </div>
          </div>
        </SectionCard>
        <div style={{ display:"flex", gap:10, justifyContent:"flex-end", paddingBottom:40 }}>
          <button className="btn-ghost" style={{ padding:"11px 22px", borderRadius:8, fontSize:13 }} onClick={() => navigate("buyer-projects")}>キャンセル</button>
          <button className="btn-ghost" style={{ padding:"11px 22px", borderRadius:8, fontSize:13 }} onClick={() => showToast("下書きとして保存しました（モック）")}>下書き保存</button>
          <button className="btn-gold" style={{ padding:"12px 28px", borderRadius:8, fontSize:14 }} onClick={() => { if(validate()) setStep("preview"); }}>プレビューして確認 →</button>
        </div>
      </div>
    </BuyerShell>
  );
};
function ProjectListPage({ navigate }) {
  const [filter, setFilter] = useState("すべて");
  const [detailProj, setDetailProj] = useState(null);
  const [projects, setProjects] = useState(DUMMY_PROJECTS);
  const [projLoading, setProjLoading] = useState(false);
  const isMock = !isSupabaseConfigured();
  const statusFilters = ["すべて","下書き","募集中","選定中","進行中","完了"];
  // Load projects from Supabase
  useEffect(() => {
    if (isMock) return;
    setProjLoading(true);
    (async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;
        const { data, error } = await supabase.from("projects").select("*").eq("buyer_id", user.id).order("created_at", { ascending: false });
        if (error) throw error;
        const statusMap = { draft:"下書き", open:"募集中", selecting:"選定中", in_progress:"進行中", delivering:"納品待ち", reviewing:"検収中", completed:"完了", cancelled:"キャンセル" };
        const colorMap = { draft:"#6b7280", open:"#10b981", selecting:"#f59e0b", in_progress:"#3b82f6", delivering:"#8b5cf6", reviewing:"#f59e0b", completed:"#10b981", cancelled:"#ef4444" };
        setProjects((data || []).map(p => ({
          id: p.id, name: p.title, format: p.format || "オンライン", platforms: p.platforms || [],
          postDate: p.post_deadline ? new Date(p.post_deadline).toLocaleDateString("ja-JP") : "", rewardType: p.reward_type === "fixed" ? "有償" : "無償",
          amount: p.budget_max || 0, desc: p.description || "", prNote: p.pr_notes || "", ngNote: p.ng_notes || "",
          status: statusMap[p.status] || p.status, statusColor: colorMap[p.status] || "#6b7280",
          vipOnly: p.vip_only, applicants: p.applicant_count || 0, views: p.view_count || 0,
        })));
      } catch (e) { console.error("Project load error:", e); }
      finally { setProjLoading(false); }
    })();
  }, []);
  const filtered = filter==="すべて" ? projects : projects.filter(p => p.status===filter);
  return (
    <BuyerShell navigate={navigate} activePage="buyer-projects">
      {}
      {detailProj && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.5)", zIndex:300, display:"flex", alignItems:"center", justifyContent:"center", padding:"20px" }}
          onClick={() => setDetailProj(null)}>
          <div className="card-glass animate-fadeUp" style={{ padding:"30px 34px", maxWidth:560, width:"100%", maxHeight:"90vh", overflowY:"auto" }}
            onClick={e => e.stopPropagation()}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:6 }}>
              <div style={{ display:"flex", gap:7, flexWrap:"wrap", alignItems:"center" }}>
                <span style={{ fontSize:10, color:"var(--muted)", fontWeight:600 }}>#{detailProj.id}</span>
                <span className="badge-status" style={{ background:detailProj.statusColor+"18", color:detailProj.statusColor, border:`1px solid ${detailProj.statusColor}40` }}>{detailProj.status}</span>
                {detailProj.vipOnly && <span className="badge-gold" style={{ fontSize:9 }}>✦ VIP限定</span>}
                <span style={{ background:"rgba(13,27,75,.07)", color:"var(--navy)", fontSize:10, padding:"2px 8px", borderRadius:10, fontWeight:600 }}>{detailProj.format}</span>
              </div>
              <div style={{ cursor:"pointer", fontSize:18, color:"var(--muted)", marginLeft:10 }} onClick={() => setDetailProj(null)}>✕</div>
            </div>
            <h2 className="font-serif" style={{ fontSize:20, fontWeight:600, color:"var(--navy)", marginBottom:12, lineHeight:1.35 }}>{detailProj.name}</h2>
            <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:14 }}>
              {detailProj.platforms.map(p => <PlatformBadge key={p} platform={p} />)}
            </div>
            <div className="gold-divider" style={{ marginBottom:16 }} />
            <div style={{ display:"flex", flexDirection:"column", gap:11, marginBottom:18 }}>
              {[
                { label:"形式",      value:detailProj.format },
                { label:"投稿予定日", value:detailProj.postDate||detailProj.eventDate },
                { label:"報酬",      value:detailProj.rewardType==="有償" ? `¥${detailProj.amount.toLocaleString()}（受注者受取）／発注者支払：¥${Math.floor(detailProj.amount*1.3).toLocaleString()}` : "無償" },
                { label:"応募者数",  value:`${detailProj.applicants}名` },
                { label:"取引数",    value:`${detailProj.deals}件` },
              ].map(item => (
                <div key={item.label} style={{ display:"flex", gap:12, alignItems:"flex-start" }}>
                  <span style={{ fontSize:11, color:"var(--muted)", fontWeight:600, minWidth:80 }}>{item.label}</span>
                  <span style={{ fontSize:13, color:"var(--navy)", flex:1 }}>{item.value}</span>
                </div>
              ))}
            </div>
            {detailProj.description && (
              <div style={{ marginBottom:14 }}>
                <div style={{ fontSize:11, color:"var(--muted)", fontWeight:600, marginBottom:6 }}>案件説明</div>
                <div style={{ fontSize:13, color:"var(--text)", lineHeight:1.75, background:"var(--cream)", padding:"12px 14px", borderRadius:9, border:"1px solid var(--border)" }}>{detailProj.description}</div>
              </div>
            )}
            {detailProj.prNote && (
              <div style={{ background:"rgba(201,168,76,.07)", border:"1px solid rgba(201,168,76,.2)", borderRadius:9, padding:"10px 14px", marginBottom:10 }}>
                <div style={{ fontSize:11, color:"#92711a", fontWeight:700, marginBottom:4 }}>📢 PR表記ルール</div>
                <div style={{ fontSize:12, color:"var(--text)" }}>{detailProj.prNote}</div>
              </div>
            )}
            {detailProj.ngNote && (
              <div style={{ background:"rgba(239,68,68,.05)", border:"1px solid rgba(239,68,68,.15)", borderRadius:9, padding:"10px 14px", marginBottom:16 }}>
                <div style={{ fontSize:11, color:"#dc2626", fontWeight:700, marginBottom:4 }}>🚫 NGルール</div>
                <div style={{ fontSize:12, color:"var(--text)" }}>{detailProj.ngNote}</div>
              </div>
            )}
            <div style={{ display:"flex", gap:9, justifyContent:"flex-end" }}>
              <button className="btn-ghost" style={{ padding:"9px 18px", borderRadius:7, fontSize:12 }} onClick={() => setDetailProj(null)}>閉じる</button>
              {(detailProj.status==="募集中"||detailProj.status==="選定中") && (
                <button className="btn-navy" style={{ padding:"9px 18px", borderRadius:7, fontSize:12 }} onClick={() => { setDetailProj(null); navigate("buyer-applicants"); }}>応募者を見る ({detailProj.applicants})</button>
              )}
              <button className="btn-gold" style={{ padding:"9px 18px", borderRadius:7, fontSize:12 }} onClick={() => { setDetailProj(null); navigate("buyer-deal-detail"); }}>取引管理へ</button>
            </div>
          </div>
        </div>
      )}
      <div className="page-inner" style={{ padding:"24px 32px", maxWidth:1100 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:22, flexWrap:"wrap", gap:12 }}>
          <div>
            <h1 className="font-serif" style={{ fontSize:26, fontWeight:600, color:"var(--navy)" }}>案件管理</h1>
            <p style={{ color:"var(--muted)", fontSize:12, marginTop:2 }}>作成した案件の管理・応募者の選定を行います</p>
          </div>
          <button className="btn-gold" style={{ padding:"11px 24px", borderRadius:8, fontSize:13 }} onClick={() => navigate("buyer-project-new")}>＋ 新規案件を作成</button>
        </div>
        <div className="tab-row" style={{ display:"flex", marginBottom:20 }}>
          {statusFilters.map(f => <div key={f} className={`nav-tab${filter===f?" active":""}`} onClick={() => setFilter(f)}>{f}</div>)}
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:13 }}>
          {filtered.map(proj => (
            <div key={proj.id} className="card-glass card-hover" style={{ padding:"20px 24px", cursor:"pointer" }} onClick={() => setDetailProj(proj)}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:12 }}>
                <div style={{ flex:1, minWidth:260 }}>
                  <div style={{ display:"flex", gap:6, marginBottom:7, flexWrap:"wrap", alignItems:"center" }}>
                    <span style={{ fontSize:10, color:"var(--muted)", fontWeight:600 }}>#{proj.id}</span>
                    <span className="badge-status" style={{ background:proj.statusColor+"18", color:proj.statusColor, border:`1px solid ${proj.statusColor}40` }}>{proj.status}</span>
                    {proj.vipOnly && <span className="badge-gold" style={{ fontSize:9 }}>✦ VIP限定</span>}
                    <span style={{ background:"rgba(13,27,75,.07)", color:"var(--navy)", fontSize:10, padding:"2px 8px", borderRadius:10, fontWeight:600 }}>{proj.format}</span>
                  </div>
                  <h3 style={{ fontSize:14, fontWeight:700, color:"var(--navy)", marginBottom:7, lineHeight:1.4 }}>{proj.name}</h3>
                  <div style={{ display:"flex", gap:5, flexWrap:"wrap", marginBottom:8 }}>{proj.platforms.map(p => <PlatformBadge key={p} platform={p} />)}</div>
                  <div style={{ fontSize:11, color:"var(--muted)" }}>
                    📅 {proj.format==="オンライン"?"投稿予定日":"実施日"}：{proj.postDate||proj.eventDate}&nbsp;&nbsp;
                    💴 {proj.rewardType==="有償"?`¥${proj.amount.toLocaleString()}`:"無償"}
                  </div>
                </div>
                <div style={{ display:"flex", gap:14, alignItems:"center", flexWrap:"wrap" }}>
                  <div style={{ display:"flex", gap:12 }}>
                    <div style={{ textAlign:"center" }}>
                      <div className="num-display" style={{ fontSize:24, fontWeight:700, color:"var(--navy)", lineHeight:1 }}>{proj.applicants}</div>
                      <div style={{ fontSize:10, color:"var(--muted)" }}>応募者数</div>
                    </div>
                    <div style={{ width:1, background:"var(--border)" }} />
                    <div style={{ textAlign:"center" }}>
                      <div className="num-display" style={{ fontSize:24, fontWeight:700, color:"var(--navy)", lineHeight:1 }}>{proj.deals}</div>
                      <div style={{ fontSize:10, color:"var(--muted)" }}>取引数</div>
                    </div>
                  </div>
                  <div style={{ display:"flex", gap:7 }} onClick={e => e.stopPropagation()}>
                    {(proj.status==="募集中"||proj.status==="選定中") && (
                      <button className="btn-navy" style={{ padding:"8px 14px", borderRadius:7, fontSize:11, whiteSpace:"nowrap" }} onClick={() => navigate("buyer-applicants")}>応募者を見る ({proj.applicants})</button>
                    )}
                    <button className="btn-ghost" style={{ padding:"8px 12px", borderRadius:7, fontSize:11 }} onClick={() => navigate("buyer-deal-detail")}>{proj.status==="完了"?"詳細":"取引管理"}</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {filtered.length===0 && <div style={{ textAlign:"center", padding:"52px 20px", color:"var(--muted)" }}><div style={{ fontSize:36, marginBottom:10 }}>📭</div><div style={{ fontSize:14 }}>該当する案件がありません</div></div>}
        </div>
      </div>
    </BuyerShell>
  );
};
function ApplicantsPage({ navigate }) {
  const proj = DUMMY_PROJECTS[0];
  const [applicants, setApplicants] = useState(DUMMY_APPLICANTS);
  const [toast, setToast] = useState("");
  const [confirmModal, setConfirmModal] = useState(null);
  const showToast = msg => { setToast(msg); setTimeout(() => setToast(""), 2500); };
  function updateStatus(id, status) {
    setApplicants(prev => prev.map(a => a.id===id ? {...a, status} : a));
    if (status==="selected") showToast("✅ 選定しました。インフルエンサーに承諾待ち通知を送りました。");
    if (status==="rejected") showToast("見送りにしました。");
    setConfirmModal(null);
  };
  const selectedCount = applicants.filter(a => a.status==="selected").length;
  return (
    <BuyerShell navigate={navigate} activePage="buyer-projects">
      {toast && <Toast msg={toast} />}
      {confirmModal && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.45)", zIndex:300, display:"flex", alignItems:"center", justifyContent:"center" }} onClick={() => setConfirmModal(null)}>
          <div className="card-glass animate-fadeUp" style={{ padding:"28px 32px", maxWidth:360, width:"100%" }} onClick={e => e.stopPropagation()}>
            <h3 className="font-serif" style={{ fontSize:19, fontWeight:600, color:"var(--navy)", marginBottom:10 }}>
              {confirmModal.action==="selected" ? "このキャストを選定しますか？" : "このキャストを見送りますか？"}
            </h3>
            <p style={{ fontSize:12, color:"var(--muted)", lineHeight:1.7, marginBottom:22 }}>
              {confirmModal.action==="selected" ? "承諾待ち通知がインフルエンサーに送られます。承諾後に取引が開始されます。" : "見送りにした応募者は一覧上でグレーアウトされます。"}
            </p>
            <div style={{ display:"flex", gap:9, justifyContent:"flex-end" }}>
              <button className="btn-ghost" style={{ padding:"8px 18px", borderRadius:7, fontSize:12 }} onClick={() => setConfirmModal(null)}>キャンセル</button>
              <button className={confirmModal.action==="selected"?"btn-gold":"btn-navy"} style={{ padding:"8px 18px", borderRadius:7, fontSize:12 }} onClick={() => updateStatus(confirmModal.id, confirmModal.action)}>
                {confirmModal.action==="selected" ? "選定する" : "見送りにする"}
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="page-inner" style={{ padding:"24px 32px", maxWidth:1000 }}>
        <div style={{ display:"flex", gap:6, alignItems:"center", marginBottom:16, fontSize:12, color:"var(--muted)" }}>
          <span style={{ cursor:"pointer" }} onClick={() => navigate("buyer-projects")}>案件管理</span><span>›</span>
          <span style={{ color:"var(--navy)", fontWeight:600 }}>応募者選定</span>
        </div>
        <div className="card-glass animate-fadeUp" style={{ padding:"18px 22px", marginBottom:18 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:10 }}>
            <div>
              <div style={{ display:"flex", gap:6, marginBottom:5 }}>
                <span className="badge-status" style={{ background:"#f59e0b18", color:"#f59e0b", border:"1px solid #f59e0b40" }}>選定中</span>
                {proj.vipOnly && <span className="badge-gold" style={{ fontSize:9 }}>VIP限定</span>}
              </div>
              <h2 style={{ fontSize:15, fontWeight:700, color:"var(--navy)", marginBottom:5 }}>{proj.name}</h2>
              <div style={{ display:"flex", gap:5 }}>{proj.platforms.map(p => <PlatformBadge key={p} platform={p} />)}</div>
            </div>
            <div style={{ display:"flex", gap:18 }}>
              {[{label:"総応募者",value:applicants.length,color:"var(--navy)"},{label:"選定済み",value:selectedCount,color:"#10b981"},{label:"見送り",value:applicants.filter(a=>a.status==="rejected").length,color:"#6b7280"}].map(s => (
                <div key={s.label} style={{ textAlign:"center" }}>
                  <div className="num-display" style={{ fontSize:26, fontWeight:700, color:s.color }}>{s.value}</div>
                  <div style={{ fontSize:10, color:"var(--muted)" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {applicants.map(app => {
            const isSel = app.status==="selected", isRej = app.status==="rejected";
            return (
              <div key={app.id} className="card-glass" style={{ padding:"18px 22px", opacity:isRej ? 0.5 : 1, border:isSel?"1.5px solid var(--gold)":undefined, transition:"all .2s" }}>
                <div style={{ display:"flex", gap:14, alignItems:"flex-start", flexWrap:"wrap" }}>
                  <div style={{ width:48, height:48, borderRadius:"50%", flexShrink:0, background:app.inf.avatarBg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, fontWeight:700, color:"#fff", border:"2px solid #fff", boxShadow:"0 2px 8px rgba(0,0,0,.1)" }}>{app.inf.avatar}</div>
                  <div style={{ flex:1, minWidth:200 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:7, marginBottom:3, flexWrap:"wrap" }}>
                      <span style={{ fontWeight:700, fontSize:14, color:"var(--navy)" }}>{app.inf.name}</span>
                      {app.inf.verified && <span className="badge-gold" style={{ fontSize:9 }}>✦ 認証済み</span>}
                      {isSel && <span className="badge-status" style={{ background:"#10b98118", color:"#10b981", border:"1px solid #10b98140", fontSize:10 }}>✓ 承諾待ち</span>}
                      {isRej && <span className="badge-status" style={{ background:"#6b728018", color:"#6b7280", border:"1px solid #6b728040", fontSize:10 }}>見送り</span>}
                    </div>
                    <div style={{ fontSize:11, color:"var(--muted)", marginBottom:5 }}>{app.inf.handle}</div>
                    <div style={{ display:"flex", gap:4, flexWrap:"wrap", marginBottom:7 }}>{app.inf.platforms.map(p => <PlatformBadge key={p} platform={p} />)}</div>
                    <div style={{ display:"flex", gap:12, fontSize:11, color:"var(--muted)", marginBottom:9, flexWrap:"wrap" }}>
                      <span>👥 {Object.values(app.inf.followers).reduce((a,b)=>a+b,0).toLocaleString()}</span>
                      <span>📊 ENG {app.inf.engagement}%</span>
                      <span>🤝 取引 {app.inf.deals}件</span>
                      <span>⭐ {app.inf.rating}</span>
                    </div>
                    <div style={{ background:"var(--cream)", borderRadius:7, padding:"9px 12px", fontSize:12, color:"var(--text)", lineHeight:1.7, fontStyle:"italic" }}>「{app.note}」</div>
                    <div style={{ fontSize:10, color:"var(--muted)", marginTop:3 }}>応募日：{app.appliedAt}</div>
                  </div>
                  <div style={{ display:"flex", flexDirection:"column", gap:7, minWidth:110 }}>
                    <button style={{ padding:"8px 0", borderRadius:7, fontSize:12, cursor:"pointer", fontWeight:600, background:isSel?"#e0fdf4":"transparent", border:isSel?"1.5px solid #10b981":"1.5px solid var(--gold)", color:isSel?"#065f46":"var(--gold)", transition:"all .2s", fontFamily:"'Noto Sans JP',sans-serif" }}
                      onClick={() => !isRej && setConfirmModal({id:app.id, action:"selected"})} disabled={isRej}>
                      {isSel ? "✓ 選定済み" : "✦ 選定する"}
                    </button>
                    <button style={{ padding:"8px 0", borderRadius:7, fontSize:12, cursor:"pointer", background:isRej?"#f3f4f6":"transparent", border:"1px solid var(--border)", color:isRej?"var(--muted)":"#dc2626", transition:"all .2s", fontFamily:"'Noto Sans JP',sans-serif" }}
                      onClick={() => !isSel && setConfirmModal({id:app.id, action:"rejected"})} disabled={isSel}>
                      {isRej ? "見送り済み" : "見送り"}
                    </button>
                    <button className="btn-ghost" style={{ padding:"6px 0", borderRadius:7, fontSize:11 }} onClick={() => navigate("buyer-cast-"+app.inf.id)}>プロフィール</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </BuyerShell>
  );
};
function DealDetailPage({ navigate }) {
  const [messages, setMessages] = useState(DUMMY_CHAT);
  const [input, setInput] = useState("");
  const [activeTab, setActiveTab] = useState("chat");
  const [showReturnModal, setShowReturnModal] = useState(false);
  const [returnReason, setReturnReason] = useState("");
  const [toast, setToast] = useState("");
  const [deliveryStatus, setDeliveryStatus] = useState("pending");
  const isMock = !isSupabaseConfigured();
  const showToast = msg => { setToast(msg); setTimeout(() => setToast(""), 2500); };
  const inf = INFLUENCERS[0];
  const STATUS_STEPS = [
    { key:"承諾待ち", done:true },
    { key:"進行中",   done:true },
    { key:"納品待ち", done:true },
    { key:"検収中",   done:deliveryStatus==="approved", active:deliveryStatus!=="approved" },
    { key:"完了",     done:deliveryStatus==="approved" },
  ];
  // Realtime chat subscription
  useEffect(() => {
    if (isMock) return;
    let channel;
    (async () => {
      // For now we'd need a deal ID from URL params. Using placeholder.
      // In production, get dealId from route params and load chat room.
    })();
    return () => { if (channel) supabase.removeChannel(channel); };
  }, []);
  function sendMessage() {
    if (!input.trim()) return;
    if (isMock) {
      const masked = input.includes("@") && (input.includes(".com")||input.includes(".jp")||input.includes(".net"));
      setMessages(prev => [...prev, { id:Date.now(), role:"buyer", text:input, time:new Date().toLocaleString("ja-JP",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}), masked }]);
      setInput("");
      return;
    }
    // Real mode: send via Supabase
    (async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        // Anti-jump masking is done server-side via the API
        const { error } = await supabase.from("chat_messages").insert({
          room_id: null, // Would come from deal context
          sender_id: user.id,
          content: input,
        });
        if (error) throw error;
        setMessages(prev => [...prev, { id:Date.now(), role:"buyer", text:input, time:new Date().toLocaleString("ja-JP",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}), masked:false }]);
        setInput("");
      } catch (e) { showToast("❌ メッセージ送信に失敗しました"); }
    })();
  };
  return (
    <BuyerShell navigate={navigate} activePage="buyer-deals">
      {toast && <Toast msg={toast} />}
      {}
      {showReturnModal && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.45)", zIndex:300, display:"flex", alignItems:"center", justifyContent:"center" }} onClick={() => setShowReturnModal(false)}>
          <div className="card-glass animate-fadeUp" style={{ padding:"28px 32px", maxWidth:400, width:"100%" }} onClick={e => e.stopPropagation()}>
            <h3 className="font-serif" style={{ fontSize:19, fontWeight:600, color:"var(--navy)", marginBottom:10 }}>納品を差し戻す</h3>
            <p style={{ fontSize:12, color:"var(--muted)", marginBottom:12, lineHeight:1.7 }}>差し戻し理由を記入してください（上限3回 / 現在1回目）。</p>
            <textarea className="input-field" rows={4} placeholder="例：PR表記の位置が不明確です。キャプション先頭に明記してください。" value={returnReason} onChange={e => setReturnReason(e.target.value)} style={{ resize:"vertical", marginBottom:14 }} />
            <div style={{ display:"flex", gap:9, justifyContent:"flex-end" }}>
              <button className="btn-ghost" style={{ padding:"8px 18px", borderRadius:7, fontSize:12 }} onClick={() => setShowReturnModal(false)}>キャンセル</button>
              <button style={{ padding:"8px 18px", borderRadius:7, fontSize:12, cursor:"pointer", background:"#dc2626", color:"#fff", border:"none", fontWeight:600, fontFamily:"'Noto Sans JP',sans-serif" }}
                onClick={() => { if(!returnReason.trim()){ showToast("⚠️ 差し戻し理由を入力してください"); return; } setShowReturnModal(false); showToast("📩 差し戻しをしました。インフルエンサーに通知が送られます。"); setReturnReason(""); }}>
                差し戻す
              </button>
            </div>
          </div>
        </div>
      )}
      <div style={{ padding:"0", height:"calc(100vh - 60px)", display:"flex", flexDirection:"column" }}>
        {}
        <div className="tab-row" style={{ padding:"14px 24px", background:"#fff", flexShrink:0 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
            <div style={{ display:"flex", alignItems:"center", gap:10 }}>
              <span style={{ fontSize:12, color:"var(--muted)", cursor:"pointer" }} onClick={() => navigate("buyer-deals")}>← 取引管理</span>
              <span style={{ color:"var(--border)" }}>|</span>
              <span style={{ fontSize:13, fontWeight:700, color:"var(--navy)" }}>取引 #D001 — 春の美容キャンペーン</span>
              <span className="badge-status" style={{ background:"#f59e0b18", color:"#f59e0b", border:"1px solid #f59e0b40" }}>検収中</span>
            </div>
            {}
            <div style={{ display:"flex", alignItems:"center" }}>
              {STATUS_STEPS.map((s, i) => (
                <div key={i} style={{ display:"flex", alignItems:"center" }}>
                  <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2 }}>
                    <div style={{ width:26, height:26, borderRadius:"50%", background: s.done?"var(--navy)":s.active?"var(--gold)":"#e5e7eb", display:"flex", alignItems:"center", justifyContent:"center", fontSize:10, fontWeight:700, color: s.done||s.active?"#fff":"#9ca3af", border: s.active?"2px solid var(--gold)":"none", transition:"all .3s" }}>
                      {s.done ? "✓" : i+1}
                    </div>
                    <span style={{ fontSize:9, color: s.done?"var(--navy)":s.active?"var(--gold)":"#9ca3af", fontWeight:s.active?700:400, whiteSpace:"nowrap" }}>{s.key}</span>
                  </div>
                  {i < STATUS_STEPS.length-1 && <div style={{ width:28, height:2, background: STATUS_STEPS[i+1].done||STATUS_STEPS[i+1].active ? "var(--navy)" : "#e5e7eb", marginBottom:13, transition:"all .3s" }} />}
                </div>
              ))}
            </div>
          </div>
        </div>
        {}
        <div style={{ display:"flex", flex:1, overflow:"hidden" }}>
          {}
          <div style={{ width:252, borderRight:"1px solid var(--border)", background:"#fff", display:"flex", flexDirection:"column", flexShrink:0 }}>
            <div className="tab-row" style={{ padding:"14px 16px" }}>
              <div style={{ fontSize:10, color:"var(--muted)", letterSpacing:".1em", fontWeight:600, marginBottom:9 }}>キャスト情報</div>
              <div style={{ display:"flex", gap:10, alignItems:"center", marginBottom:8 }}>
                <div style={{ width:38, height:38, borderRadius:"50%", background:inf.avatarBg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:700, color:"#fff", flexShrink:0 }}>{inf.avatar}</div>
                <div><div style={{ fontWeight:700, fontSize:13, color:"var(--navy)" }}>{inf.name}</div><div style={{ fontSize:11, color:"var(--muted)" }}>{inf.handle}</div></div>
              </div>
              <div style={{ display:"flex", gap:4, flexWrap:"wrap", marginBottom:7 }}>{inf.platforms.map(p => <PlatformBadge key={p} platform={p} />)}</div>
              <div style={{ fontSize:11, color:"var(--muted)", lineHeight:1.8 }}><div>👥 {Object.values(inf.followers).reduce((a,b)=>a+b,0).toLocaleString()}</div><div>📊 ENG {inf.engagement}%</div></div>
            </div>
            <div className="tab-row" style={{ padding:"14px 16px" }}>
              <div style={{ fontSize:10, color:"var(--muted)", letterSpacing:".1em", fontWeight:600, marginBottom:9 }}>案件情報</div>
              <div style={{ fontSize:12, color:"var(--text)", lineHeight:1.8 }}>
                <div style={{ fontWeight:600, marginBottom:3 }}>春の美容キャンペーン2026</div>
                <div>💴 ¥120,000（税込）</div><div>📅 投稿予定：2026-03-20</div><div>🏷 検収期限：2026-03-19</div>
              </div>
            </div>
            <div style={{ padding:"6px 0" }}>
              {[{k:"chat",label:"💬 チャット"},{k:"delivery",label:"📦 納品物"}].map(t => (
                <div key={t.k} style={{ padding:"10px 16px", fontSize:13, cursor:"pointer", fontWeight:500, background:activeTab===t.k?"rgba(13,27,75,.06)":"transparent", color:activeTab===t.k?"var(--navy)":"var(--muted)", borderLeft:activeTab===t.k?"3px solid var(--gold)":"3px solid transparent", transition:"all .2s" }}
                  onClick={() => setActiveTab(t.k)}>{t.label}</div>
              ))}
            </div>
          </div>
          {}
          {activeTab==="chat" ? (
            <div style={{ flex:1, display:"flex", flexDirection:"column", background:"#f5f3ee" }}>
              <div style={{ padding:"8px 16px", background:"rgba(201,168,76,.08)", borderBottom:"1px solid rgba(201,168,76,.2)", fontSize:11, color:"#92711a", display:"flex", alignItems:"center", gap:5, flexShrink:0 }}>
                🛡 <strong>Anti-Jump保護が有効です。</strong>外部連絡先（メール・LINE・電話番号等）は自動マスクされています。
              </div>
              <div style={{ flex:1, overflowY:"auto", padding:"18px 22px", display:"flex", flexDirection:"column", gap:13 }}>
                {messages.map(msg => (
                  <div key={msg.id} style={{ display:"flex", flexDirection:"column", alignItems:msg.role==="buyer"?"flex-end":"flex-start" }}>
                    <div style={{ fontSize:10, color:"var(--muted)", marginBottom:3, paddingLeft:msg.role==="seller"?40:0, paddingRight:msg.role==="buyer"?4:0 }}>
                      {msg.role==="buyer" ? "山田 太郎（あなた）" : inf.name} · {msg.time}
                    </div>
                    <div style={{ display:"flex", alignItems:"flex-end", gap:7, flexDirection:msg.role==="buyer"?"row-reverse":"row" }}>
                      {msg.role==="seller" && <div style={{ width:26, height:26, borderRadius:"50%", background:inf.avatarBg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:10, fontWeight:700, color:"#fff", flexShrink:0 }}>{inf.avatar[0]}</div>}
                      <div style={{ maxWidth:"72%" }}>
                        {msg.masked ? (
                          <div style={{ borderRadius:msg.role==="buyer"?"14px 14px 4px 14px":"14px 14px 14px 4px", padding:"10px 14px", fontSize:13, lineHeight:1.7, background:"#fff", border:"1.5px solid #f59e0b" }}>
                            <span style={{ color:"var(--text)" }}>{msg.maskedText}</span>
                            <span style={{ color:"#f59e0b", fontWeight:700 }}>***@gmail.com</span>
                            <span style={{ color:"var(--text)" }}>）へ…</span>
                            <div style={{ marginTop:5, fontSize:10, color:"#f59e0b", display:"flex", gap:4 }}>🛡 外部連絡先を検知・マスクしました（送信は完了）</div>
                          </div>
                        ) : (
                          <div style={{ borderRadius:msg.role==="buyer"?"14px 14px 4px 14px":"14px 14px 14px 4px", padding:"10px 14px", fontSize:13, lineHeight:1.7, background:msg.role==="buyer"?"var(--navy)":"#fff", color:msg.role==="buyer"?"#fff":"var(--text)", boxShadow:"0 1px 4px rgba(0,0,0,.06)" }}>
                            {msg.text}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ padding:"12px 18px", background:"#fff", borderTop:"1px solid var(--border)", flexShrink:0 }}>
                <div style={{ display:"flex", gap:9, alignItems:"flex-end" }}>
                  <div style={{ flex:1, position:"relative" }}>
                    <textarea className="input-field" rows={2} placeholder="メッセージを入力…（Shift+Enterで改行、Enterで送信）" value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => { if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendMessage();} }} style={{ resize:"none", paddingRight:38 }} />
                    <button style={{ position:"absolute", right:8, bottom:8, width:26, height:26, borderRadius:6, background:"rgba(13,27,75,.07)", border:"none", cursor:"pointer", fontSize:13 }} title="添付">📎</button>
                  </div>
                  <button className="btn-navy" style={{ padding:"10px 18px", borderRadius:7, fontSize:13, flexShrink:0 }} onClick={sendMessage}>送信</button>
                </div>
              </div>
            </div>
          ) : (
            <div style={{ flex:1, overflowY:"auto", padding:"22px 26px", background:"#f5f3ee" }}>
              {deliveryStatus==="approved" ? (
                <div style={{ textAlign:"center", padding:"52px 20px" }}>
                  <div style={{ fontSize:52, marginBottom:14 }}>✅</div>
                  <h3 className="font-serif" style={{ fontSize:22, fontWeight:600, color:"#065f46", marginBottom:8 }}>納品を承認しました</h3>
                  <p style={{ color:"var(--muted)", fontSize:13 }}>支払い処理が自動実行されます（Stripe Connect）。</p>
                </div>
              ) : (
                <React.Fragment>
                  {DUMMY_DELIVERY.returnHistory.length>0 && (
                    <div style={{ background:"#fff7ed", border:"1px solid #fb923c40", borderRadius:10, padding:"12px 15px", marginBottom:14 }}>
                      <div style={{ fontSize:12, fontWeight:700, color:"#9a3412", marginBottom:7 }}>⚠️ 差し戻し履歴（{DUMMY_DELIVERY.returnCount}/3回）</div>
                      {DUMMY_DELIVERY.returnHistory.map((r,i) => <div key={i} style={{ fontSize:12, color:"#7c2d12", lineHeight:1.7 }}><strong>{r.date}</strong>：{r.reason}</div>)}
                    </div>
                  )}
                  <div className="card-glass" style={{ padding:"22px", marginBottom:14 }}>
                    <h3 style={{ fontSize:14, fontWeight:700, color:"var(--navy)", marginBottom:14 }}>📦 納品物 <span style={{ fontSize:11, color:"var(--muted)", fontWeight:400, marginLeft:6 }}>提出：{DUMMY_DELIVERY.submittedAt}</span></h3>
                    <div style={{ marginBottom:14 }}>
                      <label className="form-label">投稿URL</label>
                      <div style={{ background:"var(--cream)", borderRadius:7, padding:"9px 13px", fontSize:13, color:"var(--navy)", display:"flex", alignItems:"center", justifyContent:"space-between", gap:8, border:"1px solid var(--border)" }}>
                        <span style={{ wordBreak:"break-all" }}>{DUMMY_DELIVERY.url}</span>
                        <button style={{ padding:"4px 10px", borderRadius:5, background:"var(--navy)", color:"#fff", border:"none", fontSize:11, cursor:"pointer", flexShrink:0, fontFamily:"'Noto Sans JP',sans-serif" }} onClick={() => showToast("🔗 リンクを開きます（モック）")}>開く</button>
                      </div>
                    </div>
                    <div style={{ marginBottom:14 }}>
                      <label className="form-label">スクリーンショット</label>
                      <div style={{ background:"linear-gradient(135deg,var(--navy-dark),var(--navy))", borderRadius:10, height:160, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:7, border:"1px solid var(--border)" }}>
                        <div style={{ fontSize:36 }}>{DUMMY_DELIVERY.screenshot}</div>
                        <div style={{ fontSize:12, color:"rgba(255,255,255,.6)" }}>投稿スクリーンショット（モック）</div>
                        <div style={{ fontSize:10, color:"rgba(255,255,255,.35)" }}>spring_skincare_post_screenshot.jpg</div>
                      </div>
                    </div>
                    {DUMMY_DELIVERY.note && (
                      <div>
                        <label className="form-label">納品コメント</label>
                        <div style={{ background:"var(--cream)", borderRadius:7, padding:"9px 13px", fontSize:12, color:"var(--text)", lineHeight:1.7 }}>{DUMMY_DELIVERY.note}</div>
                      </div>
                    )}
                  </div>
                  <div className="card-glass" style={{ padding:"18px 22px" }}>
                    <h3 style={{ fontSize:14, fontWeight:700, color:"var(--navy)", marginBottom:5 }}>検収判定</h3>
                    <p style={{ fontSize:12, color:"var(--muted)", lineHeight:1.7, marginBottom:14 }}>
                      差し戻しは最大3回まで（現在 {DUMMY_DELIVERY.returnCount}/3回）。14日以内に承認しない場合は自動承認されます。
                    </p>
                    <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
                      <button className="btn-gold" style={{ padding:"11px 26px", borderRadius:8, fontSize:13, flex:1 }}
                        onClick={() => { setDeliveryStatus("approved"); showToast("✅ 納品を承認しました。支払い処理を開始します。"); }}>
                        ✓ 納品を承認する
                      </button>
                      <button style={{ padding:"11px 18px", borderRadius:8, fontSize:13, cursor:"pointer", fontWeight:600, background:"transparent", border:"1.5px solid #dc2626", color:"#dc2626", transition:"all .2s", fontFamily:"'Noto Sans JP',sans-serif" }}
                        onClick={() => setShowReturnModal(true)}>
                        差し戻し（理由入力）
                      </button>
                    </div>
                  </div>
                </React.Fragment>
              )}
            </div>
          )}
        </div>
      </div>
    </BuyerShell>
  );
};
function BuyerProfilePage({ navigate, profile }) {
  const p = profile || {};
  const initial = (p.name || "山")[0];
  return (
    <BuyerShell navigate={navigate} activePage="buyer-profile">
      <div className="page-inner" style={{ padding:"24px 28px", maxWidth:860 }}>
        {}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
          <div>
            <h1 className="font-serif" style={{ fontSize:25, fontWeight:600, color:"var(--navy)" }}>プロフィール</h1>
            <p style={{ color:"var(--muted)", fontSize:12, marginTop:3 }}>発注者アカウントの公開プロフィール情報</p>
          </div>
          <button className="btn-outline" style={{ padding:"9px 18px", borderRadius:8, fontSize:13 }}
            onClick={() => navigate("buyer-settings")}>⚙️ プロフィールを編集</button>
        </div>
        {}
        <div className="card-glass animate-fadeUp" style={{ marginBottom:16 }}>
          {}
          <div style={{ height:120, background:"linear-gradient(135deg,var(--navy) 0%,var(--navy-light) 100%)", borderRadius:"14px 14px 0 0", position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute", right:-30, top:-30, width:200, height:200, borderRadius:"50%", background:"rgba(201,168,76,.1)" }} />
            <div style={{ position:"absolute", right:60, top:40, width:100, height:100, borderRadius:"50%", background:"rgba(201,168,76,.06)" }} />
          </div>
          <div style={{ padding:"0 28px 28px", position:"relative" }}>
            {}
            <div style={{
              width:88, height:88, borderRadius:16,
              background:"linear-gradient(135deg,var(--navy),var(--navy-light))",
              display:"flex", alignItems:"center", justifyContent:"center",
              fontSize:32, fontWeight:700, color:"#fff",
              border:"4px solid #fff", boxShadow:"0 4px 20px rgba(13,27,75,.2)",
              marginTop:-44, marginBottom:14
            }}>{initial}</div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:12 }}>
              <div style={{ flex:"1 1 200px", minWidth:0 }}>
                <h2 style={{ fontSize:22, fontWeight:700, color:"var(--navy)", marginBottom:2 }}>{p.company || "—"}</h2>
                <div style={{ fontSize:14, color:"var(--muted)", marginBottom:6 }}>{p.name || "—"}</div>
                <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                  <span style={{ fontSize:11, padding:"3px 10px", borderRadius:20, background:"rgba(13,27,75,.07)", color:"var(--navy)", fontWeight:600 }}>
                    {p.role || "企業（広告主）"}
                  </span>
                  <span style={{ fontSize:11, padding:"3px 10px", borderRadius:20, background:"rgba(16,185,129,.1)", color:"#065f46", fontWeight:600 }}>
                    ● アクティブ
                  </span>
                </div>
              </div>
              {p.website && (
                <div style={{ fontSize:12, color:"var(--gold)", fontWeight:600 }}>
                  🌐 {p.website}
                </div>
              )}
            </div>
            {p.bio && (
              <div style={{ marginTop:16, padding:"14px 16px", background:"var(--cream)", borderRadius:10, fontSize:13, color:"var(--text)", lineHeight:1.8 }}>
                {p.bio}
              </div>
            )}
          </div>
        </div>
        {}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:14 }}>
          <div className="card-glass animate-fadeUp delay-100" style={{ padding:"20px 22px" }}>
            <h3 style={{ fontSize:13, fontWeight:700, color:"var(--navy)", marginBottom:14 }}>連絡先情報</h3>
            {[
              ["📧 メール", p.email],
              ["📞 電話", p.phone],
              ["📮 郵便番号", p.postal],
              ["🏠 住所", p.address],
            ].map(([label, val]) => val && (
              <div key={label} style={{ display:"flex", gap:8, marginBottom:10, fontSize:13 }}>
                <span style={{ color:"var(--muted)", minWidth:80, flexShrink:0 }}>{label}</span>
                <span style={{ color:"var(--text)", wordBreak:"break-all" }}>{val}</span>
              </div>
            ))}
          </div>
          <div className="card-glass animate-fadeUp delay-200" style={{ padding:"20px 22px" }}>
            <h3 style={{ fontSize:13, fontWeight:700, color:"var(--navy)", marginBottom:14 }}>アカウント情報</h3>
            {[
              ["🆔 アカウントID", "BUY-0001"],
              ["📅 登録日", "2025-07-20"],
              ["💎 プラン", "Businessプラン"],
              ["✅ KYC状態", "未申請"],
            ].map(([label, val]) => (
              <div key={label} style={{ display:"flex", gap:8, marginBottom:10, fontSize:13 }}>
                <span style={{ color:"var(--muted)", minWidth:100, flexShrink:0 }}>{label}</span>
                <span style={{ color:"var(--text)", fontWeight:600 }}>{val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </BuyerShell>
  );
};
function BuyerSettingsPage({ navigate, profile: profileProp, setProfile: setProfileProp }) {
  const [tab, setTab] = useState("profile");
  const isMock = !isSupabaseConfigured();
  const [profile, setProfile] = useState({ company:"株式会社サンプル", name:"山田 太郎", email:"yamada@sample.co.jp", phone:"03-1234-5678", postal:"100-0001", address:"東京都千代田区丸の内1-1-1", role:"企業（広告主）" });
  const [notifs, setNotifs] = useState({ dealMsg:true, dealStatus:true, appNew:true, appSelected:false, reviewNew:true, system:true });
  const [members] = useState([
    { id:1, name:"山田 太郎",   email:"yamada@sample.co.jp", role:"Admin",  status:"active" },
    { id:2, name:"鈴木 花子",   email:"suzuki@sample.co.jp", role:"Member", status:"active" },
    { id:3, name:"佐藤 次郎",   email:"sato@sample.co.jp",   role:"Member", status:"invited" },
  ]);
  const [plan] = useState({ name:"Businessプラン", price:29800, renewal:"2026-04-01", maxMembers:5 });
  const [toast, setToast] = useState("");
  const [saving, setSaving] = useState(false);
  const showToast = msg => { setToast(msg); setTimeout(() => setToast(""), 2500); };
  const setPF = (k,v) => setProfile(f=>({...f,[k]:v}));
  const setNF = (k,v) => setNotifs(f=>({...f,[k]:v}));
  // Load profile from Supabase
  useEffect(() => {
    if (isMock) return;
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const { data } = await supabase.from("profiles").select("*").eq("id", user.id).single();
      if (data) {
        setProfile({ company: data.company_name||"", name: data.display_name||"", email: data.email||"", phone: data.phone||"", postal: data.postal_code||"", address: data.address||"", role: data.buyer_type==="agency"?"発注代理店":"企業（広告主）" });
      }
      const { data: nPrefs } = await supabase.from("notification_preferences").select("*").eq("user_id", user.id).single();
      if (nPrefs) { setNotifs({ dealMsg:nPrefs.deal_message, dealStatus:nPrefs.deal_status, appNew:nPrefs.application_new, appSelected:nPrefs.application_selected, reviewNew:nPrefs.review_new, system:nPrefs.system_notice }); }
    })();
  }, []);
  const handleSaveProfile = async () => {
    if (isMock) { showToast("✅ プロフィールを更新しました"); return; }
    setSaving(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      const { error } = await supabase.from("profiles").update({
        company_name: profile.company, display_name: profile.name, phone: profile.phone, postal_code: profile.postal, address: profile.address,
      }).eq("id", user.id);
      if (error) throw error;
      if (setProfileProp) setProfileProp(prev => ({ ...prev, company: profile.company, name: profile.name, phone: profile.phone, postal: profile.postal, address: profile.address }));
      showToast("✅ プロフィールを更新しました");
    } catch (e) { showToast("❌ 保存に失敗しました: " + e.message); }
    finally { setSaving(false); }
  };
  const handleSaveNotifs = async () => {
    if (isMock) { showToast("✅ 通知設定を更新しました"); return; }
    try {
      const { data: { user } } = await supabase.auth.getUser();
      await supabase.from("notification_preferences").upsert({
        user_id: user.id, deal_message: notifs.dealMsg, deal_status: notifs.dealStatus, application_new: notifs.appNew, application_selected: notifs.appSelected, review_new: notifs.reviewNew, system_notice: notifs.system,
      });
      showToast("✅ 通知設定を更新しました");
    } catch (e) { showToast("❌ 保存に失敗しました"); }
  };
  const TABS = [
    { key:"profile",  icon:"👤", label:"プロフィール" },
    { key:"org",      icon:"🏢", label:"組織・メンバー" },
    { key:"plan",     icon:"💎", label:"プラン・請求" },
    { key:"notif",    icon:"🔔", label:"通知設定" },
    { key:"security", icon:"🔒", label:"セキュリティ" },
  ];
  return (
    <BuyerShell navigate={navigate} activePage="buyer-settings">
      {toast && <Toast msg={toast} />}
      <div className="page-inner" style={{ padding:"24px 32px", maxWidth:900 }}>
        <div style={{ marginBottom:22 }}>
          <h1 className="font-serif" style={{ fontSize:26, fontWeight:600, color:"var(--navy)" }}>設定</h1>
          <p style={{ color:"var(--muted)", fontSize:12, marginTop:2 }}>アカウント・組織設定を管理します</p>
        </div>
        <div style={{ display:"flex", gap:24 }}>
          {}
          <div style={{ width:180, flexShrink:0 }}>
            <div className="card-glass" style={{ padding:"10px 8px" }}>
              {TABS.map(t => (
                <div key={t.key} style={{ padding:"10px 14px", borderRadius:8, cursor:"pointer", display:"flex", alignItems:"center", gap:9, fontSize:13, fontWeight:tab===t.key?700:400, color:tab===t.key?"var(--navy)":"var(--muted)", background:tab===t.key?"rgba(201,168,76,.1)":"transparent", transition:"all .15s" }}
                  onClick={() => setTab(t.key)}>
                  <span>{t.icon}</span>{t.label}
                  {tab===t.key && <div style={{ width:3, height:16, background:"var(--gold)", borderRadius:2, marginLeft:"auto" }} />}
                </div>
              ))}
            </div>
          </div>
          {}
          <div style={{ flex:1 }}>
            {tab==="profile" && (
              <div className="card-glass animate-fadeIn" style={{ padding:"24px 28px" }}>
                <h2 style={{ fontSize:16, fontWeight:700, color:"var(--navy)", marginBottom:20 }}>プロフィール・連絡先情報</h2>
                <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
                    <div><label className="form-label">会社名 / 組織名</label><input className="input-field" value={profile.company} onChange={e=>setPF("company",e.target.value)} /></div>
                    <div><label className="form-label">担当者名</label><input className="input-field" value={profile.name} onChange={e=>setPF("name",e.target.value)} /></div>
                  </div>
                  <div><label className="form-label">アカウント種別</label><input className="input-field" value={profile.role} readOnly style={{ background:"#f0ece0", color:"var(--muted)" }} /></div>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
                    <div><label className="form-label">メールアドレス</label><input className="input-field" type="email" value={profile.email} onChange={e=>setPF("email",e.target.value)} /></div>
                    <div><label className="form-label">電話番号</label><input className="input-field" type="tel" value={profile.phone} onChange={e=>setPF("phone",e.target.value)} /></div>
                  </div>
                  <div style={{ display:"grid", gridTemplateColumns:"130px 1fr", gap:14 }}>
                    <div><label className="form-label">郵便番号</label><input className="input-field" value={profile.postal} onChange={e=>setPF("postal",e.target.value)} /></div>
                    <div><label className="form-label">住所</label><input className="input-field" value={profile.address} onChange={e=>setPF("address",e.target.value)} /></div>
                  </div>
                </div>
                <div className="gold-divider" style={{ margin:"20px 0" }} />
                <div style={{ display:"flex", justifyContent:"flex-end", gap:10 }}>
                  <button className="btn-ghost" style={{ padding:"9px 20px", borderRadius:7, fontSize:13 }}>変更を破棄</button>
                  <button className="btn-gold" style={{ padding:"9px 22px", borderRadius:7, fontSize:13, opacity:saving?.6:1 }} onClick={handleSaveProfile} disabled={saving}>{saving ? "保存中..." : "保存する"}</button>
                </div>
              </div>
            )}
            {tab==="org" && (
              <div className="card-glass animate-fadeIn" style={{ padding:"24px 28px" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:18 }}>
                  <h2 style={{ fontSize:16, fontWeight:700, color:"var(--navy)" }}>組織・メンバー管理</h2>
                  <button className="btn-navy" style={{ padding:"8px 16px", borderRadius:7, fontSize:12 }} onClick={() => showToast("📧 招待メールを送信しました（モック）")}>＋ メンバーを招待</button>
                </div>
                <div style={{ fontSize:11, color:"var(--muted)", marginBottom:16 }}>メンバー上限：{plan.maxMembers}名　現在：{members.length}名</div>
                <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                  {members.map(m => (
                    <div key={m.id} style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 14px", background:"var(--cream)", borderRadius:9, border:"1px solid var(--border)" }}>
                      <div style={{ width:34, height:34, borderRadius:"50%", background:"linear-gradient(135deg,var(--navy),var(--navy-light))", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, color:"#fff", fontSize:13 }}>{m.name[0]}</div>
                      <div style={{ flex:1 }}>
                        <div style={{ fontSize:13, fontWeight:600, color:"var(--navy)" }}>{m.name}</div>
                        <div style={{ fontSize:11, color:"var(--muted)" }}>{m.email}</div>
                      </div>
                      <span style={{ fontSize:10, padding:"3px 10px", borderRadius:20, fontWeight:600, background:m.role==="Admin"?"rgba(13,27,75,.1)":"rgba(107,114,128,.08)", color:m.role==="Admin"?"var(--navy)":"var(--muted)", border:"1px solid rgba(0,0,0,.08)" }}>{m.role}</span>
                      <span style={{ fontSize:10, padding:"3px 10px", borderRadius:20, fontWeight:600, background:m.status==="active"?"rgba(16,185,129,.1)":"rgba(245,158,11,.1)", color:m.status==="active"?"#065f46":"#92400e", border:`1px solid ${m.status==="active"?"#10b98130":"#f59e0b30"}` }}>{m.status==="active"?"● アクティブ":"⏳ 招待中"}</span>
                      {m.id !== 1 && <button style={{ fontSize:11, color:"#dc2626", cursor:"pointer", background:"rgba(239,68,68,.06)", border:"1px solid #dc262630", padding:"4px 10px", borderRadius:6, fontFamily:"inherit" }} onClick={() => showToast("👋 メンバーを削除しました")}>削除</button>}
                    </div>
                  ))}
                </div>
                <div style={{ marginTop:18, padding:"12px 16px", background:"rgba(201,168,76,.06)", border:"1px solid rgba(201,168,76,.2)", borderRadius:9, fontSize:12, color:"var(--muted)", lineHeight:1.7 }}>
                  💡 Proプラン以上では<strong style={{ color:"var(--navy)" }}>memberアカウント</strong>機能が利用できます。<span style={{ color:"var(--gold)", cursor:"pointer" }} onClick={() => setTab("plan")}>プランをアップグレード →</span>
                </div>
              </div>
            )}
            {tab==="plan" && (
              <div className="card-glass animate-fadeIn" style={{ padding:"24px 28px" }}>
                <h2 style={{ fontSize:16, fontWeight:700, color:"var(--navy)", marginBottom:20 }}>現在のプラン・請求</h2>
                <div style={{ padding:"20px 22px", background:"linear-gradient(135deg,rgba(201,168,76,.12),rgba(201,168,76,.05))", border:"1.5px solid rgba(201,168,76,.3)", borderRadius:12, marginBottom:20 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                    <div>
                      <div style={{ fontSize:10, color:"var(--gold)", fontWeight:700, letterSpacing:".12em", marginBottom:4 }}>✦ CURRENT PLAN</div>
                      <div className="num-display" style={{ fontSize:22, fontWeight:700, color:"var(--navy)", marginBottom:4 }}>{plan.name}</div>
                      <div style={{ fontSize:13, color:"var(--muted)" }}>¥{plan.price.toLocaleString()}/月（税抜）</div>
                    </div>
                    <div style={{ textAlign:"right" }}>
                      <div style={{ fontSize:11, color:"var(--muted)" }}>次回更新日</div>
                      <div style={{ fontSize:14, fontWeight:600, color:"var(--navy)" }}>{plan.renewal}</div>
                    </div>
                  </div>
                  <div className="gold-divider" style={{ margin:"16px 0" }} />
                  <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10 }}>
                    {[["キャスト検索","無制限"],["スカウト/月","20件"],["メンバー","5名まで"]].map(([k,v],i) => (
                      <div key={i} style={{ textAlign:"center" }}>
                        <div style={{ fontSize:13, fontWeight:700, color:"var(--navy)" }}>{v}</div>
                        <div style={{ fontSize:10, color:"var(--muted)" }}>{k}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:16 }}>
                  {[
                    { name:"Freeプラン", price:0, features:["検索10件/月","スカウト3件/月","メンバー1名"] },
                    { name:"Proプラン", price:79800, features:["無制限検索","スカウト無制限","メンバー20名","子アカウント機能"] },
                  ].map((p,i) => (
                    <div key={i} style={{ padding:"16px 18px", border:"1px solid var(--border)", borderRadius:10, background:"#fff" }}>
                      <div style={{ fontSize:14, fontWeight:700, color:"var(--navy)", marginBottom:4 }}>{p.name}</div>
                      <div style={{ fontSize:16, fontWeight:700, color:"var(--gold)", marginBottom:10 }}>¥{p.price.toLocaleString()}/月</div>
                      {p.features.map((f,j) => <div key={j} style={{ fontSize:11, color:"var(--muted)", marginBottom:3 }}>✓ {f}</div>)}
                      <button className="btn-outline" style={{ width:"100%", padding:"8px", borderRadius:7, fontSize:11, marginTop:10 }} onClick={() => showToast(`📋 ${p.name}への変更を申請しました（モック）`)}>このプランに変更</button>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {tab==="notif" && (
              <div className="card-glass animate-fadeIn" style={{ padding:"24px 28px" }}>
                <h2 style={{ fontSize:16, fontWeight:700, color:"var(--navy)", marginBottom:20 }}>通知設定</h2>
                {[
                  { key:"dealMsg",    label:"取引チャット新着",       desc:"新しいメッセージが届いたとき" },
                  { key:"dealStatus", label:"取引ステータス変更",     desc:"納品・検収・差戻しのとき" },
                  { key:"appNew",     label:"新規応募",               desc:"案件に応募が届いたとき" },
                  { key:"appSelected",label:"選定結果（通知OFF推奨）",desc:"応募者を選定したとき（大量になる場合あり）" },
                  { key:"reviewNew",  label:"新しいレビュー",         desc:"インフルエンサーから評価が届いたとき" },
                  { key:"system",     label:"システム通知",           desc:"メンテナンス・重要なお知らせ" },
                ].map(n => (
                  <div key={n.key} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"12px 0", borderBottom:"1px solid var(--border)" }}>
                    <div>
                      <div style={{ fontSize:13, fontWeight:600, color:"var(--navy)" }}>{n.label}</div>
                      <div style={{ fontSize:11, color:"var(--muted)" }}>{n.desc}</div>
                    </div>
                    <div style={{ width:42, height:24, borderRadius:12, background:notifs[n.key]?"var(--navy)":"#ddd", cursor:"pointer", position:"relative", transition:"background .2s" }}
                      onClick={() => { setNF(n.key, !notifs[n.key]); showToast("✅ 通知設定を更新しました"); }}>
                      <div style={{ position:"absolute", top:3, left:notifs[n.key]?20:3, width:18, height:18, borderRadius:"50%", background:"#fff", transition:"left .2s", boxShadow:"0 1px 3px rgba(0,0,0,.2)" }} />
                    </div>
                  </div>
                ))}
              </div>
            )}
            {tab==="security" && (
              <div className="card-glass animate-fadeIn" style={{ padding:"24px 28px" }}>
                <h2 style={{ fontSize:16, fontWeight:700, color:"var(--navy)", marginBottom:20 }}>セキュリティ</h2>
                <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
                  <div style={{ padding:"14px 16px", background:"var(--cream)", borderRadius:9, border:"1px solid var(--border)" }}>
                    <div style={{ fontSize:13, fontWeight:600, color:"var(--navy)", marginBottom:4 }}>パスワード変更</div>
                    <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:12 }}>
                      <input className="input-field" type="password" placeholder="現在のパスワード" />
                      <input className="input-field" type="password" placeholder="新しいパスワード（8文字以上）" />
                      <input className="input-field" type="password" placeholder="新しいパスワード（確認）" />
                    </div>
                    <button className="btn-navy" style={{ padding:"9px 20px", borderRadius:7, fontSize:12 }} onClick={() => showToast("✅ パスワードを変更しました")}>変更する</button>
                  </div>
                  <div style={{ padding:"14px 16px", background:"rgba(239,68,68,.04)", borderRadius:9, border:"1px solid rgba(239,68,68,.15)" }}>
                    <div style={{ fontSize:13, fontWeight:700, color:"#dc2626", marginBottom:4 }}>アカウント削除</div>
                    <div style={{ fontSize:12, color:"var(--muted)", marginBottom:10 }}>アカウントを削除すると、すべてのデータが失われます。この操作は取り消せません。</div>
                    <button style={{ padding:"8px 16px", borderRadius:7, fontSize:12, background:"rgba(239,68,68,.08)", color:"#dc2626", border:"1px solid #dc262640", cursor:"pointer", fontFamily:"inherit" }} onClick={() => showToast("⚠️ 削除確認メールを送信しました（モック）")}>アカウントを削除する</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </BuyerShell>
  );
};
function SchedulePage({ navigate, role }) {
  const safe_role = role !== undefined ? role : "buyer";
  const Shell = role==="buyer" ? BuyerShell : SellerShell;
  const activePage = role==="buyer" ? "buyer-schedule" : "seller-schedule";
  const isMock = !isSupabaseConfigured();
  const TODAY = new Date(2026, 2, 3); // 2026-03-03
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 2, 1));
  const [selectedDate, setSelectedDate] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newEvent, setNewEvent] = useState({ title:"", date:"", type:"カスタム", note:"" });
  const [toast, setToast] = useState("");
  const showToast = msg => { setToast(msg); setTimeout(() => setToast(""), 2500); };
  const [events, setEvents] = useState([
    { id:1, date:"2026-03-15", title:"春季スキンケアキャンペーン 納品期限", type:"納品期限", source:"deal", color:"#ef4444" },
    { id:2, date:"2026-03-20", title:"春の美容キャンペーン2026 投稿予定日", type:"投稿日", source:"project", color:"#3b82f6" },
    { id:3, date:"2026-03-28", title:"新商品コスメブラシPR 募集終了日", type:"募集終了", source:"project", color:"#f59e0b" },
    { id:4, date:"2026-04-05", title:"新作プロテイン 投稿予定日", type:"投稿日", source:"project", color:"#3b82f6" },
    { id:5, date:"2026-03-08", title:"週次キャスティングMTG", type:"カスタム", source:"manual", color:"#8b5cf6" },
    { id:6, date:"2026-03-15", title:"Q1レポートまとめ", type:"カスタム", source:"manual", color:"#8b5cf6" },
    { id:7, date:"2026-03-22", title:"新案件企画提出", type:"カスタム", source:"manual", color:"#10b981" },
    { id:8, date:"2026-03-30", title:"SmartDesk X1レビュー 投稿期限", type:"納品期限", source:"deal", color:"#ef4444" },
  ]);
  useEffect(() => {
    if (isMock) return;
    (async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;
        const { data } = await supabase.from("events").select("*").eq("user_id", user.id).order("date", { ascending: true });
        if (data && data.length) {
          const typeColors = { custom:"#8b5cf6", project:"#3b82f6", meeting:"#3b82f6", deadline:"#ef4444" };
          setEvents(data.map(e => ({ id: e.id, date: e.date, title: e.title, type: e.type || "カスタム", source: "manual", color: typeColors[e.type] || "#8b5cf6", note: e.note })));
        }
      } catch (e) { console.error("Schedule load error:", e); }
    })();
  }, []);
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month+1, 0).getDate();
  const weeks = Math.ceil((firstDay + daysInMonth) / 7);
  const eventsForDate = (dateStr) => events.filter(e => e.date === dateStr);
  const padDate = (y,m,d) => `${y}-${String(m+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
  const selectedEvents = selectedDate ? eventsForDate(selectedDate) : [];
  async function addEvent() {
    if (!newEvent.title || !newEvent.date) { showToast("⚠️ タイトルと日付は必須です"); return; }
    const colors = { カスタム:"#8b5cf6", ミーティング:"#3b82f6", 締切:"#ef4444", メモ:"#10b981" };
    if (!isMock) {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        const { data, error } = await supabase.from("events").insert({ user_id: user.id, title: newEvent.title, date: newEvent.date, type: "custom", note: newEvent.note }).select().single();
        if (error) throw error;
        setEvents(es => [...es, { id: data.id, ...newEvent, source:"manual", color:colors[newEvent.type]||"#8b5cf6" }]);
      } catch (e) { showToast("❌ 追加に失敗: " + e.message); return; }
    } else {
      setEvents(es => [...es, { id:Date.now(), ...newEvent, source:"manual", color:colors[newEvent.type]||"#8b5cf6" }]);
    }
    setNewEvent({ title:"", date:selectedDate||"", type:"カスタム", note:"" });
    setShowAddModal(false);
    showToast("✅ 予定を追加しました");
  };
  async function deleteEvent(id) {
    if (!isMock) {
      try { await supabase.from("events").delete().eq("id", id); } catch (e) { showToast("❌ 削除に失敗"); return; }
    }
    setEvents(es => es.filter(e => e.id !== id)); showToast("🗑️ 削除しました");
  };
  const TYPE_LABELS = ["カスタム","ミーティング","締切","メモ"];
  const TYPE_COLORS = { 納品期限:"#ef4444", 投稿日:"#3b82f6", 募集終了:"#f59e0b", カスタム:"#8b5cf6", ミーティング:"#3b82f6", 締切:"#ef4444", メモ:"#10b981" };
  return (
    <Shell navigate={navigate} activePage={activePage}>
      {toast && <Toast msg={toast} />}
      {}
      {showAddModal && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.5)", zIndex:300, display:"flex", alignItems:"center", justifyContent:"center" }} onClick={() => setShowAddModal(false)}>
          <div className="card-glass animate-fadeUp" style={{ padding:"26px 28px", maxWidth:420, width:"100%", margin:"20px" }} onClick={e=>e.stopPropagation()}>
            <h3 style={{ fontSize:16, fontWeight:700, color:"var(--navy)", marginBottom:18 }}>予定を追加</h3>
            <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
              <div><label className="form-label">タイトル <span style={{ color:"#ef4444" }}>*</span></label><input className="input-field" placeholder="例：クライアントMTG" value={newEvent.title} onChange={e=>setNewEvent(f=>({...f,title:e.target.value}))} /></div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                <div><label className="form-label">日付 <span style={{ color:"#ef4444" }}>*</span></label><input className="input-field" type="date" value={newEvent.date} onChange={e=>setNewEvent(f=>({...f,date:e.target.value}))} /></div>
                <div><label className="form-label">種類</label>
                  <select className="input-field" value={newEvent.type} onChange={e=>setNewEvent(f=>({...f,type:e.target.value}))}>
                    {TYPE_LABELS.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <div><label className="form-label">メモ（任意）</label><textarea className="input-field" rows={2} placeholder="補足情報など" value={newEvent.note} onChange={e=>setNewEvent(f=>({...f,note:e.target.value}))} style={{ resize:"vertical" }} /></div>
            </div>
            <div style={{ display:"flex", gap:9, justifyContent:"flex-end", marginTop:18 }}>
              <button className="btn-ghost" style={{ padding:"9px 18px", borderRadius:7, fontSize:12 }} onClick={() => setShowAddModal(false)}>キャンセル</button>
              <button className="btn-gold" style={{ padding:"9px 20px", borderRadius:7, fontSize:13 }} onClick={addEvent}>追加する</button>
            </div>
          </div>
        </div>
      )}
      <div style={{ padding:"24px 28px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:22, flexWrap:"wrap", gap:12 }}>
          <div>
            <h1 className="font-serif" style={{ fontSize:26, fontWeight:600, color:"var(--navy)" }}>スケジュール</h1>
            <p style={{ color:"var(--muted)", fontSize:12, marginTop:2 }}>案件・納期・投稿日を一括管理。任意の予定も追加できます。</p>
          </div>
          <button className="btn-gold" style={{ padding:"10px 22px", borderRadius:8, fontSize:13 }} onClick={() => { setNewEvent({title:"",date:selectedDate||"",type:"カスタム",note:""}); setShowAddModal(true); }}>＋ 予定を追加</button>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 300px", gap:20, alignItems:"start" }}>
          {}
          <div className="card-glass" style={{ padding:"20px" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
              <button className="btn-ghost" style={{ padding:"6px 14px", borderRadius:7, fontSize:13 }} onClick={() => setCurrentMonth(m => new Date(m.getFullYear(), m.getMonth()-1, 1))}>‹</button>
              <span style={{ fontSize:16, fontWeight:700, color:"var(--navy)", fontFamily:"'Noto Sans JP',sans-serif" }}>{year}年{month+1}月</span>
              <button className="btn-ghost" style={{ padding:"6px 14px", borderRadius:7, fontSize:13 }} onClick={() => setCurrentMonth(m => new Date(m.getFullYear(), m.getMonth()+1, 1))}>›</button>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:2, marginBottom:6 }}>
              {["日","月","火","水","木","金","土"].map((d,i) => (
                <div key={d} style={{ textAlign:"center", fontSize:11, fontWeight:600, color:i===0?"#ef4444":i===6?"#3b82f6":"var(--muted)", padding:"4px 0" }}>{d}</div>
              ))}
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:2 }}>
              {Array.from({ length:weeks*7 }).map((_,i) => {
                const dayNum = i - firstDay + 1;
                if (dayNum < 1 || dayNum > daysInMonth) return <div key={i} />;
                const dateStr = padDate(year, month, dayNum);
                const dayEvents = eventsForDate(dateStr);
                const isToday = dateStr === "2026-03-03";
                const isSelected = dateStr === selectedDate;
                const dayOfWeek = (firstDay + dayNum - 1) % 7;
                return (
                  <div key={i} style={{ padding:"4px 2px", borderRadius:7, cursor:"pointer", height:56, minHeight:56, overflow:"hidden", background:isSelected?"rgba(201,168,76,.15)":isToday?"rgba(13,27,75,.07)":"transparent", border:isSelected?"1.5px solid var(--gold)":isToday?"1px solid rgba(13,27,75,.15)":"1px solid transparent", transition:"all .15s" }}
                    onClick={() => setSelectedDate(selectedDate===dateStr?null:dateStr)}>
                    <div style={{ fontSize:12, fontWeight:isToday?700:400, color:dayOfWeek===0?"#ef4444":dayOfWeek===6?"#3b82f6":"var(--text)", textAlign:"center", marginBottom:2, fontFamily:"'Noto Sans JP',sans-serif" }}>{dayNum}</div>
                    {dayEvents.slice(0,2).map((e,j) => (
                      <div key={j} style={{ fontSize:9, lineHeight:1.3, padding:"1px 3px", borderRadius:3, background:e.color+"25", color:e.color, fontWeight:600, marginBottom:1, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{e.title}</div>
                    ))}
                    {dayEvents.length > 2 && <div style={{ fontSize:9, color:"var(--muted)", textAlign:"center" }}>+{dayEvents.length-2}</div>}
                  </div>
                );
              })}
            </div>
          </div>
          {}
          <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
            {selectedDate ? (
              <div className="card-glass" style={{ padding:"16px 18px" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
                  <div style={{ fontSize:14, fontWeight:700, color:"var(--navy)" }}>{selectedDate.replace(/-/g,"/")} の予定</div>
                  <button style={{ fontSize:11, color:"var(--gold)", cursor:"pointer", background:"none", border:"none", fontFamily:"inherit" }} onClick={() => { setNewEvent({title:"",date:selectedDate,type:"カスタム",note:""}); setShowAddModal(true); }}>＋ 追加</button>
                </div>
                {selectedEvents.length === 0 && <div style={{ fontSize:12, color:"var(--muted)", textAlign:"center", padding:"16px 0" }}>予定なし</div>}
                {selectedEvents.map(e => (
                  <div key={e.id} style={{ display:"flex", gap:8, alignItems:"flex-start", padding:"8px 10px", borderRadius:8, background:e.color+"10", border:`1px solid ${e.color}30`, marginBottom:6 }}>
                    <div style={{ width:10, height:10, borderRadius:"50%", background:e.color, marginTop:3, flexShrink:0 }} />
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:12, fontWeight:600, color:"var(--navy)", lineHeight:1.4 }}>{e.title}</div>
                      <div style={{ fontSize:10, color:e.color, fontWeight:600, marginTop:1 }}>{e.type}</div>
                      {e.note && <div style={{ fontSize:10, color:"var(--muted)", marginTop:2 }}>{e.note}</div>}
                    </div>
                    {e.source==="manual" && <div style={{ fontSize:12, color:"#dc2626", cursor:"pointer" }} onClick={() => deleteEvent(e.id)}>✕</div>}
                  </div>
                ))}
              </div>
            ) : (
              <div className="card-glass" style={{ padding:"16px 18px" }}>
                <div style={{ fontSize:14, fontWeight:700, color:"var(--navy)", marginBottom:10 }}>凡例</div>
                {[["納品期限","#ef4444"],["投稿日","#3b82f6"],["募集終了","#f59e0b"],["カスタム","#8b5cf6"],["メモ","#10b981"]].map(([label,color]) => (
                  <div key={label} style={{ display:"flex", gap:8, alignItems:"center", marginBottom:6 }}>
                    <div style={{ width:10, height:10, borderRadius:"50%", background:color, flexShrink:0 }} />
                    <span style={{ fontSize:12, color:"var(--text)" }}>{label}</span>
                  </div>
                ))}
              </div>
            )}
            {}
            <div className="card-glass" style={{ padding:"16px 18px" }}>
              <div style={{ fontSize:14, fontWeight:700, color:"var(--navy)", marginBottom:12 }}>直近の予定</div>
              {events.sort((a,b)=>a.date.localeCompare(b.date)).filter(e=>e.date>="2026-03-03").slice(0,6).map(e => (
                <div key={e.id} style={{ display:"flex", gap:8, alignItems:"flex-start", marginBottom:8, paddingBottom:8, borderBottom:"1px solid var(--border)" }}>
                  <div style={{ width:8, height:8, borderRadius:"50%", background:e.color, marginTop:4, flexShrink:0 }} />
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:11, fontWeight:600, color:"var(--navy)", lineHeight:1.4 }}>{e.title}</div>
                    <div style={{ fontSize:10, color:"var(--muted)" }}>{e.date.replace(/-/g,"/")} · {e.type}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Shell>
  );
};
function SubAccountsPage({ navigate }) {
  const [tab, setTab] = useState("clients");
  const [activeClientId, setActiveClientId] = useState(null);
  const [toast, setToast] = useState("");
  const [budgetWarning, setBudgetWarning] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [searchQ, setSearchQ] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [projClientFilter, setProjClientFilter] = useState("all");
  const [projStatusFilter, setProjStatusFilter] = useState("all");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [projDetailModal, setProjDetailModal] = useState(null);
  const [menuOpenId, setMenuOpenId] = useState(null);
  const [newClient, setNewClient] = useState({ name:"", type:"代理出稿", email:"", budget:"" });
  const [inviteForm, setInviteForm] = useState({ email:"", name:"", role:"Member", clientId:"all" });
  const showToast = msg => { setToast(msg); setTimeout(() => setToast(""), 2500); };
  const [clients, setClients] = useState([
    { id:"SA001", name:"株式会社ビューティジャパン（自社）", type:"自社",   email:"beauty@vip.jp",  plan:"Business", deals:12, activeDeals:3, members:4, budget:1200000, status:"active" },
    { id:"SA002", name:"コスメブランドA（代理出稿）",        type:"代理出稿", email:"cosmea@vip.jp",  plan:"Business", deals:7,  activeDeals:2, members:2, budget:600000,  status:"active" },
    { id:"SA003", name:"フィットネス株式会社（代理出稿）",   type:"代理出稿", email:"fitness@vip.jp", plan:"Business", deals:4,  activeDeals:1, members:1, budget:400000,  status:"active" },
    { id:"SA004", name:"旅行ブランドX（代理出稿）",          type:"代理出稿", email:"travel@vip.jp",  plan:"Business", deals:0,  activeDeals:0, members:1, budget:200000,  status:"invited" },
  ]);
  const PROJECTS = [
    { id:"PRJ001", clientId:"SA002", clientName:"コスメブランドA",       name:"春季スキンケアキャンペーン",    status:"募集中",  statusColor:"#10b981", applicants:23, deals:0 },
    { id:"PRJ002", clientId:"SA001", clientName:"株式会社ビューティジャパン", name:"高級レストラン グルメレポート", status:"進行中", statusColor:"#3b82f6", applicants:45, deals:5 },
    { id:"PRJ003", clientId:"SA003", clientName:"フィットネス株式会社",   name:"プロテインMAXGAIN PR",         status:"選定中", statusColor:"#f59e0b", applicants:67, deals:3 },
    { id:"PRJ004", clientId:"SA001", clientName:"株式会社ビューティジャパン", name:"夏コレクション SNSキャンペーン", status:"完了",  statusColor:"#6b7280", applicants:31, deals:8 },
  ];
  const activeClient = clients.find(c => c.id === activeClientId);
  const filteredClients = clients.filter(c => {
    const q = searchQ.toLowerCase();
    const matchQ = !q || c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q);
    const matchStatus = statusFilter === "all" || c.status === statusFilter;
    const matchType = typeFilter === "all" || c.type === typeFilter;
    return matchQ && matchStatus && matchType;
  });
  const filteredProjects = PROJECTS.filter(p => {
    const matchClient = projClientFilter === "all" || p.clientId === projClientFilter;
    const matchStatus = projStatusFilter === "all" || p.status === projStatusFilter;
    return matchClient && matchStatus;
  });
  function handleAddClient() {
    if (!newClient.name || !newClient.email) { showToast("⚠️ 会社名とメールは必須です"); return; }
    const id = "SA" + String(clients.length + 1).padStart(3, "0");
    setClients(prev => [...prev, {
      id, name: newClient.name, type: newClient.type,
      email: newClient.email, plan:"Business",
      deals:0, activeDeals:0, members:0,
      budget: newClient.budget ? parseInt(newClient.budget) : 0,
      status:"invited"
    }]);
    setNewClient({ name:"", type:"代理出稿", email:"", budget:"" });
    setShowAddModal(false);
    showToast("✅ クライアントを追加しました");
  };
  function handleInvite() {
    if (!inviteForm.email) { showToast("⚠️ メールアドレスを入力してください"); return; }
    if (inviteForm.clientId !== "all") {
      setClients(prev => prev.map(c => c.id === inviteForm.clientId ? {...c, members: c.members + 1} : c));
    }
    setInviteForm({ email:"", name:"", role:"Member", clientId:"all" });
    setShowInviteModal(false);
    showToast("📧 招待メールを送信しました");
  };
  const kpis = [
    { label:"クライアント数",      value: clients.length + "社",  icon:"🏢" },
    { label:"全案件数",            value: clients.reduce((a,c)=>a+c.deals,0) + "件", icon:"📋" },
    { label:"進行中取引",          value: clients.reduce((a,c)=>a+c.activeDeals,0) + "件", icon:"🔄" },
    { label:"登録予算合計（入力値）", value: "¥" + clients.reduce((a,c)=>a+c.budget,0).toLocaleString(), icon:"💰" },
  ];
  const STATUS_MAP = { active:"アクティブ", invited:"招待中" };
  const STATUS_COLOR = { active:{bg:"rgba(16,185,129,.1)", color:"#065f46", border:"#10b98130"}, invited:{bg:"rgba(245,158,11,.1)", color:"#92400e", border:"#f59e0b30"} };
  const PROJ_STATUSES = ["募集中","選定中","進行中","完了"];
  return (
    <BuyerShell navigate={navigate} activePage="buyer-subaccounts">
      {toast && <Toast msg={toast} />}
      {budgetWarning && (
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.45)",zIndex:300,display:"flex",alignItems:"center",justifyContent:"center"}} onClick={()=>setBudgetWarning(false)}>
          <div className="card-glass animate-fadeUp" style={{padding:"28px 32px",maxWidth:420,width:"90%"}} onClick={e=>e.stopPropagation()}>
            <div style={{fontSize:32,textAlign:"center",marginBottom:12}}>⚠️</div>
            <h3 className="font-serif" style={{fontSize:18,fontWeight:700,color:"var(--navy)",textAlign:"center",marginBottom:8}}>予算上限に到達しました</h3>
            <p style={{fontSize:13,color:"var(--muted)",textAlign:"center",lineHeight:1.7,marginBottom:20}}>
              設定した広告費上限に到達しました。<br/>予算上限を引き上げますか？<br/>
              <span style={{fontSize:11,color:"#f59e0b"}}>※この上限はメモとしてのストッパーです。ディポジットではありません。</span>
            </p>
            <div style={{display:"flex",gap:10}}>
              <button className="btn-ghost" style={{flex:1,padding:"11px",borderRadius:8,fontSize:13}} onClick={()=>setBudgetWarning(false)}>キャンセル</button>
              <button className="btn-gold" style={{flex:1,padding:"11px",borderRadius:8,fontSize:13}} onClick={()=>{setBudgetWarning(false);showToast("✅ 予算上限を引き上げました");}}>はい、引き上げる</button>
            </div>
          </div>
        </div>
      )}
      {}
      {showAddModal && (
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.5)",zIndex:300,display:"flex",alignItems:"center",justifyContent:"center",padding:16}} onClick={()=>setShowAddModal(false)}>
          <div className="card-glass animate-fadeUp" style={{padding:"28px 28px",maxWidth:460,width:"100%"}} onClick={e=>e.stopPropagation()}>
            <h3 className="font-serif" style={{fontSize:17,fontWeight:700,color:"var(--navy)",marginBottom:18}}>🏢 クライアントを追加</h3>
            <div style={{display:"flex",flexDirection:"column",gap:13}}>
              <div>
                <label style={{fontSize:11,color:"var(--muted)",display:"block",marginBottom:4}}>会社名 *</label>
                <input value={newClient.name} onChange={e=>setNewClient(p=>({...p,name:e.target.value}))}
                  placeholder="例：株式会社サンプル" style={{width:"100%",padding:"9px 12px",border:"1px solid var(--border)",borderRadius:7,fontSize:13,boxSizing:"border-box"}}/>
              </div>
              <div>
                <label style={{fontSize:11,color:"var(--muted)",display:"block",marginBottom:6}}>種別</label>
                <div style={{display:"flex",gap:8}}>
                  {["自社","代理出稿"].map(t => (
                    <button key={t} onClick={()=>setNewClient(p=>({...p,type:t}))}
                      style={{flex:1,padding:"8px",borderRadius:7,fontSize:12,border:`1px solid ${newClient.type===t?"var(--navy)":"var(--border)"}`,background:newClient.type===t?"var(--navy)":"#fff",color:newClient.type===t?"#fff":"var(--text)",cursor:"pointer"}}>{t}</button>
                  ))}
                </div>
              </div>
              <div>
                <label style={{fontSize:11,color:"var(--muted)",display:"block",marginBottom:4}}>メールアドレス *</label>
                <input value={newClient.email} onChange={e=>setNewClient(p=>({...p,email:e.target.value}))}
                  placeholder="contact@example.com" style={{width:"100%",padding:"9px 12px",border:"1px solid var(--border)",borderRadius:7,fontSize:13,boxSizing:"border-box"}}/>
              </div>
              <div>
                <label style={{fontSize:11,color:"var(--muted)",display:"block",marginBottom:4}}>初期予算（任意）</label>
                <input type="number" value={newClient.budget} onChange={e=>setNewClient(p=>({...p,budget:e.target.value}))}
                  placeholder="例：500000" style={{width:"100%",padding:"9px 12px",border:"1px solid var(--border)",borderRadius:7,fontSize:13,boxSizing:"border-box"}}/>
              </div>
            </div>
            <div style={{display:"flex",gap:10,marginTop:20}}>
              <button className="btn-ghost" style={{flex:1,padding:"10px",borderRadius:8,fontSize:13}} onClick={()=>setShowAddModal(false)}>キャンセル</button>
              <button className="btn-gold" style={{flex:1,padding:"10px",borderRadius:8,fontSize:13}} onClick={handleAddClient}>追加する</button>
            </div>
          </div>
        </div>
      )}
      {}
      {showInviteModal && (
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.5)",zIndex:300,display:"flex",alignItems:"center",justifyContent:"center",padding:16}} onClick={()=>setShowInviteModal(false)}>
          <div className="card-glass animate-fadeUp" style={{padding:"28px 28px",maxWidth:460,width:"100%"}} onClick={e=>e.stopPropagation()}>
            <h3 className="font-serif" style={{fontSize:17,fontWeight:700,color:"var(--navy)",marginBottom:18}}>👤 担当者を招待</h3>
            <div style={{display:"flex",flexDirection:"column",gap:13}}>
              <div>
                <label style={{fontSize:11,color:"var(--muted)",display:"block",marginBottom:4}}>メールアドレス *</label>
                <input value={inviteForm.email} onChange={e=>setInviteForm(p=>({...p,email:e.target.value}))}
                  placeholder="person@example.com" style={{width:"100%",padding:"9px 12px",border:"1px solid var(--border)",borderRadius:7,fontSize:13,boxSizing:"border-box"}}/>
              </div>
              <div>
                <label style={{fontSize:11,color:"var(--muted)",display:"block",marginBottom:4}}>氏名（任意）</label>
                <input value={inviteForm.name} onChange={e=>setInviteForm(p=>({...p,name:e.target.value}))}
                  placeholder="例：山田 太郎" style={{width:"100%",padding:"9px 12px",border:"1px solid var(--border)",borderRadius:7,fontSize:13,boxSizing:"border-box"}}/>
              </div>
              <div>
                <label style={{fontSize:11,color:"var(--muted)",display:"block",marginBottom:6}}>ロール</label>
                <div style={{display:"flex",gap:8}}>
                  {["Admin","Member"].map(r => (
                    <button key={r} onClick={()=>setInviteForm(p=>({...p,role:r}))}
                      style={{flex:1,padding:"8px",borderRadius:7,fontSize:12,border:`1px solid ${inviteForm.role===r?"var(--navy)":"var(--border)"}`,background:inviteForm.role===r?"var(--navy)":"#fff",color:inviteForm.role===r?"#fff":"var(--text)",cursor:"pointer"}}>{r}</button>
                  ))}
                </div>
              </div>
              <div>
                <label style={{fontSize:11,color:"var(--muted)",display:"block",marginBottom:4}}>招待先クライアント</label>
                <select value={inviteForm.clientId} onChange={e=>setInviteForm(p=>({...p,clientId:e.target.value}))}
                  style={{width:"100%",padding:"9px 12px",border:"1px solid var(--border)",borderRadius:7,fontSize:13,background:"#fff",boxSizing:"border-box"}}>
                  <option value="all">全体（クライアント横断）</option>
                  {clients.filter(c=>c.status==="active").map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
            </div>
            <div style={{display:"flex",gap:10,marginTop:20}}>
              <button className="btn-ghost" style={{flex:1,padding:"10px",borderRadius:8,fontSize:13}} onClick={()=>setShowInviteModal(false)}>キャンセル</button>
              <button className="btn-gold" style={{flex:1,padding:"10px",borderRadius:8,fontSize:13}} onClick={handleInvite}>招待メールを送る</button>
            </div>
          </div>
        </div>
      )}
      {}
      {projDetailModal && (() => {
        const p = PROJECTS.find(x => x.id === projDetailModal);
        if (!p) return null;
        return (
          <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.5)",zIndex:300,display:"flex",alignItems:"center",justifyContent:"center",padding:16}} onClick={()=>setProjDetailModal(null)}>
            <div className="card-glass animate-fadeUp" style={{padding:"28px",maxWidth:440,width:"100%"}} onClick={e=>e.stopPropagation()}>
              <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:12,flexWrap:"wrap"}}>
                <span style={{fontSize:10,background:"rgba(124,58,237,.1)",color:"#7c3aed",padding:"2px 8px",borderRadius:10,fontWeight:600}}>{p.clientName}</span>
                <span style={{fontSize:10,background:p.statusColor+"18",color:p.statusColor,border:`1px solid ${p.statusColor}40`,padding:"2px 8px",borderRadius:10,fontWeight:600}}>{p.status}</span>
              </div>
              <h3 className="font-serif" style={{fontSize:17,fontWeight:700,color:"var(--navy)",marginBottom:16}}>{p.name}</h3>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:20}}>
                {[["応募者数",p.applicants+"人"],["取引数",p.deals+"件"],["案件ID",p.id],["クライアント",p.clientName]].map(([l,v],i)=>(
                  <div key={i} style={{background:"rgba(13,27,75,.04)",borderRadius:8,padding:"10px 12px"}}>
                    <div style={{fontSize:10,color:"var(--muted)",marginBottom:3}}>{l}</div>
                    <div style={{fontSize:14,fontWeight:600,color:"var(--navy)"}}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{display:"flex",gap:10}}>
                <button className="btn-ghost" style={{flex:1,padding:"10px",borderRadius:8,fontSize:13}} onClick={()=>setProjDetailModal(null)}>閉じる</button>
                <button className="btn-navy" style={{flex:1,padding:"10px",borderRadius:8,fontSize:12}} onClick={()=>{setProjDetailModal(null);showToast("🔗 担当者のUIを別タブで開きます（モック）");}}>担当者UIで開く</button>
              </div>
            </div>
          </div>
        );
      })()}
      <div style={{padding:"0 0 32px"}}>
        {}
        <div style={{
          background: activeClientId ? "rgba(201,168,76,.12)" : "rgba(13,27,75,.04)",
          borderBottom: `1px solid ${activeClientId ? "rgba(201,168,76,.3)" : "var(--border)"}`,
          padding:"10px 28px", display:"flex", alignItems:"center", gap:10, flexWrap:"wrap",
          transition:"all .3s"
        }}>
          <span style={{fontSize:11,color:"var(--muted)",fontWeight:600,letterSpacing:".05em"}}>現在の操作対象：</span>
          {activeClientId ? (
            <React.Fragment>
              <span style={{fontSize:13,fontWeight:700,color:"var(--navy)",display:"flex",alignItems:"center",gap:5}}>
                <span style={{fontSize:16}}>🏢</span> {(activeClient ? activeClient.name : "")}
              </span>
              <span style={{fontSize:10,background:"rgba(201,168,76,.2)",color:"#7a5a00",padding:"2px 8px",borderRadius:10,fontWeight:600}}>閲覧中</span>
              <button onClick={()=>setActiveClientId(null)}
                style={{marginLeft:"auto",fontSize:11,padding:"5px 12px",borderRadius:6,border:"1px solid var(--border)",background:"#fff",color:"var(--navy)",cursor:"pointer",fontWeight:600}}>
                ← 全体に戻る
              </button>
            </React.Fragment>
          ) : (
            <span style={{fontSize:13,fontWeight:600,color:"var(--muted)"}}>全体</span>
          )}
        </div>
        <div style={{padding:"20px 28px 0", maxWidth:1060}}>
          {}
          <div style={{marginBottom:16}}>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:4}}>
              <h1 className="font-serif" style={{fontSize:24,fontWeight:700,color:"var(--navy)"}}>アカウント管理</h1>
              <span className="badge-gold" style={{fontSize:9,letterSpacing:".08em"}}>✦ Proプラン機能</span>
            </div>
            <p style={{color:"var(--muted)",fontSize:12,marginBottom:10}}>クライアント（子アカウント）と案件を一括で管理します。</p>
            {}
            <div style={{border:"1px solid var(--border)",borderRadius:8,overflow:"hidden"}}>
              <div onClick={()=>setInfoOpen(v=>!v)} style={{padding:"9px 14px",display:"flex",justifyContent:"space-between",alignItems:"center",cursor:"pointer",background:"rgba(13,27,75,.02)"}}>
                <span style={{fontSize:12,color:"var(--navy)",fontWeight:600}}>💡 このページについて</span>
                <span style={{fontSize:12,color:"var(--muted)",transform:infoOpen?"rotate(180deg)":"none",transition:".2s"}}>▼</span>
              </div>
              {infoOpen && (
                <div style={{padding:"12px 16px",borderTop:"1px solid var(--border)",background:"#fff"}}>
                  <ul style={{fontSize:12,color:"var(--text)",lineHeight:1.9,margin:0,paddingLeft:18}}>
                    <li>Adminアカウントは全クライアントの案件・取引・レポートを横断閲覧・編集できます</li>
                    <li>クライアントを「開く」と上部バーが切り替わり、そのクライアントを代理閲覧中になります</li>
                    <li>Memberアカウント同士は互いの情報を閲覧できません（Admin閲覧時はこの制限が解除されます）</li>
                    <li>予算はシステム上のメモとしての上限であり、デポジット機能ではありません</li>
                  </ul>
                </div>
              )}
            </div>
          </div>
          {}
          <div style={{display:"flex",gap:10,marginBottom:20,flexWrap:"wrap"}}>
            <button className="btn-gold" style={{padding:"10px 20px",borderRadius:8,fontSize:13,display:"flex",alignItems:"center",gap:6}} onClick={()=>setShowAddModal(true)}>
              <span>＋</span> クライアントを追加
            </button>
            <button className="btn-navy" style={{padding:"10px 20px",borderRadius:8,fontSize:13,display:"flex",alignItems:"center",gap:6}} onClick={()=>setShowInviteModal(true)}>
              <span>👤</span> 担当者を招待
            </button>
          </div>
          {}
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:22}} className="kpi-grid">
            {kpis.map((k,i) => (
              <div key={i} className="card-glass" style={{padding:"14px 16px",textAlign:"center"}}>
                <div style={{fontSize:20,marginBottom:4}}>{k.icon}</div>
                <div className="num-display" style={{fontSize:19,fontWeight:700,color:"var(--navy)",lineHeight:1.2}}>{k.value}</div>
                <div style={{fontSize:10,color:"var(--muted)",marginTop:2}}>{k.label}</div>
              </div>
            ))}
          </div>
          {}
          <div className="tab-row" style={{display:"flex",marginBottom:20}}>
            {[["clients","🏢 クライアント一覧"],["accounts","👥 アカウント一覧"],["projects","📋 案件（横断）"]].map(([k,l]) => (
              <div key={k} className={`nav-tab${tab===k?" active":""}`} onClick={()=>setTab(k)}>{l}</div>
            ))}
          </div>
          {}
          {tab === "clients" && (
            <div>
              {}
              <div style={{display:"flex",gap:10,marginBottom:16,flexWrap:"wrap",alignItems:"center"}}>
                <input value={searchQ} onChange={e=>setSearchQ(e.target.value)} placeholder="🔍 会社名・メールで検索"
                  style={{flex:1,minWidth:180,padding:"8px 12px",border:"1px solid var(--border)",borderRadius:7,fontSize:12}}/>
                <div style={{display:"flex",gap:6}}>
                  {[["all","すべて"],["active","アクティブ"],["invited","招待中"]].map(([v,l]) => (
                    <button key={v} onClick={()=>setStatusFilter(v)}
                      style={{padding:"6px 12px",borderRadius:20,fontSize:11,border:`1px solid ${statusFilter===v?"var(--navy)":"var(--border)"}`,background:statusFilter===v?"var(--navy)":"#fff",color:statusFilter===v?"#fff":"var(--text)",cursor:"pointer",fontWeight:statusFilter===v?600:400}}>
                      {l}
                    </button>
                  ))}
                </div>
                <div style={{display:"flex",gap:6}}>
                  {[["all","種別：全て"],["自社","自社"],["代理出稿","代理出稿"]].map(([v,l]) => (
                    <button key={v} onClick={()=>setTypeFilter(v)}
                      style={{padding:"6px 12px",borderRadius:20,fontSize:11,border:`1px solid ${typeFilter===v?"var(--gold)":"var(--border)"}`,background:typeFilter===v?"rgba(201,168,76,.12)":"#fff",color:typeFilter===v?"#7a5a00":"var(--text)",cursor:"pointer",fontWeight:typeFilter===v?600:400}}>
                      {l}
                    </button>
                  ))}
                </div>
              </div>
              {}
              <div style={{display:"flex",flexDirection:"column",gap:10}}>
                {filteredClients.length === 0 && (
                  <div style={{textAlign:"center",padding:"40px",color:"var(--muted)",fontSize:13}}>該当するクライアントがありません</div>
                )}
                {filteredClients.map(c => {
                  const isActive = c.id === activeClientId;
                  const sc = STATUS_COLOR[c.status] || STATUS_COLOR.active;
                  return (
                    <div key={c.id} className="card-glass" style={{
                      padding:"16px 20px",
                      border:`1.5px solid ${isActive ? "var(--gold)" : "var(--border)"}`,
                      background: isActive ? "rgba(201,168,76,.04)" : "#fff",
                      transition:"all .2s",
                      position:"relative"
                    }}>
                      {isActive && (
                        <div style={{position:"absolute",top:12,right:14,fontSize:10,background:"var(--gold)",color:"#fff",padding:"2px 8px",borderRadius:10,fontWeight:700}}>
                          ✓ 選択中
                        </div>
                      )}
                      {}
                      <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:8,flexWrap:"wrap",paddingRight:isActive?72:0}}>
                        <span style={{fontSize:15,fontWeight:700,color:"var(--navy)"}}>{c.name}</span>
                        <span style={{fontSize:10,padding:"2px 8px",background:c.type==="自社"?"rgba(59,130,246,.1)":"rgba(124,58,237,.1)",color:c.type==="自社"?"#1d4ed8":"#7c3aed",borderRadius:10,fontWeight:600}}>{c.type}</span>
                        <span style={{fontSize:10,padding:"2px 8px",background:sc.bg,color:sc.color,border:`1px solid ${sc.border}`,borderRadius:10,fontWeight:600}}>
                          {c.status==="active"?"● アクティブ":"⏳ 招待中"}
                        </span>
                        <span style={{fontSize:10,padding:"2px 7px",background:"rgba(13,27,75,.07)",color:"var(--navy)",borderRadius:8,fontWeight:600}}>{c.plan}</span>
                      </div>
                      {}
                      <div style={{display:"flex",gap:20,marginBottom:12,flexWrap:"wrap"}}>
                        <div style={{fontSize:11,color:"var(--muted)"}}>{c.email}</div>
                        <div style={{display:"flex",gap:16,flexWrap:"wrap"}}>
                          {[["💼 案件数",c.deals],["🔄 進行中",c.activeDeals],["👥 メンバー",c.members]].map(([l,v],i)=>(
                            <div key={i} style={{display:"flex",gap:4,alignItems:"center"}}>
                              <span style={{fontSize:11,color:"var(--muted)"}}>{l}：</span>
                              <span style={{fontSize:13,fontWeight:700,color:"var(--navy)"}}>{v}</span>
                            </div>
                          ))}
                          <div style={{display:"flex",gap:4,alignItems:"center"}}>
                            <span style={{fontSize:11,color:"var(--muted)"}}>💰 登録予算：</span>
                            <span style={{fontSize:13,fontWeight:700,color:"var(--navy)"}}>¥{c.budget.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                      {}
                      <div style={{display:"flex",gap:8,alignItems:"center"}}>
                        {c.status === "active" && (
                          <button className="btn-gold" style={{padding:"8px 20px",borderRadius:7,fontSize:12,fontWeight:600}}
                            onClick={()=>{ setActiveClientId(c.id); showToast(`🏢 ${c.name} の代理閲覧を開始しました`); }}>
                            {isActive ? "✓ 閲覧中" : "開く"}
                          </button>
                        )}
                        {}
                        <div style={{position:"relative"}}>
                          <button onClick={()=>setMenuOpenId(menuOpenId===c.id?null:c.id)}
                            style={{padding:"7px 10px",borderRadius:7,fontSize:13,border:"1px solid var(--border)",background:"#fff",cursor:"pointer",color:"var(--muted)",fontWeight:700}}>・・・</button>
                          {menuOpenId === c.id && (
                            <div style={{position:"absolute",top:"calc(100% + 4px)",left:0,background:"#fff",border:"1px solid var(--border)",borderRadius:8,boxShadow:"0 8px 24px rgba(0,0,0,.1)",zIndex:100,minWidth:180}}>
                              {[
                                ["🔗 担当者UIで開く（別タブ）",()=>showToast("🔗 別タブで開きます（モック）")],
                                ["📧 招待メールを再送",()=>showToast("📧 招待を再送しました")],
                                ["✏️ 設定を編集",()=>showToast("✏️ 設定編集（モック）")],
                              ].map(([l,fn],i)=>(
                                <div key={i} onClick={()=>{fn();setMenuOpenId(null);}}
                                  style={{padding:"10px 14px",fontSize:12,cursor:"pointer",color:"var(--text)",borderBottom:i<2?"1px solid var(--border)":"none"}}
                                  onMouseEnter={e=>e.currentTarget.style.background="rgba(13,27,75,.04)"}
                                  onMouseLeave={e=>e.currentTarget.style.background="transparent"}>{l}</div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          {}
          {tab === "accounts" && (() => {
            const ACCOUNTS = [
              { id:"AC001", name:"山田 太郎（Admin）",    email:"yamada@vip.jp",  role:"Admin",  client:"全体",                    status:"active", lastLogin:"2026-03-03" },
              { id:"AC002", name:"鈴木 花子",              email:"suzuki@vip.jp",  role:"Member", client:"コスメブランドA（代理出稿）", status:"active", lastLogin:"2026-03-02" },
              { id:"AC003", name:"田中 次郎",              email:"tanaka@vip.jp",  role:"Member", client:"フィットネス株式会社（代理出稿）", status:"active", lastLogin:"2026-02-28" },
              { id:"AC004", name:"佐藤 美咲",              email:"sato@vip.jp",    role:"Member", client:"株式会社ビューティジャパン（自社）", status:"active", lastLogin:"2026-03-01" },
              { id:"AC005", name:"伊藤 健司（招待中）",    email:"ito@vip.jp",     role:"Member", client:"旅行ブランドX（代理出稿）",  status:"invited", lastLogin:"—" },
            ];
            const ROLE_STYLE = {
              Admin:  { bg:"rgba(201,168,76,.12)", color:"#7a5a00", border:"rgba(201,168,76,.4)" },
              Member: { bg:"rgba(13,27,75,.07)",   color:"var(--navy)", border:"rgba(13,27,75,.2)" },
            };
            const STATUS_COLOR2 = {
              active:  { bg:"rgba(16,185,129,.1)", color:"#065f46", label:"● アクティブ" },
              invited: { bg:"rgba(245,158,11,.1)", color:"#92400e", label:"⏳ 招待中" },
            };
            return (
              <div>
                <div style={{fontSize:12,color:"var(--muted)",marginBottom:14}}>
                  このアカウント管理に紐づく全Adminアカウント・Memberアカウントを一覧表示します。Member同士は互いの情報を閲覧できません。
                </div>
                {}
                <div style={{display:"flex",gap:10,marginBottom:16,flexWrap:"wrap"}}>
                  {[["Admin","全クライアントを横断閲覧・編集可能"],["Member","担当クライアントのみ閲覧可能"]].map(([r,desc])=>{
                    const s = ROLE_STYLE[r];
                    return (
                      <div key={r} style={{display:"flex",gap:6,alignItems:"center",padding:"6px 12px",borderRadius:8,background:s.bg,border:`1px solid ${s.border}`}}>
                        <span style={{fontSize:11,fontWeight:700,color:s.color}}>{r}</span>
                        <span style={{fontSize:11,color:"var(--muted)"}}>{desc}</span>
                      </div>
                    );
                  })}
                </div>
                {}
                <div style={{display:"flex",flexDirection:"column",gap:8}}>
                  {ACCOUNTS.map(ac => {
                    const rs = ROLE_STYLE[ac.role];
                    const ss = STATUS_COLOR2[ac.status];
                    return (
                      <div key={ac.id} className="card-glass" style={{padding:"14px 18px",display:"flex",alignItems:"center",gap:14,flexWrap:"wrap"}}>
                        {}
                        <div style={{width:38,height:38,borderRadius:"50%",background:ac.role==="Admin"?"var(--navy)":"rgba(13,27,75,.12)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                          <span style={{fontSize:15,color:ac.role==="Admin"?"#fff":"var(--navy)",fontWeight:700}}>{ac.name.slice(0,1)}</span>
                        </div>
                        {}
                        <div style={{flex:1,minWidth:140}}>
                          <div style={{display:"flex",gap:7,alignItems:"center",marginBottom:4,flexWrap:"wrap"}}>
                            <span style={{fontSize:13,fontWeight:700,color:"var(--navy)"}}>{ac.name}</span>
                            <span style={{fontSize:10,padding:"1px 8px",borderRadius:10,fontWeight:600,background:rs.bg,color:rs.color,border:`1px solid ${rs.border}`}}>{ac.role}</span>
                            <span style={{fontSize:10,padding:"1px 8px",borderRadius:10,fontWeight:600,background:ss.bg,color:ss.color}}>{ss.label}</span>
                          </div>
                          <div style={{fontSize:11,color:"var(--muted)"}}>{ac.email}</div>
                        </div>
                        {}
                        <div style={{textAlign:"right",flexShrink:0}}>
                          <div style={{fontSize:10,color:"var(--muted)",marginBottom:2}}>担当クライアント</div>
                          <div style={{fontSize:12,fontWeight:600,color:ac.role==="Admin"?"var(--gold-dark, #9a7520)":"var(--navy)",maxWidth:180,textAlign:"right"}}>{ac.client}</div>
                        </div>
                        {}
                        <div style={{textAlign:"right",flexShrink:0}}>
                          <div style={{fontSize:10,color:"var(--muted)",marginBottom:2}}>最終ログイン</div>
                          <div style={{fontSize:12,color:"var(--text)"}}>{ac.lastLogin}</div>
                        </div>
                        {}
                        {ac.status==="active" && (
                          <button className="btn-ghost" style={{padding:"6px 12px",borderRadius:7,fontSize:11}} onClick={()=>showToast(`⚙️ ${ac.name} の設定（モック）`)}>・・・</button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })()}
          {}
          {tab === "projects" && (
            <div>
              {}
              <div style={{display:"flex",gap:10,marginBottom:16,flexWrap:"wrap",alignItems:"center"}}>
                <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                  <select value={projClientFilter} onChange={e=>setProjClientFilter(e.target.value)}
                    style={{padding:"7px 12px",border:"1px solid var(--border)",borderRadius:7,fontSize:12,background:"#fff"}}>
                    <option value="all">クライアント：全て</option>
                    {clients.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                  <select value={projStatusFilter} onChange={e=>setProjStatusFilter(e.target.value)}
                    style={{padding:"7px 12px",border:"1px solid var(--border)",borderRadius:7,fontSize:12,background:"#fff"}}>
                    <option value="all">ステータス：全て</option>
                    {PROJ_STATUSES.map(s=><option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <span style={{fontSize:11,color:"var(--muted)",marginLeft:"auto"}}>{filteredProjects.length}件表示</span>
              </div>
              <div style={{display:"flex",flexDirection:"column",gap:10}}>
                {filteredProjects.length === 0 && (
                  <div style={{textAlign:"center",padding:"40px",color:"var(--muted)",fontSize:13}}>該当する案件がありません</div>
                )}
                {filteredProjects.map(p => (
                  <div key={p.id} className="card-glass card-hover" style={{padding:"16px 20px"}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:10}}>
                      <div style={{flex:1}}>
                        <div style={{display:"flex",gap:7,alignItems:"center",marginBottom:7,flexWrap:"wrap"}}>
                          <span style={{fontSize:10,background:"rgba(124,58,237,.1)",color:"#7c3aed",padding:"2px 8px",borderRadius:10,fontWeight:600}}>{p.clientName}</span>
                          <span style={{fontSize:10,background:p.statusColor+"18",color:p.statusColor,border:`1px solid ${p.statusColor}40`,padding:"2px 8px",borderRadius:10,fontWeight:600}}>{p.status}</span>
                        </div>
                        <div style={{fontSize:14,fontWeight:700,color:"var(--navy)",marginBottom:6}}>{p.name}</div>
                        <div style={{display:"flex",gap:14}}>
                          {[["👥 応募者",p.applicants+"人"],["💼 取引数",p.deals+"件"]].map(([l,v],i)=>(
                            <div key={i} style={{display:"flex",gap:4,alignItems:"center"}}>
                              <span style={{fontSize:11,color:"var(--muted)"}}>{l}：</span>
                              <span style={{fontSize:13,fontWeight:700,color:"var(--navy)"}}>{v}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div style={{display:"flex",gap:8,alignItems:"center",flexShrink:0}}>
                        <button className="btn-gold" style={{padding:"8px 16px",borderRadius:7,fontSize:12}}
                          onClick={()=>setProjDetailModal(p.id)}>詳細</button>
                        <button className="btn-ghost" style={{padding:"8px 12px",borderRadius:7,fontSize:11}}
                          onClick={()=>showToast("🔗 担当者UIで開きます（モック）")}>担当者UIで開く</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </BuyerShell>
  );
};
function DMPage({ navigate, role }) {
  const safe_role = role !== undefined ? role : "buyer";
  const Shell = role === "buyer" ? BuyerShell : SellerShell;
  const activePage = role === "buyer" ? "buyer-dm" : "seller-dm";
  const [selectedThread, setSelectedThread] = useState(null);
  const [input, setInput] = useState("");
  const [toast, setToast] = useState("");
  const showToast = msg => { setToast(msg); setTimeout(() => setToast(""), 2200); };
  const [threads, setThreads] = useState(role === "buyer" ? [
    { id:"DM001", name:"ゆか@美容インフルエンサー", avatar:"ゆ", avatarBg:"#e91e8c", handle:"@yuka_beauty", unread:2, lastMsg:"ご確認いただけましたでしょうか？", time:"14:32", badge:"スカウト",
      messages:[
        { from:"them", text:"はじめまして！スカウトDMありがとうございます。ご依頼の件、詳しくお聞きできますか？", time:"13:55" },
        { from:"me",   text:"こちらこそよろしくお願いします。春の新作スキンケアラインのPR案件です。詳細をお送りします。", time:"14:10" },
        { from:"them", text:"ありがとうございます。ご確認いただけましたでしょうか？", time:"14:32" },
      ]},
    { id:"DM002", name:"田中ゆうき@フィットネス", avatar:"た", avatarBg:"#2196f3", handle:"@tanaka_fitness", unread:1, lastMsg:"投稿が完了しました", time:"09:42", badge:"取引",
      messages:[
        { from:"me",   text:"今回の案件でお世話になっています。投稿予定日は3月20日でよろしいでしょうか？", time:"昨日 11:20" },
        { from:"them", text:"了解しました！よろしくお願いします。", time:"昨日 12:45" },
        { from:"system", text:"📸 田中ゆうき@フィットネスが投稿を完了しました。投稿URLが提出されました。", time:"09:42" },
      ]},
    { id:"DM003", name:"📢 システム通知", avatar:"🔔", avatarBg:"#f59e0b", handle:"VIPキャスティング", unread:1, lastMsg:"レポートが提出されました", time:"10:05", badge:"通知",
      messages:[
        { from:"them", text:"📊 田中ゆうき@フィットネス様より「春季スキンケアキャンペーン」のレポートが提出されました。内容をご確認ください。", time:"10:05" },
      ]},
  ] : [
    { id:"DM101", name:"株式会社サンプル", avatar:"サ", avatarBg:"#0d1b4b", handle:"発注者", unread:1, lastMsg:"よろしくお願いします！", time:"09:10", badge:"スカウト",
      messages:[
        { from:"them", text:"はじめまして。新商品コスメのPRをお願いしたく、スカウトDMお送りしました。", time:"09:05" },
        { from:"them", text:"ご検討いただけますでしょうか？詳細はこちら…", time:"09:08" },
        { from:"them", text:"よろしくお願いします！", time:"09:10" },
      ]},
    { id:"DM102", name:"フィットネス株式会社", avatar:"フ", avatarBg:"#10b981", handle:"発注者", unread:0, lastMsg:"投稿確認しました。ありがとうございます！", time:"3/1", badge:"取引",
      messages:[
        { from:"me",   text:"レポートを提出しました。ご確認のほどよろしくお願いいたします。", time:"3/1 15:30" },
        { from:"them", text:"投稿確認しました。ありがとうございます！", time:"3/1 16:45" },
      ]},
  ]);
  const activeThread = threads.find(t => t.id === selectedThread);
  async function sendMessage() {
    if (!input.trim()) return;
    if (!isSupabaseConfigured()) {
      setThreads(ts => ts.map(t => t.id === selectedThread
        ? { ...t, lastMsg: input, messages: [...t.messages, { from:"me", text:input, time:"今" }] }
        : t
      ));
      setInput("");
      return;
    }
    // Real mode: send to Supabase
    try {
      const { data: { user } } = await supabase.auth.getUser();
      await supabase.from("chat_messages").insert({ room_id: selectedThread, sender_id: user.id, content: input });
      setThreads(ts => ts.map(t => t.id === selectedThread
        ? { ...t, lastMsg: input, messages: [...t.messages, { from:"me", text:input, time:"今" }] }
        : t
      ));
      setInput("");
    } catch (e) { showToast("❌ 送信に失敗しました"); }
  };
  function markRead(id) {
    setThreads(ts => ts.map(t => t.id === id ? { ...t, unread: 0 } : t));
    setSelectedThread(id);
  };
  const totalUnread = threads.reduce((a,t) => a + t.unread, 0);
  return (
    <Shell navigate={navigate} activePage={activePage}>
      {toast && <Toast msg={toast} />}
      <div style={{ padding:"20px 24px", height:"calc(100vh - 64px)", display:"flex", flexDirection:"column" }}>
        <div style={{ marginBottom:16 }}>
          <h1 className="font-serif" style={{ fontSize:24, fontWeight:600, color:"var(--navy)", display:"flex", alignItems:"center", gap:10 }}>
            DM
            {totalUnread > 0 && <span style={{ fontSize:13, background:"#ef4444", color:"#fff", borderRadius:12, padding:"1px 9px", fontWeight:700 }}>{totalUnread}</span>}
          </h1>
          <p style={{ color:"var(--muted)", fontSize:12 }}>スカウト・取引連絡・システム通知</p>
        </div>
        <div style={{ display:"flex", flex:1, gap:16, minHeight:0 }}>
          {}
          <div style={{ width:280, flexShrink:0, overflowY:"auto", display:"flex", flexDirection:"column", gap:4 }}>
            {threads.map(t => (
              <div key={t.id} className="card-hover" style={{ padding:"12px 14px", borderRadius:10, cursor:"pointer", background: selectedThread===t.id ? "rgba(13,27,75,.06)" : "#fff", border:`1px solid ${selectedThread===t.id?"var(--navy)":"var(--border)"}`, transition:"all .15s" }}
                onClick={() => markRead(t.id)}>
                <div style={{ display:"flex", gap:10, alignItems:"flex-start" }}>
                  <div style={{ width:40, height:40, borderRadius:"50%", background:t.avatarBg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:15, fontWeight:700, color:"#fff", flexShrink:0, position:"relative" }}>
                    {t.avatar}
                    {t.unread > 0 && <div style={{ position:"absolute", top:-2, right:-2, width:16, height:16, background:"#ef4444", borderRadius:"50%", fontSize:9, color:"#fff", fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center" }}>{t.unread}</div>}
                  </div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:3 }}>
                      <span style={{ fontSize:13, fontWeight:t.unread>0?700:500, color:"var(--navy)", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{t.name}</span>
                      <span style={{ fontSize:10, color:"var(--muted)", flexShrink:0, marginLeft:4 }}>{t.time}</span>
                    </div>
                    <div style={{ display:"flex", gap:5, alignItems:"center" }}>
                      <span style={{ fontSize:9, padding:"1px 6px", borderRadius:8, background: t.badge==="スカウト"?"rgba(201,168,76,.15)":t.badge==="通知"?"rgba(245,158,11,.12)":"rgba(59,130,246,.1)", color: t.badge==="スカウト"?"var(--gold)":t.badge==="通知"?"#92400e":"#1d4ed8", fontWeight:600 }}>{t.badge}</span>
                      <span style={{ fontSize:11, color:"var(--muted)", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", flex:1 }}>{t.lastMsg}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {}
          <div style={{ flex:1, display:"flex", flexDirection:"column", minWidth:0 }}>
            {!activeThread ? (
              <div className="card-glass" style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:10 }}>
                <div style={{ fontSize:48 }}>💬</div>
                <div style={{ fontSize:15, fontWeight:600, color:"var(--navy)" }}>スレッドを選択してください</div>
                <div style={{ fontSize:12, color:"var(--muted)" }}>左のリストからDMスレッドを開いてください</div>
              </div>
            ) : (
              <div className="card-glass" style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
                {}
                <div className="tab-row" style={{ padding:"14px 20px", display:"flex", alignItems:"center", flexShrink:0 }}>
                  <div style={{ width:38, height:38, borderRadius:"50%", background:activeThread.avatarBg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, fontWeight:700, color:"#fff" }}>{activeThread.avatar}</div>
                  <div>
                    <div style={{ fontWeight:700, fontSize:14, color:"var(--navy)" }}>{activeThread.name}</div>
                    <div style={{ fontSize:11, color:"var(--muted)" }}>{activeThread.handle}</div>
                  </div>
                  {activeThread.badge !== "通知" && role === "buyer" && (
                    <button className="btn-navy" style={{ marginLeft:"auto", padding:"7px 14px", borderRadius:7, fontSize:11 }} onClick={() => showToast("📋 案件招待画面へ（モック）")}>案件に招待する</button>
                  )}
                </div>
                {}
                <div style={{ flex:1, overflowY:"auto", padding:"16px 20px", display:"flex", flexDirection:"column", gap:10 }}>
                  {activeThread.messages.map((msg, i) => (
                    msg.from === "system" ? (
                      <div key={i} style={{ display:"flex", justifyContent:"center", padding:"4px 0" }}>
                        <div style={{ fontSize:11, color:"var(--muted)", background:"rgba(107,114,128,.08)", borderRadius:20, padding:"5px 14px", textAlign:"center", lineHeight:1.5, maxWidth:"80%" }}>
                          {msg.text}
                          <div style={{ fontSize:9, marginTop:2, color:"#bbb" }}>{msg.time}</div>
                        </div>
                      </div>
                    ) : (
                      <div key={i} style={{ display:"flex", justifyContent:msg.from==="me"?"flex-end":"flex-start" }}>
                        <div style={{ maxWidth:"68%", padding:"10px 14px", borderRadius:msg.from==="me"?"14px 14px 4px 14px":"14px 14px 14px 4px", background:msg.from==="me"?"var(--navy)":"#fff", color:msg.from==="me"?"#fff":"var(--text)", fontSize:13, lineHeight:1.65, boxShadow:"0 1px 4px rgba(0,0,0,.08)", border:msg.from==="me"?"none":"1px solid var(--border)" }}>
                          {msg.text}
                          <div style={{ fontSize:10, color:msg.from==="me"?"rgba(255,255,255,.5)":"var(--muted)", marginTop:4, textAlign:"right" }}>{msg.time}</div>
                        </div>
                      </div>
                    )
                  ))}
                </div>
                {}
                {activeThread.badge !== "通知" && (
                  <div style={{ padding:"12px 16px", borderTop:"1px solid var(--border)", display:"flex", gap:9, flexShrink:0 }}>
                    <input className="input-field" style={{ flex:1 }} placeholder="メッセージを入力..." value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&sendMessage()} />
                    <button className="btn-gold" style={{ padding:"10px 18px", borderRadius:8, fontSize:13, flexShrink:0 }} onClick={sendMessage}>送信</button>
                  </div>
                )}
                {activeThread.badge === "通知" && (
                  <div style={{ padding:"10px 16px", borderTop:"1px solid var(--border)", fontSize:11, color:"var(--muted)", textAlign:"center", flexShrink:0 }}>システム通知のスレッドには返信できません</div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </Shell>
  );
};
function ScreenMapPage({ navigate }) {
  var screens = [
    {title:"LP・認証",color:"#c9a84c",items:[
      {l:"トップページ",k:"lp"},{l:"発注者ログイン",k:"buyer-login"},{l:"発注者登録",k:"buyer-register"},
      {l:"受注者ログイン",k:"seller-login"},{l:"受注者登録",k:"seller-register"},]},
    {title:"発注者",color:"#0d1b4b",items:[
      {l:"ダッシュボード",k:"buyer-dashboard"},{l:"キャスト検索",k:"buyer-search"},{l:"キャスト詳細",k:"buyer-cast-1"},
      {l:"案件一覧",k:"buyer-projects"},{l:"案件作成",k:"buyer-project-new"},{l:"応募者選定",k:"buyer-applicants"},
      {l:"取引詳細",k:"buyer-deal-detail"},{l:"スケジュール",k:"buyer-schedule"},{l:"アカウント管理",k:"buyer-subaccounts"},
      {l:"DM",k:"buyer-dm"},{l:"プロフィール",k:"buyer-profile"},{l:"設定",k:"buyer-settings"}]},
    {title:"受注者",color:"#7c3aed",items:[
      {l:"ダッシュボード",k:"seller-dashboard"},{l:"プロフィール",k:"seller-profile"},{l:"広告枠管理",k:"seller-products"},
      {l:"案件検索",k:"seller-projects"},{l:"取引一覧",k:"seller-deals"},{l:"レビュー",k:"seller-reviews"},
      {l:"出金設定",k:"seller-payout"},{l:"レポート一覧",k:"seller-reports"},{l:"設定",k:"seller-settings"},
      {l:"案件募集",k:"seller-recruit"}]},

  ];
  return (
    <div style={{padding:"40px 28px",maxWidth:1100,margin:"0 auto"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:28}}>
        <div>
          <h1 className="font-serif" style={{fontSize:26,fontWeight:600,color:"var(--navy)"}}>Screen Map</h1>
          <p style={{fontSize:12,color:"var(--muted)",marginTop:3}}>全画面一覧</p>
        </div>
        <button className="btn-outline" style={{padding:"8px 16px",borderRadius:8,fontSize:12}} onClick={function(){navigate("lp")}}>← トップへ</button>
      </div>
      {screens.map(function(sec,si){return (
        <div key={si} className="card-glass" style={{marginBottom:16,padding:"20px 24px"}}>
          <h2 style={{fontSize:15,fontWeight:700,color:sec.color,marginBottom:14}}>{sec.title}</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:8}}>
            {sec.items.map(function(s,i){return (
              <div key={i} onClick={function(){navigate(s.k)}}
                className="card-hover"
                style={{padding:"10px 14px",borderRadius:8,border:"1px solid var(--border)",cursor:"pointer",fontSize:12,fontWeight:500,color:"var(--navy)",background:"#fff"}}
              >{s.l}</div>
            );})}
          </div>
        </div>
      );})}
    </div>
  );
}
function SellerLoginPage({ navigate }) {
  const [email,setEmail]=useState(""); const [pass,setPass]=useState("");
  const [error,setError]=useState(""); const [loading,setLoading]=useState(false);
  const isMock = !isSupabaseConfigured();
  const handleLogin = async () => {
    setError("");
    if (!email || !pass) { setError("メールアドレスとパスワードを入力してください"); return; }
    if (isMock) { navigate("seller-dashboard"); return; }
    setLoading(true);
    try {
      const { error: authError } = await supabase.auth.signInWithPassword({ email, password: pass });
      if (authError) throw authError;
      navigate("seller-dashboard");
    } catch (e) {
      setError(e.message === "Invalid login credentials" ? "メールアドレスまたはパスワードが正しくありません" : e.message);
    } finally { setLoading(false); }
  };
  return (
    <AuthLayout title="受注者ログイン" subtitle="インフルエンサー・事務所の方はこちらからログインしてください" type="seller" navigate={navigate}>
      <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
        <div><label className="form-label">メールアドレス</label><input className="input-field" type="email" placeholder="influencer@example.com" value={email} onChange={e=>setEmail(e.target.value)} onKeyDown={e=>e.key==="Enter"&&handleLogin()} /></div>
        <div>
          <label className="form-label">パスワード</label>
          <input className="input-field" type="password" placeholder="••••••••" value={pass} onChange={e=>setPass(e.target.value)} onKeyDown={e=>e.key==="Enter"&&handleLogin()} />
          <div style={{ textAlign:"right", marginTop:6 }}><span style={{ color:"var(--gold)", fontSize:12, cursor:"pointer" }}>パスワードをお忘れですか？</span></div>
        </div>
        {error && <div style={{ background:"#fef2f2", border:"1px solid #fecaca", borderRadius:8, padding:"8px 12px", color:"#dc2626", fontSize:12 }}>{error}</div>}
        <button className="btn-gold" style={{ width:"100%", padding:"13px", borderRadius:8, fontSize:14, marginTop:4, opacity:loading?.6:1 }} onClick={handleLogin} disabled={loading}>{loading ? "ログイン中..." : "ログイン"}</button>
        <div style={{ textAlign:"center" }}><span style={{ color:"var(--muted)", fontSize:13 }}>アカウントをお持ちでない方は </span><span style={{ color:"var(--navy)", fontWeight:600, fontSize:13, cursor:"pointer", borderBottom:"1px solid var(--navy)" }} onClick={() => navigate("seller-register")}>新規登録</span></div>
        {isMock && <div style={{ background:"rgba(201,168,76,.08)", border:"1px solid rgba(201,168,76,.2)", borderRadius:8, padding:"8px 12px", color:"var(--muted)", fontSize:11, textAlign:"center" }}>⚠️ モックモード：Supabase未接続のため任意の入力でログインできます</div>}
      </div>
      <div style={{ marginTop:16, textAlign:"center" }}><span style={{ color:"var(--muted)", fontSize:12, cursor:"pointer" }} onClick={() => navigate("buyer-login")}>← 発注者の方はこちら</span></div>
    </AuthLayout>
  );
};
function SellerRegisterPage({ navigate }) {
  const [form,setForm]=useState({name:"",email:"",phone:"",postal:"",address:"",pass:"",type:"個人インフルエンサー"});
  const [error,setError]=useState(""); const [loading,setLoading]=useState(false);
  const set=(k,v)=>setForm(f=>({...f,[k]:v}));
  const isMock = !isSupabaseConfigured();
  const handleRegister = async () => {
    setError("");
    if (!form.name || !form.email || !form.phone || !form.pass) { setError("必須項目をすべて入力してください"); return; }
    if (form.pass.length < 8) { setError("パスワードは8文字以上で入力してください"); return; }
    if (isMock) { navigate("seller-dashboard"); return; }
    setLoading(true);
    try {
      const sellerType = form.type === "個人インフルエンサー" ? "individual" : "agency";
      const { error: authError } = await supabase.auth.signUp({
        email: form.email, password: form.pass,
        options: { data: { display_name: form.name, role: "seller", seller_type: sellerType, phone: form.phone, postal_code: form.postal, address: form.address } }
      });
      if (authError) throw authError;
      navigate("seller-dashboard");
    } catch (e) {
      setError(e.message === "User already registered" ? "このメールアドレスは既に登録されています" : e.message);
    } finally { setLoading(false); }
  };
  return (
    <AuthLayout title="受注者 新規登録" subtitle="インフルエンサー・事務所として無料でアカウントを作成します" type="seller" navigate={navigate}>
      <div style={{ display:"flex", flexDirection:"column", gap:13 }}>
        <div><label className="form-label">アカウント種別</label><select className="input-field" value={form.type} onChange={e=>set("type",e.target.value)}><option>個人インフルエンサー</option><option>受注代理店・芸能事務所</option></select></div>
        <div><label className="form-label">表示名（活動名） <span style={{ color:"#ef4444" }}>*</span></label><input className="input-field" placeholder="例：ゆか@美容インフルエンサー" value={form.name} onChange={e=>set("name",e.target.value)} /></div>
        <div><label className="form-label">メールアドレス <span style={{ color:"#ef4444" }}>*</span></label><input className="input-field" type="email" placeholder="you@example.com" value={form.email} onChange={e=>set("email",e.target.value)} /></div>
        <div><label className="form-label">電話番号 <span style={{ color:"#ef4444" }}>*</span></label><input className="input-field" type="tel" placeholder="090-1234-5678" value={form.phone} onChange={e=>set("phone",e.target.value)} /></div>
        <div style={{ background:"rgba(201,168,76,.06)", border:"1px solid rgba(201,168,76,.18)", borderRadius:9, padding:"12px 14px" }}>
          <div style={{ fontSize:11, color:"#92711a", fontWeight:600, marginBottom:8 }}>🏠 住所（任意）</div>
          <div style={{ display:"flex", gap:10, marginBottom:8 }}>
            <div style={{ flex:"0 0 110px" }}><label className="form-label">郵便番号</label><input className="input-field" placeholder="150-0001" value={form.postal} onChange={e=>set("postal",e.target.value)} /></div>
            <div style={{ flex:1 }}><label className="form-label">住所</label><input className="input-field" placeholder="東京都渋谷区..." value={form.address} onChange={e=>set("address",e.target.value)} /></div>
          </div>
          <div style={{ fontSize:10, color:"var(--muted)", lineHeight:1.6 }}>住所はオプションです。初回出金前のKYC（本人確認）時に改めてご確認いたします。登録した住所は運営のみが閲覧でき、他のユーザーには公開されません。</div>
        </div>
        <div><label className="form-label">パスワード <span style={{ color:"#ef4444" }}>*</span></label><input className="input-field" type="password" placeholder="8文字以上" value={form.pass} onChange={e=>set("pass",e.target.value)} /></div>
        {error && <div style={{ background:"#fef2f2", border:"1px solid #fecaca", borderRadius:8, padding:"8px 12px", color:"#dc2626", fontSize:12 }}>{error}</div>}
        <button className="btn-gold" style={{ width:"100%", padding:"13px", borderRadius:8, fontSize:14, opacity:loading?.6:1 }} onClick={handleRegister} disabled={loading}>{loading ? "登録中..." : "無料で登録する →"}</button>
        <div style={{ textAlign:"center" }}><span style={{ color:"var(--muted)", fontSize:13 }}>すでにアカウントをお持ちの方は </span><span style={{ color:"var(--navy)", fontWeight:600, fontSize:13, cursor:"pointer", borderBottom:"1px solid var(--navy)" }} onClick={() => navigate("seller-login")}>ログイン</span></div>
        {isMock && <div style={{ background:"rgba(201,168,76,.08)", border:"1px solid rgba(201,168,76,.2)", borderRadius:8, padding:"8px 12px", color:"var(--muted)", fontSize:11, textAlign:"center" }}>⚠️ モックモード：Supabase未接続</div>}
      </div>
    </AuthLayout>
  );
};
const SELLER_PROFILE_INIT = {
  name:"nanase", handle:"@nanaseven7_u_u",
  bio:"わーすたのリーダー・廣川奈々聖です🩰 かわいいもの・カフェ・お洋服が好き。ファッション/グルメ/ライフスタイル系の案件歓迎です！",
  igUrl:"https://www.instagram.com/nanaseven7_u_u/?hl=ja",
  ttUrl:"https://www.tiktok.com/@nanaseven_n",
  ytUrl:"https://www.youtube.com/@nanase_hirokawa",
  xUrl:"https://x.com/tws_nanase",
  igFollowers:"54000", igEng:"3.8",
  ttFollowers:"", ttEng:"",
  ytFollowers:"", ytEng:"",
  xFollowers:"", xEng:"",
  genres:["ファッション","美容・コスメ","グルメ","ライフスタイル","エンタメ・芸能"],
  privacy:{ name:"公開", bio:"公開", igFollowers:"公開", ttFollowers:"公開", xFollowers:"公開", ytFollowers:"公開", age:"非公開", location:"取引先のみ" },
};
const SELLER_PRODUCTS_INIT = [
  { id:"sp1", platform:"Instagram", type:"フィード", name:"Instagramフィード投稿（1枚）", price:80000,  desc:"日常シーンに溶け込んだ自然なPR投稿。ファッション・コスメ・グルメ案件を得意としています。", delivery:7,  published:true },
  { id:"sp2", platform:"Instagram", type:"リール",  name:"Instagramリール（30秒）",       price:120000, desc:"トレンドを取り入れたリール動画。視聴維持率の高いショート動画を制作します。",             delivery:10, published:true },
  { id:"sp3", platform:"TikTok",    type:"動画",    name:"TikTok動画（60秒）",             price:60000,  desc:"TikTokの雰囲気に合わせた自然な紹介動画。Z世代へのリーチが強みです。",                   delivery:7,  published:true },
  { id:"sp4", platform:"X",         type:"ポスト",  name:"X（旧Twitter）投稿・拡散",       price:30000,  desc:"ファン層へのダイレクトな情報発信。イベント・新作告知に最適です。",                         delivery:3,  published:true },
];
const SELLER_ACTIVE_DEALS = [
  { id:"SD001", campaign:"春コレクション ファッションPR",  buyer:"株式会社トレンドメディア", platform:"Instagram", status:"検収中",  statusColor:"#f59e0b", deadline:"2026-03-15", amount:80000 },
  { id:"SD002", campaign:"新作コスメ「PETAL」ブランド紹介", buyer:"ビューティブランドC（名義非表示）", platform:"TikTok", status:"進行中", statusColor:"#3b82f6", deadline:"2026-03-28", amount:60000 },
];
const SCOUT_NOTIFS = [
  { id:1, company:"株式会社グルメナビ",    campaign:"新アプリ紹介キャンペーン",     amount:80000,  platform:"Instagram", time:"2時間前",  unread:true },
  { id:2, company:"トラベルブランドX",     campaign:"春の旅行キャンペーン",           amount:150000, platform:"YouTube",   time:"1日前",   unread:true },
  { id:3, company:"スポーツウェアブランド", campaign:"コラボ商品PR",                  amount:60000,  platform:"TikTok",    time:"3日前",   unread:false },
];
const SELLER_PROJECTS = [
  { id:"PRJ001", name:"春の美容キャンペーン2026 新商品スキンケアPR",      buyer:"株式会社ビューティジャパン", showBuyer:true,  format:"オンライン", platforms:["Instagram","TikTok"], postDate:"2026-03-20", rewardType:"有償", amount:80000,  vipOnly:true,  desc:"春の新商品スキンケアラインのPR投稿。自然な使用シーンの撮影・投稿が理想です。PR表記必須。",  prNote:"「PR」「広告」表記必須", ngNote:"競合他社比較NG" },
  { id:"PRJ002", name:"新作プロテイン「MAXGAIN」インフルエンサー紹介",     buyer:"フィットネス株式会社",       showBuyer:false, format:"オンライン", platforms:["YouTube","Instagram"],  postDate:"2026-04-05", rewardType:"有償", amount:150000, vipOnly:false, desc:"新発売のプロテインを実際に使用した体験レビュー投稿。栄養成分・味・使いやすさを中心に。",       prNote:"「PR」「提供」表記必須", ngNote:"虚偽の健康効果の謳いNG" },
  { id:"PRJ003", name:"高級レストラン新メニュー グルメレポート",            buyer:"株式会社GINZAレストランズ",  showBuyer:true,  format:"オフライン", platforms:["Instagram"],            postDate:"2026-02-28", rewardType:"有償", amount:60000,  vipOnly:false, desc:"東京・銀座の新レストランのオープン記念グルメレポート。試食会参加（2時間）＋投稿。",          prNote:"「ご招待」または「PR」", ngNote:"料理・店舗・スタッフへの批判NG" },
  { id:"PRJ004", name:"旅行アプリ「TripNavi」ダウンロード促進施策",         buyer:"（名義非表示）",              showBuyer:false, format:"オンライン", platforms:["TikTok","X"],           postDate:"2026-03-15", rewardType:"有償", amount:40000,  vipOnly:false, desc:"旅行計画アプリの使い方・便利さを実演する投稿。アプリのダウンロードリンク・紹介コード掲載必須。", prNote:"「PR」表記・紹介コード記載必須", ngNote:"競合アプリとの比較NG" },
  { id:"PRJ005", name:"新作ガジェット「SmartDesk X1」レビュー",             buyer:"テックブランドB",             showBuyer:true,  format:"オンライン", platforms:["YouTube"],              postDate:"2026-03-30", rewardType:"有償", amount:200000, vipOnly:true,  desc:"スマートデスクの開封レビュー・使用感を詳しく紹介する動画制作。10分以上の動画を希望。",       prNote:"「提供品レビュー」または「PR」", ngNote:"製品の意図的な破損NG" },
  { id:"PRJ006", name:"オーガニックコスメ 無償提供モニター募集",              buyer:"オーガニックビューティ",      showBuyer:true,  format:"オンライン", platforms:["Instagram"],            postDate:"2026-04-10", rewardType:"無償", amount:0,      vipOnly:false, desc:"新商品のオーガニックコスメを無償提供。使用感・感想を自由なスタイルで投稿してください。",       prNote:"「提供」表記必須", ngNote:"虚偽の効果表現NG" },
];
function SellerShell({ children, navigate, activePage, menuOpenState, setMenuOpenState }) {
  const [showNotif, setShowNotif] = useState(false);
  const [scouts, setScouts] = useState(SCOUT_NOTIFS);
  const [_menuOpen, _setMenuOpen] = useState(false);
  const menuOpen = menuOpenState !== undefined ? menuOpenState : _menuOpen;
  const setMenuOpen = menuOpenState !== undefined ? setMenuOpenState : _setMenuOpen;
  const unread = scouts.filter(s => s.unread).length;
  const navItems = [
    { key:"seller-dashboard",   icon:"🏠", label:"ダッシュボード" },
    { key:"seller-projects",    icon:"🔍", label:"案件を探す" },
    { key:"seller-recruit",     icon:"📣", label:"案件を募集する" },
    { key:"seller-products",    icon:"🛍", label:"広告枠管理" },
    { key:"seller-deals",       icon:"💼", label:"取引管理" },
    { key:"seller-reports",     icon:"📊", label:"レポート" },
    { key:"seller-schedule",    icon:"📅", label:"スケジュール" },
    { key:"seller-dm",          icon:"💬", label:"DM" },
    { key:"seller-profile",     icon:"👤", label:"プロフィール" },
    { key:"seller-payout",      icon:"💰", label:"出金設定" },
    { key:"seller-settings",    icon:"⚙️", label:"設定" },
  ];
  return (
    <div className="app-shell">
      <div className={`sidebar-overlay${menuOpen?" open":""}`} onClick={() => setMenuOpen(false)} />
      {}
      <div className={`sidebar${menuOpen?" open":""}`} style={{
        background:"linear-gradient(180deg,#1a0a2e 0%,#0f1a3a 60%,#08102e 100%)",
        borderRight:"1px solid rgba(201,168,76,.14)",
      }}>
        <div style={{ padding:"18px 16px 14px" }}>
          <Logo onClick={() => navigate("lp")} />
          <div style={{ marginTop:8, fontSize:10, color:"rgba(255,255,255,.3)", letterSpacing:".1em", paddingLeft:2 }}>受注者ポータル</div>
        </div>
        <div className="gold-divider" style={{ margin:"0 16px" }} />
        <div style={{ padding:"6px 0", flex:1, overflowY:"auto", minHeight:0 }}>
          <div className="sidebar-section">メインメニュー</div>
          {navItems.map(item => (
            <div key={item.key} className={`sidebar-item${activePage===item.key?" active":""}`}
              onClick={() => navigate(item.key)}>
              <span style={{ fontSize:15, position:"relative" }}>
                {item.icon}
                {item.key==="seller-dm" && <span style={{ position:"absolute", top:-4, right:-6, width:8, height:8, background:"#ef4444", borderRadius:"50%" }} />}
              </span>
              <span className="sidebar-label" style={{ display:"flex", alignItems:"center", gap:6 }}>
                {item.label}
                {item.key==="seller-dm" && <span style={{ fontSize:9, background:"#ef4444", color:"#fff", borderRadius:8, padding:"1px 5px", fontWeight:700 }}>2</span>}
              </span>
            </div>
          ))}
        </div>
        <div style={{ padding:"16px" }}>
          <div style={{ background:"rgba(201,168,76,.08)", border:"1px solid rgba(201,168,76,.2)", borderRadius:10, padding:"12px", cursor:"pointer", transition:"all .2s" }}
            onMouseOver={e=>{e.currentTarget.style.background="rgba(201,168,76,.16)";}}
            onMouseOut={e=>{e.currentTarget.style.background="rgba(201,168,76,.08)";}}
            onClick={() => navigate("seller-payout")}>
            <div style={{ fontSize:11, color:"var(--gold-light)", fontWeight:600, marginBottom:4 }}>✦ 受注者プラン（無料）</div>
            <div style={{ fontSize:11, color:"rgba(255,255,255,.5)", lineHeight:1.6 }}>広告枠出品・案件応募<br />レポート提出機能</div>
            <div style={{ marginTop:6, fontSize:10, color:"var(--gold)", fontWeight:600 }}>アップグレード →</div>
          </div>
          <div style={{ marginTop:10, fontSize:11, color:"rgba(255,255,255,.35)", cursor:"pointer", padding:"4px 2px" }} onClick={() => navigate("lp")}>← サイトトップへ</div>
        </div>
      </div>
      {}
      <div className="main-content">
        <div className="topbar">
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div className="mobile-menu-btn" onClick={() => setMenuOpen(v => !v)}>☰</div>
            <div style={{ display:"flex", alignItems:"center", gap:6 }} className="topbar-breadcrumb">
              <span style={{ fontSize:12, color:"var(--muted)" }}>受注者</span>
              <span style={{ color:"var(--border)", fontSize:12 }}>/</span>
              <span style={{ fontSize:13, fontWeight:600, color:"var(--navy)" }}>
                {(navItems.find(n => n.key===activePage) || {label:""}).label}
              </span>
            </div>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:14 }}>
            {}
            <div style={{ position:"relative", cursor:"pointer" }} onClick={() => setShowNotif(v => !v)}>
              <div style={{ width:36, height:36, borderRadius:8, background:showNotif?"#fff5d6":"var(--cream)", border:`1px solid ${showNotif?"var(--gold)":"var(--border)"}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, transition:"all .2s" }}>📩</div>
              {unread > 0 && <div style={{ position:"absolute", top:-4, right:-4, width:18, height:18, background:"#ef4444", borderRadius:"50%", border:"2px solid #fff", fontSize:9, fontWeight:700, color:"#fff", display:"flex", alignItems:"center", justifyContent:"center" }}>{unread}</div>}
              {showNotif && (
                <div style={{ position:"absolute", top:44, right:0, width:300, background:"#fff", borderRadius:12, border:"1px solid var(--border)", boxShadow:"0 16px 48px rgba(13,27,75,.14)", animation:"notifDrop .25s ease", zIndex:200 }}>
                  <div className="tab-row" style={{ padding:"12px 16px 8px", display:"flex", justifyContent:"space-between" }}>
                    <span style={{ fontWeight:700, fontSize:13, color:"var(--navy)" }}>新着スカウト</span>
                    <span style={{ fontSize:11, color:"var(--gold)", cursor:"pointer" }} onClick={() => setScouts(s => s.map(x => ({...x, unread:false})))}>すべて既読</span>
                  </div>
                  {scouts.map(s => (
                    <div key={s.id} style={{ padding:"10px 16px", borderBottom:"1px solid var(--border)", background:s.unread?"rgba(201,168,76,.04)":"transparent", cursor:"pointer" }}
                      onClick={() => setScouts(prev => prev.map(x => x.id===s.id?{...x,unread:false}:x))}>
                      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:3 }}>
                        <span style={{ fontSize:12, fontWeight:s.unread?700:500, color:"var(--navy)" }}>{s.company}</span>
                        <span style={{ fontSize:10, color:"var(--muted)" }}>{s.time}</span>
                      </div>
                      <div style={{ fontSize:11, color:"var(--muted)", marginBottom:3 }}>{s.campaign}</div>
                      <div style={{ display:"flex", gap:6, alignItems:"center" }}>
                        <PlatformBadge platform={s.platform} />
                        <span style={{ fontSize:11, fontWeight:600, color:"#10b981" }}>¥{s.amount.toLocaleString()}</span>
                        {s.unread && <div style={{ width:6, height:6, background:"#ef4444", borderRadius:"50%", marginLeft:"auto" }} />}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {}
            <div style={{ display:"flex", alignItems:"center", gap:8, cursor:"pointer" }}>
              <div style={{ width:32, height:32, borderRadius:"50%", background:"linear-gradient(135deg,#a18cd1,#fbc2eb)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:700, color:"#fff" }}>n</div>
              <div className="mobile-hide">
                <div style={{ fontSize:12, fontWeight:600, color:"var(--navy)" }}>nanase</div>
                <div style={{ fontSize:10, color:"var(--muted)" }}>受注者 · アイドル / インフルエンサー</div>
              </div>
            </div>
          </div>
        </div>
        <div className="page-scroll" style={{ background:"#f5f3ee" }}>
          {children}
        </div>
      </div>
    </div>
  );
};
function SellerDashboardPage({ navigate, refSellers }) {
  const isMock = !isSupabaseConfigured();
  const safeRefSellers_s = refSellers || [];
  const [selectedTalentId, setSelectedTalentId] = useState("T001");
  const currentTalent = safeRefSellers_s.find(s => s.id === selectedTalentId) || safeRefSellers_s[0] || { displayName:"nanase", payoutBalance:120000, referralBalance:0 };
  const dealBalance = currentTalent.payoutBalance - currentTalent.referralBalance;
  const [kpi, setKpi] = useState([
    { label:"今月の売上",   value:"¥215,000", icon:"📈", color:"#10b981", sub:"前月比 +12%" },
    { label:"累計売上",     value:"¥4,820,000", icon:"💎", color:"#c9a84c", sub:"47件の取引" },
    { label:"未出金残高",   value:`¥${currentTalent.payoutBalance.toLocaleString()}`, icon:"🏦", color:"#3b82f6", sub:"出金申請可能" },
    { label:"平均評価",     value:"4.9",       icon:"⭐", color:"#f59e0b", sub:"レビュー23件" },
  ]);
  useEffect(() => {
    if (isMock) return;
    (async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;
        const { data: profile } = await supabase.from("profiles").select("avg_rating, total_deals").eq("id", user.id).single();
        const { count: activeDeals } = await supabase.from("deals").select("*", { count: "exact", head: true }).eq("seller_id", user.id).in("status", ["in_progress", "delivered", "reviewing"]);
        setKpi([
          { label:"今月の売上", value:"¥0", icon:"📈", color:"#10b981", sub:`${activeDeals || 0}件進行中` },
          { label:"累計取引",   value:`${profile?.total_deals || 0}件`, icon:"💎", color:"#c9a84c", sub:"" },
          { label:"未出金残高", value:`¥${currentTalent.payoutBalance.toLocaleString()}`, icon:"🏦", color:"#3b82f6", sub:"出金申請可能" },
          { label:"平均評価",   value: profile?.avg_rating ? profile.avg_rating.toFixed(1) : "—", icon:"⭐", color:"#f59e0b", sub:"" },
        ]);
      } catch (e) { console.error("Seller dashboard error:", e); }
    })();
  }, []);
  return (
    <SellerShell navigate={navigate} activePage="seller-dashboard">
      <div className="page-inner" style={{ padding:"26px 30px", maxWidth:1200 }}>
        {}
        {safeRefSellers_s.length > 0 && (
          <div style={{ marginBottom:14, padding:"10px 16px", background:"rgba(201,168,76,.08)", borderRadius:10, border:"1px solid rgba(201,168,76,.25)", display:"flex", alignItems:"center", gap:10, flexWrap:"wrap" }}>
            <span style={{ fontSize:11, color:"var(--muted)", fontWeight:600 }}>🔄 デモ：表示タレント切替</span>
            <select value={selectedTalentId} onChange={e => setSelectedTalentId(e.target.value)}
              style={{ fontSize:12, padding:"5px 10px", borderRadius:7, border:"1px solid var(--border)", background:"#fff", color:"var(--navy)", fontWeight:600, cursor:"pointer", outline:"none" }}>
              {safeRefSellers_s.map(s => <option key={s.id} value={s.id}>{s.id}：{s.displayName}</option>)}
            </select>
            <span style={{ fontSize:10, color:"var(--muted)" }}>※ Phase2機能デモ用（本番はログイン情報で自動判定）</span>
          </div>
        )}
        {}
        <div className="animate-fadeUp" style={{ marginBottom:26 }}>
          <h1 className="font-serif" style={{ fontSize:27, fontWeight:600, color:"var(--navy)" }}>こんにちは、{currentTalent.displayName}さん ✦</h1>
          <p style={{ color:"var(--muted)", fontSize:13, marginTop:3 }}>2026年3月5日（木）｜進行中の取引が2件あります</p>
        </div>
        {}
        <div className="animate-fadeUp delay-100" style={{
          background:"linear-gradient(135deg,rgba(13,27,75,.94),rgba(26,45,109,.94))",
          borderRadius:14, padding:"16px 22px", marginBottom:22,
          display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:12,
          border:"1px solid rgba(201,168,76,.25)",
        }}>
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            <div style={{ width:42, height:42, borderRadius:"50%", background:"rgba(201,168,76,.15)", border:"1.5px solid rgba(201,168,76,.4)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>🏅</div>
            <div>
              <div style={{ fontSize:13, fontWeight:700, color:"#fff", marginBottom:2 }}>認証バッジを申請して信頼度を高めましょう</div>
              <div style={{ fontSize:11, color:"rgba(255,255,255,.55)" }}>フォロワー数・エンゲージメントを運営が認証すると、検索上位に表示されやすくなります</div>
            </div>
          </div>
          <button className="btn-gold" style={{ padding:"9px 20px", borderRadius:8, fontSize:12, flexShrink:0 }}
            onClick={() => navigate("seller-profile")}>
            認証バッジを申請する →
          </button>
        </div>
        {}
        <div className="animate-fadeUp delay-200" style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:14, marginBottom:22 }}>
          {kpi.map((k, i) => (
            <div key={i} className="card-glass" style={{ padding:"18px 20px" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                <div>
                  <div style={{ fontSize:10, color:"var(--muted)", letterSpacing:".08em", marginBottom:7, textTransform:"uppercase" }}>{k.label}</div>
                  <div className="num-display" style={{ fontSize:26, fontWeight:700, color:"var(--navy)", lineHeight:1 }}>{k.value}</div>
                  <div style={{ fontSize:10, color:k.color, marginTop:5, fontWeight:600 }}>{k.sub}</div>
                  {}
                  {k.label === "未出金残高" && currentTalent.referralBalance > 0 && (
                    <div style={{ marginTop:8, paddingTop:8, borderTop:"1px solid var(--border)" }}>
                      <div style={{ fontSize:10, color:"var(--muted)", marginBottom:3 }}>内訳：</div>
                      <div style={{ display:"flex", flexDirection:"column", gap:2 }}>
                        <div style={{ fontSize:10, display:"flex", justifyContent:"space-between" }}>
                          <span style={{ color:"var(--muted)" }}>案件報酬</span>
                          <span style={{ color:"var(--navy)", fontWeight:700 }}>¥{dealBalance.toLocaleString()}</span>
                        </div>
                        <div style={{ fontSize:10, display:"flex", justifyContent:"space-between" }}>
                          <span style={{ color:"#c9a84c", fontWeight:600 }}>🎁 紹介報酬</span>
                          <span style={{ color:"#c9a84c", fontWeight:700 }}>¥{currentTalent.referralBalance.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                <div style={{ width:38, height:38, borderRadius:10, background:k.color+"18", display:"flex", alignItems:"center", justifyContent:"center", fontSize:17 }}>{k.icon}</div>
              </div>
            </div>
          ))}
          {}
          {currentTalent.referralBalance > 0 && (
            <div className="card-glass" style={{ padding:"18px 20px", border:"1.5px solid rgba(201,168,76,.35)", background:"linear-gradient(135deg,rgba(201,168,76,.05),rgba(255,255,255,1))" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                <div>
                  <div style={{ fontSize:10, color:"#c9a84c", letterSpacing:".08em", marginBottom:7, textTransform:"uppercase", fontWeight:700 }}>🎁 紹介報酬（未出金）</div>
                  <div className="num-display" style={{ fontSize:26, fontWeight:700, color:"#c9a84c", lineHeight:1 }}>¥{currentTalent.referralBalance.toLocaleString()}</div>
                  <div style={{ fontSize:10, color:"#c9a84c", marginTop:5, fontWeight:600 }}>出金申請可能</div>
                  <div style={{ fontSize:9, color:"var(--muted)", marginTop:4 }}>※ Phase2機能（モック）</div>
                </div>
                <div style={{ width:38, height:38, borderRadius:10, background:"rgba(201,168,76,.12)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:17 }}>🤝</div>
              </div>
            </div>
          )}
        </div>
        <div className="search-layout" style={{ gap:18, alignItems:"start" }}>
          {}
          <div className="animate-fadeUp delay-300">
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
              <h2 style={{ fontSize:14, fontWeight:700, color:"var(--navy)" }}>進行中の取引</h2>
              <span style={{ fontSize:12, color:"var(--gold)", cursor:"pointer", fontWeight:600 }} onClick={() => navigate("seller-deals")}>すべて見る →</span>
            </div>
            {SELLER_ACTIVE_DEALS.map((d, i) => (
              <div key={i} className="card-glass card-hover" style={{ padding:"16px 20px", marginBottom:12 }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                  <div style={{ flex:1 }}>
                    <div style={{ display:"flex", gap:6, marginBottom:5, flexWrap:"wrap" }}>
                      <span style={{ fontSize:10, color:"var(--muted)", fontWeight:600 }}>#{d.id}</span>
                      <span className="badge-status" style={{ background:d.statusColor+"18", color:d.statusColor, border:`1px solid ${d.statusColor}40` }}>{d.status}</span>
                    </div>
                    <div style={{ fontWeight:700, fontSize:13, color:"var(--navy)", marginBottom:4 }}>{d.campaign}</div>
                    <div style={{ fontSize:11, color:"var(--muted)", display:"flex", gap:8, alignItems:"center" }}>
                      <span>{d.buyer}</span><PlatformBadge platform={d.platform} />
                    </div>
                  </div>
                  <div style={{ textAlign:"right", flexShrink:0 }}>
                    <div style={{ fontSize:15, fontWeight:700, color:"var(--navy)" }}>¥{d.amount.toLocaleString()}</div>
                    <div style={{ fontSize:10, color:"var(--muted)", marginTop:2 }}>期限 {d.deadline}</div>
                    <button className="btn-outline" style={{ marginTop:7, padding:"5px 12px", borderRadius:6, fontSize:11 }} onClick={() => navigate("seller-deals")}>詳細</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {}
          <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
            <div className="card-glass animate-fadeUp delay-400" style={{ padding:"18px" }}>
              <h3 style={{ fontSize:13, fontWeight:700, color:"var(--navy)", marginBottom:12 }}>新着スカウト 📩</h3>
              {SCOUT_NOTIFS.map(s => (
                <div key={s.id} style={{ borderBottom:"1px solid var(--border)", paddingBottom:10, marginBottom:10 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:2 }}>
                    <span style={{ fontSize:12, fontWeight:600, color:"var(--navy)" }}>{s.company}</span>
                    {s.unread && <div style={{ width:6, height:6, background:"#ef4444", borderRadius:"50%", marginTop:4 }} />}
                  </div>
                  <div style={{ fontSize:11, color:"var(--muted)", marginBottom:5 }}>{s.campaign}</div>
                  <div style={{ display:"flex", gap:6, alignItems:"center" }}>
                    <PlatformBadge platform={s.platform} />
                    <span style={{ fontSize:11, fontWeight:700, color:"#10b981" }}>¥{s.amount.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="card-glass animate-fadeUp" style={{ padding:"18px" }}>
              <h3 style={{ fontSize:13, fontWeight:700, color:"var(--navy)", marginBottom:12 }}>クイックアクション</h3>
              <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                <button className="btn-gold" style={{ width:"100%", padding:"10px", borderRadius:7, fontSize:12 }} onClick={() => navigate("seller-projects")}>🔍 案件を探す</button>
                <button className="btn-navy" style={{ width:"100%", padding:"10px", borderRadius:7, fontSize:12 }} onClick={() => navigate("seller-products")}>＋ 広告枠を追加する</button>
                <button className="btn-ghost" style={{ width:"100%", padding:"10px", borderRadius:7, fontSize:12 }} onClick={() => navigate("seller-profile")}>👤 プロフィール編集</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SellerShell>
  );
}
function SellerProfilePage({ navigate }) {
  const [form, setForm] = useState(SELLER_PROFILE_INIT);
  const [toast, setToast] = useState("");
  const [badgeModal, setBadgeModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const isMock = !isSupabaseConfigured();
  const showToast = msg => { setToast(msg); setTimeout(() => setToast(""), 2500); };
  const set = (k, v) => setForm(f => ({...f, [k]:v}));
  // Load seller profile from Supabase
  useEffect(() => {
    if (isMock) return;
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const { data } = await supabase.from("profiles").select("*").eq("id", user.id).single();
      if (data) {
        const p = data.platforms || [];
        const ig = p.find(x => x.platform === "instagram") || {};
        const tt = p.find(x => x.platform === "tiktok") || {};
        const yt = p.find(x => x.platform === "youtube") || {};
        const x = p.find(x => x.platform === "x") || {};
        setForm(prev => ({
          ...prev, name: data.display_name||prev.name, handle: data.handle||prev.handle, bio: data.bio||prev.bio,
          igUrl: ig.url||"", ttUrl: tt.url||"", ytUrl: yt.url||"", xUrl: x.url||"",
          igFollowers: String(ig.followers||""), igEng: String(ig.engagement||""),
          ttFollowers: String(tt.followers||""), ttEng: String(tt.engagement||""),
          ytFollowers: String(yt.followers||""), ytEng: String(yt.engagement||""),
          xFollowers: String(x.followers||""), xEng: String(x.engagement||""),
          genres: data.genres||prev.genres,
          privacy: data.privacy_settings||prev.privacy,
        }));
      }
    })();
  }, []);
  const handleSaveProfile = async () => {
    if (isMock) { showToast("✅ プロフィールを保存しました"); return; }
    setSaving(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      const platforms = [];
      if (form.igUrl || form.igFollowers) platforms.push({ platform:"instagram", url:form.igUrl, followers:parseInt(form.igFollowers)||0, engagement:parseFloat(form.igEng)||0 });
      if (form.ttUrl || form.ttFollowers) platforms.push({ platform:"tiktok", url:form.ttUrl, followers:parseInt(form.ttFollowers)||0, engagement:parseFloat(form.ttEng)||0 });
      if (form.ytUrl || form.ytFollowers) platforms.push({ platform:"youtube", url:form.ytUrl, followers:parseInt(form.ytFollowers)||0, engagement:parseFloat(form.ytEng)||0 });
      if (form.xUrl || form.xFollowers) platforms.push({ platform:"x", url:form.xUrl, followers:parseInt(form.xFollowers)||0, engagement:parseFloat(form.xEng)||0 });
      const { error } = await supabase.from("profiles").update({
        display_name: form.name, handle: form.handle, bio: form.bio, platforms, genres: form.genres, privacy_settings: form.privacy,
      }).eq("id", user.id);
      if (error) throw error;
      showToast("✅ プロフィールを保存しました");
    } catch (e) { showToast("❌ 保存に失敗しました: " + e.message); }
    finally { setSaving(false); }
  };
  const ALL_GENRES = ["美容・コスメ","スキンケア","ファッション","グルメ","料理・レシピ","旅行・ホテル","ライフスタイル","フィットネス","スポーツ","ヘルス・ウェルネス","テック・ガジェット","ゲーム","エンタメ・芸能","音楽","BtoB","育児・子育て","ペット","ビジネス・マネー","教育","アウトドア","インテリア・DIY","アート・クリエイティブ","車・バイク","その他"];
  const PRIVACY_OPTS = ["公開","取引先のみ","非公開"];
  const toggleGenre = g => set("genres", form.genres.includes(g) ? form.genres.filter(x=>x!==g) : [...form.genres, g]);
  function SectionCard({title, icon, children}) { return (
    <div className="card-glass" style={{ padding:"22px 26px", marginBottom:14 }}>
      <h3 style={{ fontSize:14, fontWeight:700, color:"var(--navy)", marginBottom:16, display:"flex", gap:7, alignItems:"center" }}><span>{icon}</span>{title}</h3>
      {children}
    </div>
  ); }
  function Field({label, children, privacy, privKey}) { return (
    <div style={{ marginBottom:14 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:5 }}>
        <label className="form-label" style={{ marginBottom:0 }}>{label}</label>
        {privKey && (
          <select value={form.privacy[privKey]} onChange={e => set("privacy", {...form.privacy, [privKey]:e.target.value})}
            style={{ fontSize:10, padding:"2px 8px", borderRadius:6, border:"1px solid var(--border)", color:"var(--muted)", background:"#fff", cursor:"pointer", outline:"none" }}>
            {PRIVACY_OPTS.map(o => <option key={o}>{o}</option>)}
          </select>
        )}
      </div>
      {children}
    </div>
  ); }
  return (
    <SellerShell navigate={navigate} activePage="seller-profile">
      {toast && <Toast msg={toast} />}
      {badgeModal && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.45)", zIndex:300, display:"flex", alignItems:"center", justifyContent:"center" }} onClick={() => setBadgeModal(false)}>
          <div className="card-glass animate-fadeUp" style={{ padding:"30px 34px", maxWidth:400, width:"100%" }} onClick={e => e.stopPropagation()}>
            <div style={{ textAlign:"center", marginBottom:18 }}>
              <div style={{ fontSize:44, marginBottom:8 }}>🏅</div>
              <h3 className="font-serif" style={{ fontSize:20, fontWeight:600, color:"var(--navy)", marginBottom:6 }}>認証バッジを申請する</h3>
              <p style={{ fontSize:12, color:"var(--muted)", lineHeight:1.7 }}>各媒体のインサイト画面のスクリーンショットを提出してください。運営が確認後、バッジを付与します（審査：2〜5営業日）。</p>
            </div>
            <div className="gold-divider" style={{ margin:"16px 0" }} />
            {["Instagram","TikTok","YouTube","X"].map(p => (
              <div key={p} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"8px 0", borderBottom:"1px solid var(--border)" }}>
                <div style={{ display:"flex", gap:8, alignItems:"center" }}><PlatformBadge platform={p} /><span style={{ fontSize:12, color:"var(--muted)" }}>インサイト画像</span></div>
                <button className="btn-ghost" style={{ padding:"5px 12px", borderRadius:6, fontSize:11 }}>📎 添付</button>
              </div>
            ))}
            <div style={{ display:"flex", gap:9, justifyContent:"flex-end", marginTop:18 }}>
              <button className="btn-ghost" style={{ padding:"9px 18px", borderRadius:7, fontSize:12 }} onClick={() => setBadgeModal(false)}>キャンセル</button>
              <button className="btn-gold" style={{ padding:"9px 18px", borderRadius:7, fontSize:12 }}
                onClick={() => { setBadgeModal(false); showToast("✅ 認証バッジ申請を送りました。審査まで2〜5営業日お待ちください。"); }}>申請する</button>
            </div>
          </div>
        </div>
      )}
      <div className="page-inner" style={{ padding:"24px 30px", maxWidth:800 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:22, flexWrap:"wrap", gap:12 }}>
          <h1 className="font-serif" style={{ fontSize:25, fontWeight:600, color:"var(--navy)" }}>プロフィール編集</h1>
          <button style={{ padding:"9px 18px", borderRadius:8, fontSize:12, cursor:"pointer", fontWeight:600, background:"linear-gradient(135deg,#c9a84c,#e4c46a)", color:"var(--navy-dark)", border:"none", display:"flex", alignItems:"center", gap:6, fontFamily:"'Noto Sans JP',sans-serif" }}
            onClick={() => setBadgeModal(true)}>🏅 認証バッジを申請する</button>
        </div>
        {}
        <SectionCard title="基本情報" icon="👤">
          <Field label="表示名（活動名）" privKey="name">
            <input className="input-field" value={form.name} onChange={e => set("name", e.target.value)} />
          </Field>
          <Field label="アカウントハンドル">
            <input className="input-field" value={form.handle} onChange={e => set("handle", e.target.value)} placeholder="@yourhandle" />
          </Field>
          <Field label="自己紹介文" privKey="bio">
            <textarea className="input-field" rows={4} value={form.bio} onChange={e => set("bio", e.target.value)} style={{ resize:"vertical" }} />
          </Field>
          <Field label="得意ジャンル">
            <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginTop:2 }}>
              {ALL_GENRES.map(g => (
                <span key={g} className={`tag-chip${form.genres.includes(g)?" selected":""}`} onClick={() => toggleGenre(g)} style={{ fontSize:11 }}>{g}</span>
              ))}
            </div>
          </Field>
        </SectionCard>
        {}
        <SectionCard title="媒体リンク・数値" icon="📱">
          {[
            { p:"Instagram", urlKey:"igUrl", fKey:"igFollowers", eKey:"igEng", privKey:"igFollowers" },
            { p:"TikTok",    urlKey:"ttUrl", fKey:"ttFollowers", eKey:"ttEng", privKey:"ttFollowers" },
            { p:"YouTube",   urlKey:"ytUrl", fKey:"ytFollowers", eKey:"ytEng", privKey:"ytFollowers" },
            { p:"X",         urlKey:"xUrl",  fKey:"xFollowers",  eKey:"xEng",  privKey:"xFollowers" },
          ].map(({ p, urlKey, fKey, eKey, privKey:pk }) => (
            <div key={p} style={{ borderBottom:"1px solid var(--border)", paddingBottom:14, marginBottom:14 }}>
              <div style={{ display:"flex", gap:8, alignItems:"center", marginBottom:10 }}>
                <PlatformBadge platform={p} />
                <span style={{ fontSize:12, fontWeight:600, color:"var(--navy)" }}>{p}</span>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 120px 100px", gap:8 }}>
                <div>
                  <label className="form-label">プロフィールURL</label>
                  <input className="input-field" placeholder={`https://${p.toLowerCase()}.com/yourname`} value={form[urlKey]} onChange={e => set(urlKey, e.target.value)} />
                </div>
                <div>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:5 }}>
                    <label className="form-label" style={{ marginBottom:0 }}>フォロワー数</label>
                    <select value={form.privacy[pk]||"公開"} onChange={e => set("privacy",{...form.privacy,[pk]:e.target.value})}
                      style={{ fontSize:9, padding:"1px 6px", borderRadius:5, border:"1px solid var(--border)", color:"var(--muted)", background:"#fff", cursor:"pointer", outline:"none" }}>
                      {PRIVACY_OPTS.map(o=><option key={o}>{o}</option>)}
                    </select>
                  </div>
                  <input className="input-field" type="number" placeholder="0" value={form[fKey]} onChange={e => set(fKey, e.target.value)} />
                </div>
                <div>
                  <label className="form-label">ENG率(%)</label>
                  <input className="input-field" type="number" step="0.1" placeholder="0.0" value={form[eKey]} onChange={e => set(eKey, e.target.value)} />
                </div>
              </div>
            </div>
          ))}
        </SectionCard>
        {}
        <SectionCard title="公開範囲設定" icon="🔒">
          <p style={{ fontSize:12, color:"var(--muted)", lineHeight:1.7, marginBottom:14 }}>
            各項目の公開範囲を設定できます。「取引先のみ」は、進行中の取引相手にのみ表示されます。「非公開」は全員に対して「非公開」と表示されます。
          </p>
          {[
            { label:"表示名", key:"name" },
            { label:"自己紹介", key:"bio" },
            { label:"年齢", key:"age" },
            { label:"居住地", key:"location" },
          ].map(item => (
            <div key={item.key} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 0", borderBottom:"1px solid var(--border)" }}>
              <span style={{ fontSize:13, color:"var(--text)" }}>{item.label}</span>
              <select value={form.privacy[item.key]||"公開"} onChange={e => set("privacy",{...form.privacy,[item.key]:e.target.value})}
                className="input-field" style={{ width:"auto", padding:"6px 10px", fontSize:12 }}>
                {PRIVACY_OPTS.map(o=><option key={o}>{o}</option>)}
              </select>
            </div>
          ))}
        </SectionCard>
        <div style={{ display:"flex", gap:10, justifyContent:"flex-end", paddingBottom:36 }}>
          <button className="btn-ghost" style={{ padding:"11px 22px", borderRadius:8, fontSize:13 }} onClick={() => navigate("seller-dashboard")}>キャンセル</button>
          <button className="btn-gold" style={{ padding:"12px 28px", borderRadius:8, fontSize:14, opacity:saving?.6:1 }} onClick={handleSaveProfile} disabled={saving}>{saving ? "保存中..." : "変更を保存する"}</button>
        </div>
      </div>
    </SellerShell>
  );
};
function SellerProductsPage({ navigate }) {
  const [products, setProducts] = useState(SELLER_PRODUCTS_INIT);
  const [showForm, setShowForm] = useState(false);
  const [newProd, setNewProd] = useState({ platform:"Instagram", type:"フィード", name:"", price:"", desc:"", delivery:"7", otherNote:"" });
  const [toast, setToast] = useState("");
  const isMock = !isSupabaseConfigured();
  const showToast = msg => { setToast(msg); setTimeout(() => setToast(""), 2500); };
  const setN = (k,v) => setNewProd(f => ({...f,[k]:v}));
  // Load products from Supabase
  useEffect(() => {
    if (isMock) return;
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const { data } = await supabase.from("products").select("*").eq("seller_id", user.id).order("created_at", { ascending: false });
      if (data && data.length) {
        setProducts(data.map(p => ({ id: p.id, platform: p.platform, type: p.type, name: p.name, price: p.price, desc: p.description, delivery: p.delivery_days, published: p.published })));
      }
    })();
  }, []);
  const PLATFORM_TYPES = {
    Instagram: ["フィード","リール","ストーリーズ"],
    TikTok:    [],  // 動画のみなので選択不要
    YouTube:   [],  // 動画のみ
    X:         ["テキスト","画像","動画"],
    "その他(オンライン)": [],
    "その他(オフライン)": [],
  };
  const PLATFORMS = ["Instagram","TikTok","YouTube","X","その他(オンライン)","その他(オフライン)"];
  const currentTypes = PLATFORM_TYPES[newProd.platform] || [];
  const isOther = newProd.platform.startsWith("その他");
  const isSingleType = currentTypes.length === 0 && !isOther;
  const handlePlatformChange = plat => {
    const types = PLATFORM_TYPES[plat] || [];
    setNewProd(f => ({...f, platform:plat, type: types.length > 0 ? types[0] : plat==="TikTok"||plat==="YouTube" ? "動画" : ""}));
  };
  async function addProduct() {
    if (!newProd.name || !newProd.price) { showToast("⚠️ 商品名と価格は必須です"); return; }
    if (isOther && !newProd.otherNote) { showToast("⚠️ 媒体の詳細を入力してください"); return; }
    if (!isMock) {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        const { data, error } = await supabase.from("products").insert({
          seller_id: user.id, name: newProd.name, platform: newProd.platform.toLowerCase(),
          type: newProd.type || "post", price: Number(newProd.price),
          description: newProd.desc, delivery_days: Number(newProd.delivery), published: true,
        }).select().single();
        if (error) throw error;
        setProducts(p => [...p, { id: data.id, ...newProd, price: Number(newProd.price), delivery: Number(newProd.delivery), published: true }]);
      } catch (e) { showToast("❌ 追加に失敗: " + e.message); return; }
    } else {
      setProducts(p => [...p, { id:"sp"+Date.now(), ...newProd, price:Number(newProd.price), delivery:Number(newProd.delivery), published:true }]);
    }
    setNewProd({ platform:"Instagram", type:"フィード", name:"", price:"", desc:"", delivery:"7", otherNote:"" });
    setShowForm(false);
    showToast("✅ 広告枠を追加しました");
  };
  const togglePublish = async (id) => {
    const prod = products.find(x => x.id === id);
    if (!prod) return;
    if (!isMock) {
      try {
        await supabase.from("products").update({ published: !prod.published }).eq("id", id);
      } catch (e) { showToast("❌ 更新に失敗しました"); return; }
    }
    setProducts(p => p.map(x => x.id===id?{...x,published:!x.published}:x));
  };
  return (
    <SellerShell navigate={navigate} activePage="seller-products">
      {toast && <Toast msg={toast} />}
      <div className="page-inner" style={{ padding:"24px 30px", maxWidth:1000 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:22, flexWrap:"wrap", gap:12 }}>
          <div>
            <h1 className="font-serif" style={{ fontSize:25, fontWeight:600, color:"var(--navy)" }}>広告枠管理</h1>
            <p style={{ color:"var(--muted)", fontSize:12, marginTop:2 }}>出品中の広告枠商品の管理・追加を行います</p>
          </div>
          <div style={{ display:"flex", gap:9 }}>
            <button className="btn-outline" style={{ padding:"10px 18px", borderRadius:8, fontSize:12 }} onClick={() => setShowForm(v => !v)}>
              {showForm ? "✕ 閉じる" : "＋ 新規商品を追加"}
            </button>
            <button className="btn-gold" style={{ padding:"10px 22px", borderRadius:8, fontSize:13 }} onClick={() => navigate("seller-recruit")}>
              📣 案件を募集する
            </button>
          </div>
        </div>
        {}
        {showForm && (
          <div className="card-glass animate-fadeIn" style={{ padding:"22px 26px", marginBottom:20, border:"1.5px solid rgba(201,168,76,.3)" }}>
            <h3 style={{ fontSize:14, fontWeight:700, color:"var(--navy)", marginBottom:16 }}>新規広告枠を追加</h3>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12, marginBottom:12 }}>
              <div>
                <label className="form-label">媒体 <span style={{ color:"#ef4444" }}>*</span></label>
                <select className="input-field" value={newProd.platform} onChange={e => handlePlatformChange(e.target.value)}>
                  {PLATFORMS.map(p => <option key={p}>{p}</option>)}
                </select>
              </div>
              {currentTypes.length > 0 ? (
                <div>
                  <label className="form-label">投稿形式 <span style={{ color:"#ef4444" }}>*</span></label>
                  <select className="input-field" value={newProd.type} onChange={e => setN("type",e.target.value)}>
                    {currentTypes.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
              ) : isSingleType ? (
                <div>
                  <label className="form-label">投稿形式</label>
                  <div className="input-field" style={{ background:"#f0ece0", color:"var(--muted)", display:"flex", alignItems:"center" }}>動画（固定）</div>
                </div>
              ) : <div />}
              <div>
                <label className="form-label">納期目安（日）</label>
                <input className="input-field" type="number" value={newProd.delivery} onChange={e => setN("delivery",e.target.value)} />
              </div>
            </div>
            {}
            {isOther && (
              <div style={{ marginBottom:12, padding:"12px 14px", background:"rgba(201,168,76,.06)", border:"1px solid rgba(201,168,76,.2)", borderRadius:9 }}>
                <label className="form-label">媒体・手法の詳細 <span style={{ color:"#ef4444" }}>*</span></label>
                <input className="input-field" placeholder={newProd.platform==="その他(オンライン)" ? "例：Podcast スポンサー、メルマガ掲載、LINE配信 など" : "例：展示会ブース設置、イベント登壇、雑誌掲載 など"} value={newProd.otherNote} onChange={e => setN("otherNote",e.target.value)} />
                <div style={{ fontSize:11, color:"var(--muted)", marginTop:4 }}>「その他」を選択した場合は媒体・手法の詳細を記入してください</div>
              </div>
            )}
            <div style={{ marginBottom:12 }}>
              <label className="form-label">商品名 <span style={{ color:"#ef4444" }}>*</span></label>
              <input className="input-field" placeholder="例：Instagramフィード投稿（1枚・コスメ特化）" value={newProd.name} onChange={e => setN("name",e.target.value)} />
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:12 }}>
              <div>
                <label className="form-label">あなたの設定価格（税込・円） <span style={{ color:"#ef4444" }}>*</span></label>
                <div style={{ position:"relative" }}>
                  <span style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", fontWeight:700, color:"var(--navy)" }}>¥</span>
                  <input className="input-field" type="number" placeholder="120000" value={newProd.price} onChange={e => setN("price",e.target.value)} style={{ paddingLeft:26 }} />
                </div>
              </div>
              <div style={{ display:"flex", alignItems:"flex-end", paddingBottom:2 }}>
                <div style={{ fontSize:11, color:"var(--muted)", lineHeight:1.8, padding:"10px 14px", background:"var(--cream)", borderRadius:8, width:"100%", border:"1px solid var(--border)" }}>
                  <div>あなたの受取額：<strong style={{ color:"var(--navy)" }}>¥{newProd.price ? Number(newProd.price).toLocaleString() : "—"}</strong></div>
                  <div style={{ marginTop:2 }}>発注者表示額（手数料30%上乗せ後）：</div>
                  <strong style={{ color:"#10b981", fontSize:14 }}>¥{newProd.price ? Math.floor(Number(newProd.price)*1.3).toLocaleString() : "—"}</strong>
                  <div style={{ fontSize:10, color:"var(--muted)", marginTop:2 }}>※手数料は受取額に上乗せされます</div>
                </div>
              </div>
            </div>
            <div style={{ marginBottom:16 }}>
              <label className="form-label">商品説明</label>
              <textarea className="input-field" rows={3} placeholder="商品の特徴・得意な表現方法・過去の実績など" value={newProd.desc} onChange={e => setN("desc",e.target.value)} style={{ resize:"vertical" }} />
            </div>
            <div style={{ display:"flex", gap:10, justifyContent:"flex-end" }}>
              <button className="btn-ghost" style={{ padding:"9px 18px", borderRadius:7, fontSize:12 }} onClick={() => setShowForm(false)}>キャンセル</button>
              <button className="btn-gold" style={{ padding:"9px 22px", borderRadius:7, fontSize:13 }} onClick={addProduct}>追加する</button>
            </div>
          </div>
        )}
        {}
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {products.map(p => (
            <div key={p.id} className="card-glass" style={{ padding:"18px 22px", opacity:p.published?1:.55, transition:"opacity .2s" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:12 }}>
                <div style={{ flex:1 }}>
                  <div style={{ display:"flex", gap:6, marginBottom:7, flexWrap:"wrap", alignItems:"center" }}>
                    <PlatformBadge platform={p.platform.startsWith("その他")?"その他":p.platform} />
                    {p.type && p.type !== "動画" || p.platform==="X" ? <span style={{ background:"rgba(201,168,76,.1)", color:"var(--gold)", fontSize:10, padding:"2px 8px", borderRadius:12, fontWeight:600 }}>{p.type}</span> : null}
                    {p.platform.startsWith("その他") && <span style={{ fontSize:11, color:"var(--muted)", fontStyle:"italic" }}>{p.platform}</span>}
                    <span className="badge-status" style={{ background:p.published?"rgba(16,185,129,.1)":"rgba(107,114,128,.1)", color:p.published?"#065f46":"var(--muted)", border:`1px solid ${p.published?"#10b98140":"#6b728040"}`, fontSize:10 }}>
                      {p.published ? "● 公開中" : "○ 非公開"}
                    </span>
                  </div>
                  <div style={{ fontWeight:700, fontSize:14, color:"var(--navy)", marginBottom:4 }}>{p.name}</div>
                  {p.otherNote && <div style={{ fontSize:11, color:"var(--muted)", marginBottom:4 }}>📍 {p.otherNote}</div>}
                  {p.desc && <div style={{ fontSize:12, color:"var(--muted)", lineHeight:1.6, marginBottom:4 }}>{p.desc}</div>}
                  <div style={{ fontSize:11, color:"var(--muted)" }}>納期目安：{p.delivery}日</div>
                </div>
                <div style={{ textAlign:"right", flexShrink:0 }}>
                  <div style={{ fontSize:10, color:"var(--muted)", marginBottom:2 }}>あなたの受取額</div>
                  <div className="num-display" style={{ fontSize:22, fontWeight:700, color:"var(--navy)" }}>¥{p.price.toLocaleString()}</div>
                  <div style={{ fontSize:10, color:"var(--muted)", marginTop:2 }}>発注者表示：<span style={{ color:"#10b981", fontWeight:600 }}>¥{Math.floor(p.price*1.3).toLocaleString()}</span></div>
                  <div style={{ display:"flex", gap:7, justifyContent:"flex-end", marginTop:10 }}>
                    <button className="btn-ghost" style={{ padding:"6px 12px", borderRadius:6, fontSize:11 }} onClick={() => showToast("✏️ 編集モード（モック）")}>編集</button>
                    <button style={{ padding:"6px 12px", borderRadius:6, fontSize:11, cursor:"pointer", fontWeight:600, background:p.published?"rgba(239,68,68,.08)":"rgba(16,185,129,.08)", color:p.published?"#dc2626":"#10b981", border:`1px solid ${p.published?"#dc262640":"#10b98140"}`, fontFamily:"'Noto Sans JP',sans-serif", transition:"all .2s" }}
                      onClick={() => togglePublish(p.id)}>
                      {p.published ? "非公開にする" : "公開する"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SellerShell>
  );
};
function SellerProjectsPage({ navigate }) {
  const [projFiltersOpen, setProjFiltersOpen] = useState(true);
  const ALL_PREFS = [
    "北海道","青森県","岩手県","宮城県","秋田県","山形県","福島県",
    "茨城県","栃木県","群馬県","埼玉県","千葉県","東京都","神奈川県",
    "新潟県","富山県","石川県","福井県","山梨県","長野県","岐阜県",
    "静岡県","愛知県","三重県","滋賀県","京都府","大阪府","兵庫県",
    "奈良県","和歌山県","鳥取県","島根県","岡山県","広島県","山口県",
    "徳島県","香川県","愛媛県","高知県","福岡県","佐賀県","長崎県",
    "熊本県","大分県","宮崎県","鹿児島県","沖縄県","海外"
  ];
  const REQUEST_CATEGORIES = [
    { value:"sns",label:"SNS投稿",icon:"📱" },
    { value:"photo",label:"撮影・写真",icon:"📸" },
    { value:"interview",label:"取材・インタビュー",icon:"🎤" },
    { value:"tv",label:"番組出演",icon:"📺" },
    { value:"event",label:"イベント出演",icon:"🎪" },
    { value:"live",label:"ライブ配信",icon:"🎥" },
    { value:"ambassador",label:"アンバサダー",icon:"✦" },
    { value:"other",label:"その他",icon:"📋" },
  ];
  const PLATFORMS = ["Instagram","TikTok","YouTube","X","その他"];
  const [filters, setFilters] = useState({
    platforms:[], requestCategories:[], locations:[],
    priceMin:"", priceMax:"", dateFrom:"", vip:"すべて", reward:"すべて", postFreq:""
  });
  const [results, setResults] = useState(SELLER_PROJECTS);
  const isMock = !isSupabaseConfigured();
  const setF = (k,v) => setFilters(f => ({...f,[k]:v}));
  const toggleArr = (k,v) => setF(k, filters[k].includes(v)?filters[k].filter(x=>x!==v):[...filters[k],v]);
  const togglePlatform = p => toggleArr("platforms", p);
  // Load open projects from Supabase
  useEffect(() => {
    if (isMock) return;
    (async () => {
      try {
        const { data } = await supabase.from("projects").select("*, profiles!buyer_id(display_name, company_name)").in("status", ["open", "selecting"]).order("created_at", { ascending: false });
        if (data && data.length) {
          setResults(data.map(p => ({
            id: p.id, name: p.title, buyer: p.profiles?.company_name || p.profiles?.display_name || "（名義非表示）", showBuyer: true,
            format: p.format || "オンライン", platforms: p.platforms || [], postDate: p.post_deadline ? new Date(p.post_deadline).toLocaleDateString("ja-JP") : "",
            rewardType: p.reward_type === "fixed" ? "有償" : "無償", amount: p.budget_max || 0, vipOnly: p.vip_only,
            desc: p.description || "", prNote: p.pr_notes || "", ngNote: p.ng_notes || "",
          })));
        }
      } catch (e) { console.error("Seller projects load error:", e); }
    })();
  }, []);
  function applyFilters() {
    if (isMock) {
      let r = [...SELLER_PROJECTS];
      if (filters.platforms.length) r = r.filter(p => filters.platforms.some(plt => p.platforms.includes(plt)));
      if (filters.priceMin) r = r.filter(p => p.amount >= Number(filters.priceMin));
      if (filters.priceMax) r = r.filter(p => p.amount <= Number(filters.priceMax));
      if (filters.vip === "VIP限定のみ") r = r.filter(p => p.vipOnly);
      if (filters.reward === "有償のみ") r = r.filter(p => p.rewardType==="有償");
      if (filters.reward === "無償のみ") r = r.filter(p => p.rewardType==="無償");
      setResults(r);
      return;
    }
    // DB filtering - re-query with filters
    (async () => {
      try {
        let q = supabase.from("projects").select("*, profiles!buyer_id(display_name, company_name)").in("status", ["open", "selecting"]);
        if (filters.platforms.length) q = q.overlaps("platforms", filters.platforms);
        if (filters.priceMin) q = q.gte("budget_max", Number(filters.priceMin));
        if (filters.priceMax) q = q.lte("budget_max", Number(filters.priceMax));
        if (filters.vip === "VIP限定のみ") q = q.eq("vip_only", true);
        if (filters.reward === "有償のみ") q = q.eq("reward_type", "fixed");
        if (filters.reward === "無償のみ") q = q.neq("reward_type", "fixed");
        q = q.order("created_at", { ascending: false });
        const { data } = await q;
        if (data) {
          setResults(data.map(p => ({
            id: p.id, name: p.title, buyer: p.profiles?.company_name || p.profiles?.display_name || "（名義非表示）", showBuyer: true,
            format: p.format || "オンライン", platforms: p.platforms || [], postDate: p.post_deadline ? new Date(p.post_deadline).toLocaleDateString("ja-JP") : "",
            rewardType: p.reward_type === "fixed" ? "有償" : "無償", amount: p.budget_max || 0, vipOnly: p.vip_only,
            desc: p.description || "", prNote: p.pr_notes || "", ngNote: p.ng_notes || "",
          })));
        }
      } catch (e) { console.error("Filter error:", e); }
    })();
  };
  return (
    <SellerShell navigate={navigate} activePage="seller-projects">
      <div className="page-inner" style={{ padding:"24px 28px", maxWidth:1200 }}>
        <div style={{ marginBottom:20 }}>
          <h1 className="font-serif" style={{ fontSize:25, fontWeight:600, color:"var(--navy)" }}>案件を探す</h1>
          <p style={{ color:"var(--muted)", fontSize:12, marginTop:2 }}>募集中の案件に応募してみましょう</p>
        </div>
        <div className={"search-layout" + (projFiltersOpen ? "" : " filter-collapsed")} style={{ gap:18, alignItems:"start" }}>
          {}
          <div className={projFiltersOpen ? "" : "filter-collapsed"}>
            <button className="filter-drawer-toggle" onClick={() => setProjFiltersOpen(v=>!v)}>
              <span>{projFiltersOpen ? "⊟ 絞り込みを閉じる" : "⊞ 絞り込みを開く"}</span>
            </button>
            <div className={"card-glass filter-drawer" + (projFiltersOpen ? "" : " closed")} style={{ padding:"18px" }}>
            <h3 style={{ fontSize:13, fontWeight:700, color:"var(--navy)", marginBottom:14 }}>絞り込み</h3>
            <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
              <div>
                <label className="form-label">媒体（複数選択可）</label>
                <div style={{ display:"flex", flexWrap:"wrap", gap:4 }}>
                  {PLATFORMS.map(p => (
                    <span key={p} onClick={() => togglePlatform(p)}
                      style={{ fontSize:10, padding:"4px 10px", borderRadius:12, cursor:"pointer", fontWeight:600, fontFamily:"inherit",
                        background:filters.platforms.includes(p)?"var(--navy)":"var(--cream)",
                        color:filters.platforms.includes(p)?"#fff":"var(--text)",
                        border:`1px solid ${filters.platforms.includes(p)?"var(--navy)":"var(--border)"}`, transition:"all .15s" }}>{p}</span>
                  ))}
                </div>
              </div>
              <div>
                <label className="form-label">依頼カテゴリ（複数選択可）</label>
                <div style={{ display:"flex", flexWrap:"wrap", gap:4, marginTop:4 }}>
                  {REQUEST_CATEGORIES.map(c => (
                    <span key={c.value} onClick={() => toggleArr("requestCategories",c.value)}
                      style={{ fontSize:10, padding:"4px 9px", borderRadius:12, cursor:"pointer", fontWeight:600, fontFamily:"inherit",
                        background:filters.requestCategories.includes(c.value)?"var(--navy)":"var(--cream)",
                        color:filters.requestCategories.includes(c.value)?"#fff":"var(--text)",
                        border:`1px solid ${filters.requestCategories.includes(c.value)?"var(--navy)":"var(--border)"}`, transition:"all .15s" }}>
                      {c.icon} {c.label}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <label className="form-label">報酬単価（円）</label>
                <div style={{ display:"flex", gap:5, alignItems:"center" }}>
                  <input className="input-field" type="number" placeholder="0" value={filters.priceMin} onChange={e=>setF("priceMin",e.target.value)} />
                  <span style={{ color:"var(--muted)", fontSize:11, flexShrink:0 }}>〜</span>
                  <input className="input-field" type="number" placeholder="制限なし" value={filters.priceMax} onChange={e=>setF("priceMax",e.target.value)} />
                </div>
              </div>
              <div>
                <label className="form-label">地域（複数選択可）</label>
                <div style={{ maxHeight:120, overflowY:"auto", display:"flex", flexWrap:"wrap", gap:3, padding:"6px", borderRadius:6, border:"1px solid var(--border)", background:"#fafaf8" }}>
                  {ALL_PREFS.map(p => (
                    <span key={p} onClick={() => toggleArr("locations",p)}
                      style={{ fontSize:9, padding:"3px 7px", borderRadius:10, cursor:"pointer", fontWeight:600, fontFamily:"inherit",
                        background:filters.locations.includes(p)?"var(--navy)":"transparent",
                        color:filters.locations.includes(p)?"#fff":"var(--text)",
                        border:`1px solid ${filters.locations.includes(p)?"var(--navy)":"transparent"}`, transition:"all .12s" }}>{p}</span>
                  ))}
                </div>
              </div>
              <div>
                <label className="form-label">実施日（from）</label>
                <input className="input-field" type="date" value={filters.dateFrom} onChange={e=>setF("dateFrom",e.target.value)} />
              </div>
              <div>
                <label className="form-label">投稿頻度</label>
                <select className="input-field" value={filters.postFreq} onChange={e=>setF("postFreq",e.target.value)}>
                  <option value="">指定なし</option><option>毎日</option><option>週2〜3回以上</option><option>月2〜3回以上</option><option>月1回以下</option>
                </select>
              </div>
              <div>
                <label className="form-label">VIP限定</label>
                <select className="input-field" value={filters.vip} onChange={e=>setF("vip",e.target.value)}>
                  <option>すべて</option><option>VIP限定のみ</option><option>VIP以外のみ</option>
                </select>
              </div>
              <div>
                <label className="form-label">有償 / 無償</label>
                <select className="input-field" value={filters.reward} onChange={e=>setF("reward",e.target.value)}>
                  <option>すべて</option><option>有償のみ</option><option>無償のみ</option>
                </select>
              </div>
            </div>
            <div style={{ display:"flex", gap:7, marginTop:16 }}>
              <button className="btn-gold" style={{ flex:1, padding:"9px", borderRadius:7, fontSize:12 }} onClick={applyFilters}>絞り込む</button>
              <button className="btn-ghost" style={{ padding:"9px 10px", borderRadius:7, fontSize:12 }}
                onClick={() => { setFilters({platforms:[],requestCategories:[],locations:[],priceMin:"",priceMax:"",dateFrom:"",vip:"すべて",reward:"すべて",postFreq:""}); setResults(SELLER_PROJECTS); }}>リセット</button>
            </div>
            </div>
          </div>
          {}
          <div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
              <span style={{ fontSize:13, color:"var(--muted)" }}><strong style={{ color:"var(--navy)", fontSize:15 }}>{results.length}</strong> 件の案件</span>
              <select className="input-field" style={{ width:"auto", padding:"6px 10px", fontSize:11 }}>
                <option>新着順</option><option>単価（高い順）</option><option>実施日（近い順）</option>
              </select>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
              {results.map(proj => (
                <div key={proj.id} className="card-glass card-hover" style={{ padding:"18px 22px", cursor:"pointer" }}
                  onClick={() => navigate("seller-project-"+proj.id)}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:10 }}>
                    <div style={{ flex:1, minWidth:240 }}>
                      <div style={{ display:"flex", gap:5, marginBottom:8, flexWrap:"wrap", alignItems:"center" }}>
                        {proj.vipOnly && <span className="badge-gold" style={{ fontSize:9 }}>✦ VIP限定</span>}
                        <span style={{ background: proj.rewardType==="有償"?"rgba(16,185,129,.1)":"rgba(107,114,128,.1)", color:proj.rewardType==="有償"?"#065f46":"var(--muted)", fontSize:10, padding:"2px 9px", borderRadius:12, fontWeight:600 }}>
                          {proj.rewardType==="有償"?"有償":"無償"}
                        </span>
                        <span style={{ background:"rgba(13,27,75,.07)", color:"var(--navy)", fontSize:10, padding:"2px 9px", borderRadius:12, fontWeight:600 }}>{proj.format}</span>
                      </div>
                      <h3 style={{ fontSize:14, fontWeight:700, color:"var(--navy)", marginBottom:8, lineHeight:1.4 }}>{proj.name}</h3>
                      <div style={{ display:"flex", gap:5, flexWrap:"wrap", marginBottom:7 }}>{proj.platforms.map(p => <PlatformBadge key={p} platform={p} />)}</div>
                      <div style={{ fontSize:11, color:"var(--muted)" }}>📅 {proj.format==="オンライン"?"投稿予定日":"実施日"}：{proj.postDate}</div>
                    </div>
                    <div style={{ textAlign:"right", flexShrink:0 }}>
                      {proj.rewardType==="有償" ? (
                        <React.Fragment><div className="num-display" style={{ fontSize:22, fontWeight:700, color:"var(--navy)" }}>¥{proj.amount.toLocaleString()}</div>
                        <div style={{ fontSize:10, color:"#10b981", fontWeight:600 }}>受取：¥{Math.round(proj.amount*.7).toLocaleString()}</div></React.Fragment>
                      ) : (
                        <div style={{ fontSize:14, fontWeight:600, color:"var(--muted)", padding:"4px 0" }}>無償（提供品あり）</div>
                      )}
                      <div style={{ fontSize:10, color:"var(--muted)", marginTop:4 }}>
                        {proj.showBuyer ? proj.buyer : "（発注者名非表示）"}
                      </div>
                      <button className="btn-outline" style={{ marginTop:8, padding:"6px 14px", borderRadius:6, fontSize:11 }}>詳細を見る →</button>
                    </div>
                  </div>
                </div>
              ))}
              {results.length===0 && <div style={{ textAlign:"center", padding:"52px 20px", color:"var(--muted)" }}><div style={{ fontSize:36, marginBottom:8 }}>📭</div><div style={{ fontSize:14 }}>該当する案件がありません</div></div>}
            </div>
          </div>
        </div>
      </div>
    </SellerShell>
  );
};
function SellerProjectDetailPage({ navigate, projectId }) {
  const [proj, setProj] = useState(SELLER_PROJECTS.find(p => p.id===projectId) || SELLER_PROJECTS[0]);
  const [applyModal, setApplyModal] = useState(false);
  const [applyNote, setApplyNote] = useState("");
  const [applied, setApplied] = useState(false);
  const [toast, setToast] = useState("");
  const isMock = !isSupabaseConfigured();
  const showToast = msg => { setToast(msg); setTimeout(() => setToast(""), 2500); };
  // Load project from Supabase
  useEffect(() => {
    if (isMock) return;
    (async () => {
      try {
        const { data } = await supabase.from("projects").select("*, profiles!buyer_id(display_name, company_name)").eq("id", projectId).single();
        if (data) {
          setProj({ id: data.id, name: data.title, buyer: data.profiles?.company_name || data.profiles?.display_name || "", showBuyer: true,
            format: data.format || "オンライン", platforms: data.platforms || [], postDate: data.post_deadline ? new Date(data.post_deadline).toLocaleDateString("ja-JP") : "",
            rewardType: data.reward_type === "fixed" ? "有償" : "無償", amount: data.budget_max || 0, vipOnly: data.vip_only,
            desc: data.description || "", prNote: data.pr_notes || "", ngNote: data.ng_notes || "" });
        }
        // Check if already applied
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          const { data: app } = await supabase.from("applications").select("id").eq("project_id", projectId).eq("seller_id", user.id).single();
          if (app) setApplied(true);
        }
      } catch (e) { /* project not found in DB, use mock */ }
    })();
  }, [projectId]);
  return (
    <SellerShell navigate={navigate} activePage="seller-projects">
      {toast && <Toast msg={toast} />}
      {}
      {applyModal && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.45)", zIndex:300, display:"flex", alignItems:"center", justifyContent:"center" }} onClick={() => setApplyModal(false)}>
          <div className="card-glass animate-fadeUp" style={{ padding:"30px 34px", maxWidth:440, width:"100%" }} onClick={e => e.stopPropagation()}>
            <h3 className="font-serif" style={{ fontSize:20, fontWeight:600, color:"var(--navy)", marginBottom:8 }}>この案件に応募する</h3>
            <div style={{ background:"var(--cream)", borderRadius:8, padding:"10px 14px", marginBottom:14, fontSize:12, color:"var(--navy)", fontWeight:600 }}>
              {proj.name}
            </div>
            <div style={{ marginBottom:14 }}>
              <label className="form-label">応募メッセージ（任意）</label>
              <textarea className="input-field" rows={4} placeholder="この案件を希望する理由・過去の実績・アピールポイントを自由に記入してください（発注者に届きます）"
                value={applyNote} onChange={e => setApplyNote(e.target.value)} style={{ resize:"vertical" }} />
            </div>
            <div style={{ background:"rgba(201,168,76,.08)", border:"1px solid rgba(201,168,76,.25)", borderRadius:8, padding:"10px 14px", marginBottom:18, fontSize:12, color:"#92711a", lineHeight:1.7 }}>
              ✦ 応募後、発注者が選定を確定し、あなたが承諾することで取引が開始されます。
            </div>
            <div style={{ display:"flex", gap:10, justifyContent:"flex-end" }}>
              <button className="btn-ghost" style={{ padding:"10px 20px", borderRadius:7, fontSize:13 }} onClick={() => setApplyModal(false)}>キャンセル</button>
              <button className="btn-gold" style={{ padding:"10px 24px", borderRadius:7, fontSize:13 }}
                onClick={async () => {
                  if (!isMock) {
                    try {
                      const { data: { user } } = await supabase.auth.getUser();
                      const { error } = await supabase.from("applications").insert({ project_id: projectId, seller_id: user.id, note: applyNote });
                      if (error) throw error;
                    } catch (e) { showToast("❌ 応募に失敗: " + e.message); return; }
                  }
                  setApplyModal(false);
                  setApplied(true);
                  showToast("🎉 応募しました！発注者の選定をお待ちください。");
                }}>
                ✦ 応募する
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="page-inner" style={{ padding:"24px 30px", maxWidth:900 }}>
        {}
        <div style={{ display:"inline-flex", alignItems:"center", gap:6, marginBottom:18, cursor:"pointer", color:"var(--muted)", fontSize:13 }} onClick={() => navigate("seller-projects")}>
          ← 案件一覧に戻る
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 300px", gap:18, alignItems:"start" }}>
          {}
          <div>
            <div className="card-glass animate-fadeUp" style={{ padding:"26px 30px", marginBottom:14 }}>
              {}
              <div style={{ display:"flex", gap:6, marginBottom:12, flexWrap:"wrap" }}>
                {proj.vipOnly && <span className="badge-gold">✦ VIP限定</span>}
                <span style={{ background:proj.rewardType==="有償"?"rgba(16,185,129,.1)":"rgba(107,114,128,.1)", color:proj.rewardType==="有償"?"#065f46":"var(--muted)", fontSize:11, padding:"3px 10px", borderRadius:12, fontWeight:600 }}>
                  {proj.rewardType==="有償"?"有償":"無償"}
                </span>
                <span style={{ background:"rgba(13,27,75,.07)", color:"var(--navy)", fontSize:11, padding:"3px 10px", borderRadius:12, fontWeight:600 }}>{proj.format}</span>
              </div>
              <h1 className="font-serif" style={{ fontSize:22, fontWeight:600, color:"var(--navy)", marginBottom:12, lineHeight:1.35 }}>{proj.name}</h1>
              <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:14 }}>
                {proj.platforms.map(p => <PlatformBadge key={p} platform={p} />)}
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:18 }}>
                {[
                  { label:"実施形式", value:proj.format },
                  { label:proj.format==="オンライン"?"投稿予定日":"実施日", value:proj.postDate },
                  { label:"報酬", value:proj.rewardType==="有償"?`¥${proj.amount.toLocaleString()}`:"無償（提供品あり）" },
                  { label:"発注者", value:proj.showBuyer?proj.buyer:"（名義非表示）" },
                ].map((item,i) => (
                  <div key={i} style={{ background:"var(--cream)", borderRadius:8, padding:"10px 14px" }}>
                    <div style={{ fontSize:10, color:"var(--muted)", letterSpacing:".06em", marginBottom:3, textTransform:"uppercase" }}>{item.label}</div>
                    <div style={{ fontSize:13, fontWeight:600, color:"var(--navy)" }}>{item.value}</div>
                  </div>
                ))}
              </div>
              <div className="gold-divider" style={{ marginBottom:18 }} />
              <h3 style={{ fontSize:13, fontWeight:700, color:"var(--navy)", marginBottom:8 }}>案件説明</h3>
              <p style={{ fontSize:13, color:"var(--text)", lineHeight:1.85, marginBottom:16, whiteSpace:"pre-wrap" }}>{proj.desc}</p>
              {proj.prNote && (
                <div style={{ background:"rgba(13,27,75,.04)", borderRadius:8, padding:"12px 14px", marginBottom:10 }}>
                  <div style={{ fontSize:11, fontWeight:700, color:"var(--navy)", marginBottom:4 }}>📋 PR表記要件</div>
                  <div style={{ fontSize:12, color:"var(--muted)" }}>{proj.prNote}</div>
                </div>
              )}
              {proj.ngNote && (
                <div style={{ background:"rgba(239,68,68,.04)", border:"1px solid rgba(239,68,68,.15)", borderRadius:8, padding:"12px 14px" }}>
                  <div style={{ fontSize:11, fontWeight:700, color:"#dc2626", marginBottom:4 }}>🚫 NG表現・禁止事項</div>
                  <div style={{ fontSize:12, color:"#7f1d1d" }}>{proj.ngNote}</div>
                </div>
              )}
            </div>
          </div>
          {}
          <div style={{ position:"sticky", top:80 }}>
            <div className="card-glass animate-fadeUp delay-100" style={{ padding:"22px" }}>
              {proj.rewardType==="有償" ? (
                <div style={{ marginBottom:14, textAlign:"center" }}>
                  <div style={{ fontSize:11, color:"var(--muted)", marginBottom:4 }}>報酬</div>
                  <div className="num-display" style={{ fontSize:32, fontWeight:700, color:"var(--navy)", lineHeight:1 }}>¥{proj.amount.toLocaleString()}</div>
                  <div style={{ fontSize:11, color:"#10b981", fontWeight:600, marginTop:4 }}>受取見込：¥{proj.amount.toLocaleString()}（発注者支払額：¥{Math.floor(proj.amount*1.3).toLocaleString()}）</div>
                </div>
              ) : (
                <div style={{ marginBottom:14, textAlign:"center", padding:"10px 0" }}>
                  <div style={{ fontSize:14, fontWeight:600, color:"var(--muted)" }}>無償案件</div>
                  <div style={{ fontSize:11, color:"var(--muted)", marginTop:4 }}>提供品あり・報酬なし</div>
                </div>
              )}
              <div className="gold-divider" style={{ margin:"12px 0" }} />
              {applied ? (
                <div style={{ textAlign:"center", padding:"12px 0" }}>
                  <div style={{ fontSize:22, marginBottom:6 }}>🎉</div>
                  <div style={{ fontSize:13, fontWeight:700, color:"#10b981", marginBottom:4 }}>応募済み</div>
                  <div style={{ fontSize:11, color:"var(--muted)", lineHeight:1.6 }}>発注者の選定をお待ちください。選定されると通知が届きます。</div>
                </div>
              ) : (
                <button className="btn-gold" style={{ width:"100%", padding:"13px", borderRadius:8, fontSize:14 }}
                  onClick={() => setApplyModal(true)}>
                  ✦ この案件に応募する
                </button>
              )}
              <div style={{ marginTop:12, padding:"10px", background:"rgba(201,168,76,.06)", borderRadius:8, fontSize:11, color:"var(--muted)", lineHeight:1.7 }}>
                📋 応募後、発注者が選定→あなたが承諾で取引開始
              </div>
            </div>
            {}
            <div style={{ display:"flex", gap:8, marginTop:10 }}>
              <button className="btn-ghost" style={{ flex:1, padding:"8px", borderRadius:7, fontSize:11 }}>🔖 保存</button>
              <button className="btn-ghost" style={{ flex:1, padding:"8px", borderRadius:7, fontSize:11 }}>🔗 共有</button>
            </div>
          </div>
        </div>
      </div>
    </SellerShell>
  );
};
const SELLER_DEALS_DATA = [
  { id:"SD001", campaign:"春季スキンケアキャンペーン",      buyer:"株式会社ビューティジャパン",  platform:"Instagram", status:"検収中",   statusColor:"#f59e0b", deadline:"2026-03-15", amount:120000, deliverySubmitted:true,  returnCount:1, returnHistory:[{ date:"2026-03-03 11:00", reason:"PR表記が見づらい位置にあります。キャプションの先頭に明確に記載をお願いします。" }] },
  { id:"SD002", campaign:"新商品コスメブラシPR",            buyer:"コスメブランドA",             platform:"TikTok",   status:"進行中",   statusColor:"#3b82f6", deadline:"2026-03-28", amount:95000,  deliverySubmitted:false, returnCount:0, returnHistory:[] },
  { id:"SD003", campaign:"高級ホテル 宿泊体験PR",           buyer:"ラグジュアリーホテルズ",      platform:"Instagram", status:"完了",     statusColor:"#6b7280", deadline:"2026-02-10", amount:160000, deliverySubmitted:true,  returnCount:0, returnHistory:[] },
  { id:"SD004", campaign:"オーガニックコスメ モニター",     buyer:"オーガニックビューティ",      platform:"Instagram", status:"納品待ち", statusColor:"#8b5cf6", deadline:"2026-04-01", amount:0,      deliverySubmitted:false, returnCount:0, returnHistory:[] },
  { id:"SD005", campaign:"フィットネスウェア春コレクション", buyer:"（名義非表示）",              platform:"YouTube",  status:"進行中",   statusColor:"#3b82f6", deadline:"2026-04-10", amount:85000,  deliverySubmitted:false, returnCount:0, returnHistory:[] },
];
const SELLER_CHAT_DATA = [
  { id:1, role:"buyer",  text:"はじめまして。取引を開始させていただきます。スキンケアPR投稿、よろしくお願いします。", time:"2026-02-18 10:32", masked:false },
  { id:2, role:"seller", text:"こちらこそよろしくお願いいたします！スキンケアは得意分野ですので精一杯取り組みます。", time:"2026-02-18 11:05", masked:false },
  { id:3, role:"buyer",  text:"ありがとうございます。「朝のルーティン」テイストで投稿いただけますか？ハッシュタグ #春スキンケア #PR は必須でお願いします。", time:"2026-02-18 14:20", masked:false },
  { id:4, role:"seller", text:"承知しました！朝ルーティン風、ナチュラルな仕上がりで制作します。ご連絡はこのチャットで引き続きお願いします。もし急ぎの場合は連絡先（***@gmail.com）へ…", time:"2026-02-19 09:15", masked:true, maskedText:"ご連絡はこのチャットで引き続きお願いします。もし急ぎの場合は連絡先（" },
  { id:5, role:"buyer",  text:"了解です。撮影素材（商品画像・ブランドガイドライン）を添付しますのでご確認ください。", time:"2026-02-20 10:00", masked:false },
  { id:6, role:"seller", text:"資料受け取りました。ドラフト完成しましたら、先にこちらでご確認いただけますか？", time:"2026-02-21 16:45", masked:false },
  { id:7, role:"buyer",  text:"ぜひお願いします。Goサインを出してから投稿してください。よろしくお願いします！", time:"2026-02-22 09:30", masked:false },
];
const SELLER_REVIEWS_DATA = [
  { id:1, rating:5, comment:"レスポンスが早く、投稿クオリティも非常に高かった。ブランドの世界観を完璧に表現してくれました。次回もぜひお願いしたい。", date:"2026-01-15", campaignType:"Instagram PR", canAppeal:false },
  { id:2, rating:5, comment:"修正対応も丁寧で助かりました。フォロワーからの反応も抜群で、商品の認知拡大に大きく貢献いただきました。", date:"2025-12-20", campaignType:"TikTok 動画", canAppeal:false },
  { id:3, rating:4, comment:"クオリティは高いが、初回提出がスケジュールより2日遅れた点が少し残念でした。", date:"2025-11-08", campaignType:"Instagram フィード", canAppeal:true },
  { id:4, rating:5, comment:"ターゲット層とのマッチングが素晴らしく、CVRが過去最高になりました。また依頼します。", date:"2025-10-22", campaignType:"YouTube 動画", canAppeal:false },
  { id:5, rating:3, comment:"投稿内容は良かったですが、PR表記の初回位置が要件と異なり修正が必要でした。", date:"2025-09-05", campaignType:"Instagram フィード", canAppeal:true },
];
const PAYOUT_HISTORY = [
  { id:"PO001", date:"2026-02-28", amount:280000, status:"完了",  statusColor:"#10b981", bankLast4:"4829" },
  { id:"PO002", date:"2026-01-31", amount:190000, status:"完了",  statusColor:"#10b981", bankLast4:"4829" },
  { id:"PO003", date:"2025-12-31", amount:450000, status:"完了",  statusColor:"#10b981", bankLast4:"4829" },
  { id:"PO004", date:"2025-11-30", amount:120000, status:"完了",  statusColor:"#10b981", bankLast4:"4829" },
];
function SellerDealListPage({ navigate }) {
  const [filter, setFilter] = useState("すべて");
  const [dealsList, setDealsList] = useState(SELLER_DEALS_DATA);
  const isMock = !isSupabaseConfigured();
  const tabs = ["すべて","進行中","納品待ち","検収中","完了"];
  useEffect(() => {
    if (isMock) return;
    (async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;
        const { data } = await supabase.from("deals").select("*, buyer:profiles!buyer_id(display_name, company_name), project:projects(title)").eq("seller_id", user.id).order("created_at", { ascending: false });
        if (data && data.length) {
          const statusMap = { pending:"承認待ち", accepted:"承認済み", in_progress:"進行中", delivered:"納品済み", revision:"差戻し", reviewing:"検収中", completed:"完了", cancelled:"キャンセル", disputed:"調停中" };
          const colorMap = { pending:"#6b7280", in_progress:"#3b82f6", delivered:"#8b5cf6", reviewing:"#f59e0b", completed:"#10b981", cancelled:"#ef4444", disputed:"#dc2626" };
          setDealsList(data.map(d => ({ id: d.id.slice(0,8).toUpperCase(), campaign: d.project?.title || "取引", buyer: d.buyer?.company_name || d.buyer?.display_name || "", platform: d.platform || "Instagram", status: statusMap[d.status] || d.status, statusColor: colorMap[d.status] || "#6b7280", deadline: d.deadline ? new Date(d.deadline).toLocaleDateString("ja-JP") : "", amount: d.amount, returnCount: d.revision_count || 0 })));
        }
      } catch (e) { console.error("Seller deals load error:", e); }
    })();
  }, []);
  const filtered = filter==="すべて" ? dealsList : dealsList.filter(d => d.status===filter);
  return (
    <SellerShell navigate={navigate} activePage="seller-deals">
      <div className="page-inner" style={{ padding:"24px 30px", maxWidth:1000 }}>
        <div style={{ marginBottom:22 }}>
          <h1 className="font-serif" style={{ fontSize:25, fontWeight:600, color:"var(--navy)" }}>取引管理</h1>
          <p style={{ color:"var(--muted)", fontSize:12, marginTop:2 }}>進行中・過去の取引を確認・管理します</p>
        </div>
        {}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))", gap:12, marginBottom:20 }}>
          {[
            { label:"進行中",   value: dealsList.filter(d=>d.status==="進行中").length,   color:"#3b82f6" },
            { label:"検収中",   value: dealsList.filter(d=>d.status==="検収中").length,   color:"#f59e0b" },
            { label:"今月完了", value: dealsList.filter(d=>d.status==="完了").length,    color:"#6b7280" },
            { label:"累計売上", value:"¥460,000",                                                  color:"#10b981" },
          ].map((k,i) => (
            <div key={i} className="card-glass" style={{ padding:"14px 18px" }}>
              <div style={{ fontSize:10, color:"var(--muted)", letterSpacing:".08em", textTransform:"uppercase", marginBottom:6 }}>{k.label}</div>
              <div className="num-display" style={{ fontSize:22, fontWeight:700, color:k.color, lineHeight:1 }}>{k.value}</div>
            </div>
          ))}
        </div>
        {}
        <div className="tab-row" style={{ display:"flex", marginBottom:18 }}>
          {tabs.map(t => <div key={t} className={`nav-tab${filter===t?" active":""}`} onClick={() => setFilter(t)}>{t}</div>)}
        </div>
        {}
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {filtered.map(deal => (
            <div key={deal.id} className="card-glass card-hover" style={{ padding:"18px 22px", cursor:"pointer" }}
              onClick={() => navigate("seller-deal-"+deal.id)}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:12 }}>
                <div style={{ flex:1, minWidth:240 }}>
                  <div style={{ display:"flex", gap:6, marginBottom:7, flexWrap:"wrap", alignItems:"center" }}>
                    <span style={{ fontSize:10, color:"var(--muted)", fontWeight:600 }}>#{deal.id}</span>
                    <span className="badge-status" style={{ background:deal.statusColor+"18", color:deal.statusColor, border:`1px solid ${deal.statusColor}40` }}>{deal.status}</span>
                    {deal.returnCount>0 && (
                      <span style={{ background:"rgba(251,146,60,.12)", color:"#ea580c", fontSize:10, padding:"2px 8px", borderRadius:12, fontWeight:600, border:"1px solid rgba(251,146,60,.3)" }}>
                        差戻し {deal.returnCount}/3回
                      </span>
                    )}
                  </div>
                  <div style={{ fontWeight:700, fontSize:14, color:"var(--navy)", marginBottom:5 }}>{deal.campaign}</div>
                  <div style={{ fontSize:11, color:"var(--muted)", display:"flex", gap:10, alignItems:"center", flexWrap:"wrap" }}>
                    <span>🏢 {deal.buyer}</span>
                    <PlatformBadge platform={deal.platform} />
                  </div>
                </div>
                <div style={{ textAlign:"right", flexShrink:0 }}>
                  <div className="font-serif" style={{ fontSize:20, fontWeight:700, color:"var(--navy)" }}>
                    {deal.amount>0 ? `¥${deal.amount.toLocaleString()}` : "無償"}
                  </div>
                  {deal.amount>0 && <div style={{ fontSize:10, color:"#10b981", fontWeight:600 }}>受取：¥{Math.round(deal.amount*.7).toLocaleString()}</div>}
                  <div style={{ fontSize:10, color:"var(--muted)", marginTop:3 }}>期限 {deal.deadline}</div>
                  <button className="btn-outline" style={{ marginTop:8, padding:"5px 14px", borderRadius:6, fontSize:11 }}>詳細 →</button>
                </div>
              </div>
            </div>
          ))}
          {filtered.length===0 && <div style={{ textAlign:"center", padding:"52px 0", color:"var(--muted)" }}><div style={{ fontSize:36, marginBottom:8 }}>📭</div><div>該当する取引がありません</div></div>}
        </div>
      </div>
    </SellerShell>
  );
};
function SellerDealDetailPage({ navigate, dealId }) {
  const isMock = !isSupabaseConfigured();
  const mockDeal = SELLER_DEALS_DATA.find(d => d.id===dealId) || SELLER_DEALS_DATA[0];
  const [deal, setDeal] = useState(mockDeal);
  const [messages, setMessages] = useState(SELLER_CHAT_DATA);
  const [input, setInput] = useState("");
  const [activeTab, setActiveTab] = useState("chat");
  const [showDeliveryModal, setShowDeliveryModal] = useState(false);
  const [delivery, setDelivery] = useState({ url:"", note:"", file:null });
  const [submitted, setSubmitted] = useState(deal.deliverySubmitted);
  const [toast, setToast] = useState("");
  const showToast = msg => { setToast(msg); setTimeout(()=>setToast(""),2500); };
  const inf = INFLUENCERS[0];
  useEffect(() => {
    if (isMock) return;
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      // Load deal
      const { data: dealData } = await supabase.from("deals").select("*, projects(title, platform, deadline)").eq("id", dealId).single();
      if (dealData) {
        const statusMap = { pending:"承諾済み", in_progress:"進行中", delivered:"検収中", completed:"完了", cancelled:"キャンセル" };
        const colorMap = { pending:"#f59e0b", in_progress:"#3b82f6", delivered:"#7c3aed", completed:"#10b981", cancelled:"#ef4444" };
        setDeal({
          ...mockDeal, id: dealData.id, campaign: dealData.projects?.title || mockDeal.campaign,
          platform: dealData.projects?.platform || mockDeal.platform,
          amount: dealData.amount || mockDeal.amount, deadline: dealData.projects?.deadline || mockDeal.deadline,
          status: statusMap[dealData.status] || dealData.status, statusColor: colorMap[dealData.status] || "#6b7280",
          deliverySubmitted: dealData.status === "delivered" || dealData.status === "completed",
        });
        setSubmitted(dealData.status === "delivered" || dealData.status === "completed");
      }
      // Load chat messages
      const { data: room } = await supabase.from("chat_rooms").select("id").eq("deal_id", dealId).single();
      if (room) {
        const { data: msgs } = await supabase.from("chat_messages").select("*").eq("room_id", room.id).order("created_at", { ascending: true });
        if (msgs && msgs.length > 0) {
          setMessages(msgs.map(m => ({
            id: m.id, role: m.sender_id === user.id ? "seller" : "buyer", text: m.content,
            time: new Date(m.created_at).toLocaleString("ja-JP", { year:"numeric", month:"2-digit", day:"2-digit", hour:"2-digit", minute:"2-digit" }),
            masked: m.is_masked,
          })));
        }
        // Subscribe to new messages in real-time
        const channel = supabase.channel(`chat:${room.id}`)
          .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'chat_messages', filter: `room_id=eq.${room.id}` },
            (payload) => {
              const m = payload.new;
              if (m.sender_id !== user.id) {
                setMessages(prev => [...prev, {
                  id: m.id, role: "buyer", text: m.content,
                  time: new Date(m.created_at).toLocaleString("ja-JP", { year:"numeric", month:"2-digit", day:"2-digit", hour:"2-digit", minute:"2-digit" }),
                  masked: m.is_masked,
                }]);
              }
            })
          .subscribe();
        return () => { supabase.removeChannel(channel); };
      }
    })();
  }, [dealId]);
  const STATUS_STEPS = [
    { key:"承諾済み", done:true },
    { key:"進行中",   done:true },
    { key:"納品待ち", done:true },
    { key:"検収中",   done:deal.status==="検収中"||deal.status==="完了", active:deal.status==="検収中" },
    { key:"完了",     done:deal.status==="完了" },
  ];
  async function sendMessage() {
    if (!input.trim()) return;
    const hasMaskTarget = input.includes("@") && (input.includes(".com")||input.includes(".jp")||input.includes(".net"));
    const newMsg = {
      id:Date.now(), role:"seller", text:input,
      time:new Date().toLocaleString("ja-JP",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}),
      masked:false,
    };
    setMessages(prev => [...prev, newMsg]);
    if (hasMaskTarget) showToast("🛡 外部連絡先が含まれています。Anti-Jump保護により相手には自動マスクされます。");
    setInput("");
    if (!isMock) {
      const { data: { user } } = await supabase.auth.getUser();
      const { data: room } = await supabase.from("chat_rooms").select("id").eq("deal_id", dealId).single();
      if (room && user) {
        await supabase.from("chat_messages").insert({ room_id: room.id, sender_id: user.id, content: input, is_masked: hasMaskTarget });
      }
    }
  };
  return (
    <SellerShell navigate={navigate} activePage="seller-deals">
      {toast && <Toast msg={toast} />}
      {}
      {showDeliveryModal && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.45)", zIndex:300, display:"flex", alignItems:"center", justifyContent:"center" }}
          onClick={() => setShowDeliveryModal(false)}>
          <div className="card-glass animate-fadeUp" style={{ padding:"28px 32px", maxWidth:480, width:"100%" }}
            onClick={e => e.stopPropagation()}>
            <h3 className="font-serif" style={{ fontSize:20, fontWeight:600, color:"var(--navy)", marginBottom:6 }}>納品を提出する</h3>
            <p style={{ fontSize:12, color:"var(--muted)", marginBottom:18, lineHeight:1.7 }}>
              投稿URL・スクリーンショットを提出してください。発注者が確認後、承認または差し戻しを行います。
            </p>
            {}
            <div style={{ marginBottom:14 }}>
              <label className="form-label">投稿URL <span style={{ color:"#ef4444" }}>*</span></label>
              <input className="input-field" placeholder="https://www.instagram.com/p/xxxxx"
                value={delivery.url} onChange={e => setDelivery(d=>({...d,url:e.target.value}))} />
            </div>
            {}
            <div style={{ marginBottom:14 }}>
              <label className="form-label">スクリーンショット <span style={{ color:"#ef4444" }}>*</span></label>
              <div
                style={{
                  border:"2px dashed var(--border)", borderRadius:10, padding:"28px 20px",
                  textAlign:"center", cursor:"pointer", transition:"all .2s",
                  background: delivery.file ? "rgba(16,185,129,.04)" : "var(--cream)",
                  borderColor: delivery.file ? "#10b981" : "var(--border)",
                }}
                onClick={async () => {
                  if (!isMock) {
                    const file = await selectFile('image/png,image/jpeg');
                    if (file) setDelivery(d => ({...d, file: file.name, fileObj: file}));
                  } else {
                    setDelivery(d => ({...d, file:"mock_screenshot.jpg"}));
                  }
                }}
              >
                {delivery.file ? (
                  <div>
                    <div style={{ fontSize:28, marginBottom:6 }}>📸</div>
                    <div style={{ fontSize:13, fontWeight:600, color:"#10b981" }}>{delivery.file}</div>
                    <div style={{ fontSize:11, color:"var(--muted)", marginTop:3 }}>クリックで変更</div>
                  </div>
                ) : (
                  <div>
                    <div style={{ fontSize:28, marginBottom:6 }}>☁️</div>
                    <div style={{ fontSize:13, fontWeight:600, color:"var(--navy)" }}>クリックしてアップロード</div>
                    <div style={{ fontSize:11, color:"var(--muted)", marginTop:3 }}>PNG / JPG（最大10MB）</div>
                  </div>
                )}
              </div>
            </div>
            {}
            <div style={{ marginBottom:18 }}>
              <label className="form-label">納品コメント（任意）</label>
              <textarea className="input-field" rows={3}
                placeholder="投稿について補足・工夫した点などを記載してください"
                value={delivery.note} onChange={e => setDelivery(d=>({...d,note:e.target.value}))}
                style={{ resize:"vertical" }} />
            </div>
            <div style={{ display:"flex", gap:10, justifyContent:"flex-end" }}>
              <button className="btn-ghost" style={{ padding:"9px 18px", borderRadius:7, fontSize:12 }}
                onClick={() => setShowDeliveryModal(false)}>キャンセル</button>
              <button className="btn-gold" style={{ padding:"9px 22px", borderRadius:7, fontSize:13 }}
                onClick={async () => {
                  if (!delivery.url) { showToast("⚠️ 投稿URLを入力してください"); return; }
                  if (!delivery.file) { showToast("⚠️ スクリーンショットを添付してください"); return; }
                  if (!isMock) {
                    let screenshotUrl = null;
                    if (delivery.fileObj) {
                      const { url } = await uploadDeliverable(dealId, delivery.fileObj);
                      screenshotUrl = url;
                    }
                    await supabase.from("deliverables").insert({ deal_id: dealId, url: delivery.url, screenshot_url: screenshotUrl, note: delivery.note, status: "submitted" });
                    await supabase.from("deals").update({ status: "delivered" }).eq("id", dealId);
                  }
                  setShowDeliveryModal(false);
                  setSubmitted(true);
                  showToast("📦 納品を提出しました！発注者の確認をお待ちください。");
                }}>
                納品を提出する
              </button>
            </div>
          </div>
        </div>
      )}
      <div style={{ padding:"0", height:"calc(100vh - 60px)", display:"flex", flexDirection:"column" }}>
        {}
        <div className="tab-row" style={{ padding:"13px 24px", background:"#fff", flexShrink:0 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
            <div style={{ display:"flex", alignItems:"center", gap:10 }}>
              <span style={{ fontSize:12, color:"var(--muted)", cursor:"pointer" }} onClick={() => navigate("seller-deals")}>← 取引管理</span>
              <span style={{ color:"var(--border)" }}>|</span>
              <span style={{ fontSize:13, fontWeight:700, color:"var(--navy)" }}>取引 #{deal.id} — {deal.campaign}</span>
              <span className="badge-status" style={{ background:deal.statusColor+"18", color:deal.statusColor, border:`1px solid ${deal.statusColor}40` }}>{deal.status}</span>
            </div>
            {}
            <div style={{ display:"flex", alignItems:"center" }}>
              {STATUS_STEPS.map((s, i) => (
                <div key={i} style={{ display:"flex", alignItems:"center" }}>
                  <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2 }}>
                    <div style={{ width:26, height:26, borderRadius:"50%",
                      background:s.done?"var(--navy)":s.active?"var(--gold)":"#e5e7eb",
                      display:"flex", alignItems:"center", justifyContent:"center",
                      fontSize:10, fontWeight:700, color:s.done||s.active?"#fff":"#9ca3af",
                      border:s.active?"2px solid var(--gold)":"none", transition:"all .3s"
                    }}>{s.done?"✓":i+1}</div>
                    <span style={{ fontSize:9, whiteSpace:"nowrap", color:s.done?"var(--navy)":s.active?"var(--gold)":"#9ca3af", fontWeight:s.active?700:400 }}>{s.key}</span>
                  </div>
                  {i<STATUS_STEPS.length-1 && <div style={{ width:28, height:2, background:STATUS_STEPS[i+1].done||STATUS_STEPS[i+1].active?"var(--navy)":"#e5e7eb", marginBottom:13, transition:"all .3s" }} />}
                </div>
              ))}
            </div>
          </div>
        </div>
        {}
        <div style={{ display:"flex", flex:1, overflow:"hidden" }}>
          {}
          <div style={{ width:252, borderRight:"1px solid var(--border)", background:"#fff", display:"flex", flexDirection:"column", flexShrink:0 }}>
            <div className="tab-row" style={{ padding:"14px 16px" }}>
              <div style={{ fontSize:10, color:"var(--muted)", letterSpacing:".1em", fontWeight:600, marginBottom:8 }}>発注者情報</div>
              <div style={{ display:"flex", gap:10, alignItems:"center", marginBottom:8 }}>
                <div style={{ width:36, height:36, borderRadius:8, background:"linear-gradient(135deg,var(--navy),var(--navy-light))", display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:700, color:"#fff", flexShrink:0 }}>山</div>
                <div>
                  <div style={{ fontWeight:700, fontSize:13, color:"var(--navy)" }}>山田 太郎</div>
                  <div style={{ fontSize:11, color:"var(--muted)" }}>{deal.buyer}</div>
                </div>
              </div>
              <div style={{ fontSize:11, color:"var(--muted)", lineHeight:1.8 }}><div>📋 Admin</div><div>取引実績 12件</div></div>
            </div>
            <div className="tab-row" style={{ padding:"14px 16px" }}>
              <div style={{ fontSize:10, color:"var(--muted)", letterSpacing:".1em", fontWeight:600, marginBottom:8 }}>案件情報</div>
              <div style={{ fontSize:12, color:"var(--text)", lineHeight:1.8 }}>
                <div style={{ fontWeight:600, marginBottom:3 }}>{deal.campaign}</div>
                <div><PlatformBadge platform={deal.platform} /></div>
                <div style={{ marginTop:5 }}>💴 ¥{deal.amount.toLocaleString()}（税込）</div>
                <div>🏷 期限：{deal.deadline}</div>
              </div>
            </div>
            {}
            <div style={{ padding:"6px 0" }}>
              {[{k:"chat",label:"💬 チャット"},{k:"delivery",label:"📦 納品・差戻し"}].map(t => (
                <div key={t.k} style={{ padding:"10px 16px", fontSize:13, cursor:"pointer", fontWeight:500, background:activeTab===t.k?"rgba(13,27,75,.06)":"transparent", color:activeTab===t.k?"var(--navy)":"var(--muted)", borderLeft:activeTab===t.k?"3px solid var(--gold)":"3px solid transparent", transition:"all .2s" }}
                  onClick={() => setActiveTab(t.k)}>{t.label}</div>
              ))}
            </div>
            {}
            {activeTab==="delivery" && (
              <div style={{ padding:"14px 16px", marginTop:"auto", borderTop:"1px solid var(--border)" }}>
                {submitted ? (
                  <div style={{ textAlign:"center", padding:"8px 0" }}>
                    <div style={{ fontSize:11, color:"#10b981", fontWeight:600, marginBottom:4 }}>✅ 納品済み</div>
                    <div style={{ fontSize:10, color:"var(--muted)" }}>発注者の確認をお待ちください</div>
                  </div>
                ) : (
                  <button className="btn-gold" style={{ width:"100%", padding:"10px", borderRadius:8, fontSize:12 }}
                    onClick={() => setShowDeliveryModal(true)}>
                    📦 納品を提出する
                  </button>
                )}
                {deal.status!=="完了" && submitted && (
                  <button className="btn-ghost" style={{ width:"100%", padding:"9px", borderRadius:7, fontSize:11, marginTop:8 }}
                    onClick={() => navigate("seller-report-"+deal.id)}>
                    📊 レポートを提出する
                  </button>
                )}
              </div>
            )}
          </div>
          {}
          {activeTab==="chat" ? (
            <div style={{ flex:1, display:"flex", flexDirection:"column", background:"#f5f3ee" }}>
              <div style={{ padding:"7px 16px", background:"rgba(201,168,76,.07)", borderBottom:"1px solid rgba(201,168,76,.18)", fontSize:11, color:"#92711a", display:"flex", alignItems:"center", gap:5, flexShrink:0 }}>
                🛡 <strong>Anti-Jump保護が有効です。</strong>外部連絡先は自動マスクされます。
              </div>
              <div style={{ flex:1, overflowY:"auto", padding:"18px 22px", display:"flex", flexDirection:"column", gap:13 }}>
                {messages.map(msg => (
                  <div key={msg.id} style={{ display:"flex", flexDirection:"column", alignItems:msg.role==="seller"?"flex-end":"flex-start" }}>
                    <div style={{ fontSize:10, color:"var(--muted)", marginBottom:3, paddingLeft:msg.role==="buyer"?38:0, paddingRight:msg.role==="seller"?4:0 }}>
                      {msg.role==="seller" ? "nanase（あなた）" : "山田 太郎（発注者）"} · {msg.time}
                    </div>
                    <div style={{ display:"flex", alignItems:"flex-end", gap:7, flexDirection:msg.role==="seller"?"row-reverse":"row" }}>
                      {msg.role==="buyer" && <div style={{ width:26, height:26, borderRadius:"50%", background:"linear-gradient(135deg,var(--navy),var(--navy-light))", display:"flex", alignItems:"center", justifyContent:"center", fontSize:10, fontWeight:700, color:"#fff", flexShrink:0 }}>山</div>}
                      <div style={{ maxWidth:"72%" }}>
                        {msg.masked ? (
                          <div style={{ borderRadius:msg.role==="seller"?"14px 14px 4px 14px":"14px 14px 14px 4px", padding:"10px 14px", fontSize:13, lineHeight:1.7, background:"#fff", border:"1.5px solid #f59e0b" }}>
                            <span>{msg.maskedText}</span>
                            <span style={{ color:"#f59e0b", fontWeight:700 }}>***@gmail.com</span>
                            <span>）へ…</span>
                            <div style={{ marginTop:5, fontSize:10, color:"#f59e0b" }}>🛡 外部連絡先が検知されました（相手にはマスクされています）</div>
                          </div>
                        ) : (
                          <div style={{ borderRadius:msg.role==="seller"?"14px 14px 4px 14px":"14px 14px 14px 4px", padding:"10px 14px", fontSize:13, lineHeight:1.7, background:msg.role==="seller"?"var(--navy)":"#fff", color:msg.role==="seller"?"#fff":"var(--text)", boxShadow:"0 1px 4px rgba(0,0,0,.06)" }}>
                            {msg.text}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ padding:"12px 18px", background:"#fff", borderTop:"1px solid var(--border)", flexShrink:0 }}>
                <div style={{ display:"flex", gap:9, alignItems:"flex-end" }}>
                  <textarea className="input-field" rows={2} placeholder="メッセージを入力…（Enterで送信）"
                    value={input} onChange={e=>setInput(e.target.value)}
                    onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendMessage();}}}
                    style={{ resize:"none", flex:1 }} />
                  <button className="btn-navy" style={{ padding:"10px 18px", borderRadius:7, fontSize:13, flexShrink:0 }} onClick={sendMessage}>送信</button>
                </div>
              </div>
            </div>
          ) : (
            <div style={{ flex:1, overflowY:"auto", padding:"22px 26px", background:"#f5f3ee" }}>
              {}
              {deal.returnHistory.length>0 && (
                <div style={{ background:"#fff7ed", border:"1px solid #fb923c40", borderRadius:10, padding:"14px 16px", marginBottom:16 }}>
                  <div style={{ fontSize:13, fontWeight:700, color:"#9a3412", marginBottom:8, display:"flex", alignItems:"center", gap:8 }}>
                    ⚠️ 差戻し履歴
                    <span style={{ background:"#ea580c", color:"#fff", fontSize:10, padding:"2px 9px", borderRadius:20, fontWeight:700 }}>{deal.returnCount}/3回</span>
                  </div>
                  {deal.returnHistory.map((r,i) => (
                    <div key={i} style={{ fontSize:12, color:"#7c2d12", lineHeight:1.75, padding:"8px 12px", background:"rgba(255,255,255,.6)", borderRadius:7, marginBottom:6 }}>
                      <div style={{ fontWeight:600, marginBottom:2 }}>{r.date}</div>
                      {r.reason}
                    </div>
                  ))}
                </div>
              )}
              {}
              {submitted ? (
                <div className="card-glass" style={{ padding:"24px" }}>
                  <h3 style={{ fontSize:14, fontWeight:700, color:"var(--navy)", marginBottom:16 }}>
                    📦 提出済みの納品物
                    <span style={{ fontSize:11, color:"var(--muted)", fontWeight:400, marginLeft:8 }}>2026-03-05 14:22</span>
                  </h3>
                  <div style={{ marginBottom:14 }}>
                    <label className="form-label">投稿URL</label>
                    <div style={{ background:"var(--cream)", borderRadius:7, padding:"9px 14px", fontSize:13, color:"var(--navy)", display:"flex", justifyContent:"space-between", alignItems:"center", border:"1px solid var(--border)" }}>
                      <span>https://www.instagram.com/p/sample_post_12345/</span>
                      <button style={{ padding:"4px 10px", borderRadius:5, background:"var(--navy)", color:"#fff", border:"none", fontSize:11, cursor:"pointer", flexShrink:0, fontFamily:"'Noto Sans JP',sans-serif" }}>開く</button>
                    </div>
                  </div>
                  <div style={{ marginBottom:14 }}>
                    <label className="form-label">スクリーンショット</label>
                    <div style={{ background:"linear-gradient(135deg,var(--navy-dark),var(--navy))", borderRadius:10, height:140, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:6 }}>
                      <div style={{ fontSize:32 }}>📸</div>
                      <div style={{ fontSize:12, color:"rgba(255,255,255,.6)" }}>spring_skincare_post.jpg</div>
                    </div>
                  </div>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 0", borderTop:"1px solid var(--border)" }}>
                    <span style={{ fontSize:12, color:"var(--muted)" }}>発注者が確認中です。承認されると報酬が確定します。</span>
                    <button className="btn-ghost" style={{ padding:"7px 14px", borderRadius:6, fontSize:11 }}
                      onClick={() => navigate("seller-report-"+deal.id)}>
                      📊 レポートを提出する →
                    </button>
                  </div>
                </div>
              ) : (
                <div style={{ textAlign:"center", padding:"52px 20px" }}>
                  <div style={{ fontSize:44, marginBottom:14 }}>📦</div>
                  <h3 className="font-serif" style={{ fontSize:20, fontWeight:600, color:"var(--navy)", marginBottom:8 }}>まだ納品されていません</h3>
                  <p style={{ fontSize:13, color:"var(--muted)", marginBottom:22, lineHeight:1.7 }}>投稿が完成したら、URLとスクリーンショットを提出してください。</p>
                  <button className="btn-gold" style={{ padding:"12px 28px", borderRadius:8, fontSize:14 }}
                    onClick={() => setShowDeliveryModal(true)}>
                    📦 納品を提出する
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </SellerShell>
  );
};
function SellerReportPage({ navigate, dealId }) {
  const isMock = !isSupabaseConfigured();
  const deal = SELLER_DEALS_DATA.find(d => d.id===dealId) || SELLER_DEALS_DATA[0];
  const [form, setForm] = useState({ platform:"Instagram", postDate:"", impressions:"", reach:"", engagement:"", followerDiff:"", note:"", file:null });
  const [submitted, setSubmitted] = useState(false);
  const [toast, setToast] = useState("");
  const showToast = msg => { setToast(msg); setTimeout(()=>setToast(""),2500); };
  const set = (k,v) => setForm(f=>({...f,[k]:v}));
  function MetricInput({label, icon, key:k, hint}) { return (
    <div>
      <label className="form-label">{icon} {label}</label>
      <input className="input-field" type="number" placeholder="0" value={form[k]} onChange={e=>set(k,e.target.value)} />
      {hint && <div style={{ fontSize:10, color:"var(--muted)", marginTop:3 }}>{hint}</div>}
    </div>
  ); }
  if (submitted) return (
    <SellerShell navigate={navigate} activePage="seller-reports">
      <div style={{ display:"flex", alignItems:"center", justifyContent:"center", minHeight:"60vh" }}>
        <div className="card-glass animate-fadeUp" style={{ padding:"44px 48px", textAlign:"center", maxWidth:420 }}>
          <div style={{ fontSize:52, marginBottom:16 }}>📊</div>
          <h2 className="font-serif" style={{ fontSize:24, fontWeight:600, color:"var(--navy)", marginBottom:8 }}>レポートを提出しました</h2>
          <p style={{ color:"var(--muted)", fontSize:13, lineHeight:1.75, marginBottom:26 }}>運営が確認後、発注者へ共有されます。<br />ご協力ありがとうございました。</p>
          <div style={{ display:"flex", gap:10, justifyContent:"center" }}>
            <button className="btn-outline" style={{ padding:"10px 20px", borderRadius:7, fontSize:12 }} onClick={() => navigate("seller-deal-"+dealId)}>取引詳細へ</button>
            <button className="btn-gold" style={{ padding:"10px 20px", borderRadius:7, fontSize:12 }} onClick={() => navigate("seller-dashboard")}>ダッシュボード</button>
          </div>
        </div>
      </div>
    </SellerShell>
  );
  return (
    <SellerShell navigate={navigate} activePage="seller-reports">
      {toast && <Toast msg={toast} />}
      <div className="page-inner" style={{ padding:"24px 30px", maxWidth:760 }}>
        <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:18, fontSize:12, color:"var(--muted)" }}>
          <span style={{ cursor:"pointer" }} onClick={() => navigate("seller-deal-"+dealId)}>← 取引詳細</span>
          <span>›</span><span style={{ color:"var(--navy)", fontWeight:600 }}>レポート提出</span>
        </div>
        <h1 className="font-serif" style={{ fontSize:25, fontWeight:600, color:"var(--navy)", marginBottom:4 }}>レポートを提出する</h1>
        <p style={{ color:"var(--muted)", fontSize:12, marginBottom:22 }}>取引：{deal.campaign}</p>
        {}
        <div style={{ display:"flex", gap:8, alignItems:"center", padding:"10px 16px", background:"rgba(201,168,76,.06)", borderRadius:10, border:"1px solid rgba(201,168,76,.2)", marginBottom:22, flexWrap:"wrap" }}>
          <PlatformBadge platform={deal.platform} />
          <span style={{ fontSize:12, fontWeight:600, color:"var(--navy)" }}>{deal.campaign}</span>
          <span style={{ fontSize:11, color:"var(--muted)", marginLeft:"auto" }}>期限：{deal.deadline}</span>
        </div>
        {}
        <div className="card-glass" style={{ padding:"22px 26px", marginBottom:14 }}>
          <h3 style={{ fontSize:13, fontWeight:700, color:"var(--navy)", marginBottom:14 }}>基本情報</h3>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            <div>
              <label className="form-label">対象媒体</label>
              <select className="input-field" value={form.platform} onChange={e=>set("platform",e.target.value)}>
                {["Instagram","TikTok","YouTube","X"].map(p=><option key={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className="form-label">実際の投稿日</label>
              <input className="input-field" type="date" value={form.postDate} onChange={e=>set("postDate",e.target.value)} />
            </div>
          </div>
        </div>
        {}
        <div className="card-glass" style={{ padding:"22px 26px", marginBottom:14 }}>
          <h3 style={{ fontSize:13, fontWeight:700, color:"var(--navy)", marginBottom:14 }}>効果数値（インサイトより）</h3>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
            {[
              { label:"インプレッション数", icon:"👁", k:"impressions", hint:"投稿が表示された合計回数" },
              { label:"リーチ数",           icon:"📡", k:"reach",       hint:"投稿を見たユニークアカウント数" },
              { label:"エンゲージメント数", icon:"❤️", k:"engagement",  hint:"いいね・コメント・保存・シェアの合計" },
              { label:"フォロワー増減",     icon:"👥", k:"followerDiff",hint:"投稿前後のフォロワー差（±）" },
            ].map(m => <MetricInput key={m.k} label={m.label} icon={m.icon} key2={m.k} k={m.k} hint={m.hint} />)}
          </div>
        </div>
        {}
        <div className="card-glass" style={{ padding:"22px 26px", marginBottom:14 }}>
          <h3 style={{ fontSize:13, fontWeight:700, color:"var(--navy)", marginBottom:14 }}>インサイト画面のスクリーンショット</h3>
          <div
            style={{
              border:"2px dashed var(--border)", borderRadius:12, padding:"36px 20px",
              textAlign:"center", cursor:"pointer", transition:"all .25s",
              background:form.file?"rgba(16,185,129,.03)":"var(--cream)",
              borderColor:form.file?"#10b981":"var(--border)",
            }}
            onClick={async () => {
              if (!isMock) {
                const file = await selectFile('image/png,image/jpeg');
                if (file) { set("file", file.name); set("fileObj", file); }
              } else {
                set("file","insight_screenshot.jpg");
              }
            }}
            onDragOver={e => {e.preventDefault(); e.currentTarget.style.borderColor="#c9a84c"; e.currentTarget.style.background="rgba(201,168,76,.05)";}}
            onDragLeave={e => {e.currentTarget.style.borderColor=form.file?"#10b981":"var(--border)"; e.currentTarget.style.background=form.file?"rgba(16,185,129,.03)":"var(--cream)";}}
          >
            {form.file ? (
              <div>
                <div style={{ fontSize:40, marginBottom:8 }}>📊</div>
                <div style={{ fontSize:13, fontWeight:600, color:"#10b981", marginBottom:3 }}>{form.file}</div>
                <div style={{ fontSize:11, color:"var(--muted)" }}>クリックまたはドラッグで変更</div>
              </div>
            ) : (
              <div>
                <div style={{ fontSize:40, marginBottom:8 }}>☁️</div>
                <div style={{ fontSize:14, fontWeight:600, color:"var(--navy)", marginBottom:4 }}>ドラッグ＆ドロップ またはクリックしてアップロード</div>
                <div style={{ fontSize:11, color:"var(--muted)" }}>PNG / JPG（最大10MB）インサイト画面のスクリーンショット</div>
              </div>
            )}
          </div>
        </div>
        {}
        <div className="card-glass" style={{ padding:"22px 26px", marginBottom:22 }}>
          <h3 style={{ fontSize:13, fontWeight:700, color:"var(--navy)", marginBottom:12 }}>コメント・補足</h3>
          <textarea className="input-field" rows={4}
            placeholder="投稿の反響・特に好評だったコメント・次回への改善提案など自由に記載してください"
            value={form.note} onChange={e=>set("note",e.target.value)} style={{ resize:"vertical" }} />
        </div>
        <div style={{ display:"flex", gap:10, justifyContent:"flex-end", alignItems:"center", paddingBottom:36 }}>
          <span style={{ fontSize:12, color:"var(--gold)", cursor:"pointer", marginRight:"auto" }}
            onClick={() => { showToast("下書き保存しました（モック）"); }}>後で提出する</span>
          <button className="btn-ghost" style={{ padding:"11px 22px", borderRadius:8, fontSize:13 }} onClick={() => navigate("seller-deal-"+dealId)}>キャンセル</button>
          <button className="btn-gold" style={{ padding:"12px 28px", borderRadius:8, fontSize:14 }}
            onClick={async () => {
              if(!form.file){showToast("⚠️ インサイト画面のスクリーンショットを添付してください");return;}
              if (!isMock) {
                let screenshotUrl = null;
                if (form.fileObj) {
                  const { url } = await uploadReportScreenshot(dealId, form.fileObj);
                  screenshotUrl = url;
                }
                await supabase.from("reports").insert({
                  deal_id: dealId, platform: form.platform, posted_at: form.postDate || null,
                  impressions: parseInt(form.impressions)||0, reach: parseInt(form.reach)||0,
                  engagement: parseInt(form.engagement)||0, follower_diff: parseInt(form.followerDiff)||0,
                  note: form.note, status: "submitted", screenshot_url: screenshotUrl,
                });
              }
              setSubmitted(true);
            }}>
            📊 レポートを提出する
          </button>
        </div>
      </div>
    </SellerShell>
  );
};
function SellerReviewsPage({ navigate }) {
  const isMock = !isSupabaseConfigured();
  const [reviews, setReviews] = useState(SELLER_REVIEWS_DATA);
  const [appealModal, setAppealModal] = useState(null);
  const [appealText, setAppealText] = useState("");
  const [toast, setToast] = useState("");
  const showToast = msg => { setToast(msg); setTimeout(()=>setToast(""),2500); };
  useEffect(() => {
    if (isMock) return;
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const { data } = await supabase.from("reviews").select("*").eq("reviewee_id", user.id).order("created_at", { ascending: false });
      if (data && data.length > 0) {
        setReviews(data.map(r => ({
          id: r.id, rating: r.rating, comment: r.comment || "",
          date: new Date(r.created_at).toLocaleDateString("ja-JP"),
          campaignType: r.platform || "Instagram PR",
          canAppeal: true,
        })));
      }
    })();
  }, []);
  const avgRating = (reviews.reduce((a,r)=>a+r.rating,0)/reviews.length).toFixed(1);
  const dist = [5,4,3,2,1].map(star => ({ star, count:reviews.filter(r=>r.rating===star).length }));
  return (
    <SellerShell navigate={navigate} activePage="seller-profile">
      {toast && <Toast msg={toast} />}
      {}
      {appealModal && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.45)", zIndex:300, display:"flex", alignItems:"center", justifyContent:"center" }} onClick={()=>setAppealModal(null)}>
          <div className="card-glass animate-fadeUp" style={{ padding:"28px 32px", maxWidth:420, width:"100%" }} onClick={e=>e.stopPropagation()}>
            <h3 className="font-serif" style={{ fontSize:19, fontWeight:600, color:"var(--navy)", marginBottom:8 }}>レビューに異議を申し立てる</h3>
            <p style={{ fontSize:12, color:"var(--muted)", lineHeight:1.7, marginBottom:14 }}>
              運営チームに異議内容を送付します。確認後、3〜5営業日以内に回答いたします。
            </p>
            <div style={{ background:"var(--cream)", borderRadius:8, padding:"10px 14px", marginBottom:14, fontSize:12, color:"var(--navy)", fontStyle:"italic" }}>
              「{((reviews.find(r=>r.id===appealModal)) || {comment:""}).comment}」
            </div>
            <textarea className="input-field" rows={4}
              placeholder="異議の理由・事実関係を具体的に記載してください"
              value={appealText} onChange={e=>setAppealText(e.target.value)} style={{ resize:"vertical", marginBottom:14 }} />
            <div style={{ display:"flex", gap:9, justifyContent:"flex-end" }}>
              <button className="btn-ghost" style={{ padding:"8px 18px", borderRadius:7, fontSize:12 }} onClick={()=>setAppealModal(null)}>キャンセル</button>
              <button className="btn-navy" style={{ padding:"8px 18px", borderRadius:7, fontSize:12 }}
                onClick={async ()=>{
                  if(!appealText.trim()){showToast("⚠️ 異議内容を記入してください");return;}
                  if (!isMock) {
                    const { data: { user } } = await supabase.auth.getUser();
                    if (user) await supabase.from("notifications").insert({ user_id: user.id, type: "review_appeal", title: "レビュー異議申し立て", body: appealText, read: false });
                  }
                  setAppealModal(null);setAppealText("");showToast("📩 運営チームへ異議申し立てを送付しました。");
                }}>
                運営へ送付する
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="page-inner" style={{ padding:"24px 30px", maxWidth:860 }}>
        <h1 className="font-serif" style={{ fontSize:25, fontWeight:600, color:"var(--navy)", marginBottom:22 }}>レビュー一覧</h1>
        {}
        <div className="card-glass animate-fadeUp" style={{ padding:"24px 28px", marginBottom:20, display:"flex", gap:24, alignItems:"center", flexWrap:"wrap" }}>
          <div style={{ textAlign:"center", minWidth:100 }}>
            <div className="num-display" style={{ fontSize:56, fontWeight:700, color:"var(--navy)", lineHeight:1 }}>{avgRating}</div>
            <StarRating value={Number(avgRating)} size={18} />
            <div style={{ fontSize:11, color:"var(--muted)", marginTop:4 }}>{reviews.length}件のレビュー</div>
          </div>
          <div style={{ width:1, height:80, background:"var(--border)", flexShrink:0 }} />
          <div style={{ flex:1, minWidth:180 }}>
            {dist.map(({star,count}) => {
              const pct = reviews.length ? (count/reviews.length)*100 : 0;
              return (
                <div key={star} style={{ display:"flex", alignItems:"center", gap:8, marginBottom:4 }}>
                  <span style={{ fontSize:11, color:"var(--muted)", width:12 }}>{star}</span>
                  <span style={{ color:"#f0b429", fontSize:11 }}>★</span>
                  <div style={{ flex:1, height:6, background:"#f0ece0", borderRadius:3 }}>
                    <div style={{ width:pct+"%", height:"100%", background:"#f0b429", borderRadius:3, transition:"width .5s" }} />
                  </div>
                  <span style={{ fontSize:11, color:"var(--muted)", width:14 }}>{count}</span>
                </div>
              );
            })}
          </div>
          <div style={{ minWidth:140 }}>
            <div style={{ fontSize:11, color:"var(--muted)", marginBottom:8 }}>取引別内訳</div>
            {["Instagram PR","TikTok 動画","YouTube 動画"].map(t => (
              <div key={t} style={{ fontSize:11, color:"var(--muted)", lineHeight:1.8 }}>
                {t}：{reviews.filter(r=>r.campaignType.includes(t.split(" ")[0])).length}件
              </div>
            ))}
          </div>
        </div>
        {}
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {reviews.map(rev => (
            <div key={rev.id} className="card-glass" style={{ padding:"18px 22px" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:10 }}>
                <div style={{ display:"flex", gap:10, alignItems:"center" }}>
                  <div style={{ width:36, height:36, borderRadius:"50%", background:"linear-gradient(135deg,var(--navy),var(--navy-light))", display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:700, color:"#fff" }}>匿</div>
                  <div>
                    <div style={{ fontSize:12, fontWeight:600, color:"var(--muted)" }}>匿名ユーザー</div>
                    <div style={{ display:"flex", gap:6, alignItems:"center", marginTop:2 }}>
                      <StarRating value={rev.rating} size={13} />
                      <span style={{ fontSize:11, fontWeight:600, color:"var(--navy)" }}>{rev.rating}.0</span>
                      <span style={{ fontSize:10, color:"var(--muted)" }}>· {rev.campaignType}</span>
                    </div>
                  </div>
                </div>
                <div style={{ display:"flex", flex:"column", gap:6, alignItems:"flex-end" }}>
                  <span style={{ fontSize:11, color:"var(--muted)" }}>{rev.date}</span>
                  {rev.canAppeal && (
                    <button style={{ marginTop:6, padding:"5px 12px", borderRadius:6, fontSize:11, cursor:"pointer", background:"transparent", border:"1px solid var(--border)", color:"var(--muted)", fontFamily:"'Noto Sans JP',sans-serif", transition:"all .2s" }}
                      onClick={() => setAppealModal(rev.id)}
                      onMouseOver={e=>{e.currentTarget.style.borderColor="#dc2626";e.currentTarget.style.color="#dc2626";}}
                      onMouseOut={e=>{e.currentTarget.style.borderColor="var(--border)";e.currentTarget.style.color="var(--muted)";}}>
                      ⚑ 異議を申し立てる
                    </button>
                  )}
                </div>
              </div>
              <p style={{ fontSize:13, color:"var(--text)", lineHeight:1.75 }}>{rev.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </SellerShell>
  );
};
function SellerPayoutPage({ navigate }) {
  const isMock = !isSupabaseConfigured();
  const [kycDone, setKycDone] = useState(false);
  const [stripeDone, setStripeDone] = useState(false);
  const [showPayoutModal, setShowPayoutModal] = useState(false);
  const [toast, setToast] = useState("");
  const showToast = msg => { setToast(msg); setTimeout(()=>setToast(""),2500); };
  const [balance, setBalance] = useState(120000);
  const [payoutHistory, setPayoutHistory] = useState(PAYOUT_HISTORY);
  useEffect(() => {
    if (isMock) return;
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      // Load profile for KYC/Stripe status
      const { data: profile } = await supabase.from("profiles").select("kyc_status, stripe_connected").eq("id", user.id).single();
      if (profile) {
        setKycDone(profile.kyc_status === "approved");
        setStripeDone(profile.stripe_connected === true);
      }
      // Load payout history
      const { data: payouts } = await supabase.from("payouts").select("*").eq("seller_id", user.id).order("created_at", { ascending: false });
      if (payouts && payouts.length > 0) {
        setPayoutHistory(payouts.map(p => ({
          id: p.id, date: new Date(p.created_at).toLocaleDateString("ja-JP"),
          amount: p.amount, bankLast4: p.bank_last4 || "4829",
          status: p.status === "completed" ? "振込完了" : p.status === "pending" ? "処理中" : p.status,
          statusColor: p.status === "completed" ? "#10b981" : "#f59e0b",
        })));
      }
      // Calculate balance from completed deals
      const { data: deals } = await supabase.from("deals").select("amount").eq("seller_id", user.id).eq("status", "completed");
      if (deals) {
        const totalEarned = deals.reduce((sum, d) => sum + (d.amount || 0), 0);
        const totalPaid = (payouts || []).filter(p => p.status === "completed").reduce((sum, p) => sum + (p.amount || 0), 0);
        setBalance(totalEarned - totalPaid);
      }
    })();
  }, []);
  return (
    <SellerShell navigate={navigate} activePage="seller-payout">
      {toast && <Toast msg={toast} />}
      {}
      {showPayoutModal && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.45)", zIndex:300, display:"flex", alignItems:"center", justifyContent:"center" }} onClick={()=>setShowPayoutModal(false)}>
          <div className="card-glass animate-fadeUp" style={{ padding:"28px 32px", maxWidth:380, width:"100%" }} onClick={e=>e.stopPropagation()}>
            <h3 className="font-serif" style={{ fontSize:19, fontWeight:600, color:"var(--navy)", marginBottom:8 }}>出金を申請する</h3>
            <p style={{ fontSize:12, color:"var(--muted)", marginBottom:18, lineHeight:1.7 }}>
              未出金残高の全額（または一部）を指定の口座へ振り込みます。
            </p>
            <div style={{ background:"var(--cream)", borderRadius:10, padding:"16px", marginBottom:16, textAlign:"center" }}>
              <div style={{ fontSize:10, color:"var(--muted)", marginBottom:4 }}>出金可能残高</div>
              <div className="num-display" style={{ fontSize:34, fontWeight:700, color:"var(--navy)" }}>¥{balance.toLocaleString()}</div>
            </div>
            <div style={{ marginBottom:14 }}>
              <label className="form-label">出金額（円）</label>
              <div style={{ position:"relative" }}>
                <span style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", fontWeight:700, color:"var(--navy)" }}>¥</span>
                <input className="input-field" type="number" defaultValue={balance} style={{ paddingLeft:26 }} />
              </div>
            </div>
            <div style={{ background:"rgba(13,27,75,.04)", borderRadius:8, padding:"10px 14px", marginBottom:16, fontSize:11, color:"var(--muted)", lineHeight:1.7 }}>
              振込先：みずほ銀行 渋谷支店 普通 ****4829<br />
              振込予定：申請から3〜5営業日
            </div>
            <div style={{ display:"flex", gap:9, justifyContent:"flex-end" }}>
              <button className="btn-ghost" style={{ padding:"9px 18px", borderRadius:7, fontSize:12 }} onClick={()=>setShowPayoutModal(false)}>キャンセル</button>
              <button className="btn-gold" style={{ padding:"9px 22px", borderRadius:7, fontSize:13 }}
                onClick={async ()=>{
                  if (!isMock) {
                    const { data: { user } } = await supabase.auth.getUser();
                    if (user) await supabase.from("payouts").insert({ seller_id: user.id, amount: balance, status: "pending" });
                  }
                  setShowPayoutModal(false);showToast("💰 出金申請を受け付けました。3〜5営業日以内に振り込まれます。");
                }}>
                出金申請する
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="page-inner" style={{ padding:"24px 30px", maxWidth:860 }}>
        <h1 className="font-serif" style={{ fontSize:25, fontWeight:600, color:"var(--navy)", marginBottom:22 }}>出金設定</h1>
        {}
        <div className="card-glass animate-fadeUp" style={{ padding:"22px 26px", marginBottom:14, border: kycDone&&stripeDone ? "1.5px solid rgba(16,185,129,.3)" : "1.5px solid rgba(245,158,11,.3)" }}>
          <h3 style={{ fontSize:14, fontWeight:700, color:"var(--navy)", marginBottom:16 }}>本人確認（KYC）状態</h3>
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            {[
              { label:"メールアドレス確認", done:true,      desc:"登録済みのメールアドレスが確認されています" },
              { label:"本人確認書類",       done:kycDone,   desc:kycDone?"確認済み（運転免許証）":"運転免許証・パスポート等のアップロードが必要です" },
              { label:"Stripe Connect連携", done:stripeDone, desc:stripeDone?"連携済み（報酬受取可能）":"銀行口座への振込受取にはStripe Connect連携が必要です" },
            ].map((item,i) => (
              <div key={i} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 0", borderBottom:i<2?"1px solid var(--border)":"none" }}>
                <div style={{ display:"flex", gap:10, alignItems:"center" }}>
                  <div style={{ width:28, height:28, borderRadius:"50%", background:item.done?"rgba(16,185,129,.1)":"rgba(245,158,11,.1)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14 }}>
                    {item.done ? "✅" : "⚠️"}
                  </div>
                  <div>
                    <div style={{ fontSize:13, fontWeight:600, color:"var(--navy)" }}>{item.label}</div>
                    <div style={{ fontSize:11, color:"var(--muted)" }}>{item.desc}</div>
                  </div>
                </div>
                {!item.done && (
                  <button className="btn-navy" style={{ padding:"7px 14px", borderRadius:7, fontSize:11, flexShrink:0 }}
                    onClick={async () => {
                      if (i===1) {
                        if (!isMock) {
                          const file = await selectFile('image/png,image/jpeg,application/pdf');
                          if (!file) return;
                          const { data: { user } } = await supabase.auth.getUser();
                          if (user) {
                            await uploadKycDocument(user.id, file);
                            await supabase.from("profiles").update({ kyc_status: "pending" }).eq("id", user.id);
                          }
                        }
                        setKycDone(true); showToast("✅ 本人確認書類を提出しました");
                      }
                      if (i===2) { setStripeDone(true); showToast("✅ Stripe Connectと連携しました"); }
                    }}>
                    {i===1 ? "書類をアップロード" : "Stripeで連携する"}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
        {}
        <div className="card-glass animate-fadeUp delay-100" style={{ padding:"22px 26px", marginBottom:14 }}>
          <h3 style={{ fontSize:14, fontWeight:700, color:"var(--navy)", marginBottom:16 }}>残高・出金申請</h3>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12, marginBottom:18 }}>
            {[
              { label:"未出金残高", value:`¥${balance.toLocaleString()}`, color:"var(--navy)", sub:"出金申請可能" },
              { label:"今月の確定報酬", value:"¥215,000", color:"#10b981", sub:"2件が完了" },
              { label:"累計出金額", value:"¥1,040,000", color:"var(--muted)", sub:"4回の出金" },
            ].map((k,i) => (
              <div key={i} style={{ background:"var(--cream)", borderRadius:10, padding:"14px 16px" }}>
                <div style={{ fontSize:10, color:"var(--muted)", letterSpacing:".06em", textTransform:"uppercase", marginBottom:6 }}>{k.label}</div>
                <div className="num-display" style={{ fontSize:22, fontWeight:700, color:k.color, lineHeight:1 }}>{k.value}</div>
                <div style={{ fontSize:10, color:k.color==="var(--navy)"?"#10b981":k.color, marginTop:4, fontWeight:600 }}>{k.sub}</div>
              </div>
            ))}
          </div>
          <div style={{ display:"flex", gap:10, alignItems:"center" }}>
            <button
              className="btn-gold"
              style={{ padding:"11px 26px", borderRadius:8, fontSize:14, opacity:(!kycDone||!stripeDone)?0.5:1, cursor:(!kycDone||!stripeDone)?"not-allowed":"pointer" }}
              onClick={() => { if(!kycDone||!stripeDone){showToast("⚠️ KYC・Stripe Connect連携を完了してください");return;} setShowPayoutModal(true); }}>
              💰 出金申請する
            </button>
            {(!kycDone||!stripeDone) && <span style={{ fontSize:11, color:"#f59e0b" }}>⚠️ KYC完了後に申請できます</span>}
          </div>
        </div>
        {}
        <div className="card-glass animate-fadeUp delay-200" style={{ padding:"22px 26px" }}>
          <h3 style={{ fontSize:14, fontWeight:700, color:"var(--navy)", marginBottom:16 }}>出金履歴</h3>
          <div style={{ borderRadius:10, overflow:"auto", WebkitOverflowScrolling:"touch", border:"1px solid var(--border)" }}>
            <table style={{ width:"100%", minWidth:480, borderCollapse:"collapse", fontSize:13 }}>
              <thead>
                <tr style={{ background:"var(--cream)" }}>
                  {["振込日","金額","振込先","ステータス"].map(h => (
                    <th key={h} style={{ padding:"10px 14px", textAlign:"left", fontSize:11, color:"var(--muted)", fontWeight:600, letterSpacing:".06em", textTransform:"uppercase", borderBottom:"1px solid var(--border)" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {payoutHistory.map((p,i) => (
                  <tr key={p.id} style={{ borderBottom:i<payoutHistory.length-1?"1px solid var(--border)":"none", background:"#fff" }}>
                    <td style={{ padding:"12px 14px", color:"var(--text)" }}>{p.date}</td>
                    <td style={{ padding:"12px 14px" }}>
                      <span className="num-display" style={{ fontSize:15, fontWeight:700, color:"var(--navy)" }}>¥{p.amount.toLocaleString()}</span>
                    </td>
                    <td style={{ padding:"12px 14px", color:"var(--muted)", fontSize:12 }}>
                      みずほ銀行 ****{p.bankLast4}
                    </td>
                    <td style={{ padding:"12px 14px" }}>
                      <span className="badge-status" style={{ background:p.statusColor+"18", color:p.statusColor, border:`1px solid ${p.statusColor}40`, fontSize:11 }}>{p.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </SellerShell>
  );
};
function SellerReportsListPage({ navigate }) {
  const isMock = !isSupabaseConfigured();
  const MOCK_REPORTS = [
    { id:"RPT001", deal:"SD001", campaign:"春季スキンケアキャンペーン", platform:"Instagram", postedAt:"2026-03-05", imp:48200, reach:31600, likes:1840, comments:127, saves:392, clicks:0, status:"提出済", statusColor:"#10b981" },
    { id:"RPT002", deal:"SD002", campaign:"新商品コスメブラシPR", platform:"TikTok", postedAt:"2026-03-12", imp:112000, reach:89000, likes:5600, comments:340, saves:0, clicks:0, status:"未提出", statusColor:"#f59e0b" },
    { id:"RPT003", deal:"SD003", campaign:"プロテインMAXGAIN PR", platform:"YouTube", postedAt:"2026-02-20", imp:0, reach:0, likes:2100, comments:88, saves:0, clicks:1240, status:"提出済", statusColor:"#10b981" },
  ];
  const [REPORTS, setReports] = useState(MOCK_REPORTS);
  useEffect(() => {
    if (isMock) return;
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      // Load deals with their reports
      const { data: deals } = await supabase.from("deals").select("id, amount, status, projects(title, platform, deadline)").eq("seller_id", user.id);
      if (!deals) return;
      const { data: reports } = await supabase.from("reports").select("*").in("deal_id", deals.map(d => d.id));
      const reportMap = {};
      (reports || []).forEach(r => { reportMap[r.deal_id] = r; });
      setReports(deals.map(d => {
        const r = reportMap[d.id];
        return {
          id: r ? r.id : "no-report-"+d.id, deal: d.id, campaign: d.projects?.title || "",
          platform: d.projects?.platform || "", postedAt: r ? new Date(r.posted_at || r.created_at).toLocaleDateString("ja-JP") : "",
          imp: r?.impressions || 0, reach: r?.reach || 0, likes: r?.engagement || 0, comments: 0, saves: 0, clicks: 0,
          status: r ? "提出済" : "未提出", statusColor: r ? "#10b981" : "#f59e0b",
        };
      }));
    })();
  }, []);
  return (
    <SellerShell navigate={navigate} activePage="seller-reports">
      <div data-page className="page-inner" style={{ padding:"24px 28px", maxWidth:1000 }}>
        <div style={{ marginBottom:22 }}>
          <h1 className="font-serif" style={{ fontSize:25, fontWeight:600, color:"var(--navy)" }}>レポート</h1>
          <p style={{ color:"var(--muted)", fontSize:12, marginTop:2 }}>投稿後の成果指標を取引ごとに管理・提出します</p>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          {REPORTS.map(r => (
            <div key={r.id} className="card-glass card-hover" style={{ padding:"18px 22px" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:12 }}>
                <div style={{ flex:1 }}>
                  <div style={{ display:"flex", gap:7, alignItems:"center", marginBottom:8, flexWrap:"wrap" }}>
                    <PlatformBadge platform={r.platform} />
                    <span className="badge-status" style={{ background:r.statusColor+"18", color:r.statusColor, border:`1px solid ${r.statusColor}40` }}>{r.status}</span>
                    <span style={{ fontSize:10, color:"var(--muted)" }}>投稿日：{r.postedAt}</span>
                  </div>
                  <div style={{ fontSize:14, fontWeight:700, color:"var(--navy)", marginBottom:10 }}>{r.campaign}</div>
                  {r.status==="提出済" && (
                    <div style={{ display:"flex", gap:14, flexWrap:"wrap" }}>
                      {[["インプレッション",r.imp],["リーチ",r.reach],["いいね",r.likes],["コメント",r.comments],["保存",r.saves],["クリック",r.clicks]].filter(([,v])=>v>0).map(([label,val],i) => (
                        <div key={i} style={{ textAlign:"center" }}>
                          <div style={{ fontSize:15, fontWeight:700, color:"var(--navy)" }}>{val.toLocaleString()}</div>
                          <div style={{ fontSize:10, color:"var(--muted)" }}>{label}</div>
                        </div>
                      ))}
                    </div>
                  )}
                  {r.status==="未提出" && (
                    <div style={{ fontSize:12, color:"#f59e0b", background:"rgba(245,158,11,.08)", padding:"8px 12px", borderRadius:7, border:"1px solid rgba(245,158,11,.2)" }}>
                      ⏰ レポートがまだ提出されていません。取引完了後にご提出ください。
                    </div>
                  )}
                </div>
                <div style={{ display:"flex", gap:8, flexShrink:0 }}>
                  {r.status==="未提出" && <button className="btn-gold" style={{ padding:"8px 16px", borderRadius:7, fontSize:12 }} onClick={() => navigate("seller-report-"+r.deal)}>レポート提出</button>}
                  {r.status==="提出済" && <button className="btn-ghost" style={{ padding:"8px 14px", borderRadius:7, fontSize:12 }} onClick={() => navigate("seller-report-"+r.deal)}>詳細を見る</button>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SellerShell>
  );
};
function SellerSettingsPage({ navigate }) {
  const [tab, setTab] = useState("account");
  const [toast, setToast] = useState("");
  const [saving, setSaving] = useState(false);
  const isMock = !isSupabaseConfigured();
  const showToast = msg => { setToast(msg); setTimeout(() => setToast(""), 2500); };
  const [account, setAccount] = useState({
    name: "nanase",
    handle: "@nanaseven7_u_u",
    realName: "廣川奈々聖",
    email: "nanase@example.com",
    phone: "",
    bio: "わーすたのリーダー・廣川奈々聖です🩰 かわいいもの・カフェ・お洋服が好き。ファッション/グルメ/ライフスタイル系の案件歓迎です！",
    category: "エンタメ・芸能",
    prefecture: "東京都",
    gender: "女性",
    birthYear: "1999",
  });
  const setAF = (k, v) => setAccount(p => ({ ...p, [k]: v }));
  // Load seller profile from Supabase
  useEffect(() => {
    if (isMock) return;
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const { data } = await supabase.from("profiles").select("*").eq("id", user.id).single();
      if (data) {
        setAccount({ name: data.display_name||"", handle: data.handle||"", realName: "", email: data.email||"", phone: data.phone||"", bio: data.bio||"", category: (data.genres||[])[0]||"", prefecture: data.location||"", gender: data.gender==="male"?"男性":data.gender==="female"?"女性":"その他", birthYear: data.age ? String(new Date().getFullYear() - data.age) : "" });
      }
    })();
  }, []);
  const handleSaveAccount = async () => {
    if (isMock) { showToast("✅ アカウント情報を保存しました"); return; }
    setSaving(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      const genderMap = {"男性":"male","女性":"female","その他":"other"};
      const { error } = await supabase.from("profiles").update({
        display_name: account.name, handle: account.handle, bio: account.bio, phone: account.phone, location: account.prefecture,
        gender: genderMap[account.gender]||"undisclosed", age: account.birthYear ? new Date().getFullYear() - parseInt(account.birthYear) : null,
      }).eq("id", user.id);
      if (error) throw error;
      showToast("✅ アカウント情報を保存しました");
    } catch (e) { showToast("❌ 保存に失敗しました: " + e.message); }
    finally { setSaving(false); }
  };
  const [availability, setAvailability] = useState("対応可");
  const [availNote, setAvailNote] = useState("現在積極的にお仕事募集中です！");
  const [acceptScout, setAcceptScout] = useState(true);
  const [visibility, setVisibility] = useState({
    phone: "非公開",
    email: "取引先のみ",
    birthYear: "非公開",
    gender: "公開",
    prefecture: "公開",
    bio: "公開",
    realName: "取引先のみ",
  });
  const setVis = (k, v) => setVisibility(p => ({ ...p, [k]: v }));
  const [notifs, setNotifs] = useState({
    scoutNew:      true,
    dealMsg:       true,
    dealStatus:    true,
    appResult:     true,
    reviewNew:     true,
    payoutDone:    true,
    badgeUpdate:   false,
    systemInfo:    true,
    emailScout:    true,
    emailDeal:     true,
    emailPayout:   true,
    emailSystem:   false,
  });
  const setNF = (k, v) => setNotifs(p => ({ ...p, [k]: v }));
  const [pwForm, setPwForm] = useState({ current: "", next: "", confirm: "" });
  const [twoFa, setTwoFa] = useState(false);
  const [sessions] = useState([
    { device: "iPhone 15 Pro", location: "東京都, JP", lastActive: "2026-03-03 14:32", current: true },
    { device: "Chrome / MacBook", location: "東京都, JP", lastActive: "2026-03-02 09:15", current: false },
  ]);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deactivate, setDeactivate] = useState(false);
  const TABS = [
    { key: "account",      icon: "👤", label: "アカウント情報" },
    { key: "availability", icon: "🟢", label: "稼働ステータス" },
    { key: "visibility",   icon: "🔒", label: "公開範囲" },
    { key: "notif",        icon: "🔔", label: "通知設定" },
    { key: "security",     icon: "🛡️", label: "セキュリティ" },
  ];
  const VIS_OPTIONS = ["公開", "取引先のみ", "非公開"];
  const VIS_COLOR = { "公開": "#10b981", "取引先のみ": "#f59e0b", "非公開": "#6b7280" };
  const VisSelector = ({ label, field }) => (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "11px 0", borderBottom: "1px solid var(--border)" }}>
      <span style={{ fontSize: 13, color: "var(--text)" }}>{label}</span>
      <div style={{ display: "flex", gap: 4 }}>
        {VIS_OPTIONS.map(opt => (
          <button key={opt} onClick={() => setVis(field, opt)}
            style={{ padding: "4px 10px", borderRadius: 20, fontSize: 11, border: `1px solid ${visibility[field] === opt ? VIS_COLOR[opt] : "var(--border)"}`, background: visibility[field] === opt ? VIS_COLOR[opt] + "18" : "#fff", color: visibility[field] === opt ? VIS_COLOR[opt] : "var(--muted)", cursor: "pointer", fontWeight: visibility[field] === opt ? 700 : 400 }}>{opt}</button>
        ))}
      </div>
    </div>
  );
  const Toggle = ({ value, onChange, label, sub }) => (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid var(--border)" }}>
      <div>
        <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text)" }}>{label}</div>
        {sub && <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>{sub}</div>}
      </div>
      <div onClick={() => onChange(!value)}
        style={{ width: 42, height: 24, borderRadius: 12, background: value ? "var(--navy)" : "#d1d5db", cursor: "pointer", position: "relative", transition: "background .2s", flexShrink: 0 }}>
        <div style={{ width: 18, height: 18, borderRadius: "50%", background: "#fff", position: "absolute", top: 3, left: value ? 21 : 3, transition: "left .2s", boxShadow: "0 1px 4px rgba(0,0,0,.2)" }} />
      </div>
    </div>
  );
  const Section = ({ title, children }) => (
    <div style={{ marginBottom: 24 }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)", letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 12, paddingBottom: 6, borderBottom: "2px solid var(--gold)" }}>{title}</div>
      {children}
    </div>
  );
  return (
    <SellerShell navigate={navigate} activePage="seller-settings">
      {toast && <Toast msg={toast} />}
      {showDeleteConfirm && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.5)", zIndex: 300, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }} onClick={() => setShowDeleteConfirm(false)}>
          <div className="card-glass animate-fadeUp" style={{ padding: "28px", maxWidth: 420, width: "100%" }} onClick={e => e.stopPropagation()}>
            <div style={{ fontSize: 32, textAlign: "center", marginBottom: 12 }}>⚠️</div>
            <h3 className="font-serif" style={{ fontSize: 17, fontWeight: 700, color: "#dc2626", textAlign: "center", marginBottom: 8 }}>アカウントを退会しますか？</h3>
            <p style={{ fontSize: 12, color: "var(--muted)", lineHeight: 1.7, marginBottom: 20, textAlign: "center" }}>
              進行中の取引がある場合、退会できません。<br />退会後は全てのデータが削除され、復元できません。
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn-ghost" style={{ flex: 1, padding: "10px", borderRadius: 8, fontSize: 13 }} onClick={() => setShowDeleteConfirm(false)}>キャンセル</button>
              <button style={{ flex: 1, padding: "10px", borderRadius: 8, fontSize: 13, background: "#dc2626", color: "#fff", border: "none", cursor: "pointer", fontWeight: 700 }} onClick={() => { setShowDeleteConfirm(false); showToast("退会処理は本番環境で実行されます（モック）"); }}>退会する</button>
            </div>
          </div>
        </div>
      )}
      <div style={{ padding: "24px 28px", maxWidth: 820 }}>
        {}
        <div style={{ marginBottom: 20 }}>
          <h1 className="font-serif" style={{ fontSize: 24, fontWeight: 700, color: "var(--navy)", marginBottom: 4 }}>設定</h1>
          <p style={{ fontSize: 12, color: "var(--muted)" }}>アカウント情報・稼働状況・公開範囲・通知・セキュリティを管理します</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: 20, alignItems: "start" }}>
          {}
          <div className="card-glass" style={{ padding: "8px 0" }}>
            {TABS.map(t => (
              <div key={t.key} onClick={() => setTab(t.key)}
                style={{ padding: "11px 16px", display: "flex", alignItems: "center", gap: 10, cursor: "pointer", borderLeft: `3px solid ${tab === t.key ? "var(--gold)" : "transparent"}`, background: tab === t.key ? "rgba(201,168,76,.07)" : "transparent", transition: "all .15s" }}>
                <span style={{ fontSize: 15 }}>{t.icon}</span>
                <span style={{ fontSize: 13, fontWeight: tab === t.key ? 700 : 400, color: tab === t.key ? "var(--navy)" : "var(--muted)" }}>{t.label}</span>
              </div>
            ))}
          </div>
          {}
          <div className="card-glass" style={{ padding: "24px 26px" }}>
            {}
            {tab === "account" && (
              <div>
                <Section title="基本情報">
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
                    {[
                      ["表示名（公開名）", "name", "text", "nanase"],
                      ["ハンドル名", "handle", "text", "@nanase"],
                    ].map(([label, key, type, ph]) => (
                      <div key={key}>
                        <label style={{ fontSize: 11, color: "var(--muted)", display: "block", marginBottom: 4 }}>{label}</label>
                        <input value={account[key]} onChange={e => setAF(key, e.target.value)}
                          placeholder={ph} style={{ width: "100%", padding: "9px 12px", border: "1px solid var(--border)", borderRadius: 7, fontSize: 13, boxSizing: "border-box" }} />
                      </div>
                    ))}
                  </div>
                  <div style={{ marginBottom: 14 }}>
                    <label style={{ fontSize: 11, color: "var(--muted)", display: "block", marginBottom: 4 }}>本名 <span style={{fontSize:10,color:"#6b7280"}}>（非公開・運営確認用）</span></label>
                    <input value={account.realName||""} onChange={e => setAF("realName", e.target.value)}
                      placeholder="廣川奈々聖" style={{ width: "100%", padding: "9px 12px", border: "1px solid var(--border)", borderRadius: 7, fontSize: 13, boxSizing: "border-box", marginBottom: 14 }} />
                  </div>
                  <div style={{ marginBottom: 14 }}>
                    <label style={{ fontSize: 11, color: "var(--muted)", display: "block", marginBottom: 4 }}>自己紹介文</label>
                    <textarea value={account.bio} onChange={e => setAF("bio", e.target.value)} rows={3}
                      style={{ width: "100%", padding: "9px 12px", border: "1px solid var(--border)", borderRadius: 7, fontSize: 13, resize: "vertical", boxSizing: "border-box" }} />
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                    {[
                      ["メールアドレス", "email", "email", ""],
                      ["電話番号", "phone", "tel", ""],
                      ["都道府県", "prefecture", "text", ""],
                      ["生年（西暦）", "birthYear", "text", "1995"],
                    ].map(([label, key, type, ph]) => (
                      <div key={key}>
                        <label style={{ fontSize: 11, color: "var(--muted)", display: "block", marginBottom: 4 }}>{label}</label>
                        <input value={account[key]} onChange={e => setAF(key, e.target.value)}
                          type={type} placeholder={ph} style={{ width: "100%", padding: "9px 12px", border: "1px solid var(--border)", borderRadius: 7, fontSize: 13, boxSizing: "border-box" }} />
                      </div>
                    ))}
                    <div>
                      <label style={{ fontSize: 11, color: "var(--muted)", display: "block", marginBottom: 4 }}>性別</label>
                      <select value={account.gender} onChange={e => setAF("gender", e.target.value)}
                        style={{ width: "100%", padding: "9px 12px", border: "1px solid var(--border)", borderRadius: 7, fontSize: 13, background: "#fff", boxSizing: "border-box" }}>
                        {["男性","女性","ノンバイナリー","回答しない"].map(g => <option key={g}>{g}</option>)}
                      </select>
                    </div>
                    <div>
                      <label style={{ fontSize: 11, color: "var(--muted)", display: "block", marginBottom: 4 }}>主なジャンル</label>
                      <select value={account.category} onChange={e => setAF("category", e.target.value)}
                        style={{ width: "100%", padding: "9px 12px", border: "1px solid var(--border)", borderRadius: 7, fontSize: 13, background: "#fff", boxSizing: "border-box" }}>
                        {["フィットネス","美容・コスメ","ファッション","グルメ","旅行","テック・ガジェット","エンタメ","その他"].map(c => <option key={c}>{c}</option>)}
                      </select>
                    </div>
                  </div>
                </Section>
                <Section title="退会・停止">
                  <div style={{ background: "rgba(239,68,68,.04)", border: "1px solid rgba(239,68,68,.2)", borderRadius: 8, padding: "14px 16px" }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#dc2626", marginBottom: 6 }}>アカウント停止・退会</div>
                    <p style={{ fontSize: 12, color: "var(--muted)", marginBottom: 12, lineHeight: 1.7 }}>
                      停止中はプロフィールが非表示になり新規取引を受け付けません。進行中の取引は継続できます。<br />
                      退会するとすべてのデータが削除されます（進行中取引がある場合は退会不可）。
                    </p>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button className="btn-ghost" style={{ padding: "8px 16px", borderRadius: 7, fontSize: 12, borderColor: "#f59e0b", color: "#92400e" }}
                        onClick={() => { setDeactivate(true); showToast("⏸️ アカウントを一時停止しました（モック）"); }}>
                        一時停止する
                      </button>
                      <button style={{ padding: "8px 16px", borderRadius: 7, fontSize: 12, background: "transparent", border: "1px solid #dc2626", color: "#dc2626", cursor: "pointer", fontWeight: 600 }}
                        onClick={() => setShowDeleteConfirm(true)}>退会する</button>
                    </div>
                  </div>
                </Section>
                <button className="btn-gold" style={{ padding: "11px 28px", borderRadius: 8, fontSize: 14, opacity:saving?.6:1 }} onClick={handleSaveAccount} disabled={saving}>{saving ? "保存中..." : "変更を保存する"}</button>
              </div>
            )}
            {}
            {tab === "availability" && (
              <div>
                <Section title="現在の稼働状況">
                  <p style={{ fontSize: 12, color: "var(--muted)", marginBottom: 16, lineHeight: 1.7 }}>
                    稼働ステータスは検索結果・プロフィールに表示され、発注者のスカウト送信判断に使われます。
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
                    {[
                      { value: "対応可", icon: "🟢", desc: "新規案件・スカウトを積極的に受け付けています", color: "#10b981" },
                      { value: "多忙",   icon: "🟡", desc: "現在案件が多めです。ご連絡はお気軽にどうぞ",   color: "#f59e0b" },
                      { value: "受付停止", icon: "🔴", desc: "現在新規案件は受け付けていません",              color: "#ef4444" },
                    ].map(opt => (
                      <div key={opt.value} onClick={() => setAvailability(opt.value)}
                        style={{ padding: "14px 16px", borderRadius: 10, border: `1.5px solid ${availability === opt.value ? opt.color : "var(--border)"}`, background: availability === opt.value ? opt.color + "0d" : "#fff", cursor: "pointer", display: "flex", alignItems: "center", gap: 12, transition: "all .15s" }}>
                        <span style={{ fontSize: 22 }}>{opt.icon}</span>
                        <div>
                          <div style={{ fontSize: 14, fontWeight: 700, color: availability === opt.value ? opt.color : "var(--text)" }}>{opt.value}</div>
                          <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>{opt.desc}</div>
                        </div>
                        {availability === opt.value && <span style={{ marginLeft: "auto", fontSize: 16, color: opt.color }}>✓</span>}
                      </div>
                    ))}
                  </div>
                  <div style={{ marginBottom: 16 }}>
                    <label style={{ fontSize: 11, color: "var(--muted)", display: "block", marginBottom: 4 }}>ひとことメモ（プロフィールに表示・任意）</label>
                    <input value={availNote} onChange={e => setAvailNote(e.target.value)} maxLength={80}
                      placeholder="例：現在積極的にPR案件を受け付けています！"
                      style={{ width: "100%", padding: "9px 12px", border: "1px solid var(--border)", borderRadius: 7, fontSize: 13, boxSizing: "border-box" }} />
                    <div style={{ fontSize: 10, color: "var(--muted)", textAlign: "right", marginTop: 2 }}>{availNote.length}/80</div>
                  </div>
                </Section>
                <Section title="スカウト受信設定">
                  <Toggle value={acceptScout} onChange={setAcceptScout} label="スカウトDMを受け付ける" sub="オフにすると発注者からのスカウト送信がブロックされます" />
                </Section>
                <button className="btn-gold" style={{ padding: "11px 28px", borderRadius: 8, fontSize: 14 }} onClick={() => showToast("✅ 稼働ステータスを更新しました")}>保存する</button>
              </div>
            )}
            {}
            {tab === "visibility" && (
              <div>
                <Section title="公開範囲の設定">
                  <p style={{ fontSize: 12, color: "var(--muted)", marginBottom: 14, lineHeight: 1.7 }}>
                    各項目の公開範囲を設定します。「取引先のみ」は現在進行中・完了した取引の発注者のみ閲覧できます。
                  </p>
                  <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
                    {Object.entries(VIS_COLOR).map(([opt, color]) => (
                      <div key={opt} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: "var(--muted)" }}>
                        <div style={{ width: 8, height: 8, borderRadius: "50%", background: color }} />
                        {opt}
                      </div>
                    ))}
                  </div>
                  <VisSelector label="氏名（本名）" field="realName" />
                  <VisSelector label="メールアドレス" field="email" />
                  <VisSelector label="電話番号" field="phone" />
                  <VisSelector label="生年（西暦）" field="birthYear" />
                  <VisSelector label="性別" field="gender" />
                  <VisSelector label="都道府県" field="prefecture" />
                  <VisSelector label="自己紹介文" field="bio" />
                </Section>
                <Section title="プロフィール公開モード">
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {[
                      { value: "public",  label: "公開",             desc: "検索結果・プロフィールページが誰でも閲覧できます", color: "#10b981" },
                      { value: "secret",  label: "シークレット",     desc: "ログイン済みユーザーのみ閲覧できます（モザイク表示なし）", color: "#6366f1" },
                      { value: "private", label: "非公開",           desc: "検索に表示されず、新規取引を受け付けません", color: "#ef4444" },
                    ].map(opt => {
                      return (
                        <div key={opt.value} style={{ padding: "12px 14px", borderRadius: 8, border: `1px solid ${opt.color}40`, background: opt.color + "08", fontSize: 12 }}>
                          <div style={{ fontWeight: 700, color: opt.color, marginBottom: 3 }}>{opt.label}</div>
                          <div style={{ color: "var(--muted)" }}>{opt.desc}</div>
                        </div>
                      );
                    })}
                  </div>
                  <div style={{ marginTop: 14 }}>
                    <label style={{ fontSize: 11, color: "var(--muted)", display: "block", marginBottom: 6 }}>現在のモード</label>
                    <select defaultValue="public" style={{ width: "100%", padding: "9px 12px", border: "1px solid var(--border)", borderRadius: 7, fontSize: 13, background: "#fff", boxSizing: "border-box" }}>
                      <option value="public">公開</option>
                      <option value="secret">シークレット（ログイン必須）</option>
                      <option value="private">非公開（新規取引不可）</option>
                    </select>
                  </div>
                </Section>
                <button className="btn-gold" style={{ padding: "11px 28px", borderRadius: 8, fontSize: 14 }} onClick={() => showToast("✅ 公開範囲設定を保存しました")}>保存する</button>
              </div>
            )}
            {}
            {tab === "notif" && (
              <div>
                <Section title="アプリ内通知">
                  <Toggle value={notifs.scoutNew}   onChange={v=>setNF("scoutNew",v)}   label="新着スカウト"          sub="発注者からのスカウトDM受信時" />
                  <Toggle value={notifs.dealMsg}    onChange={v=>setNF("dealMsg",v)}    label="取引メッセージ"        sub="取引チャットへの新着メッセージ" />
                  <Toggle value={notifs.dealStatus} onChange={v=>setNF("dealStatus",v)} label="取引ステータス変更"    sub="承認・差し戻し・検収完了など" />
                  <Toggle value={notifs.appResult}  onChange={v=>setNF("appResult",v)}  label="案件応募結果"          sub="承認通知（落選通知はなし）" />
                  <Toggle value={notifs.reviewNew}  onChange={v=>setNF("reviewNew",v)}  label="レビュー投稿"          sub="取引完了後に発注者がレビューした場合" />
                  <Toggle value={notifs.payoutDone} onChange={v=>setNF("payoutDone",v)} label="出金完了"              sub="売上の振り込みが完了した時" />
                  <Toggle value={notifs.badgeUpdate} onChange={v=>setNF("badgeUpdate",v)} label="バッジ審査結果"      sub="認証バッジの承認・差し戻し通知" />
                  <Toggle value={notifs.systemInfo} onChange={v=>setNF("systemInfo",v)} label="システム・お知らせ"    sub="プラットフォームからの重要なお知らせ" />
                </Section>
                <Section title="メール通知">
                  <Toggle value={notifs.emailScout}  onChange={v=>setNF("emailScout",v)}  label="スカウト通知メール"  sub="スカウト受信時にメールでも通知" />
                  <Toggle value={notifs.emailDeal}   onChange={v=>setNF("emailDeal",v)}   label="取引関連メール"      sub="取引の承認・差し戻しをメールでも通知" />
                  <Toggle value={notifs.emailPayout} onChange={v=>setNF("emailPayout",v)} label="出金通知メール"      sub="出金完了時にメールで通知" />
                  <Toggle value={notifs.emailSystem} onChange={v=>setNF("emailSystem",v)} label="システムメール"      sub="プラットフォームからの案内メール" />
                </Section>
                <button className="btn-gold" style={{ padding: "11px 28px", borderRadius: 8, fontSize: 14 }} onClick={() => showToast("✅ 通知設定を保存しました")}>保存する</button>
              </div>
            )}
            {}
            {tab === "security" && (
              <div>
                <Section title="パスワード変更">
                  <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 16 }}>
                    {[["現在のパスワード","current"],["新しいパスワード","next"],["新しいパスワード（確認）","confirm"]].map(([label,key]) => (
                      <div key={key}>
                        <label style={{ fontSize: 11, color: "var(--muted)", display: "block", marginBottom: 4 }}>{label}</label>
                        <input type="password" value={pwForm[key]} onChange={e => setPwForm(p => ({ ...p, [key]: e.target.value }))}
                          style={{ width: "100%", padding: "9px 12px", border: "1px solid var(--border)", borderRadius: 7, fontSize: 13, boxSizing: "border-box" }} />
                      </div>
                    ))}
                  </div>
                  <button className="btn-navy" style={{ padding: "9px 20px", borderRadius: 7, fontSize: 13 }}
                    onClick={() => { if (!pwForm.current || !pwForm.next) { showToast("⚠️ 全項目を入力してください"); return; } if (pwForm.next !== pwForm.confirm) { showToast("⚠️ 新しいパスワードが一致しません"); return; } showToast("✅ パスワードを変更しました"); setPwForm({ current:"", next:"", confirm:"" }); }}>
                    パスワードを変更
                  </button>
                </Section>
                <Section title="二段階認証（2FA）">
                  <Toggle value={twoFa} onChange={v => { setTwoFa(v); showToast(v ? "✅ 二段階認証を有効化しました（モック）" : "⚠️ 二段階認証を無効化しました"); }} label="二段階認証を有効にする" sub="ログイン時にSMSまたは認証アプリでコードを確認します" />
                  {twoFa && (
                    <div style={{ background: "rgba(13,27,75,.04)", borderRadius: 8, padding: "12px 14px", marginTop: 10, fontSize: 12, color: "var(--muted)", lineHeight: 1.7 }}>
                      📱 認証アプリ（Google Authenticator等）でQRコードをスキャンしてください。<br />
                      <span style={{ color: "var(--navy)", fontWeight: 600 }}>QRコード表示は本番環境で実装されます。</span>
                    </div>
                  )}
                </Section>
                <Section title="ログイン中のセッション">
                  <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 16 }}>
                    {sessions.map((s, i) => (
                      <div key={i} style={{ padding: "12px 14px", borderRadius: 8, border: `1px solid ${s.current ? "rgba(201,168,76,.3)" : "var(--border)"}`, background: s.current ? "rgba(201,168,76,.05)" : "#fff", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                        <div>
                          <div style={{ display: "flex", gap: 7, alignItems: "center", marginBottom: 3 }}>
                            <span style={{ fontSize: 13, fontWeight: 600, color: "var(--navy)" }}>{s.device}</span>
                            {s.current && <span style={{ fontSize: 10, background: "rgba(201,168,76,.15)", color: "#7a5a00", padding: "1px 7px", borderRadius: 8, fontWeight: 700 }}>現在</span>}
                          </div>
                          <div style={{ fontSize: 11, color: "var(--muted)" }}>{s.location} · 最終アクティブ: {s.lastActive}</div>
                        </div>
                        {!s.current && (
                          <button className="btn-ghost" style={{ padding: "6px 12px", borderRadius: 6, fontSize: 11, color: "#dc2626", borderColor: "#dc262640" }}
                            onClick={() => showToast("🔒 セッションを終了しました（モック）")}>セッション終了</button>
                        )}
                      </div>
                    ))}
                  </div>
                  <button className="btn-ghost" style={{ padding: "8px 16px", borderRadius: 7, fontSize: 12, color: "#dc2626", borderColor: "#dc262640" }}
                    onClick={() => showToast("🔒 他のすべてのセッションを終了しました（モック）")}>
                    すべてのセッションを終了
                  </button>
                </Section>
                <Section title="連携・データ">
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {[
                      { label: "データをエクスポート", desc: "取引履歴・レポートデータをCSVでダウンロード", btn: "エクスポート", icon: "📥" },
                      { label: "SNS連携", desc: "Instagram・X・TikTok・YouTubeアカウントのデータ連携", btn: "連携管理", icon: "🔗" },
                    ].map((item, i) => (
                      <div key={i} style={{ padding: "12px 14px", borderRadius: 8, border: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 600, color: "var(--navy)", marginBottom: 3 }}>{item.icon} {item.label}</div>
                          <div style={{ fontSize: 11, color: "var(--muted)" }}>{item.desc}</div>
                        </div>
                        <button className="btn-ghost" style={{ padding: "7px 14px", borderRadius: 7, fontSize: 12, flexShrink: 0 }}
                          onClick={() => showToast(`📥 ${item.label}（モック）`)}>{item.btn}</button>
                      </div>
                    ))}
                  </div>
                </Section>
              </div>
            )}
          </div>
        </div>
      </div>
    </SellerShell>
  );
};
function SellerRecruitPage({ navigate }) {
  const [form, setForm] = useState({
    title:"", platforms:[], genres:[], mediaDesc:"",
    recruitStart:"", recruitEnd:"",
    rewardType:"有償", rewardModel:"固定報酬", amount:"", followerUnit:"",
    ngIndustries:"", remarks:"", availability:"対応可能",
    maxSlots:1, sold:0,
  });
  const [step, setStep] = useState("edit");
  const [toast, setToast] = useState("");
  const [errors, setErrors] = useState({});
  const showToast = msg => { setToast(msg); setTimeout(() => setToast(""), 2500); };
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const togglePlatform = p => setForm(f => ({ ...f, platforms: f.platforms.includes(p) ? f.platforms.filter(x=>x!==p) : [...f.platforms, p] }));
  const toggleGenre = g => setForm(f => ({ ...f, genres: f.genres.includes(g) ? f.genres.filter(x=>x!==g) : [...f.genres, g] }));
  const PLATFORMS = ["Instagram","TikTok","YouTube","X","その他(オンライン)","その他(オフライン)"];
  const GENRES = ["美容・コスメ","スキンケア","ファッション","グルメ","料理・レシピ","旅行・ホテル","ライフスタイル","フィットネス","スポーツ","ヘルス・ウェルネス","テック・ガジェット","ゲーム","エンタメ・芸能","音楽","BtoB","育児・子育て","ペット","ビジネス・マネー","教育","アウトドア","インテリア・DIY","アート・クリエイティブ","車・バイク","その他"];
  const AVAIL = ["対応可能","要相談","対応不可"];
  const ToggleBtn = ({ value, current, onClick, label }) => (
    <button onClick={() => onClick(value)} style={{ flex:1, padding:"9px 8px", borderRadius:8, fontSize:12, cursor:"pointer", fontWeight:600, border: current===value ? "2px solid var(--navy)" : "1.5px solid var(--border)", background: current===value ? "var(--navy)" : "#fff", color: current===value ? "#fff" : "var(--muted)", transition:"all .2s", fontFamily:"'Noto Sans JP',sans-serif" }}>{label}</button>
  );
  function validate() {
    const e = {};
    if (!form.title.trim()) e.title = "タイトルは必須です";
    if (form.platforms.length === 0) e.platforms = "媒体を選択してください";
    if (!form.recruitEnd) e.recruitEnd = "募集終了日は必須です";
    if (form.rewardType === "有償" && !form.amount && !form.followerUnit) e.amount = "報酬金額を入力してください";
    setErrors(e);
    return Object.keys(e).length === 0;
  };
  function SectionCard({ title, icon, children }) { return (
    <div className="card-glass" style={{ padding:"22px 26px", marginBottom:14 }}>
      <h3 style={{ fontSize:14, fontWeight:700, color:"var(--navy)", marginBottom:16, display:"flex", alignItems:"center", gap:7 }}>
        <span>{icon}</span>{title}
      </h3>
      {children}
    </div>
  ); }
  function Field({ label, required, error, hint, children }) { return (
    <div style={{ marginBottom:14 }}>
      <label className="form-label">{label}{required && <span style={{ color:"#ef4444", marginLeft:3 }}>*</span>}</label>
      {hint && <div style={{ fontSize:10, color:"var(--muted)", marginBottom:5 }}>{hint}</div>}
      {children}
      {error && <div style={{ fontSize:11, color:"#ef4444", marginTop:4 }}>{error}</div>}
    </div>
  ); }
  if (step === "preview") return (
    <SellerShell navigate={navigate} activePage="seller-recruit">
      {toast && <Toast msg={toast} />}
      <div className="page-inner" style={{ padding:"24px 32px", maxWidth:800 }}>
        <div style={{ display:"flex", gap:12, alignItems:"center", marginBottom:20 }}>
          <button className="btn-ghost" style={{ padding:"8px 16px", borderRadius:6, fontSize:12 }} onClick={() => setStep("edit")}>← 編集に戻る</button>
          <span style={{ fontSize:12, color:"var(--muted)" }}>出品前プレビュー（発注者からはこのように見えます）</span>
        </div>
        <div style={{ background:"rgba(201,168,76,.08)", border:"1px solid rgba(201,168,76,.3)", borderRadius:10, padding:"11px 16px", marginBottom:18, fontSize:12, color:"#92711a" }}>
          ✦ プレビューです。確認後「出品する」を押してください。募集開始日になると自動で公開されます。
        </div>
        <div className="card-glass animate-fadeUp" style={{ padding:"28px 32px", marginBottom:18 }}>
          <div style={{ display:"flex", gap:7, flexWrap:"wrap", marginBottom:12 }}>
            {form.platforms.map(p => <PlatformBadge key={p} platform={p} />)}
            {form.genres.slice(0,3).map(g => <span key={g} style={{ fontSize:9, padding:"2px 8px", borderRadius:10, background:"rgba(201,168,76,.12)", color:"#92711a", fontWeight:600 }}>{g}</span>)}
          </div>
          <h2 className="font-serif" style={{ fontSize:22, fontWeight:600, color:"var(--navy)", marginBottom:8 }}>{form.title || "（タイトル）"}</h2>
          {form.mediaDesc && <p style={{ fontSize:13, color:"var(--text)", lineHeight:1.85, marginBottom:14, whiteSpace:"pre-wrap" }}>{form.mediaDesc}</p>}
          <div style={{ display:"flex", gap:14, flexWrap:"wrap", marginBottom:14 }}>
            <div><span style={{ fontSize:11, color:"var(--muted)" }}>稼働状況：</span><span style={{ fontSize:12, fontWeight:600, color:form.availability==="対応可能"?"#10b981":form.availability==="要相談"?"#f59e0b":"#ef4444" }}>{form.availability}</span></div>
            {form.recruitEnd && <div><span style={{ fontSize:11, color:"var(--muted)" }}>募集期限：</span><span style={{ fontSize:12, fontWeight:600, color:"var(--navy)" }}>{form.recruitEnd}</span></div>}
          </div>
          <div className="gold-divider" style={{ marginBottom:14 }} />
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", flexWrap:"wrap", gap:10 }}>
            <div>
              <div style={{ fontSize:11, color:"var(--muted)", marginBottom:2 }}>{form.rewardType === "有償" ? (form.rewardModel === "フォロワー単価" ? "フォロワー単価" : "希望受取額（手数料込発注者負担額）") : "報酬なし"}</div>
              {form.rewardType === "有償" && (
                <div className="font-serif" style={{ fontSize:24, fontWeight:700, color:"var(--navy)" }}>
                  {form.rewardModel === "フォロワー単価"
                    ? `¥${form.followerUnit || 0}/フォロワー`
                    : `¥${Number(form.amount||0).toLocaleString()}〜`}
                </div>
              )}
              {form.rewardType === "無償" && <div style={{ fontSize:13, color:"var(--muted)", fontWeight:600 }}>無償（提供品あり）</div>}
            </div>
            <div style={{ display:"flex", gap:6 }}>
              <span style={{ fontSize:12, background:"rgba(16,185,129,.1)", color:"#065f46", padding:"6px 14px", borderRadius:20, fontWeight:600 }}>● 募集中</span>
            </div>
          </div>
        </div>
        <div style={{ display:"flex", gap:10, justifyContent:"flex-end" }}>
          <button className="btn-ghost" style={{ padding:"11px 22px", borderRadius:8, fontSize:13 }} onClick={() => showToast("下書きを保存しました（モック）")}>下書き保存</button>
          <button className="btn-gold" style={{ padding:"12px 30px", borderRadius:8, fontSize:14 }} onClick={() => { showToast("🎉 広告枠を出品しました！"); setTimeout(() => navigate("seller-products"), 1200); }}>✦ 出品する</button>
        </div>
      </div>
    </SellerShell>
  );
  return (
    <SellerShell navigate={navigate} activePage="seller-recruit">
      {toast && <Toast msg={toast} />}
      <div className="page-inner" style={{ padding:"24px 32px", maxWidth:800 }}>
        <div style={{ marginBottom:22 }}>
          <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:4, fontSize:12, color:"var(--muted)" }}>
            <span style={{ cursor:"pointer" }} onClick={() => navigate("seller-products")}>広告枠管理</span>
            <span>›</span><span style={{ color:"var(--navy)", fontWeight:600 }}>案件を募集する</span>
          </div>
          <h1 className="font-serif" style={{ fontSize:25, fontWeight:600, color:"var(--navy)" }}>案件を募集する</h1>
          <p style={{ color:"var(--muted)", fontSize:12, marginTop:2 }}>広告枠・依頼受付を出品します。発注者に検索・購入されます。</p>
        </div>
        {}
        <SectionCard title="基本情報" icon="📋">
          <Field label="タイトル" required error={errors.title}>
            <input className="input-field" placeholder="例：Instagramフィード投稿・美容系案件募集" value={form.title} onChange={e => set("title", e.target.value)} />
          </Field>
          <Field label="媒体種別" required error={errors.platforms}>
            <div style={{ display:"flex", gap:7, flexWrap:"wrap" }}>
              {PLATFORMS.map(p => (
                <button key={p} onClick={() => togglePlatform(p)} style={{ padding:"7px 14px", borderRadius:8, fontSize:11, cursor:"pointer", fontWeight:600, border: form.platforms.includes(p) ? "2px solid var(--navy)" : "1.5px solid var(--border)", background: form.platforms.includes(p) ? "var(--navy)" : "#fff", color: form.platforms.includes(p) ? "#fff" : "var(--muted)", transition:"all .2s", fontFamily:"'Noto Sans JP',sans-serif" }}>{p}</button>
              ))}
            </div>
          </Field>
          <Field label="得意ジャンル">
            <div style={{ display:"flex", flexWrap:"wrap", gap:5 }}>
              {GENRES.map(g => (
                <span key={g} className={`tag-chip${form.genres.includes(g)?" selected":""}`} style={{ fontSize:11 }} onClick={() => toggleGenre(g)}>{g}</span>
              ))}
            </div>
          </Field>
          <Field label="媒体説明・案件詳細" hint="発注者向けに、どんな依頼を受け付けているか詳しく説明してください">
            <textarea className="input-field" rows={4} placeholder="例：Instagramフィード投稿（リール可）。美容・ライフスタイル系の商品PR、企業コラボ、モニター案件を受け付けています。撮影・キャプション作成込み、PR表記対応可能です。" value={form.mediaDesc} onChange={e => set("mediaDesc", e.target.value)} style={{ resize:"vertical" }} />
          </Field>
        </SectionCard>
        {}
        <SectionCard title="募集期間" icon="📅">
          <div style={{ background:"rgba(59,130,246,.05)", border:"1px solid rgba(59,130,246,.15)", borderRadius:8, padding:"10px 14px", marginBottom:14, fontSize:11, color:"#1e40af", lineHeight:1.7 }}>
            💡 募集開始日になると自動で出品されます。終了日を過ぎると自動で非公開になります。枠が埋まると<strong>「売切」</strong>と表示されます。
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
            <Field label="募集開始日" hint="空欄の場合は即日公開">
              <input className="input-field" type="date" value={form.recruitStart} onChange={e => set("recruitStart", e.target.value)} />
            </Field>
            <Field label="募集終了日" required error={errors.recruitEnd}>
              <input className="input-field" type="date" value={form.recruitEnd} onChange={e => set("recruitEnd", e.target.value)} />
            </Field>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
            <Field label="受付可能枠数" hint="埋まると「売切」表示">
              <input className="input-field" type="number" min={1} max={99} value={form.maxSlots} onChange={e => set("maxSlots", parseInt(e.target.value)||1)} />
            </Field>
            <Field label="稼働状況">
              <div style={{ display:"flex", gap:6 }}>
                {AVAIL.map(a => (
                  <button key={a} onClick={() => set("availability", a)} style={{ flex:1, padding:"8px 4px", borderRadius:7, fontSize:11, cursor:"pointer", fontWeight:600, border: form.availability===a ? `2px solid ${a==="対応可能"?"#10b981":a==="要相談"?"#f59e0b":"#ef4444"}` : "1.5px solid var(--border)", background: form.availability===a ? (a==="対応可能"?"rgba(16,185,129,.1)":a==="要相談"?"rgba(245,158,11,.1)":"rgba(239,68,68,.08)") : "#fff", color: form.availability===a ? (a==="対応可能"?"#065f46":a==="要相談"?"#92400e":"#dc2626") : "var(--muted)", transition:"all .2s", fontFamily:"'Noto Sans JP',sans-serif" }}>{a}</button>
                ))}
              </div>
            </Field>
          </div>
        </SectionCard>
        {}
        <SectionCard title="報酬設定" icon="💰">
          <Field label="報酬種別" required>
            <div style={{ display:"flex", gap:8 }}>
              <ToggleBtn value="有償" current={form.rewardType} onClick={v => set("rewardType",v)} label="💴 有償（報酬あり）" />
              <ToggleBtn value="無償" current={form.rewardType} onClick={v => set("rewardType",v)} label="🎁 無償（提供品のみ）" />
            </div>
          </Field>
          {form.rewardType === "有償" && (
            <React.Fragment>
              <Field label="報酬モデル">
                <div style={{ display:"flex", gap:8 }}>
                  <ToggleBtn value="固定報酬" current={form.rewardModel} onClick={v => set("rewardModel",v)} label="📌 固定報酬" />
                  <ToggleBtn value="フォロワー単価" current={form.rewardModel} onClick={v => set("rewardModel",v)} label="👤 フォロワー単価" />
                </div>
              </Field>
              {form.rewardModel === "固定報酬" ? (
                <Field label="希望固定報酬（あなたの受取額・円）" required error={errors.amount} hint="発注者には手数料30%上乗せの金額が表示されます">
                  <div style={{ position:"relative" }}>
                    <span style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", color:"var(--navy)", fontWeight:700 }}>¥</span>
                    <input className="input-field" type="number" placeholder="100000" value={form.amount} onChange={e => set("amount", e.target.value)} style={{ paddingLeft:28 }} />
                  </div>
                  {form.amount && <div style={{ fontSize:11, color:"var(--muted)", marginTop:4 }}>あなたの受取額：<strong style={{ color:"var(--navy)" }}>¥{Number(form.amount).toLocaleString()}</strong>　発注者表示額（手数料30%上乗せ）：<strong style={{ color:"var(--gold)" }}>¥{Math.floor(Number(form.amount)*1.3).toLocaleString()}</strong></div>}
                </Field>
              ) : (
                <Field label="フォロワー単価（1フォロワーあたり・円）" required error={errors.amount} hint="発注者フォロワー数×単価で報酬額が自動計算されます">
                  <div style={{ position:"relative" }}>
                    <span style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", color:"var(--navy)", fontWeight:700 }}>¥</span>
                    <input className="input-field" type="number" placeholder="0.5" step="0.01" value={form.followerUnit} onChange={e => set("followerUnit", e.target.value)} style={{ paddingLeft:28 }} />
                  </div>
                  {form.followerUnit && <div style={{ fontSize:11, color:"var(--muted)", marginTop:4 }}>例：10万フォロワーのタレントなら ¥{Math.floor(Number(form.followerUnit)*100000).toLocaleString()} の報酬換算</div>}
                </Field>
              )}
            </React.Fragment>
          )}
        </SectionCard>
        {}
        <SectionCard title="条件・備考" icon="📝">
          <Field label="NG業種・商材" hint="受け付けたくない業種・カテゴリを記載してください">
            <textarea className="input-field" rows={2} placeholder="例：競合他社製品、アダルト関連、詐欺・誇大広告、政治・宗教 など" value={form.ngIndustries} onChange={e => set("ngIndustries", e.target.value)} style={{ resize:"vertical" }} />
          </Field>
          <Field label="備考">
            <textarea className="input-field" rows={2} placeholder="その他、発注者へのメッセージや補足事項があれば記載してください" value={form.remarks} onChange={e => set("remarks", e.target.value)} style={{ resize:"vertical" }} />
          </Field>
        </SectionCard>
        <div style={{ display:"flex", gap:10, justifyContent:"flex-end", marginBottom:32 }}>
          <button className="btn-ghost" style={{ padding:"11px 22px", borderRadius:8, fontSize:13 }} onClick={() => showToast("下書きを保存しました（モック）")}>下書き保存</button>
          <button className="btn-outline" style={{ padding:"11px 22px", borderRadius:8, fontSize:13 }} onClick={() => { if (validate()) setStep("preview"); }}>プレビュー確認</button>
          <button className="btn-gold" style={{ padding:"11px 28px", borderRadius:8, fontSize:13 }} onClick={() => { if (validate()) { showToast("🎉 広告枠を出品しました！"); setTimeout(() => navigate("seller-products"), 1200); } }}>✦ 出品する</button>
        </div>
      </div>
    </SellerShell>
  );
};
export default function App() {
  var _page = useState("lp");
  var page = _page[0];
  var setPage = _page[1];
  var _bm = useState(false);
  var buyerMenuOpen = _bm[0];
  var setBuyerMenuOpen = _bm[1];
  var _sm = useState(false);
  var sellerMenuOpen = _sm[0];
  var setSellerMenuOpen = _sm[1];
  function navigate(p) { setPage(p); window.scrollTo(0,0); }
  var _bp = useState({
    company:"株式会社サンプル", name:"山田 太郎", email:"yamada@sample.co.jp",
    phone:"03-1234-5678", postal:"100-0001",
    address:"東京都千代田区丸の内1-1-1", role:"企業（広告主）",
    bio:"インフルエンサーマーケティング担当として多数のキャンペーンを企画・実施しています。",
    avatarInitial:"山", website:"https://sample.co.jp",
  });
  var buyerProfile = _bp[0];
  var setBuyerProfile = _bp[1];
  var _sp = useState({
    name:"nanase", handle:"@nanaseven7_u_u", realName:"廣川奈々聖",
    email:"nanase@example.com", phone:"", bio:"わーすたのリーダー・廣川奈々聖です\u{1f929} かわいいもの・カフェ・お洋服が好き。ファッション/グルメ/ライフスタイル系の案件歓迎です！",
    category:"エンタメ・芸能", prefecture:"東京都", gender:"女性", birthYear:"1999",
    genres:["ファッション","美容・コスメ","グルメ","ライフスタイル","エンタメ・芸能"],
    igUrl:"https://www.instagram.com/nanaseven7_u_u/?hl=ja",
    ttUrl:"https://www.tiktok.com/@nanaseven_n",
    ytUrl:"https://www.youtube.com/@nanase_hirokawa",
    xUrl:"https://x.com/tws_nanase",
    igFollowers:"54000", igEng:"3.8",
    availability:"対応可", availNote:"現在積極的にお仕事募集中です！",
  });
  var sellerProfile = _sp[0];
  var setSellerProfile = _sp[1];
  var castDetailMatch = page.match(/^buyer-cast-(\d+)$/);
  if (castDetailMatch) {
    var castId = parseInt(castDetailMatch[1], 10);
    return (<React.Fragment><GlobalStyle /><CastDetailPage navigate={navigate} castId={castId} /></React.Fragment>);
  }
  var sellerProjMatch = page.match(/^seller-project-(PRJ\d+)$/);
  var sellerDealMatch = page.match(/^seller-deal-(SD\d+)$/);
  var sellerReportMatch = page.match(/^seller-report-(SD\d+)$/);
  if (sellerProjMatch) {
    return (<React.Fragment><GlobalStyle /><SellerProjectDetailPage navigate={navigate} projectId={sellerProjMatch[1]} /></React.Fragment>);
  }
  if (sellerDealMatch) {
    return (<React.Fragment><GlobalStyle /><SellerDealDetailPage navigate={navigate} dealId={sellerDealMatch[1]} /></React.Fragment>);
  }
  if (sellerReportMatch) {
    return (<React.Fragment><GlobalStyle /><SellerReportPage navigate={navigate} dealId={sellerReportMatch[1]} /></React.Fragment>);
  }
  var routes = {
    "lp":                 <LPPage navigate={navigate} />,
    "buyer-login":        <BuyerLoginPage navigate={navigate} />,
    "buyer-register":     <BuyerRegisterPage navigate={navigate} />,
    "buyer-dashboard":    <BuyerDashboardPage navigate={navigate} />,
    "buyer-search":       <CastSearchPage navigate={navigate} />,
    "buyer-projects":     <ProjectListPage navigate={navigate} />,
    "buyer-project-new":  <ProjectNewPage navigate={navigate} />,
    "buyer-applicants":   <ApplicantsPage navigate={navigate} />,
    "buyer-deals":        <DealDetailPage navigate={navigate} />,
    "buyer-deal-detail":  <DealDetailPage navigate={navigate} />,
    "buyer-settings":     <BuyerSettingsPage navigate={navigate} profile={buyerProfile} setProfile={setBuyerProfile} />,
    "buyer-profile":      <BuyerProfilePage navigate={navigate} profile={buyerProfile} />,
    "buyer-schedule":     <SchedulePage navigate={navigate} role="buyer" />,
    "buyer-subaccounts":  <SubAccountsPage navigate={navigate} />,
    "buyer-dm":           <DMPage navigate={navigate} role="buyer" />,
    "seller-login":       <SellerLoginPage navigate={navigate} />,
    "seller-register":    <SellerRegisterPage navigate={navigate} />,
    "seller-dashboard":   <SellerDashboardPage navigate={navigate} />,
    "seller-profile":     <SellerProfilePage navigate={navigate} />,
    "seller-products":    <SellerProductsPage navigate={navigate} />,
    "seller-projects":    <SellerProjectsPage navigate={navigate} />,
    "seller-deals":       <SellerDealListPage navigate={navigate} />,
    "seller-reviews":     <SellerReviewsPage navigate={navigate} />,
    "seller-payout":      <SellerPayoutPage navigate={navigate} />,
    "seller-settings":    <SellerSettingsPage navigate={navigate} profile={sellerProfile} setProfile={setSellerProfile} />,
    "seller-reports":     <SellerReportsListPage navigate={navigate} />,
    "seller-schedule":    <SchedulePage navigate={navigate} role="seller" />,
    "seller-dm":          <DMPage navigate={navigate} role="seller" />,
    "seller-recruit":     <SellerRecruitPage navigate={navigate} />,
    "screen-map":         <ScreenMapPage navigate={navigate} />,
  };
  return (<React.Fragment><GlobalStyle />{routes[page] || <LPPage navigate={navigate} />}</React.Fragment>);
}
