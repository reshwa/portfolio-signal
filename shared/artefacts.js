/* Product artefacts: one 640x400 stage per product, scaled to fit any frame.
   Real screenshots where they exist (Huzo, FLOAPI, the GrowthOS launch card),
   real command output for Skill Router, and illustrations built from each
   product's real features for the rest. */
(function () {
  var SANS = 'ui-sans-serif,-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif';
  var MONO = 'ui-monospace,"SF Mono",Menlo,Consolas,monospace';
  var css = `
.ax{position:relative;overflow:hidden;aspect-ratio:16/10;width:100%;isolation:isolate}
.ax-c{position:absolute;left:0;top:0;width:640px;height:400px;transform:scale(var(--s,1));transform-origin:0 0;font-family:${SANS};-webkit-font-smoothing:antialiased;line-height:1.3;text-align:left;letter-spacing:0}
.ax-c *{box-sizing:border-box}
.ax-c .abs{position:absolute}
.ax-c img{display:block;max-width:none}
.ax-c .mono{font-family:${MONO}}
@keyframes ax-bar{0%,100%{transform:scaleY(.35)}50%{transform:scaleY(1)}}
@keyframes ax-scan{0%{transform:translateY(0)}100%{transform:translateY(300px)}}
@keyframes ax-blink{50%{opacity:0}}
@media (prefers-reduced-motion:reduce){.ax-c *{animation:none!important}}

/* Huzo */
.ax-huzo{background:radial-gradient(60% 70% at 50% 110%,rgba(200,240,70,.28),transparent 70%),#0c0d0a}
.ax-huzo .ph{position:absolute;width:148px;height:329px;border-radius:24px;padding:4px;background:#26271f;box-shadow:0 18px 40px rgba(0,0,0,.55),inset 0 0 0 1px rgba(255,255,255,.08)}
.ax-huzo .ph img{width:140px;height:321px;border-radius:20px;object-fit:cover}

/* Snera */
.ax-snera{background:linear-gradient(140deg,#efeefa 0%,#d9dcf0 55%,#cdd3ea 100%)}
.ax-snera .win{left:36px;top:30px;width:392px;height:270px;background:#fff;border-radius:12px;box-shadow:0 20px 50px rgba(40,40,90,.18),0 0 0 1px rgba(20,20,60,.06)}
.ax-snera .tb{height:34px;display:flex;align-items:center;gap:7px;padding:0 13px;border-bottom:1px solid #eceef4;font-size:12px;color:#6b6f80}
.ax-snera .tb i{width:11px;height:11px;border-radius:50%;background:#e2e4ec;display:block}
.ax-snera .tb b{margin-left:auto;margin-right:auto;font-weight:600;color:#2a2c36}
.ax-snera .fld{margin:0 18px;padding:9px 0;border-bottom:1px solid #f0f1f5;font-size:12.5px;color:#8a8d9c}
.ax-snera .fld span{color:#23252f}
.ax-snera .body{padding:16px 18px;font-size:14px;color:#23252f;line-height:1.55}
.ax-snera .body em{font-style:normal;background:rgba(130,101,255,.14);border-radius:3px;padding:0 2px}
.ax-snera .caret{display:inline-block;width:2px;height:16px;background:#8265ff;vertical-align:-3px;margin-left:1px;animation:ax-blink 1s steps(1) infinite}
.ax-snera .pill{left:96px;top:322px;width:300px;height:50px;border-radius:25px;background:#1d1d23;display:flex;align-items:center;gap:12px;padding:0 18px;box-shadow:0 16px 34px rgba(20,16,50,.35),inset 0 1px 0 rgba(255,255,255,.08)}
.ax-snera .dot{width:9px;height:9px;border-radius:50%;background:#ff453a;box-shadow:0 0 0 4px rgba(255,69,58,.18);flex:none}
.ax-snera .wave{display:flex;align-items:center;gap:3px;height:26px;flex:none}
.ax-snera .wave i{display:block;width:3px;border-radius:2px;background:#8265ff;animation:ax-bar 1.1s ease-in-out infinite}
.ax-snera .tm{font:600 12px ${MONO};color:#cfcbe8;flex:none}
.ax-snera .pt{font-size:12px;color:#8e8aa8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ax-snera .side{left:446px;top:30px;width:162px;height:342px;border-radius:14px;background:rgba(255,255,255,.72);box-shadow:0 0 0 1px rgba(20,20,60,.06),0 14px 30px rgba(40,40,90,.1);padding:14px}
.ax-snera .side h6{margin:0 0 10px;font-size:11px;font-weight:600;color:#6b6f80;letter-spacing:.02em}
.ax-snera .row{display:flex;align-items:center;gap:8px;padding:8px 8px;border-radius:9px;font-size:12.5px;color:#2a2c36;margin-bottom:3px}
.ax-snera .row b{width:20px;height:20px;border-radius:6px;display:block;flex:none}
.ax-snera .row span{margin-left:auto;color:#6b6f80;font-size:11.5px}
.ax-snera .row.on{background:#fff;box-shadow:0 0 0 1px rgba(130,101,255,.35)}
.ax-snera .row.on span{color:#6a4dff;font-weight:600}
.ax-snera .tog{margin-top:14px;padding-top:12px;border-top:1px solid #e6e7ef;font-size:12px;color:#2a2c36}
.ax-snera .sw{float:right;width:30px;height:18px;border-radius:9px;background:#8265ff;position:relative}
.ax-snera .sw:after{content:"";position:absolute;right:2px;top:2px;width:14px;height:14px;border-radius:50%;background:#fff}
.ax-snera .tog p{margin:6px 0 0;font-size:11px;color:#8a8d9c;line-height:1.35}

/* Killer */
.ax-killer{background:#0e0e12;color:#e8e8ee}
.ax-killer .clip{left:44px;top:22px;width:200px;height:356px;border-radius:20px;overflow:hidden;background:linear-gradient(165deg,#2a1640 0%,#7a2350 45%,#e0584f 80%,#f4a24c 100%);box-shadow:0 20px 44px rgba(0,0,0,.6),inset 0 0 0 1px rgba(255,255,255,.08)}
.ax-killer .head{left:62px;top:118px;width:76px;height:76px;border-radius:50%;background:#1b1020;opacity:.85}
.ax-killer .body{left:22px;top:186px;width:156px;height:200px;border-radius:80px 80px 0 0;background:#1b1020;opacity:.85}
.ax-killer .hook{left:14px;top:16px;right:14px;padding:9px 11px;border-radius:10px;background:#fff;color:#111;font-weight:800;font-size:13px;line-height:1.2}
.ax-killer .cap{left:0;right:0;top:262px;text-align:center;font-weight:900;font-size:21px;line-height:1.1;text-transform:uppercase;color:#fff;text-shadow:0 2px 0 #000,0 0 12px rgba(0,0,0,.6)}
.ax-killer .cap span{color:#ffd23f}
.ax-killer .badge{right:10px;top:84px;width:44px;height:44px;border-radius:50%;background:#ff4d5e;color:#fff;font:800 16px ${MONO};display:flex;align-items:center;justify-content:center;box-shadow:0 6px 16px rgba(255,77,94,.45)}
.ax-killer .panel{left:272px;top:22px;width:332px;height:356px}
.ax-killer .ph{display:flex;justify-content:space-between;align-items:baseline;font:12px ${MONO};color:#8d8d9c;padding-bottom:12px;border-bottom:1px solid #26262e;margin-bottom:12px}
.ax-killer .ph b{color:#fff;font-size:15px}
.ax-killer .m{margin-bottom:11px}
.ax-killer .ml{display:flex;justify-content:space-between;font:12px ${MONO};color:#cfcfda}
.ax-killer .ml span{color:#fff;font-weight:700}
.ax-killer .bar{height:6px;border-radius:3px;background:#24242c;margin:5px 0 4px;overflow:hidden}
.ax-killer .bar i{display:block;height:100%;border-radius:3px;background:linear-gradient(90deg,#ff4d5e,#ffb347)}
.ax-killer .ev{font:11px ${MONO};color:#7d7d8c}

/* Kelven */
.ax-kelven{background:#f5f0e7;color:#1f1b16}
.ax-kelven .top{left:24px;top:18px;right:24px;display:flex;align-items:center;gap:18px;font-size:12.5px;color:#6e665b}
.ax-kelven .top b{font-size:17px;color:#1f1b16;letter-spacing:-.01em;margin-right:6px}
.ax-kelven .top .on{color:#1f1b16;font-weight:600}
.ax-kelven .top em{margin-left:auto;font-style:normal;padding:4px 10px;border-radius:20px;background:#1f1b16;color:#f5f0e7;font-size:11.5px}
.ax-kelven .chips{left:24px;top:56px;display:flex;gap:7px}
.ax-kelven .chips span{padding:5px 11px;border-radius:20px;background:#fff;font-size:11.5px;color:#5d564c;box-shadow:0 0 0 1px rgba(31,27,22,.08)}
.ax-kelven .chips span.on{background:#f2994a;color:#fff;box-shadow:none}
.ax-kelven .grid{left:24px;top:94px;width:592px;display:grid;grid-template-columns:1fr 1fr;gap:10px}
.ax-kelven .v{height:86px;border-radius:14px;background:#fff;box-shadow:0 0 0 1px rgba(31,27,22,.06),0 6px 16px rgba(31,27,22,.05);display:flex;align-items:center;gap:12px;padding:12px 14px}
.ax-kelven .av{width:44px;height:44px;border-radius:50%;flex:none}
.ax-kelven .v h6{margin:0;font-size:14px;font-weight:650}
.ax-kelven .v p{margin:2px 0 6px;font-size:11.5px;color:#6e665b}
.ax-kelven .v small{font-size:10.5px;color:#8b8274;padding:2px 7px;border-radius:10px;background:#f5f0e7;margin-right:4px}
.ax-kelven .play{margin-left:auto;width:32px;height:32px;border-radius:50%;background:#1f1b16;flex:none;position:relative}
.ax-kelven .play:after{content:"";position:absolute;left:12px;top:10px;border-left:10px solid #f5f0e7;border-top:6px solid transparent;border-bottom:6px solid transparent}
.ax-kelven .code{left:24px;top:290px;width:592px;height:92px;border-radius:14px;background:#1f1b16;color:#e9e2d6;padding:14px 16px;font:12px/1.65 ${MONO}}
.ax-kelven .code i{font-style:normal;color:#f2994a}
.ax-kelven .code u{text-decoration:none;color:#9fd38a}

/* GrowthOS */
.ax-growthos{background:#0b0c09;color:#e9ecdf}
.ax-growthos .card{left:34px;top:28px;width:236px;height:295px;border-radius:14px;overflow:hidden;box-shadow:0 20px 44px rgba(0,0,0,.6),0 0 0 1px rgba(198,244,50,.18)}
.ax-growthos .card img{width:236px;height:295px;object-fit:cover}
.ax-growthos .cl{left:34px;top:336px;width:236px;font-size:11.5px;color:#9aa088}
.ax-growthos .term{left:296px;top:28px;width:310px;height:180px;border-radius:12px;background:#12140f;box-shadow:0 0 0 1px #23271c;padding:12px 14px;font:12.5px/1.85 ${MONO};color:#dfe5cf}
.ax-growthos .term .t{font-size:10.5px;color:#6f7562;margin-bottom:4px;letter-spacing:.04em}
.ax-growthos .term i{font-style:normal;color:#c6f432}
.ax-growthos .mods{left:296px;top:224px;width:310px}
.ax-growthos .mods h6{margin:0 0 8px;font-size:11px;font-weight:600;color:#9aa088;letter-spacing:.03em}
.ax-growthos .mods div{display:flex;flex-wrap:wrap;gap:5px}
.ax-growthos .mods span{padding:4px 8px;border-radius:7px;background:#171a12;box-shadow:0 0 0 1px #262b1e;font-size:11px;color:#cfd6bb}
.ax-growthos .mods span.on{background:#c6f432;color:#151a05;box-shadow:none}

/* FLOAPI */
.ax-floapi{background:radial-gradient(70% 60% at 30% 0%,#1b2b5c,#0a0f1f 70%)}
.ax-floapi .br{left:22px;top:18px;width:596px;height:364px;border-radius:12px;overflow:hidden;background:#0c1222;box-shadow:0 24px 50px rgba(0,0,0,.55),0 0 0 1px rgba(140,170,255,.16)}
.ax-floapi .bar{height:28px;display:flex;align-items:center;gap:6px;padding:0 12px;background:#121a31}
.ax-floapi .bar i{width:10px;height:10px;border-radius:50%;background:#2a3557;display:block}
.ax-floapi .bar span{margin-left:14px;padding:3px 12px;border-radius:6px;background:#0c1222;font-size:11px;color:#8ea2d8}
.ax-floapi .br img{width:596px;height:336px;object-fit:cover;object-position:top left}

/* Dictor */
.ax-dictor{background:#eef0f3;color:#1d2129}
.ax-dictor .win{left:20px;top:16px;width:600px;height:368px;border-radius:12px;overflow:hidden;background:#fff;box-shadow:0 18px 44px rgba(20,30,50,.14),0 0 0 1px rgba(20,30,50,.06);display:flex}
.ax-dictor .sb{width:132px;background:#1e2430;color:#aab3c5;padding:14px 10px;font-size:12px}
.ax-dictor .sb b{display:block;color:#fff;font-size:13px;margin:0 6px 14px}
.ax-dictor .sb p{margin:0;padding:5px 6px;border-radius:6px}
.ax-dictor .sb p.on{background:#2ec4a6;color:#062b24;font-weight:600}
.ax-dictor .sb small{display:block;margin:14px 6px 6px;font-size:10.5px;color:#76809a;letter-spacing:.03em}
.ax-dictor .sb .live:before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:#2ec4a6;margin-right:6px}
.ax-dictor .main{flex:1;display:flex;flex-direction:column}
.ax-dictor .hd{height:40px;display:flex;align-items:center;padding:0 16px;border-bottom:1px solid #eceef2;font-weight:700;font-size:13.5px}
.ax-dictor .msgs{padding:12px 16px;flex:1}
.ax-dictor .msg{display:flex;gap:10px;margin-bottom:12px}
.ax-dictor .av{width:30px;height:30px;border-radius:8px;flex:none;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:12px;color:#fff}
.ax-dictor .msg h6{margin:0 0 2px;font-size:12.5px}
.ax-dictor .msg h6 small{font-weight:400;color:#8a92a3;margin-left:6px;font-size:11px}
.ax-dictor .msg p{margin:0;font-size:12.5px;color:#2b303b;line-height:1.45}
.ax-dictor .at{color:#0f8c74;background:#e3f7f2;border-radius:4px;padding:0 3px}
.ax-dictor .tools{display:flex;gap:6px;margin-top:7px}
.ax-dictor .tools span{font:11px ${MONO};padding:3px 8px;border-radius:6px;background:#f1f3f6;color:#3a4150}
.ax-dictor .tools span:before{content:"\\2713";color:#13a386;margin-right:5px;font-weight:700}
.ax-dictor .ask{margin-top:9px;border-radius:10px;border:1px solid #f0c46a;background:#fff9ec;padding:10px 12px}
.ax-dictor .ask p{font-size:12px}
.ax-dictor .ask code{font:11.5px ${MONO};background:#fff;border-radius:4px;padding:1px 5px;box-shadow:0 0 0 1px #f0dcae}
.ax-dictor .btns{display:flex;gap:6px;margin-top:9px}
.ax-dictor .btns span{padding:5px 11px;border-radius:7px;font-size:11.5px;font-weight:600;background:#fff;box-shadow:0 0 0 1px #d9dde5;color:#2b303b}
.ax-dictor .btns span.p{background:#1e2430;color:#fff;box-shadow:none}
.ax-dictor .meter{padding:8px 16px;border-top:1px solid #eceef2;font:11px ${MONO};color:#7b8394;display:flex;justify-content:space-between}

/* Skill Router */
.ax-skillrouter{background:#0b0c0e;color:#d6d4cc}
.ax-skillrouter .t{left:22px;top:18px;width:596px;height:364px;border-radius:12px;background:#121316;box-shadow:0 0 0 1px #24262b,0 20px 44px rgba(0,0,0,.5);overflow:hidden}
.ax-skillrouter .bar{height:28px;display:flex;align-items:center;gap:6px;padding:0 12px;background:#18191d;font-size:11px;color:#6d6f76}
.ax-skillrouter .bar i{width:10px;height:10px;border-radius:50%;background:#2c2e34;display:block}
.ax-skillrouter .bar span{margin-left:auto;margin-right:auto}
.ax-skillrouter pre{margin:0;padding:12px 16px;font:12px/1.62 ${MONO};white-space:pre;color:#c9c7bf}
.ax-skillrouter .g{color:#7ee0a1}.ax-skillrouter .y{color:#f4d06f}.ax-skillrouter .r{color:#ff7a7a}.ax-skillrouter .d{color:#6d6f76}.ax-skillrouter .w{color:#fff;font-weight:700}.ax-skillrouter .c{color:#8fc8ff}

/* Repocy */
.ax-repocy{background:linear-gradient(160deg,#e7f6f3,#d9ece8);color:#11302b}
.ax-repocy .win{left:20px;top:18px;width:600px;height:364px;border-radius:12px;background:#fff;box-shadow:0 18px 44px rgba(10,60,50,.14),0 0 0 1px rgba(10,60,50,.06);overflow:hidden}
.ax-repocy .hd{height:40px;display:flex;align-items:center;gap:16px;padding:0 16px;border-bottom:1px solid #e9efee;font-size:12px;color:#5f7773}
.ax-repocy .hd b{color:#0f766e;font-size:14px;margin-right:8px}
.ax-repocy .hd .on{color:#11302b;font-weight:600;box-shadow:inset 0 -2px 0 #14b8a6;padding:12px 0}
.ax-repocy .cols{display:grid;grid-template-columns:168px 1fr 186px;height:324px}
.ax-repocy .cols>div{padding:12px 14px;border-right:1px solid #eef3f2}
.ax-repocy .cols>div:last-child{border-right:0}
.ax-repocy h6{margin:0 0 9px;font-size:10.5px;font-weight:600;color:#6f8783;letter-spacing:.04em}
.ax-repocy .f{display:flex;align-items:center;gap:7px;font-size:11.5px;padding:6px 0;color:#24423d}
.ax-repocy .f i{width:16px;height:19px;border-radius:3px;background:#d5ebe7;display:block;flex:none}
.ax-repocy .tot{margin-top:12px;padding:9px 10px;border-radius:9px;background:#f0faf8;font-size:11.5px;color:#0f766e}
.ax-repocy .tot b{font-size:18px;display:block;color:#11302b}
.ax-repocy .fact{border-radius:12px;padding:12px;box-shadow:0 0 0 1px #d4e8e4;background:#fbfefd}
.ax-repocy .fact p{margin:0 0 10px;font-size:13.5px;line-height:1.4;color:#11302b;font-weight:600}
.ax-repocy .src{display:block;font:11px ${MONO};color:#2b5c55;padding:5px 7px;border-radius:6px;background:#eef7f5;margin-bottom:5px}
.ax-repocy .ok{display:inline-block;margin-top:6px;font-size:11px;font-weight:700;color:#0f766e}
.ax-repocy .ring{width:84px;height:84px;border-radius:50%;background:conic-gradient(#14b8a6 0 78%,#e2efed 78% 100%);display:flex;align-items:center;justify-content:center;margin:2px 0 10px}
.ax-repocy .ring span{width:64px;height:64px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:16px}
.ax-repocy .kw{display:flex;flex-wrap:wrap;gap:4px;margin-bottom:8px}
.ax-repocy .kw span{font-size:10.5px;padding:3px 7px;border-radius:6px;background:#e3f5f1;color:#0f766e}
.ax-repocy .kw.miss span{background:#fff1ee;color:#b4442e}

/* ResBui */
.ax-resbui{background:linear-gradient(150deg,#eef4ff,#dde8fb);color:#0d1b33}
.ax-resbui .pg{left:42px;top:26px;width:226px;height:348px;border-radius:6px;background:#fff;box-shadow:0 18px 40px rgba(10,40,90,.16);overflow:hidden;padding:20px 18px}
.ax-resbui .pg .n{height:12px;width:120px;background:#0d1b33;border-radius:3px;margin-bottom:6px}
.ax-resbui .pg .s{height:5px;width:150px;background:#c4cfe2;border-radius:3px;margin-bottom:16px}
.ax-resbui .pg .h{height:6px;width:70px;background:#0a84ff;border-radius:3px;margin:12px 0 8px}
.ax-resbui .pg .l{height:5px;background:#dbe3f0;border-radius:3px;margin-bottom:6px}
.ax-resbui .scan{left:0;right:0;top:0;height:44px;background:linear-gradient(180deg,rgba(10,132,255,0),rgba(10,132,255,.16) 60%,rgba(10,132,255,.5) 100%);border-bottom:2px solid #0a84ff;animation:ax-scan 3.2s cubic-bezier(.45,0,.55,1) infinite alternate}
.ax-resbui .xr{left:292px;top:26px;width:310px}
.ax-resbui .xh{display:flex;align-items:center;gap:10px;margin-bottom:12px}
.ax-resbui .xh img{width:34px;height:34px}
.ax-resbui .xh b{display:block;font-size:15px}
.ax-resbui .xh small{font-size:11.5px;color:#5a6b88}
.ax-resbui .row{display:flex;align-items:center;justify-content:space-between;padding:9px 12px;border-radius:10px;background:#fff;margin-bottom:6px;font-size:12.5px;box-shadow:0 0 0 1px rgba(10,40,90,.06)}
.ax-resbui .row span{font-size:11.5px;color:#0b7a3e;font-weight:600}
.ax-resbui .row span:before{content:"\\2713  "}
.ax-resbui .no{margin-top:10px;border-radius:12px;background:#fff4f2;box-shadow:0 0 0 1px #f6c9c0;padding:11px 12px}
.ax-resbui .no b{font-size:12.5px;color:#b3261e;display:block;margin-bottom:3px}
.ax-resbui .no p{margin:0;font-size:11.5px;color:#5c2a24;line-height:1.4}

/* Anime */
.ax-anime{background:linear-gradient(160deg,#eef2ff,#dfe6fd);color:#0f1a3a}
.ax-anime .ph{left:56px;top:14px;width:190px;height:372px;border-radius:30px;background:#0f1a3a;padding:6px;box-shadow:0 22px 44px rgba(20,40,120,.25)}
.ax-anime .sc{width:178px;height:360px;border-radius:25px;background:#f7f8fd;overflow:hidden;padding:26px 12px 0}
.ax-anime .sc h6{margin:0 0 10px;font-size:14px;color:#2456e6}
.ax-anime .pet{display:flex;align-items:center;gap:8px;background:#fff;border-radius:12px;padding:8px;margin-bottom:7px;box-shadow:0 0 0 1px rgba(36,86,230,.08)}
.ax-anime .pet i{width:32px;height:32px;border-radius:10px;display:block;flex:none}
.ax-anime .pet b{font-size:12px;display:block}
.ax-anime .pet small{font-size:10px;color:#64709a}
.ax-anime .mods{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:9px}
.ax-anime .mods span{border-radius:11px;background:#2456e6;color:#fff;font-size:11px;font-weight:600;padding:12px 8px}
.ax-anime .mods span:nth-child(2){background:#5b7cf0}.ax-anime .mods span:nth-child(3){background:#0f9f7a}.ax-anime .mods span:nth-child(4){background:#e5484d}
.ax-anime .con{left:278px;top:46px;width:330px;border-radius:14px;background:#fff;box-shadow:0 16px 36px rgba(20,40,120,.12);overflow:hidden}
.ax-anime .con .hd{padding:11px 14px;font-size:12.5px;font-weight:700;border-bottom:1px solid #eef0f7;display:flex;justify-content:space-between}
.ax-anime .con .hd small{font-weight:500;color:#64709a}
.ax-anime .q{display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border-bottom:1px solid #f2f3f8;font-size:12px}
.ax-anime .q span{font-size:10.5px;font-weight:700;padding:3px 8px;border-radius:10px;background:#fff4d6;color:#8a5a00}
.ax-anime .q span.ok{background:#e1f6ee;color:#0c7a5b}
.ax-anime .geo{left:278px;top:250px;width:330px;height:118px;border-radius:14px;background:#fff;box-shadow:0 16px 36px rgba(20,40,120,.12);padding:12px 14px;overflow:hidden}
.ax-anime .geo b{font-size:12.5px}
.ax-anime .geo small{display:block;font-size:11px;color:#64709a}
.ax-anime .rad{position:absolute;right:20px;top:14px;width:90px;height:90px;border-radius:50%;background:radial-gradient(circle,#2456e6 0 5px,rgba(36,86,230,.14) 6px 22px,rgba(36,86,230,.07) 23px 44px,transparent 45px)}
.ax-anime .rad i{position:absolute;width:8px;height:8px;border-radius:50%;background:#0f9f7a;border:2px solid #fff}

/* product icons */
.rv-ico{display:inline-flex;align-items:center;justify-content:center;flex:none;overflow:hidden;font-family:${SANS};font-weight:800;letter-spacing:-.02em}
.rv-ico img{width:100%;height:100%;display:block}
`;

  function ensureCss() {
    if (document.getElementById("ax-css")) return;
    var s = document.createElement("style");
    s.id = "ax-css";
    s.textContent = css;
    document.head.appendChild(s);
  }

  var R = {
    huzo: function () {
      return '<div class="ph" style="left:66px;top:58px;transform:rotate(-4deg)"><img src="assets/huzo-history-heat.jpg" alt=""></div>' +
        '<div class="ph" style="left:426px;top:58px;transform:rotate(4deg)"><img src="assets/huzo-insights.jpg" alt=""></div>' +
        '<div class="ph" style="left:246px;top:30px;z-index:2"><img src="assets/huzo-dashboard.jpg" alt=""></div>';
    },
    snera: function () {
      var h = [0.35, 0.6, 0.9, 0.55, 1, 0.7, 0.45, 0.85, 0.6, 0.95, 0.5, 0.75, 0.4, 0.65, 0.3];
      var bars = h.map(function (v, i) { return '<i style="height:' + Math.round(v * 26) + 'px;animation-delay:-' + (i * 0.13).toFixed(2) + 's"></i>'; }).join("");
      return '<div class="abs win"><div class="tb"><i></i><i></i><i></i><b>New message</b></div>' +
        '<div class="fld">To <span>design-team</span></div><div class="fld">Subject <span>Thursday review</span></div>' +
        '<div class="body">Hi all,<br><br>Could we move the review to Thursday at four, <em>so everyone has the deck a day early</em><span class="caret"></span></div></div>' +
        '<div class="abs pill"><span class="dot"></span><span class="wave">' + bars + '</span><span class="tm">0:06</span><span class="pt">and share notes after</span></div>' +
        '<div class="abs side"><h6>Style by app</h6>' +
        '<div class="row"><b style="background:#4a154b"></b>Slack<span>Casual</span></div>' +
        '<div class="row"><b style="background:#2684ff"></b>Jira<span>Terse</span></div>' +
        '<div class="row on"><b style="background:#1f8bff"></b>Mail<span>Formal</span></div>' +
        '<div class="row"><b style="background:#30323c"></b>Terminal<span>Commit</span></div>' +
        '<div class="tog">Local-Only <span class="sw"></span><p>Every network path is refused. Speech and history stay on this Mac.</p></div></div>';
    },
    killer: function () {
      var rows = [["hook", 24, 30, "opener pattern \u2018here\u2019s why\u2019 in first 3s"], ["emotion", 12, 20, "6 emotion words in 48 words"], ["containment", 20, 20, "clean entry after a 0.6s pause"], ["pacing", 15, 15, "3.4 words/sec"], ["payoff", 9, 15, "ends on a takeaway"]];
      return '<div class="abs clip"><div class="abs head"></div><div class="abs body"></div>' +
        '<div class="abs hook">Here\u2019s why your first price is always wrong</div>' +
        '<div class="abs badge">80</div>' +
        '<div class="abs cap">most teams <span>guess</span><br>the number</div></div>' +
        '<div class="abs panel"><div class="ph"><span>clips.json / clip_03</span><b>80 / 100</b></div>' +
        rows.map(function (r) { return '<div class="m"><div class="ml">' + r[0] + '<span>' + r[1] + '/' + r[2] + '</span></div><div class="bar"><i style="width:' + Math.round(r[1] / r[2] * 100) + '%"></i></div><div class="ev">' + r[3] + '</div></div>'; }).join("") + '</div>';
    },
    kelven: function () {
      var v = [["Marlowe", "Warm, gravelly, late-night radio", "Narration", "linear-gradient(135deg,#7a4b2a,#e0a36b)"], ["Juniper", "Bright, bubbly, endlessly curious", "Social Media", "linear-gradient(135deg,#f2994a,#ffd36e)"], ["Odette", "Silky, precise, editorial", "Narration", "linear-gradient(135deg,#7d6bd6,#e2b3ff)"], ["Orion", "Clear, trustworthy newsroom", "News", "linear-gradient(135deg,#1f6f8b,#8fd3e8)"]];
      return '<div class="abs top"><b>Kelven</b><span class="on">Voice Library</span><span>Studio</span><span>Docs</span><em>51 voices</em></div>' +
        '<div class="abs chips"><span class="on">All</span><span>Narration</span><span>News</span><span>Social Media</span><span>Characters</span></div>' +
        '<div class="abs grid">' + v.map(function (x) { return '<div class="v"><span class="av" style="background:' + x[3] + '"></span><div><h6>' + x[0] + '</h6><p>' + x[1] + '</p><small>English</small><small>' + x[2] + '</small></div><span class="play"></span></div>'; }).join("") + '</div>' +
        '<div class="abs code"><i>$</i> curl -X POST localhost:3000/api/v1/tts \\<br>&nbsp;&nbsp;&nbsp;&nbsp;-d \'{"voice":"orion","text":"Good evening."}\' -o brief.wav<br><u>200 OK</u>&nbsp;&nbsp;audio/wav</div>';
    },
    growthos: function () {
      var mods = ["brand", "content", "social", "email", "ads", "seo", "cro", "aso", "geo", "launch", "creators", "outbound", "pricing", "analytics", "calendar", "council", "frames"];
      return '<div class="abs card"><img src="assets/growthos-huzo-card.jpg" alt=""></div>' +
        '<div class="abs cl">Launch card for Huzo, made in GrowthOS</div>' +
        '<div class="abs term"><div class="t">GROWTHOS CLI</div>' +
        ['seo audit', 'geo llms-txt', 'launch readiness', 'council review', 'frames new'].map(function (c) { return '<div><i>$</i> growthos ' + c + '</div>'; }).join("") + '</div>' +
        '<div class="abs mods"><h6>STUDIO MODULES</h6><div>' + mods.map(function (m) { return '<span' + (m === 'launch' ? ' class="on"' : '') + '>' + m + '</span>'; }).join("") + '</div></div>';
    },
    floapi: function (el) {
      var shots = ["floapi-landing", "floapi-store", "floapi-apis", "floapi-run"];
      var i = +(el && el.getAttribute("data-shot") || 0);
      return '<div class="abs br"><div class="bar"><i></i><i></i><i></i><span>FLOAPI</span></div><img src="assets/' + shots[i] + '.jpg" alt=""></div>';
    },
    dictor: function () {
      return '<div class="abs win"><div class="sb"><b>Workspace</b><p># general</p><p class="on"># growth</p><p># research</p><small>APPS</small><p class="live">Dictor</p></div>' +
        '<div class="main"><div class="hd"># growth</div><div class="msgs">' +
        '<div class="msg"><span class="av" style="background:#5d6680">You</span><div><h6>You <small>10:42</small></h6><p><span class="at">@dictor</span> fetch a competitor\u2019s pricing page and write a 5-bullet summary to pricing-summary.md</p></div></div>' +
        '<div class="msg"><span class="av" style="overflow:hidden"><img src="assets/app-dictor.svg" alt="" style="width:100%;height:100%;display:block"></span><div><h6>Dictor <small>10:42</small></h6><p>Done. Summary saved to pricing-summary.md.</p><div class="tools"><span>web_fetch</span><span>fs_write</span></div>' +
        '<div class="ask"><p>Next step needs approval: <code>code_exec</code> wants to run <code>python chart.py</code></p><div class="btns"><span class="p">Yes, once</span><span>Always</span><span>No</span></div></div></div></div>' +
        '</div><div class="meter"><span>policy: ask</span><span>this task: 3.2 credits ($0.008)</span></div></div></div>';
    },
    skillrouter: function () {
      return '<div class="abs t"><div class="bar"><i></i><i></i><i></i><span>zsh</span></div><pre>' +
        '<span class="g">$</span> route.sh <span class="y">"build a portfolio website for recruiters"</span>\n' +
        '<span class="w">Top matches for: "build a portfolio website for recruiters"</span>\n' +
        '<span class="d">================================================</span>\n' +
        '  <span class="w">9</span>  <span class="c">frontend-design</span>    [design/lead]  <span class="g">+ taste-index</span>\n' +
        '     <span class="d">Aesthetic single page/artifact; plan-brief-build-critique loop</span>\n' +
        '  <span class="w">3</span>  <span class="c">hyperframes-core</span>   [media/support]\n' +
        '  <span class="w">1</span>  <span class="c">ui-ux-pro-max</span>      [design/lead]  <span class="r">X frontend-design</span>\n' +
        '<span class="d">------------------------------------------------</span>\n' +
        '<span class="r">CONFLICT:</span> frontend-design excludes ui-ux-pro-max\n' +
        '<span class="g">SYNERGY:</span>  ui-ux-pro-max + tailwind-design-system\n' +
        '<span class="w">Suggested lead: frontend-design</span>\n' +
        '<span class="y">ARCHIVED match (9):</span> web-artifacts-builder\n' +
        '<span class="d">  restore instantly: restore_skill.sh web-artifacts-builder</span>' +
        '</pre></div>';
    },
    repocy: function () {
      return '<div class="abs win"><div class="hd"><b>Repocy</b><span class="on">Record</span><span>Gap analysis</span><span>Tailored CV</span></div><div class="cols">' +
        '<div><h6>SOURCES</h6><div class="f"><i></i>CV_2025_product.pdf</div><div class="f"><i></i>CV_2024_strategy.docx</div><div class="f"><i></i>linkedin_export.zip</div><div class="f"><i></i>cover_letters/</div><div class="f"><i></i>metrics_bank.csv</div><div class="tot"><b>203</b>files reconciled</div></div>' +
        '<div><h6>FACT</h6><div class="fact"><p>Delivered 35+ projects, proposals and RFPs across 8 regions</p><span class="src">CV_2025_product.pdf, page 1</span><span class="src">linkedin_export: Experience</span><span class="src">metrics_bank.csv, row 14</span><span class="ok">\u2713 Verified in 3 sources</span></div></div>' +
        '<div><h6>PRODUCT MANAGER JD</h6><div class="ring"><span>78%</span></div><div class="kw"><span>roadmap</span><span>PRDs</span><span>SQL</span><span>go-to-market</span><span>stakeholders</span></div><h6>MISSING</h6><div class="kw miss"><span>A/B testing</span><span>Amplitude</span></div></div>' +
        '</div></div>';
    },
    resbui: function () {
      var lines = function (n, w) { var s = ""; for (var i = 0; i < n; i++) s += '<div class="l" style="width:' + (w[i % w.length]) + '%"></div>'; return s; };
      return '<div class="abs pg"><div class="n"></div><div class="s"></div><div class="h"></div>' + lines(5, [96, 88, 92, 70, 84]) + '<div class="h"></div>' + lines(4, [90, 95, 78, 66]) + '<div class="h"></div>' + lines(3, [80, 92, 60]) + '<div class="h"></div>' + lines(2, [88, 54]) + '<div class="abs scan"></div></div>' +
        '<div class="abs xr"><div class="xh"><img src="assets/app-resbui.svg" alt=""><div><b>ATS X-Ray</b><small>What screening software reads in your export</small></div></div>' +
        '<div class="row">Contact<span>Parsed</span></div><div class="row">Experience<span>Parsed</span></div><div class="row">Education<span>Parsed</span></div><div class="row">Skills<span>Parsed</span></div><div class="row">Dates<span>Consistent</span></div>' +
        '<div class="no"><b>Honesty check: edit rejected</b><p>The AI rewrite added \u201840% growth\u2019, which is not in your history. The original line was kept.</p></div></div>';
    },
    anime: function () {
      return '<div class="abs ph"><div class="sc"><h6>My Pets &amp; Plants</h6>' +
        '<div class="pet"><i style="background:linear-gradient(135deg,#c08a52,#e9c79a)"></i><div><b>Bruno</b><small>Indie dog, vaccines due</small></div></div>' +
        '<div class="pet"><i style="background:linear-gradient(135deg,#1f8a4c,#8fd18f)"></i><div><b>Monstera</b><small>Plant, water in 2 days</small></div></div>' +
        '<div class="mods"><span>Adoption</span><span>Playdates</span><span>Care</span><span>Alerts</span></div></div></div>' +
        '<div class="abs con"><div class="hd">Moderation console<small>Queue</small></div>' +
        '<div class="q">Adoption listing: labrador puppy<span>Review</span></div><div class="q">Report: duplicate post<span class="ok">Resolved</span></div><div class="q">Playdate request flagged<span>Review</span></div></div>' +
        '<div class="abs geo"><b>Playdates nearby</b><small>Geo search with PostGIS</small><small style="margin-top:22px">3 dogs within 2 km</small><span class="rad"><i style="left:14px;top:30px"></i><i style="left:58px;top:18px"></i><i style="left:62px;top:60px"></i></span></div>';
    }
  };

  var NOTE = {
    huzo: "Screens from the live app",
    floapi: "Screenshot of the running product",
    skillrouter: "Real output, lightly trimmed",
    growthos: "Real launch card and real commands",
    snera: "Illustration based on the product's features",
    killer: "Illustration; scoring rubric from the code",
    kelven: "Illustration; voices from the real catalogue",
    dictor: "Illustration of the approval flow",
    repocy: "Illustration; 203 files is real",
    resbui: "Illustration of the X-Ray and honesty check",
    anime: "Illustration of phase 1 scope"
  };

  function fit(el) {
    var w = el.clientWidth;
    if (w) el.style.setProperty("--s", (w / 640).toFixed(4));
  }
  var ro = ("ResizeObserver" in window) ? new ResizeObserver(function (es) { es.forEach(function (e) { fit(e.target); }); }) : null;
  if (!ro) window.addEventListener("resize", function () { document.querySelectorAll(".ax").forEach(fit); });

  function mount(root) {
    ensureCss();
    (root || document).querySelectorAll("[data-ax]:not([data-ax-done])").forEach(function (el) {
      var id = el.getAttribute("data-ax"), f = R[id];
      if (!f) return;
      el.setAttribute("data-ax-done", "");
      el.classList.add("ax");
      el.setAttribute("role", "img");
      if (!el.getAttribute("aria-label")) el.setAttribute("aria-label", (window.RV && RV.get(id) ? RV.get(id).name + ": " : "") + NOTE[id]);
      var html = '<div class="ax-c ax-' + id + '" aria-hidden="true">' + f(el) + "</div>";
      if (el.attachShadow) {
        var sr = el.shadowRoot || el.attachShadow({ mode: "open" });
        sr.innerHTML = "<style>" + css + "</style>" + html;
      } else {
        el.innerHTML = html;
      }
      fit(el);
      if (ro) ro.observe(el);
    });
  }

  function icon(b, size, radius) {
    ensureCss();
    size = size || 40;
    var r = radius != null ? radius : Math.round(size * 0.24);
    var st = 'width:' + size + 'px;height:' + size + 'px;border-radius:' + r + 'px;';
    if (b.icon) return '<span class="rv-ico" style="' + st + '"><img src="' + b.icon + '" alt="" width="' + size + '" height="' + size + '"></span>';
    var dark = { growthos: 1, skillrouter: 1 }[b.id];
    var bg = b.id === "skillrouter" ? "linear-gradient(145deg,#2a2c31,#121316)" : "linear-gradient(145deg," + b.hue + "," + shade(b.hue) + ")";
    var fg = b.id === "growthos" ? "#151a05" : b.id === "skillrouter" ? "#f4d06f" : "#fff";
    if (b.id === "growthos") bg = "linear-gradient(145deg,#d8ff5a,#9cc41a)";
    var g = b.glyph || b.name.charAt(0);
    var fs = Math.round(size * (g.length > 1 ? 0.36 : 0.48));
    if (b.id === "floapi") g = '<svg width="' + Math.round(size * .5) + '" height="' + Math.round(size * .5) + '" viewBox="0 0 20 20" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M3 5h14M3 10h10M3 15h6"/></svg>';
    return '<span class="rv-ico" style="' + st + 'background:' + bg + ';color:' + fg + ';font-size:' + fs + 'px;box-shadow:inset 0 1px 0 rgba(255,255,255,.25)' + (dark ? '' : '') + '">' + g + '</span>';
  }
  function shade(hex) {
    var n = parseInt(hex.slice(1), 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    var f = 0.68;
    return "rgb(" + Math.round(r * f) + "," + Math.round(g * f) + "," + Math.round(b * f) + ")";
  }

  window.RVA = { mount: mount, icon: icon, note: function (id) { return NOTE[id] || ""; } };
})();
