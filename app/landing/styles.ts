export const CSS = `
html:has(.rb-root){scroll-behavior:smooth;scroll-padding-top:88px}
.rb-root{
  --rb-red:#C40306;--rb-red-deep:#8F0205;--rb-red-hi:#E8202A;
  --rb-black:#0C0707;--rb-ink:#1B1212;--rb-paper:#F7F2F1;--rb-white:#FFFFFF;
  --rb-line:#E2D3D2;--rb-mute:#5C4B4B;--rb-mute-dark:#D8C6C5;
  --rb-s1:4px;--rb-s2:8px;--rb-s3:16px;--rb-s4:24px;--rb-s5:32px;--rb-s6:48px;--rb-s7:64px;--rb-s8:96px;--rb-s9:128px;
  --rb-t6:.375rem;--rb-t7:.4375rem;--rb-t8:.5rem;--rb-t9:.5625rem;--rb-t10:.625rem;--rb-t11:.6875rem;--rb-t12:.75rem;--rb-t13:.8125rem;--rb-t14:.875rem;--rb-t15:.9375rem;--rb-t16:1rem;--rb-t20:1.25rem;--rb-t28:1.75rem;
  --rb-t40:clamp(2rem,6vw,2.5rem);--rb-t64:clamp(2.5rem,9vw,4rem);--rb-t96:clamp(2.75rem,12vw,6rem);
  --rb-r-sm:4px;--rb-r-md:8px;--rb-r-lg:14px;
  --rb-shadow-1:0 1px 2px rgba(12,7,7,.08);--rb-shadow-2:0 18px 40px -18px rgba(12,7,7,.45);
  --rb-cut:24px;--rb-max:1240px;--rb-gutter:20px;--rb-ease:cubic-bezier(.22,.61,.36,1);
  --rb-fd:var(--rb-font-display),system-ui,Arial,sans-serif;
  --rb-fb:var(--rb-font-body),system-ui,Arial,sans-serif;
  font-family:var(--rb-fb);font-size:var(--rb-t16);line-height:1.6;color:var(--rb-ink);background:var(--rb-white);
  -webkit-font-smoothing:antialiased;overflow-x:clip;
}
.rb-root *,.rb-root *::before,.rb-root *::after{box-sizing:border-box}
.rb-root h1,.rb-root h2,.rb-root h3,.rb-root p,.rb-root ul,.rb-root ol,.rb-root dl,.rb-root dd,.rb-root figure{margin:0;padding:0}
.rb-root ul,.rb-root ol{list-style:none}
.rb-root a{color:inherit;text-decoration:none}
.rb-root button{font:inherit;color:inherit;cursor:pointer}
.rb-root :focus-visible{outline:3px solid var(--rb-red);outline-offset:3px}
.rb-dark :focus-visible,.rb-nav :focus-visible{outline-color:var(--rb-white)}
.rb-skip{position:absolute;left:var(--rb-s3);top:-80px;background:var(--rb-black);color:#fff;padding:var(--rb-s2) var(--rb-s3);z-index:100;transition:top .2s var(--rb-ease)}
.rb-skip:focus{top:var(--rb-s3)}
.rb-wrap{width:100%;max-width:var(--rb-max);margin-inline:auto;padding-inline:var(--rb-gutter)}
.rb-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:var(--rb-s4)}
.rb-sec{padding-block:var(--rb-s7)}
.rb-paper{background:var(--rb-paper)}
.rb-dark{background:var(--rb-black);color:var(--rb-white)}
.rb-ic{flex:none;display:block}

/* type */
.rb-display{font-family:var(--rb-fd);font-weight:800;letter-spacing:-.035em;line-height:1}
.rb-h2{font-family:var(--rb-fd);font-weight:800;letter-spacing:-.03em;line-height:1.05;font-size:var(--rb-t40)}
.rb-h3{font-family:var(--rb-fd);font-weight:700;letter-spacing:-.02em;line-height:1.2;font-size:var(--rb-t20)}
.rb-lead{font-size:var(--rb-t20);line-height:1.5}
.rb-small{font-size:var(--rb-t14);line-height:1.5}
.rb-muted{color:var(--rb-mute)}
.rb-dark .rb-muted{color:var(--rb-mute-dark)}

/* section header */
.rb-sh{max-width:680px;margin-bottom:var(--rb-s6)}
.rb-sh--wide{max-width:none}
.rb-eyebrow{display:flex;align-items:center;gap:var(--rb-s2);font-family:var(--rb-fd);font-weight:700;font-size:var(--rb-t14);color:var(--rb-red);margin-bottom:var(--rb-s3)}
.rb-dark .rb-eyebrow{color:var(--rb-white)}
.rb-eyebrow__n{display:inline-grid;place-items:center;min-width:32px;height:24px;padding-inline:var(--rb-s2);background:var(--rb-red);color:#fff;font-size:var(--rb-t12);clip-path:polygon(0 0,100% 0,100% 60%,calc(100% - 8px) 100%,0 100%)}
.rb-sh .rb-h2{margin-bottom:var(--rb-s3)}
.rb-sh p{color:var(--rb-mute);font-size:var(--rb-t20);line-height:1.5}
.rb-dark .rb-sh p{color:var(--rb-mute-dark)}

/* buttons */
.rb-btn{display:inline-flex;align-items:center;justify-content:center;gap:var(--rb-s2);min-height:48px;padding:0 var(--rb-s4);border:0;font-family:var(--rb-fd);font-weight:600;font-size:var(--rb-t14);line-height:1;white-space:nowrap;
  clip-path:polygon(0 0,100% 0,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%);transition:background-color .2s var(--rb-ease),color .2s var(--rb-ease),transform .2s var(--rb-ease)}
.rb-btn:focus-visible{outline:3px solid currentColor;outline-offset:-7px}
.rb-btn .rb-ic{transition:transform .2s var(--rb-ease)}
.rb-btn:hover .rb-ic{transform:translateX(3px)}
.rb-btn:active{transform:translateY(1px)}
/* Scoped to the root so the white label beats the .rb-root button/a colour reset. */
.rb-root .rb-btn--primary{background:var(--rb-red);color:#fff}
.rb-btn--primary:hover{background:var(--rb-red-deep)}
.rb-btn--secondary{background:transparent;color:inherit;box-shadow:inset 0 0 0 2px currentColor}
.rb-btn--secondary:hover{background:var(--rb-black);color:#fff;box-shadow:none}
.rb-dark .rb-btn--secondary:hover,.rb-hero .rb-btn--secondary:hover{background:#fff;color:var(--rb-black)}
.rb-btn--link{padding:0;min-height:44px;clip-path:none;background:none;color:var(--rb-red);text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:2px}
.rb-btn--link:hover{color:var(--rb-red-deep)}
.rb-dark .rb-btn--link{color:#fff}
.rb-nav .rb-btn--primary{background:#fff;color:var(--rb-red);font-size:var(--rb-t12)}
.rb-nav .rb-btn--primary:hover{background:var(--rb-black);color:#fff}

/* logo: set in type, so it needs no image asset and stays crisp at any size */
.rb-logo{display:flex;flex-direction:column;justify-content:center;gap:calc(var(--lw,200px)*.02);color:#fff;line-height:1}
.rb-logo__mark{font-family:var(--rb-fd);font-weight:800;font-size:calc(var(--lw,200px)*.13);letter-spacing:-.04em;white-space:nowrap}
.rb-logo__sub{font-family:var(--rb-fd);font-weight:600;font-size:calc(var(--lw,200px)*.047);letter-spacing:.22em;text-transform:uppercase;opacity:.85;white-space:nowrap}

/* loader */
.rb-loader{position:fixed;inset:0;z-index:110;display:grid;place-content:center;justify-items:center;gap:var(--rb-s4);background:var(--rb-black);transition:opacity .4s var(--rb-ease),visibility .4s}
.rb-loader[data-done="1"]{opacity:0;visibility:hidden}
.rb-loader .rb-logo{animation:rb-pulse 1s ease-in-out infinite}
.rb-loader__bar{width:min(52vw,220px);height:3px;background:rgba(255,255,255,.18);overflow:hidden}
.rb-loader__bar i{display:block;height:100%;background:var(--rb-red-hi);transform:translateX(-100%);animation:rb-load 1s var(--rb-ease) forwards}
.rb-loader p{font-family:var(--rb-fd);font-weight:700;font-size:var(--rb-t14);letter-spacing:.2em;text-transform:uppercase;color:var(--rb-mute-dark)}
@keyframes rb-pulse{50%{text-shadow:0 0 24px rgba(232,32,42,.9);transform:scale(1.02)}}
@keyframes rb-load{to{transform:none}}

/* nav */
.rb-nav{position:sticky;top:0;z-index:60;background:var(--rb-red);color:#fff;transition:box-shadow .25s var(--rb-ease)}
.rb-nav__in{display:flex;align-items:center;justify-content:space-between;gap:var(--rb-s4);height:80px;transition:height .25s var(--rb-ease)}
.rb-nav--small{box-shadow:var(--rb-shadow-2)}
.rb-nav--small .rb-nav__in{height:60px}
.rb-nav--small .rb-logo{--lw:150px}
.rb-nav__links{display:none;gap:var(--rb-s4)}
.rb-nav__links a{font-family:var(--rb-fd);font-weight:600;font-size:var(--rb-t12);letter-spacing:0;padding:var(--rb-s2) 0;border-bottom:2px solid transparent;transition:border-color .2s var(--rb-ease)}
.rb-nav__links a:hover{border-bottom-color:#fff}
.rb-nav__cta{display:none}
.rb-burger{display:grid;place-items:center;width:48px;height:48px;background:none;border:0;color:#fff}
.rb-drawer{position:fixed;inset:0 0 0 auto;width:min(88vw,380px);background:var(--rb-black);color:#fff;z-index:80;padding:var(--rb-s4);display:flex;flex-direction:column;gap:var(--rb-s2);transform:translateX(100%);visibility:hidden;transition:transform .3s var(--rb-ease),visibility .3s}
.rb-drawer--open{transform:none;visibility:visible}
.rb-drawer__top{display:flex;justify-content:flex-end;margin-bottom:var(--rb-s3)}
.rb-drawer a.rb-drawer__link{display:flex;align-items:center;min-height:56px;font-family:var(--rb-fd);font-weight:700;font-size:var(--rb-t20);border-bottom:1px solid rgba(255,255,255,.18)}
.rb-drawer .rb-btn{margin-top:var(--rb-s4)}
.rb-scrim{position:fixed;inset:0;background:rgba(12,7,7,.6);z-index:70;opacity:0;visibility:hidden;transition:opacity .3s var(--rb-ease),visibility .3s}
.rb-scrim--open{opacity:1;visibility:visible}

/* hero */
.rb-hero{position:relative;background:var(--rb-black);color:#fff;overflow:hidden;
  clip-path:polygon(0 0,100% 0,100% 100%,calc(var(--rb-gutter) + 96px) 100%,calc(var(--rb-gutter) + 80px) calc(100% - 16px),calc(var(--rb-gutter) + 64px) 100%,0 100%)}
.rb-hero__copy{position:relative;z-index:2;padding-top:var(--rb-s7);padding-bottom:var(--rb-s5)}
/* Outranks .rb-hero__copy p, which otherwise forces the 20px paragraph size on the kicker. */
.rb-hero__copy p.rb-hero__kicker{display:flex;align-items:center;gap:var(--rb-s2);font-family:var(--rb-fd);font-weight:600;font-size:var(--rb-t15);margin-bottom:var(--rb-s4)}
.rb-hero__copy p.rb-hero__kicker i{display:block;width:12px;height:12px;background:var(--rb-red-hi);clip-path:polygon(0 0,50% 45%,100% 0,100% 55%,50% 100%,0 55%)}
.rb-hero h1{font-size:clamp(3.5rem,16vw,8.5rem);max-width:9.5em;margin-bottom:var(--rb-s4)}
.rb-hero__copy p{max-width:34em;font-size:var(--rb-t20);line-height:1.5;color:var(--rb-mute-dark);margin-bottom:var(--rb-s5)}
.rb-actions{display:flex;flex-wrap:wrap;gap:var(--rb-s3);align-items:center}
.rb-hero__media{position:relative;z-index:1;margin:var(--rb-s5) calc(var(--rb-gutter)*-1) 0;aspect-ratio:4/3;overflow:hidden}
.rb-hero__media .rb-photo{position:absolute;inset:0;aspect-ratio:auto}
.rb-hero__par{position:absolute;inset:-8% 0;transform:translate3d(0,var(--rb-py,0px),0);will-change:transform}
.rb-hero__tag{position:absolute;left:var(--rb-gutter);bottom:var(--rb-s4);z-index:3;background:var(--rb-red);color:#fff;padding:var(--rb-s3) var(--rb-s4);clip-path:polygon(0 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%)}
.rb-hero__tag b{display:block;font-family:var(--rb-fd);font-weight:800;font-size:var(--rb-t28);letter-spacing:-.03em;line-height:1}
.rb-hero__tag span{font-size:var(--rb-t12)}
.rb-trust{position:relative;z-index:3;background:var(--rb-black);border-top:1px solid rgba(255,255,255,.16);padding-block:var(--rb-s5) var(--rb-s7)}
.rb-trust__row{display:grid;grid-template-columns:1fr 1fr;gap:var(--rb-s4)}
.rb-trust__item{display:flex;flex-direction:column;gap:var(--rb-s2)}
.rb-trust__item .rb-ic{color:var(--rb-red-hi)}
.rb-trust__item b{font-family:var(--rb-fd);font-weight:700;font-size:var(--rb-t14);line-height:1.3}
.rb-trust__item span{font-size:var(--rb-t12);color:var(--rb-mute-dark);line-height:1.4}

/* image treatment: one tint, one cut corner, one aspect ratio */
.rb-photo{position:relative;overflow:hidden;aspect-ratio:var(--ar,4/3);background:var(--rb-ink);clip-path:polygon(0 0,100% 0,100% calc(100% - var(--rb-cut)),calc(100% - var(--rb-cut)) 100%,0 100%)}
.rb-photo img{object-fit:cover;filter:grayscale(.35) contrast(1.05);transition:transform .4s var(--rb-ease)}
.rb-photo::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(196,3,6,.16),rgba(12,7,7,.28));mix-blend-mode:multiply;pointer-events:none}
.rb-hero__media .rb-photo{clip-path:none}
.rb-hero__media::after{content:"";position:absolute;inset:0;z-index:2;background:linear-gradient(180deg,var(--rb-black) 0,transparent 30%);pointer-events:none}

/* fleet */
.rb-filter{margin-bottom:var(--rb-s5)}
.rb-filter__label{display:block;font-family:var(--rb-fd);font-weight:600;font-size:var(--rb-t14);margin-bottom:var(--rb-s2);color:var(--rb-ink)}
.rb-filter__select{display:block;width:100%;min-height:48px;padding:0 var(--rb-s3);border:2px solid var(--rb-ink);background:#fff;font-family:var(--rb-fd);font-size:var(--rb-t14);color:var(--rb-ink);appearance:auto}
.rb-filter__select:focus-visible{outline:3px solid var(--rb-red);outline-offset:2px}
.rb-filter .rb-chips{display:none;margin-bottom:0}
.rb-chips{display:flex;flex-wrap:wrap;gap:var(--rb-s2);margin-bottom:var(--rb-s5)}
.rb-chip{min-height:44px;padding:0 var(--rb-s3);background:transparent;border:2px solid var(--rb-ink);font-family:var(--rb-fd);font-weight:600;font-size:var(--rb-t14);transition:background-color .2s var(--rb-ease),color .2s var(--rb-ease),border-color .2s var(--rb-ease)}
.rb-chip:hover{border-color:var(--rb-red);color:var(--rb-red)}
.rb-chip[aria-pressed="true"]{background:var(--rb-red);border-color:var(--rb-red);color:#fff}
@media (min-width:48rem){
  .rb-filter__label,.rb-filter__select{display:none}
  .rb-filter .rb-chips{display:flex}
}
.rb-strip{display:flex;align-items:flex-start;gap:var(--rb-s4);overflow-x:auto;scroll-snap-type:x proximity;padding:var(--rb-s2) var(--rb-gutter) var(--rb-s4);margin-inline:calc(var(--rb-gutter)*-1);scrollbar-color:var(--rb-red) var(--rb-line)}
.rb-card{display:flex;flex-direction:column;flex:0 0 min(82vw,320px);scroll-snap-align:start;background:#fff;border:1px solid var(--rb-line);border-radius:var(--rb-r-sm);box-shadow:var(--rb-shadow-1);transition:transform .25s var(--rb-ease),box-shadow .25s var(--rb-ease),border-color .25s var(--rb-ease)}
.rb-card:hover{transform:translateY(-6px);box-shadow:var(--rb-shadow-2);border-color:var(--rb-red)}
.rb-card:hover .rb-photo img{transform:scale(1.06)}
/* Brand artwork keeps its own colours: no tint, no grey wash. */
.rb-photo--plain img{filter:none}
.rb-photo--plain::after{content:none}
.rb-card__media{position:relative;padding:var(--rb-s2) var(--rb-s2) 0}
/* p.rb-rate outranks the .rb-root p reset, which was zeroing this badge's padding. */
.rb-root p.rb-rate{position:absolute;left:var(--rb-s3);bottom:var(--rb-s3);z-index:3;background:var(--rb-red);color:#fff;padding:var(--rb-s1) calc(var(--rb-s2) + 2px) var(--rb-s1) var(--rb-s2);font-family:var(--rb-fd);font-weight:800;font-size:var(--rb-t20);letter-spacing:-.02em;line-height:1;font-variant-numeric:tabular-nums;clip-path:polygon(0 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%)}
.rb-rate small{font-weight:600;font-size:var(--rb-t12);letter-spacing:0}
.rb-card--soon .rb-photo img{filter:grayscale(.7) contrast(1.02)}
.rb-soon{position:absolute;inset:var(--rb-s2) var(--rb-s2) 0;z-index:3;display:grid;place-content:center;justify-items:center;gap:var(--rb-s2);padding:var(--rb-s3);text-align:center;background:rgba(12,7,7,.66);color:#fff;
  clip-path:polygon(0 0,100% 0,100% calc(100% - var(--rb-cut)),calc(100% - var(--rb-cut)) 100%,0 100%)}
.rb-soon b{display:inline-flex;align-items:center;gap:var(--rb-s2);font-family:var(--rb-fd);font-weight:800;font-size:var(--rb-t20);letter-spacing:-.02em;line-height:1.1;text-transform:uppercase}
.rb-soon b i{width:10px;height:10px;background:var(--rb-red-hi);animation:rb-blink 1.6s ease-in-out infinite}
.rb-soon span{font-size:var(--rb-t12);line-height:1.4;color:var(--rb-mute-dark);max-width:20em}
@keyframes rb-blink{50%{opacity:.3}}
.rb-soon-tag{display:inline-flex;align-items:center;min-height:44px;padding-inline:var(--rb-s3);font-family:var(--rb-fd);font-weight:600;font-size:var(--rb-t14);color:var(--rb-mute);box-shadow:inset 0 0 0 2px var(--rb-line)}
.rb-card__body{display:flex;flex-direction:column;flex:1;padding:var(--rb-s3) var(--rb-s3) var(--rb-s3)}
.rb-card__cat{font-size:var(--rb-t12);color:var(--rb-red);font-weight:700;margin-bottom:var(--rb-s1)}
.rb-card__body .rb-h3{margin-bottom:var(--rb-s3)}
.rb-specs{display:grid;grid-template-columns:repeat(3,auto);justify-content:start;gap:var(--rb-s4);padding-block:var(--rb-s2);margin-bottom:var(--rb-s3);border-block:1px dashed var(--rb-line)}
.rb-specs dt{font-size:var(--rb-t12);color:var(--rb-mute)}
.rb-specs dd{font-weight:700;font-size:var(--rb-t14)}
.rb-card__desc{font-size:var(--rb-t14);color:var(--rb-mute);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-bottom:var(--rb-s3);min-height:3em}
.rb-more{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s var(--rb-ease)}
.rb-more--open{grid-template-rows:1fr}
.rb-more>div{overflow:hidden}
.rb-more ul{display:grid;gap:var(--rb-s2);padding-bottom:var(--rb-s3);font-size:var(--rb-t14)}
.rb-more li{display:flex;gap:var(--rb-s2);align-items:flex-start}
.rb-more li .rb-ic{color:var(--rb-red);margin-top:2px}
.rb-card__actions{display:flex;flex-wrap:wrap;gap:var(--rb-s2);align-items:center;margin-top:auto;padding-top:var(--rb-s4)}
.rb-card__actions .rb-btn{min-height:44px;padding-inline:var(--rb-s3);font-size:13px}
@media (min-width:64rem){.rb-card__actions{flex-wrap:nowrap}}
.rb-note{margin-top:var(--rb-s3)}

/* rates */
.rb-rates{align-items:start}
.rb-receipt{grid-column:1/-1;position:relative;background:#fff;border:1px solid var(--rb-line);padding:var(--rb-s5) var(--rb-s4);margin-bottom:var(--rb-s3);box-shadow:var(--rb-shadow-2)}
.rb-receipt::after{content:"";position:absolute;left:-1px;right:-1px;bottom:-10px;height:10px;background:linear-gradient(135deg,#fff 50%,transparent 50%) 0 0/20px 10px,linear-gradient(225deg,#fff 50%,transparent 50%) 0 0/20px 10px;filter:drop-shadow(0 1px 0 var(--rb-line))}
.rb-receipt__head{display:flex;justify-content:space-between;gap:var(--rb-s3);align-items:flex-start;padding-bottom:var(--rb-s3);border-bottom:2px solid var(--rb-ink);margin-bottom:var(--rb-s3)}
.rb-receipt__head b{font-family:var(--rb-fd);font-weight:800;font-size:var(--rb-t20);letter-spacing:-.02em;line-height:1.2;display:block}
.rb-receipt__row{padding-block:var(--rb-s3);border-bottom:1px dashed var(--rb-line)}
.rb-receipt__row h3{display:flex;justify-content:space-between;align-items:baseline;gap:var(--rb-s3);margin-bottom:var(--rb-s2)}
.rb-receipt__row h3 span{font-family:var(--rb-fb);font-weight:400;font-size:var(--rb-t14);color:var(--rb-mute);letter-spacing:0}
.rb-prices{display:grid;grid-template-columns:repeat(3,1fr);gap:var(--rb-s3);margin-bottom:var(--rb-s2)}
.rb-prices dt{font-size:var(--rb-t12);color:var(--rb-mute)}
.rb-prices dd{font-family:var(--rb-fd);font-weight:800;font-size:var(--rb-t20);letter-spacing:-.02em;line-height:1.2;font-variant-numeric:tabular-nums}
.rb-prices dd small{display:block;font-family:var(--rb-fb);font-weight:700;font-size:var(--rb-t12);letter-spacing:0;color:var(--rb-red)}
.rb-receipt__dep{font-size:var(--rb-t14)}
.rb-receipt__foot{margin-top:var(--rb-s4);display:flex;flex-direction:column;gap:var(--rb-s3)}
.rb-quickrates{width:100%;border-collapse:collapse;margin-bottom:var(--rb-s4);font-size:var(--rb-t14)}
.rb-quickrates th,.rb-quickrates td{padding-block:var(--rb-s2);border-bottom:1px dashed var(--rb-line)}
.rb-quickrates thead th{font-family:var(--rb-fd);font-weight:700;font-size:var(--rb-t12);text-transform:uppercase;letter-spacing:.04em;color:var(--rb-mute);text-align:right}
.rb-quickrates thead th:first-child{text-align:left}
.rb-quickrates tbody th{font-family:var(--rb-fd);font-weight:700;text-align:left}
.rb-quickrates td{text-align:right;font-variant-numeric:tabular-nums;font-weight:700}
.rb-barcode{height:40px;background:repeating-linear-gradient(90deg,var(--rb-ink) 0 2px,transparent 2px 5px,var(--rb-ink) 5px 6px,transparent 6px 10px,var(--rb-ink) 10px 13px,transparent 13px 16px)}
.rb-rates__side{grid-column:1/-1;display:grid;gap:var(--rb-s4);align-content:start}
.rb-policy{grid-column:1/-1}
.rb-incl{background:var(--rb-black);color:#fff;padding:var(--rb-s5) var(--rb-s4);clip-path:polygon(0 0,100% 0,100% calc(100% - var(--rb-cut)),calc(100% - var(--rb-cut)) 100%,0 100%)}
.rb-incl__head{text-transform:uppercase;letter-spacing:.04em}
.rb-incl__sub{font-size:var(--rb-t14);line-height:1.5;color:var(--rb-mute-dark);max-width:30em;margin-bottom:var(--rb-s3)}
.rb-incl__img{display:block;width:100%;height:auto;margin:var(--rb-s4) calc(var(--rb-s4)*-1) calc(var(--rb-s5)*-1)}
.rb-incl h3,.rb-addons h3,.rb-policy h3{margin-bottom:var(--rb-s3)}
.rb-incl li{display:flex;gap:var(--rb-s3);align-items:flex-start;padding-block:var(--rb-s2);font-size:var(--rb-t14);border-bottom:1px solid rgba(255,255,255,.14)}
.rb-incl li .rb-ic{color:var(--rb-red-hi);margin-top:1px}
.rb-addons li{display:flex;justify-content:space-between;gap:var(--rb-s3);padding-block:var(--rb-s2);border-bottom:1px dashed var(--rb-line);font-size:var(--rb-t14)}
.rb-addons li b{font-variant-numeric:tabular-nums;white-space:nowrap}
.rb-policy dl{display:grid;gap:var(--rb-s3)}
.rb-policy dt{font-family:var(--rb-fd);font-weight:700;font-size:var(--rb-t14)}
.rb-policy dd{font-size:var(--rb-t14);color:var(--rb-mute)}

/* requirements ticket */
.rb-ticket{display:grid;grid-template-columns:1fr;background:var(--rb-black);color:#fff;clip-path:polygon(0 0,100% 0,100% calc(100% - var(--rb-cut)),calc(100% - var(--rb-cut)) 100%,0 100%)}
.rb-ticket__stub{background:var(--rb-red);padding:var(--rb-s5) var(--rb-s4);display:flex;flex-direction:column;gap:var(--rb-s3);justify-content:space-between;border-bottom:2px dashed rgba(255,255,255,.7)}
.rb-ticket__stub .rb-display{font-size:var(--rb-t28)}
.rb-ticket__list{padding:var(--rb-s4);display:grid;gap:0}
.rb-req{display:grid;grid-template-columns:auto 1fr;gap:var(--rb-s3);padding-block:var(--rb-s3);border-bottom:1px solid rgba(255,255,255,.14)}
.rb-req:last-child{border-bottom:0}
.rb-req__n{display:grid;place-items:center;width:32px;height:32px;border:2px solid var(--rb-red-hi);font-family:var(--rb-fd);font-weight:800;font-size:var(--rb-t14)}
.rb-req h3{margin-bottom:var(--rb-s1)}
.rb-req p{font-size:var(--rb-t14);color:var(--rb-mute-dark)}
.rb-req__lead{grid-column:1/-1}
/* requirement posters: the artwork already carries its own headings and copy */
.rb-refs{display:grid;grid-template-columns:1fr;gap:var(--rb-s4);margin-top:var(--rb-s5)}
.rb-refs__img{display:block;width:100%;height:auto;clip-path:polygon(0 0,100% 0,100% calc(100% - var(--rb-cut)),calc(100% - var(--rb-cut)) 100%,0 100%)}

/* why us */
.rb-why{align-items:stretch}
.rb-why__hero{grid-column:1/-1;position:relative;background:var(--rb-red);color:#fff;padding:var(--rb-s5) var(--rb-s4);min-height:320px;display:flex;flex-direction:column;justify-content:flex-end;overflow:hidden;clip-path:polygon(0 0,100% 0,100% calc(100% - var(--rb-cut)),calc(100% - var(--rb-cut)) 100%,0 100%)}
.rb-why__hero .rb-photo{position:absolute;inset:0;aspect-ratio:auto;clip-path:none;opacity:.35}
.rb-why__hero>*:not(.rb-photo){position:relative;z-index:2}
.rb-why__hero .rb-display{font-size:var(--rb-t64);margin-bottom:var(--rb-s3)}
.rb-why__list{grid-column:1/-1;display:grid;gap:var(--rb-s5)}
.rb-why__item{border-top:2px solid var(--rb-ink);padding-top:var(--rb-s3)}
.rb-why__item .rb-ic{color:var(--rb-red);margin-bottom:var(--rb-s3)}
.rb-why__item .rb-h3{margin-bottom:var(--rb-s2)}
.rb-why__item p{color:var(--rb-mute);font-size:var(--rb-t14)}

/* how it works */
.rb-steps{position:relative}
.rb-track{position:absolute;left:27px;top:28px;bottom:28px;width:4px;background:var(--rb-line)}
.rb-track i{position:absolute;inset:0;background:var(--rb-red);transform:scaleY(var(--p,0));transform-origin:top}
.rb-steps ol{display:grid;gap:var(--rb-s6)}
.rb-step{position:relative;padding-left:80px;min-height:56px}
.rb-step__node{position:absolute;left:0;top:0;display:grid;place-items:center;width:56px;height:56px;background:var(--rb-ink);color:#fff;transition:background-color .3s var(--rb-ease);clip-path:polygon(0 0,100% 0,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%)}
.rb-step--on .rb-step__node{background:var(--rb-red)}
.rb-step h3{margin-bottom:var(--rb-s1)}
.rb-step p{color:var(--rb-mute);font-size:var(--rb-t14);max-width:30em}
.rb-step__n{font-family:var(--rb-fd);font-weight:700;font-size:var(--rb-t12);color:var(--rb-red)}

/* about */
.rb-about{align-items:center}
.rb-about__img{grid-column:1/-1;--ar:5/4}
.rb-about__txt{grid-column:1/-1}
.rb-about__txt p{margin-bottom:var(--rb-s3);color:var(--rb-mute-dark)}
.rb-mission{margin-top:var(--rb-s4);padding-left:var(--rb-s4);border-left:4px solid var(--rb-red)}
.rb-mission b{display:block;font-family:var(--rb-fd);font-weight:700;font-size:var(--rb-t20);line-height:1.3;color:#fff;margin-bottom:var(--rb-s2)}
.rb-stats{display:grid;grid-template-columns:1fr 1fr;gap:var(--rb-s5) var(--rb-s4);margin-top:var(--rb-s7);padding-top:var(--rb-s5);border-top:1px solid rgba(255,255,255,.2)}
.rb-stat b{display:block;font-family:var(--rb-fd);font-weight:800;font-size:var(--rb-t64);letter-spacing:-.04em;line-height:1;font-variant-numeric:tabular-nums}
.rb-stat span{font-size:var(--rb-t14);color:var(--rb-mute-dark)}

/* testimonials */
.rb-reviews{align-items:stretch}
.rb-review{grid-column:1/-1;display:flex;flex-direction:column;justify-content:space-between;gap:var(--rb-s4);padding:var(--rb-s4);background:#fff;border:1px solid var(--rb-line);border-radius:var(--rb-r-sm)}
.rb-review--lg{background:var(--rb-red);color:#fff;border-color:var(--rb-red);padding:var(--rb-s5) var(--rb-s4)}
.rb-review--lg blockquote{font-family:var(--rb-fd);font-weight:700;font-size:var(--rb-t28);letter-spacing:-.025em;line-height:1.2}
.rb-review blockquote{margin:0;font-size:var(--rb-t16)}
.rb-stars{display:flex;gap:2px;color:var(--rb-red)}
.rb-review--lg .rb-stars{color:#fff}
.rb-stars .rb-off{opacity:.25}
.rb-review footer b{display:block;font-family:var(--rb-fd);font-weight:700;font-size:var(--rb-t14)}
.rb-review footer span{font-size:var(--rb-t12);color:var(--rb-mute)}
.rb-review--lg footer span{color:var(--rb-mute-dark);color:#fff}

/* faq */
.rb-faq{align-items:start}
.rb-faq__side,.rb-faq__list{grid-column:1/-1}
.rb-acc{border-top:2px solid var(--rb-ink)}
.rb-acc:last-child{border-bottom:2px solid var(--rb-ink)}
.rb-acc__btn{display:flex;width:100%;align-items:center;justify-content:space-between;gap:var(--rb-s3);min-height:64px;padding:var(--rb-s3) 0;background:none;border:0;text-align:left;font-family:var(--rb-fd);font-weight:700;font-size:var(--rb-t16);letter-spacing:-.01em;line-height:1.3}
.rb-acc__btn:hover{color:var(--rb-red)}
.rb-acc__btn .rb-ic{color:var(--rb-red);transition:transform .25s var(--rb-ease)}
.rb-acc__btn[aria-expanded="true"] .rb-ic{transform:rotate(45deg)}
.rb-acc__panel{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s var(--rb-ease)}
.rb-acc__panel--open{grid-template-rows:1fr}
.rb-acc__panel>div{overflow:hidden}
.rb-acc__panel p{padding-bottom:var(--rb-s4);color:var(--rb-mute);max-width:40em}

/* contact */
.rb-contact{align-items:start}
.rb-contact__info,.rb-form{grid-column:1/-1}
.rb-info{display:grid;gap:var(--rb-s4);margin-bottom:var(--rb-s5)}
.rb-info li{display:flex;gap:var(--rb-s3);align-items:flex-start}
.rb-info .rb-ic{color:var(--rb-red-hi);margin-top:2px}
.rb-info b{display:block;font-family:var(--rb-fd);font-weight:700;font-size:var(--rb-t14)}
.rb-info a:hover{text-decoration:underline;text-underline-offset:4px}
.rb-map{position:relative;z-index:0;isolation:isolate;aspect-ratio:16/10;overflow:hidden;background:var(--rb-ink);
  clip-path:polygon(0 0,100% 0,100% calc(100% - var(--rb-cut)),calc(100% - var(--rb-cut)) 100%,0 100%)}
.rb-contact__info .rb-map{margin-top:var(--rb-s4)}
.rb-map__canvas{position:absolute;inset:0;width:100%;height:100%;background:var(--rb-ink);font-family:var(--rb-fb)}
.rb-map__loading{position:absolute;inset:0;display:grid;place-items:center;color:var(--rb-mute-dark);font-size:var(--rb-t14);
  background:linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px) 0 0/32px 32px,linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px) 0 0/32px 32px,var(--rb-ink)}
.rb-map .leaflet-tile-pane{filter:grayscale(.4) contrast(1.02)}
.rb-map .leaflet-bar{border:0;border-radius:0;box-shadow:var(--rb-shadow-2)}
.rb-map .leaflet-bar a{background:#fff;color:var(--rb-ink);border:0;border-bottom:1px solid var(--rb-line);border-radius:0}
.rb-map .leaflet-bar a:last-child{border-bottom:0}
.rb-map .leaflet-bar a:hover{background:var(--rb-red);color:#fff}
.rb-map .leaflet-control-attribution{background:rgba(255,255,255,.86);color:var(--rb-ink);font-size:11px}
.rb-map .leaflet-control-attribution a{color:var(--rb-red-deep);text-decoration:underline}
.rb-map .leaflet-popup-content-wrapper{background:var(--rb-black);color:#fff;border-radius:var(--rb-r-sm);box-shadow:var(--rb-shadow-2)}
.rb-map .leaflet-popup-content{margin:var(--rb-s3) var(--rb-s4);font-family:var(--rb-fb);font-size:var(--rb-t14);line-height:1.5}
.rb-map .leaflet-popup-tip{background:var(--rb-black)}
.rb-map .leaflet-container a.leaflet-popup-close-button{color:var(--rb-mute-dark)}
.rb-map .leaflet-container a.leaflet-popup-close-button:hover{color:#fff}
.rb-pin{background:none;border:0}
.rb-map :focus-visible{outline:3px solid var(--rb-red-hi);outline-offset:2px}
.rb-root .hidden{display:none}
.rb-socials{display:flex;gap:var(--rb-s2);margin-top:var(--rb-s4)}
.rb-socials a{display:grid;place-items:center;width:44px;height:44px;box-shadow:inset 0 0 0 2px currentColor;transition:background-color .2s var(--rb-ease),color .2s var(--rb-ease)}
.rb-socials a:hover{background:#fff;color:var(--rb-black)}
.rb-form{position:relative;background:#fff;color:var(--rb-ink);padding:var(--rb-s5) var(--rb-s4);clip-path:polygon(0 0,100% 0,100% calc(100% - var(--rb-cut)),calc(100% - var(--rb-cut)) 100%,0 100%)}
.rb-form .rb-h3{margin-bottom:var(--rb-s4)}
.rb-fields{display:grid;grid-template-columns:1fr;gap:var(--rb-s3);margin-bottom:var(--rb-s4)}
.rb-field label{display:block;font-weight:700;font-size:var(--rb-t14);margin-bottom:var(--rb-s1)}
.rb-field .rb-optional{font-weight:400;font-size:var(--rb-t12);color:var(--rb-mute);letter-spacing:0;text-transform:none}
.rb-field input,.rb-field select,.rb-field textarea{width:100%;min-height:48px;padding:var(--rb-s2) var(--rb-s3);font:inherit;color:var(--rb-ink);background:var(--rb-paper);border:2px solid var(--rb-line);border-radius:var(--rb-r-sm);transition:border-color .2s var(--rb-ease)}
.rb-field textarea{min-height:128px;resize:vertical}
.rb-field input:hover,.rb-field select:hover,.rb-field textarea:hover{border-color:var(--rb-mute)}
.rb-field input:focus-visible,.rb-field select:focus-visible,.rb-field textarea:focus-visible{outline:3px solid var(--rb-red);outline-offset:0;border-color:var(--rb-red)}
.rb-field--full{grid-column:1/-1}
.rb-field--err input,.rb-field--err select,.rb-field--err textarea,.rb-field--err .rb-pick{border-color:var(--rb-red);background:#FCF1F1}
.rb-err{margin-top:var(--rb-s1);font-size:var(--rb-t12);font-weight:700;color:var(--rb-red);line-height:1.4}
.rb-hint{margin-top:var(--rb-s1);font-size:var(--rb-t12);color:var(--rb-mute);line-height:1.4}
.rb-pick{display:flex;align-items:center;justify-content:space-between;gap:var(--rb-s3);width:100%;min-height:48px;padding:var(--rb-s2) var(--rb-s3);background:var(--rb-paper);border:2px solid var(--rb-line);border-radius:var(--rb-r-sm);text-align:left;font-size:var(--rb-t16);color:var(--rb-mute);transition:border-color .2s var(--rb-ease)}
.rb-pick:hover{border-color:var(--rb-mute)}
.rb-pick .rb-ic{color:var(--rb-red)}
.rb-pick--set{color:var(--rb-ink);font-weight:700}
.rb-pick__panel{display:grid;grid-template-columns:1fr;gap:var(--rb-s3);margin-top:var(--rb-s2);padding:var(--rb-s3);background:#fff;border:2px dashed var(--rb-line)}
.rb-map--form{aspect-ratio:16/11;margin-bottom:var(--rb-s2)}
.rb-form__alert{margin-bottom:var(--rb-s3);padding:var(--rb-s2) var(--rb-s3);border-left:4px solid var(--rb-red);background:#FCF1F1;color:var(--rb-red);font-size:var(--rb-t14);font-weight:700}
.rb-form__ok{display:grid;grid-template-columns:auto 1fr;gap:var(--rb-s2);margin-bottom:var(--rb-s3);padding:var(--rb-s3);border-left:4px solid var(--rb-ink);background:var(--rb-paper);font-size:var(--rb-t14)}
.rb-form__ok>.rb-ic{color:var(--rb-red);margin-top:2px}
.rb-form__ok b{display:block;font-family:var(--rb-fd);font-weight:700}
.rb-form__ok p{color:var(--rb-mute);margin-top:var(--rb-s1)}
.rb-form__ok .rb-btn{margin-top:var(--rb-s3)}
.rb-form__busy{position:absolute;inset:0;z-index:3;display:grid;place-content:center;justify-items:center;gap:var(--rb-s3);padding:var(--rb-s4);text-align:center;background:rgba(255,255,255,.86);backdrop-filter:blur(2px);font-family:var(--rb-fd);font-weight:700;font-size:var(--rb-t14);color:var(--rb-red-deep);text-transform:uppercase;letter-spacing:.08em}
.rb-form__busy p{max-width:24em;line-height:1.4}
.rb-spinner{width:34px;height:34px;border:3px solid rgba(196,3,6,.2);border-top-color:var(--rb-red);border-radius:999px;animation:rb-spin .8s linear infinite}
@keyframes rb-spin{to{transform:rotate(360deg)}}
.rb-sent{display:grid;place-content:center;justify-items:center;text-align:center;gap:var(--rb-s2)}
.rb-sent__icon{display:grid;place-items:center;width:64px;height:64px;margin-bottom:var(--rb-s2);background:var(--rb-red);color:#fff;clip-path:polygon(0 0,100% 0,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%)}
.rb-sent h3{font-size:var(--rb-t28);line-height:1.15;max-width:20em}
.rb-sent p{color:var(--rb-mute);font-size:var(--rb-t14);line-height:1.55;max-width:34em}
.rb-sent .rb-btn{margin-top:var(--rb-s3)}

/* footer */
.rb-footer{background:var(--rb-black);color:#fff;padding-block:var(--rb-s7) var(--rb-s5)}
.rb-footer__grid{display:grid;grid-template-columns:1fr;gap:var(--rb-s6)}
.rb-footer h3{font-family:var(--rb-fd);font-weight:700;font-size:var(--rb-t14);margin-bottom:var(--rb-s3)}
.rb-footer li{margin-bottom:var(--rb-s1)}
.rb-footer li a{display:inline-flex;align-items:center;min-height:36px;font-size:var(--rb-t14);color:var(--rb-mute-dark)}
.rb-footer li a:hover{color:#fff;text-decoration:underline;text-underline-offset:4px}
.rb-footer p{font-size:var(--rb-t14);color:var(--rb-mute-dark);max-width:26em;margin-top:var(--rb-s3)}
.rb-copy{margin-top:var(--rb-s7);padding-top:var(--rb-s4);border-top:1px solid rgba(255,255,255,.16);font-size:var(--rb-t12);color:var(--rb-mute-dark)}

/* reveal */
.rb-js .rb-rv{opacity:0;transform:translateY(16px);transition:opacity .4s var(--rb-ease) calc(var(--d,0)*70ms),transform .4s var(--rb-ease) calc(var(--d,0)*70ms)}
.rb-js .rb-rv.rb-in{opacity:1;transform:none}

/* tablet */
@media (min-width:768px){
  .rb-root{--rb-gutter:32px}
  .rb-trust__row{grid-template-columns:repeat(4,1fr)}
  .rb-fields{grid-template-columns:1fr 1fr}
  .rb-pick__panel{grid-template-columns:1fr 1fr}
  .rb-why__list{grid-template-columns:1fr 1fr;column-gap:var(--rb-s5)}
  .rb-why__item:nth-child(even){margin-top:var(--rb-s6)}
  .rb-stats{grid-template-columns:repeat(4,1fr)}
  .rb-review--lg{grid-column:span 7}
  .rb-review--md{grid-column:span 5}
  .rb-review--sm{grid-column:span 4}
  .rb-footer__grid{grid-template-columns:1.4fr 1fr 1.2fr}
  .rb-ticket{grid-template-columns:260px 1fr}
  .rb-ticket__stub{border-bottom:0;border-right:2px dashed rgba(255,255,255,.7)}
  .rb-ticket__list{grid-template-columns:1fr 1fr;column-gap:var(--rb-s5);padding:var(--rb-s5)}
  .rb-refs{grid-template-columns:1fr 1fr;gap:var(--rb-s4);align-items:start}
}

/* desktop */
@media (min-width:1024px){
  .rb-sec{padding-block:var(--rb-s8)}
  .rb-nav__links{display:flex}
  .rb-nav__cta{display:inline-flex}
  .rb-burger,.rb-drawer,.rb-scrim{display:none}
  .rb-hero__copy{padding-top:var(--rb-s8);padding-bottom:var(--rb-s6);min-height:640px}
  .rb-hero__copy p{font-size:1.375rem;max-width:30em}
  .rb-hero h1{max-width:8em}
  .rb-hero__media{position:absolute;top:0;right:0;bottom:0;width:56%;margin:0;aspect-ratio:auto}
  .rb-hero__media::before{content:"";position:absolute;inset:0;z-index:2;background:linear-gradient(90deg,var(--rb-black) 0,rgba(12,7,7,.55) 35%,transparent 70%);pointer-events:none}
  .rb-hero__tag{left:auto;right:var(--rb-s6);bottom:var(--rb-s6)}
  .rb-trust__row{gap:var(--rb-s6)}
  .rb-strip{margin-inline:0;padding-inline:0;padding-right:var(--rb-gutter)}
  .rb-card{flex-basis:340px}
  .rb-receipt{grid-column:1/8;margin-bottom:0;padding:var(--rb-s6)}
  .rb-rates__side{grid-column:8/-1}
  .rb-policy{grid-column:1/-1;margin-top:var(--rb-s5)}
  .rb-policy dl{grid-template-columns:1fr 1fr;grid-template-rows:repeat(2,auto);grid-auto-flow:column;column-gap:var(--rb-s6);row-gap:var(--rb-s4);align-items:start}
  .rb-why__hero{grid-column:1/6;min-height:520px;padding:var(--rb-s6)}
  .rb-why__list{grid-column:7/-1;align-content:start}
  .rb-steps ol{grid-template-columns:repeat(4,1fr);gap:var(--rb-s5)}
  .rb-track{left:28px;right:28px;top:28px;bottom:auto;width:auto;height:4px}
  .rb-track i{transform:scaleX(var(--p,0));transform-origin:left}
  .rb-step{padding:80px 0 0}
  .rb-about__img{grid-column:1/6;--ar:4/5}
  .rb-about__txt{grid-column:7/-1}
  .rb-faq__side{grid-column:1/5;position:sticky;top:112px}
  .rb-faq__list{grid-column:6/-1}
  .rb-contact__info{grid-column:1/6}
  .rb-form{grid-column:7/-1;padding:var(--rb-s6)}
  .rb-footer__grid{gap:var(--rb-s8)}
}

/* mobile hero: the photo sits behind the copy instead of below it */
@media (max-width:1023px){
  .rb-hero__top{position:relative}
  .rb-hero__media{position:absolute;inset:0;margin:0;aspect-ratio:auto}
  .rb-hero__media::after{background:linear-gradient(180deg,rgba(12,7,7,.82) 0%,rgba(12,7,7,.55) 40%,rgba(12,7,7,.88) 100%)}
  .rb-hero__copy{padding-bottom:var(--rb-s9)}
}

@media (min-width:1024px) and (max-width:1199px){
  .rb-nav__links{gap:var(--rb-s3)}
}

@media (min-width:1440px){
  .rb-root{--rb-max:1320px}
}

@media (prefers-reduced-motion:reduce){
  html:has(.rb-root){scroll-behavior:auto}
  .rb-soon b i{animation:none}
  .rb-root *,.rb-root *::before,.rb-root *::after{transition-duration:.01ms!important;animation-duration:.01ms!important}
  .rb-js .rb-rv{opacity:1;transform:none}
  .rb-hero__par{transform:none}
  .rb-card:hover{transform:none}
}
`;
