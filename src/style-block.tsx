export default function StyleBlock() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Hanken+Grotesk:wght@400;500;600;700&display=swap');

      * { box-sizing: border-box; margin: 0; padding: 0; }
      :root{
        --paper:#F2EEE4;
        --paper-2:#EBE6D8;
        --surface:#FBFAF5;
        --surface-2:#FFFFFF;
        --ink:#211F1A;
        --ink-soft:#3A382F;
        --muted:#7A7563;
        --line:#E2DCCC;
        --line-soft:#EAE5D7;
        --accent:#DC4A22;
        --accent-dark:#B83C19;
        --accent-soft:#FBE3DA;
        --footage:#1C6E68;
        --footage-soft:#D8E8E6;
        --content:#DC4A22;
        --content-soft:#FBE3DA;
        --posting:#3B4FA6;
        --posting-soft:#E1E4F2;
        --general:#76703F;
        --general-soft:#EAE7D4;
        --ok:#2F7D4F;
        --danger:#C0392B;
        --radius:13px;
        --shadow:0 1px 2px rgba(33,31,26,.04), 0 8px 24px -12px rgba(33,31,26,.14);
        --shadow-lg:0 24px 60px -20px rgba(33,31,26,.32);
        font-family:'Hanken Grotesk', system-ui, sans-serif;
      }

      .app-shell{
        display:flex; min-height:100vh; width:100%;
        background:var(--paper);
        background-image:radial-gradient(var(--line) 0.6px, transparent 0.6px);
        background-size:22px 22px;
        color:var(--ink);
        font-family:'Hanken Grotesk', system-ui, sans-serif;
        -webkit-font-smoothing:antialiased;
      }

      /* ---------- boot ---------- */
      .boot{ min-height:100vh; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:18px; background:var(--paper); color:var(--ink); }
      .boot-mark{ font-family:'Bricolage Grotesque'; font-weight:800; font-size:30px; letter-spacing:-.04em;
        background:var(--ink); color:var(--paper); width:64px;height:64px; display:flex;align-items:center;justify-content:center;border-radius:16px; }
      .boot p{ color:var(--muted); font-size:14px; }

      /* ---------- sidebar ---------- */
      .sidebar{
        width:266px; flex-shrink:0; background:var(--ink); color:#D8D3C4;
        display:flex; flex-direction:column; padding:26px 18px;
        position:sticky; top:0; height:100vh;
      }
      .brand{ display:flex; align-items:center; gap:12px; padding:0 6px 26px; }
      .brand-mark{
        font-family:'Bricolage Grotesque'; font-weight:800; font-size:18px; letter-spacing:-.04em;
        background:var(--accent); color:#fff; width:42px;height:42px; border-radius:11px;
        display:flex;align-items:center;justify-content:center;
      }
      .brand-text{ display:flex; flex-direction:column; line-height:1.15; }
      .brand-text strong{ font-family:'Bricolage Grotesque'; font-weight:700; font-size:15.5px; color:#F4F0E4; letter-spacing:-.02em; }
      .brand-text span{ font-size:11.5px; color:#928C7C; letter-spacing:.04em; text-transform:uppercase; }

      .nav{ display:flex; flex-direction:column; gap:3px; flex:1; }
      .nav-item{
        display:flex; align-items:center; gap:12px; width:100%;
        padding:11px 13px; border:none; background:transparent; cursor:pointer;
        color:#A8A294; font-size:14px; font-weight:500; border-radius:9px;
        font-family:inherit; text-align:left; transition:.16s;
      }
      .nav-item:hover{ background:rgba(255,255,255,.05); color:#E7E2D4; }
      .nav-item.active{ background:var(--accent); color:#fff; font-weight:600; }
      .nav-ico{ display:flex; opacity:.95; }

      .side-foot{ border-top:1px solid rgba(255,255,255,.08); padding-top:16px; }
      .side-foot-label{ font-size:10.5px; letter-spacing:.1em; text-transform:uppercase; color:#8A8474; margin-bottom:9px; padding-left:4px; }
      .acc-manage{
        width:100%; display:flex; align-items:center; gap:9px; cursor:pointer;
        background:rgba(255,255,255,.05); border:1px solid rgba(255,255,255,.08);
        border-radius:9px; padding:10px 11px; color:#D8D3C4; font-family:inherit; transition:.16s; text-align:left;
      }
      .acc-manage:hover{ background:rgba(255,255,255,.09); }
      .acc-count{ background:var(--accent); color:#fff; font-size:11px; font-weight:700; padding:2px 7px; border-radius:6px; flex-shrink:0; }
      .acc-names{ flex:1; font-size:12px; color:#B6B0A0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
      .side-note{ font-size:10.5px; color:#797362; margin-top:9px; padding-left:4px; line-height:1.5; }

      /* ---------- main ---------- */
      .main{ flex:1; padding:38px 44px 80px; max-width:1180px; }
      @media(max-width:880px){ .main{ padding:26px 20px 60px; } .sidebar{ width:78px; } .brand-text,.acc-names,.side-foot-label,.side-note,.nav-item{ font-size:0; } .nav-item{ justify-content:center; } .brand{ justify-content:center; } .brand-text{ display:none; } }

      .page-head{ display:flex; justify-content:space-between; align-items:flex-start; gap:24px; margin-bottom:26px; }
      .eyebrow{ font-size:11px; letter-spacing:.14em; text-transform:uppercase; color:var(--accent); font-weight:700; margin-bottom:7px; }
      .page-head h1{ font-family:'Bricolage Grotesque'; font-weight:800; font-size:33px; letter-spacing:-.035em; color:var(--ink); line-height:1; }
      .page-desc{ color:var(--muted); font-size:13.5px; margin-top:9px; max-width:560px; line-height:1.55; }
      .head-actions{ display:flex; gap:9px; flex-shrink:0; }

      /* ---------- buttons ---------- */
      .btn{
        display:inline-flex; align-items:center; gap:7px; cursor:pointer;
        font-family:'Hanken Grotesk'; font-weight:600; font-size:13.5px;
        padding:9.5px 16px; border-radius:9px; border:1px solid transparent; transition:.15s; white-space:nowrap;
      }
      .btn:disabled{ opacity:.4; cursor:not-allowed; }
      .btn-accent{ background:var(--accent); color:#fff; box-shadow:0 6px 16px -8px var(--accent); }
      .btn-accent:hover:not(:disabled){ background:var(--accent-dark); }
      .btn-ghost{ background:var(--surface-2); color:var(--ink-soft); border-color:var(--line); }
      .btn-ghost:hover:not(:disabled){ border-color:var(--ink-soft); background:#fff; }
      .btn-dark{ background:var(--ink); color:#F0EBDD; }
      .btn-dark:hover{ background:#000; }
      .btn-danger{ background:var(--danger); color:#fff; }
      .btn-sm{ padding:6.5px 11px; font-size:12.5px; border-radius:8px; }
      .btn.full{ width:100%; justify-content:center; margin-top:6px; }

      .icon-btn{
        display:inline-flex; align-items:center; justify-content:center;
        width:32px;height:32px; border-radius:8px; cursor:pointer;
        background:transparent; border:1px solid transparent; color:var(--muted); transition:.14s;
      }
      .icon-btn:hover{ background:var(--paper-2); color:var(--ink); }
      .icon-btn.danger:hover{ background:var(--accent-soft); color:var(--danger); }
      .icon-btn.sm{ width:28px;height:28px; }

      /* ---------- filter bar / segments ---------- */
      .filter-bar{ display:flex; justify-content:space-between; align-items:center; gap:14px; margin-bottom:20px; flex-wrap:wrap; }
      .filter-right{ display:flex; gap:10px; align-items:center; flex-wrap:wrap; }
      .seg{ display:inline-flex; background:var(--surface-2); border:1px solid var(--line); border-radius:9px; padding:3px; gap:2px; flex-wrap:wrap; }
      .seg-btn{
        border:none; background:transparent; cursor:pointer; font-family:inherit;
        font-size:12.5px; font-weight:600; color:var(--muted); padding:6px 12px; border-radius:7px; transition:.14s;
      }
      .seg-btn:hover{ color:var(--ink); }
      .seg-btn.active{ background:var(--ink); color:var(--paper); }
      .input.search{ width:200px; }

      /* ---------- cards / generic ---------- */
      .card{ background:var(--surface-2); border:1px solid var(--line); border-radius:var(--radius); box-shadow:var(--shadow); }
      .onboard{ padding:46px 40px; text-align:center; display:flex; flex-direction:column; align-items:center; gap:6px; }
      .onboard-mark{ width:58px;height:58px; border-radius:15px; background:var(--paper-2); color:var(--ink); display:flex;align-items:center;justify-content:center; margin-bottom:8px; }
      .onboard h3{ font-family:'Bricolage Grotesque'; font-weight:700; font-size:19px; }
      .onboard p{ color:var(--muted); font-size:13.5px; max-width:360px; margin-bottom:14px; line-height:1.55; }

      /* ---------- daily menu groups ---------- */
      .day-groups{ display:flex; flex-direction:column; gap:26px; }
      .day-group-head{
        display:flex; align-items:center; gap:9px; font-family:'Bricolage Grotesque';
        font-weight:700; font-size:14.5px; color:var(--ink-soft); margin-bottom:11px; letter-spacing:-.01em;
      }
      .day-dot{ width:7px;height:7px;border-radius:50%; background:var(--accent); }
      .day-group-count{ font-family:'Hanken Grotesk'; font-weight:600; font-size:11.5px; color:var(--muted); background:var(--paper-2); padding:2px 9px; border-radius:20px; }
      .dm-list{ display:flex; flex-direction:column; gap:9px; }

      .dm-card{ background:var(--surface-2); border:1px solid var(--line); border-radius:var(--radius); box-shadow:var(--shadow); overflow:hidden; transition:.16s; }
      .dm-card:hover{ border-color:#D2CBB7; }
      .dm-card.is-closed{ background:var(--surface); opacity:.82; }
      .dm-card-main{ display:flex; align-items:flex-start; gap:12px; padding:15px 16px; cursor:pointer; }
      .dm-chev{ color:var(--muted); margin-top:2px; transition:.2s; flex-shrink:0; }
      .dm-chev.open{ transform:rotate(90deg); color:var(--accent); }
      .dm-card-body{ flex:1; min-width:0; }
      .dm-card-top{ display:flex; align-items:center; gap:8px; margin-bottom:6px; flex-wrap:wrap; }
      .dm-cat{ font-size:12px; font-weight:600; color:var(--muted); }
      .closed-pill{ display:inline-flex; align-items:center; gap:4px; font-size:10.5px; font-weight:700; color:var(--muted); background:var(--paper-2); padding:2px 8px; border-radius:20px; }
      .dm-title{ font-family:'Bricolage Grotesque'; font-weight:700; font-size:16px; color:var(--ink); letter-spacing:-.015em; line-height:1.25; }
      .dm-meta{ display:flex; align-items:center; gap:14px; margin-top:7px; flex-wrap:wrap; }
      .dm-acc{ display:inline-flex; align-items:center; gap:5px; font-size:12px; color:var(--muted); font-weight:500; }
      .dm-link{ display:inline-flex; align-items:center; gap:5px; font-size:12px; color:var(--accent); font-weight:600; text-decoration:none; }
      .dm-link:hover{ text-decoration:underline; }
      .dm-count{ font-size:11.5px; font-weight:600; color:var(--ink-soft); background:var(--paper-2); padding:2px 9px; border-radius:20px; }
      .dm-card-actions{ display:flex; gap:1px; flex-shrink:0; }

      .type-tag{ font-size:10.5px; font-weight:700; letter-spacing:.03em; text-transform:uppercase; padding:3px 8px; border-radius:6px; }
      .tg-footage{ background:var(--footage-soft); color:var(--footage); }
      .tg-content{ background:var(--content-soft); color:var(--content); }
      .tg-posting{ background:var(--posting-soft); color:var(--posting); }
      .tg-general{ background:var(--general-soft); color:var(--general); }

      .dm-expand{ border-top:1px solid var(--line-soft); padding:15px 16px 16px; background:var(--surface); }
      .dm-hint{ display:flex; align-items:flex-start; gap:9px; font-size:12.5px; color:var(--muted); line-height:1.55; background:var(--paper); border:1px dashed var(--line); border-radius:9px; padding:11px 13px; }
      .dm-hint svg{ flex-shrink:0; margin-top:1px; color:var(--ink-soft); }
      .dm-hint strong{ color:var(--ink-soft); }

      /* ---------- linked items ---------- */
      .linked-head{ display:flex; align-items:center; gap:7px; font-size:12.5px; color:var(--ink-soft); margin-bottom:10px; }
      .linked-head strong{ font-weight:700; }
      .linked-count{ font-size:11px; font-weight:600; color:var(--muted); background:var(--paper-2); padding:1px 8px; border-radius:20px; }
      .linked-list{ display:flex; flex-direction:column; gap:6px; margin-bottom:11px; }
      .linked-row{ display:flex; align-items:center; gap:9px; background:var(--surface-2); border:1px solid var(--line); border-radius:8px; padding:8px 10px; }
      .linked-row.used{ background:var(--paper); }
      .code-chip{ font-family:'Bricolage Grotesque'; font-weight:700; font-size:11px; color:var(--ink); background:var(--paper-2); padding:3px 7px; border-radius:5px; letter-spacing:-.01em; flex-shrink:0; }
      .linked-row-main{ flex:1; min-width:0; display:flex; align-items:center; gap:8px; }
      .linked-title{ display:inline-flex; align-items:center; gap:5px; font-size:12.5px; font-weight:600; color:var(--ink-soft); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
      .linked-title svg{ color:var(--footage); flex-shrink:0; }
      .ct-chip{ font-size:10px; font-weight:700; color:var(--posting); background:var(--posting-soft); padding:2px 6px; border-radius:5px; flex-shrink:0; }
      .mini-link{ display:inline-flex; color:var(--muted); width:26px;height:26px; align-items:center;justify-content:center; border-radius:6px; flex-shrink:0; }
      .mini-link:hover{ background:var(--paper-2); color:var(--accent); }
      .flag-btn{
        font-family:inherit; font-size:10.5px; font-weight:700; cursor:pointer; flex-shrink:0;
        padding:4px 9px; border-radius:6px; border:1px solid var(--line); background:var(--surface-2); color:var(--muted); transition:.14s;
      }
      .flag-btn:hover{ border-color:var(--ink-soft); color:var(--ink); }
      .flag-btn.on{ background:var(--general-soft); color:var(--general); border-color:transparent; }
      .flag-btn.post.on{ background:#DCEEE2; color:var(--ok); }
      .linked-add{ display:flex; gap:7px; }
      .linked-add .input{ flex:1; }
      .linked-note{ font-size:11px; color:var(--muted); margin-top:8px; line-height:1.5; }

      /* ---------- stat cards ---------- */
      .stat-row{ display:grid; grid-template-columns:repeat(auto-fit,minmax(150px,1fr)); gap:11px; margin-bottom:20px; }
      .stat-card{
        background:var(--surface-2); border:1px solid var(--line); border-radius:var(--radius);
        padding:16px 18px; display:flex; flex-direction:column; gap:3px; box-shadow:var(--shadow);
      }
      .stat-card.accent{ background:var(--ink); border-color:var(--ink); }
      .stat-card.accent .stat-num{ color:var(--paper); }
      .stat-card.accent .stat-label{ color:#9A9484; }
      .stat-card.muted{ background:var(--surface); }
      .stat-num{ font-family:'Bricolage Grotesque'; font-weight:800; font-size:30px; color:var(--ink); letter-spacing:-.04em; line-height:1; }
      .stat-label{ font-size:11.5px; color:var(--muted); font-weight:500; }

      .type-breakdown{ display:flex; gap:7px; flex-wrap:wrap; margin-bottom:20px; }
      .tb-chip{ font-size:11.5px; font-weight:600; color:var(--muted); background:var(--surface-2); border:1px solid var(--line); padding:5px 11px; border-radius:20px; }
      .tb-chip b{ color:var(--ink); font-family:'Bricolage Grotesque'; }

      /* ---------- tabs ---------- */
      .tabs{ display:flex; gap:3px; border-bottom:1px solid var(--line); margin-bottom:20px; }
      .tab{
        background:transparent; border:none; cursor:pointer; font-family:inherit;
        font-size:13.5px; font-weight:600; color:var(--muted); padding:10px 4px; margin-right:18px;
        border-bottom:2px solid transparent; transition:.14s; display:flex; align-items:center; gap:7px;
      }
      .tab:hover{ color:var(--ink); }
      .tab.active{ color:var(--ink); border-bottom-color:var(--accent); }
      .tab-count{ font-size:11px; font-weight:700; background:var(--paper-2); color:var(--muted); padding:1px 7px; border-radius:20px; }
      .tab.active .tab-count{ background:var(--accent-soft); color:var(--accent); }

      /* ---------- bank grid ---------- */
      .bank-grid{ display:grid; grid-template-columns:repeat(auto-fill,minmax(280px,1fr)); gap:12px; }
      .bank-card{
        background:var(--surface-2); border:1px solid var(--line); border-radius:var(--radius);
        padding:15px 16px; display:flex; flex-direction:column; gap:9px; box-shadow:var(--shadow); transition:.16s;
      }
      .bank-card:hover{ border-color:#D2CBB7; transform:translateY(-1px); }
      .bank-card.used{ background:var(--surface); }
      .bank-card.posted{ background:var(--surface); }
      .bank-card-head{ display:flex; align-items:center; gap:7px; flex-wrap:wrap; }
      .used-tag{ font-size:10px; font-weight:700; color:var(--general); background:var(--general-soft); padding:2px 7px; border-radius:5px; margin-left:auto; }
      .used-tag.sm{ margin-left:0; }
      .bank-card-title{ font-family:'Bricolage Grotesque'; font-weight:700; font-size:14.5px; color:var(--ink); letter-spacing:-.01em; line-height:1.3; display:flex; align-items:flex-start; gap:6px; }
      .bank-card-title svg{ color:var(--footage); flex-shrink:0; margin-top:2px; }
      .bank-card-meta{ display:flex; align-items:center; gap:5px; flex-wrap:wrap; font-size:11.5px; color:var(--muted); }
      .bank-card-meta svg{ vertical-align:-1px; }
      .src-manual{ font-style:italic; }
      .bank-card-foot{ display:flex; justify-content:space-between; align-items:center; gap:8px; margin-top:2px; padding-top:10px; border-top:1px solid var(--line-soft); }
      .bank-card-actions{ display:flex; align-items:center; gap:3px; }
      .used-toggle{
        font-family:inherit; font-size:10.5px; font-weight:600; cursor:pointer; width:100%;
        padding:6px; border-radius:7px; border:1px dashed var(--line); background:transparent; color:var(--muted); transition:.14s;
      }
      .used-toggle:hover{ border-color:var(--general); color:var(--general); }
      .used-toggle.on{ background:var(--general-soft); color:var(--general); border-style:solid; border-color:transparent; }

      /* ---------- calendar ---------- */
      .cal-bar{ display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:12px; }
      .cal-month{ display:flex; align-items:center; gap:6px; }
      .cal-month h2{ font-family:'Bricolage Grotesque'; font-weight:800; font-size:21px; letter-spacing:-.03em; min-width:170px; text-align:center; }
      .cal-legend{ display:flex; gap:14px; font-size:11.5px; color:var(--muted); font-weight:500; }
      .cal-legend span{ display:inline-flex; align-items:center; gap:6px; }
      .lg-dot{ width:9px;height:9px;border-radius:3px; display:inline-block; }
      .lg-rem{ background:var(--paper-2); border:1.5px solid var(--line); }
      .lg-sch{ background:var(--accent); }

      .cal-grid{ display:grid; grid-template-columns:repeat(7,1fr); gap:6px; }
      .cal-dow{ font-size:11px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; color:var(--muted); text-align:center; padding-bottom:4px; }
      .cal-cell{
        background:var(--surface-2); border:1px solid var(--line); border-radius:10px;
        min-height:104px; padding:7px 8px; cursor:pointer; transition:.14s; display:flex; flex-direction:column; gap:5px;
      }
      .cal-cell:hover{ border-color:var(--accent); box-shadow:var(--shadow); }
      .cal-cell.empty{ background:transparent; border-color:transparent; cursor:default; }
      .cal-cell.empty:hover{ box-shadow:none; }
      .cal-cell.today{ border-color:var(--accent); background:#fff; }
      .cal-date{ display:flex; align-items:center; justify-content:space-between; font-family:'Bricolage Grotesque'; font-weight:700; font-size:13px; color:var(--ink-soft); }
      .cal-cell.today .cal-date span{ background:var(--accent); color:#fff; width:21px;height:21px; display:flex;align-items:center;justify-content:center;border-radius:6px; font-size:12px; }
      .cal-date em{ font-style:normal; font-size:9px; font-weight:700; color:var(--accent); text-transform:uppercase; letter-spacing:.04em; }
      .cal-entries{ display:flex; flex-direction:column; gap:3px; }
      .cal-pill{ font-size:10.5px; font-weight:600; padding:3px 6px; border-radius:5px; line-height:1.25; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
      .cal-pill b{ font-family:'Bricolage Grotesque'; margin-right:4px; }
      .cal-pill.rem{ background:var(--paper-2); color:var(--ink-soft); }
      .cal-pill.sch{ background:var(--accent-soft); color:var(--accent-dark); }
      .cal-more{ font-size:10px; font-weight:600; color:var(--muted); padding-left:2px; }
      .cal-add-hint{ font-size:10.5px; color:var(--line); font-weight:600; margin-top:auto; opacity:0; transition:.14s; }
      .cal-cell:hover .cal-add-hint{ opacity:1; color:var(--muted); }

      /* ---------- day modal entries ---------- */
      .day-entries{ display:flex; flex-direction:column; gap:8px; margin-bottom:14px; }
      .de-row{ display:flex; gap:11px; background:var(--surface); border:1px solid var(--line); border-radius:10px; padding:12px 13px; }
      .de-tag{ font-size:9.5px; font-weight:700; text-transform:uppercase; letter-spacing:.04em; padding:3px 7px; border-radius:5px; height:fit-content; flex-shrink:0; }
      .de-tag.rem{ background:var(--paper-2); color:var(--muted); }
      .de-tag.sch{ background:var(--accent-soft); color:var(--accent-dark); }
      .de-main{ flex:1; min-width:0; }
      .de-top{ display:flex; align-items:center; gap:8px; }
      .de-top strong{ font-family:'Bricolage Grotesque'; font-weight:700; font-size:14px; color:var(--ink); }
      .de-time{ font-size:11.5px; font-weight:700; color:var(--accent); background:var(--accent-soft); padding:1px 7px; border-radius:5px; }
      .de-title{ font-size:12.5px; font-weight:600; color:var(--ink-soft); margin-top:3px; }
      .de-caption{ font-size:12px; color:var(--muted); margin-top:4px; line-height:1.5; white-space:pre-wrap; }
      .de-row .dm-link{ margin-top:6px; }
      .de-actions{ display:flex; gap:1px; flex-shrink:0; }

      /* ---------- modal ---------- */
      .modal-overlay{
        position:fixed; inset:0; background:rgba(33,31,26,.46);
        backdrop-filter:blur(3px); display:flex; align-items:flex-start; justify-content:center;
        padding:48px 20px; z-index:100; overflow-y:auto;
      }
      .modal{
        background:var(--surface); border:1px solid var(--line); border-radius:18px;
        width:100%; max-width:480px; box-shadow:var(--shadow-lg); animation:pop .2s ease;
      }
      .modal-wide{ max-width:560px; }
      @keyframes pop{ from{ opacity:0; transform:translateY(10px) scale(.99); } to{ opacity:1; transform:none; } }
      .modal-head{ display:flex; justify-content:space-between; align-items:flex-start; gap:14px; padding:22px 22px 0; }
      .modal-head h3{ font-family:'Bricolage Grotesque'; font-weight:800; font-size:20px; letter-spacing:-.025em; color:var(--ink); }
      .modal-sub{ font-size:12.5px; color:var(--muted); margin-top:5px; line-height:1.5; max-width:380px; }
      .modal-body{ padding:18px 22px 22px; }

      /* ---------- form ---------- */
      .field{ display:block; margin-bottom:14px; }
      .field-label{ display:block; font-size:12px; font-weight:700; color:var(--ink-soft); margin-bottom:6px; letter-spacing:-.005em; }
      .field-hint{ font-style:normal; font-weight:500; color:var(--muted); }
      .input,.select,.textarea{
        width:100%; font-family:'Hanken Grotesk'; font-size:13.5px; color:var(--ink);
        background:var(--surface-2); border:1px solid var(--line); border-radius:9px; padding:9.5px 12px; transition:.14s;
      }
      .input:focus,.select:focus,.textarea:focus{ outline:none; border-color:var(--accent); box-shadow:0 0 0 3px var(--accent-soft); }
      .input:disabled{ background:var(--paper); color:var(--muted); }
      .textarea{ resize:vertical; line-height:1.5; }
      .select{ cursor:pointer; appearance:none; background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%237A7563' stroke-width='3' stroke-linecap='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E"); background-repeat:no-repeat; background-position:right 12px center; padding-right:32px; }
      .form-grid-2{ display:grid; grid-template-columns:1fr 1fr; gap:12px; }
      .cat-pick{ display:flex; gap:8px; }
      .cat-pick .select{ flex:1; }
      .cat-new{ display:flex; gap:6px; align-items:center; }
      .cat-new .input{ flex:1; }
      .cat-new .select{ width:130px; flex-shrink:0; }
      .form-divider{ display:flex; align-items:center; gap:10px; margin:6px 0 14px; }
      .form-divider::before,.form-divider::after{ content:''; height:1px; background:var(--line); flex:1; }
      .form-divider span{ font-size:10.5px; font-weight:700; letter-spacing:.04em; text-transform:uppercase; color:var(--muted); }
      .form-err{ font-size:12.5px; color:var(--danger); font-weight:600; background:var(--accent-soft); padding:8px 12px; border-radius:8px; margin-bottom:14px; }
      .row-end{ display:flex; justify-content:flex-end; gap:9px; }

      /* ---------- account manager ---------- */
      .acc-list{ display:flex; flex-direction:column; gap:8px; margin-bottom:16px; }
      .acc-row{ display:flex; align-items:center; gap:10px; background:var(--surface-2); border:1px solid var(--line); border-radius:10px; padding:10px 12px; }
      .acc-badge{ font-family:'Bricolage Grotesque'; font-weight:800; font-size:13px; color:#fff; background:var(--ink); width:26px;height:26px; border-radius:7px; display:flex;align-items:center;justify-content:center; flex-shrink:0; }
      .acc-row-main{ flex:1; display:flex; flex-direction:column; gap:1px; }
      .acc-row-main strong{ font-size:14px; font-weight:700; color:var(--ink); }
      .acc-usage{ font-size:11px; color:var(--muted); }
      .acc-row .input{ flex:1; }
      .acc-add{ display:flex; gap:8px; }
      .acc-add .input{ flex:1; }
      .muted-line{ font-size:13px; color:var(--muted); text-align:center; padding:14px; }

      /* ---------- empty ---------- */
      .empty{
        background:var(--surface-2); border:1px dashed var(--line); border-radius:var(--radius);
        padding:54px 30px; text-align:center; display:flex; flex-direction:column; align-items:center; gap:5px;
      }
      .empty-icon{ width:54px;height:54px; border-radius:14px; background:var(--paper-2); color:var(--muted); display:flex;align-items:center;justify-content:center; margin-bottom:8px; }
      .empty h4{ font-family:'Bricolage Grotesque'; font-weight:700; font-size:17px; color:var(--ink); }
      .empty p{ font-size:13px; color:var(--muted); max-width:380px; line-height:1.55; }

      ::-webkit-scrollbar{ width:11px; height:11px; }
      ::-webkit-scrollbar-thumb{ background:var(--line); border-radius:20px; border:3px solid var(--paper); }
      ::-webkit-scrollbar-thumb:hover{ background:#CFC8B5; }
    `}</style>
  );
}
