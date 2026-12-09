// Festival animations — one distinct 10s scene per festival.
// Every scene is a self-contained HTML document (safe to drop into an iframe).
// Keep FLYOVER_DURATION and the 10s CSS timelines in sync. Increment `version` to replay an updated effect.
export const FLYOVER_DURATION = 10000;

/* ---------- shared palette + SVG defs ---------- */
const gold = `<linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#FFF3BF"/><stop offset=".45" stop-color="#D7B64B"/><stop offset="1" stop-color="#98631D"/></linearGradient><linearGradient id="purple" x2="1" y2="1"><stop stop-color="#A35AC5"/><stop offset="1" stop-color="#510A68"/></linearGradient><linearGradient id="rose" x2="1" y2="1"><stop stop-color="#FFB4C9"/><stop offset=".5" stop-color="#E34D81"/><stop offset="1" stop-color="#9F2455"/></linearGradient><linearGradient id="green" x2="1" y2="1"><stop stop-color="#B6D77B"/><stop offset="1" stop-color="#285B3C"/></linearGradient>`;
const extras = `<radialGradient id="flame" cx=".5" cy=".7" r=".6"><stop stop-color="#FFF7D0"/><stop offset=".5" stop-color="#FFB23C"/><stop offset="1" stop-color="#FF5A1F"/></radialGradient><radialGradient id="halo"><stop stop-color="#FFD66B" stop-opacity=".85"/><stop offset="1" stop-color="#FFD66B" stop-opacity="0"/></radialGradient><path id="hrt" d="M0 14-15 0C-23-9-9-23 0-11 9-23 23-9 15 0Z"/>`;

/* ---------- artwork (320x340 boxes, centre-anchored when flown) ---------- */
const art = {
  ugadi: `<path d="M154 113Q102 21 58 45 66 105 151 132M164 112Q210 24 263 48 249 111 168 132M155 105Q142 29 167 17 204 54 170 112" fill="url(#green)" stroke="#E6EBA7" stroke-width="3"/><path d="M160 108C110 94 120 35 160 32 201 35 211 94 160 108Z" fill="#92502F" stroke="#F0C784" stroke-width="3"/><path d="M139 44q-18 38 10 53m25-54q18 30-2 53" fill="none" stroke="#E2A56C" stroke-width="3"/><ellipse cx="160" cy="124" rx="78" ry="17" fill="url(#gold)" stroke="#FFF0B5" stroke-width="3"/><path d="M95 125Q105 147 73 179 40 257 119 285H201Q280 257 247 179 215 147 225 125Z" fill="url(#gold)" stroke="#FFF0B5" stroke-width="4"/><path d="M82 170Q160 194 238 170M72 219Q160 246 248 219M93 263Q160 280 227 263" fill="none" stroke="#A84B43" stroke-width="8"/><path d="M117 209q43-40 86 0-43 40-86 0z" fill="#8D3A73" stroke="#FFF0B5" stroke-width="2"/><circle cx="160" cy="209" r="13" fill="#FFF0B5"/>`,
  eid: `<path d="M199 36A123 123 0 1 0 270 229 111 111 0 0 1 199 36Z" fill="url(#gold)" stroke="#FFF5C8" stroke-width="4"/><path d="M165 51A106 106 0 0 0 237 247" fill="none" stroke="#FFF6D4" stroke-opacity=".8" stroke-width="3"/><path d="M239 76l12 32 34 2-27 21 9 33-28-19-28 19 9-33-27-21 34-2z" fill="#FFF1B8" stroke="#C68C32" stroke-width="3"/>`,
  rakhi: `<path d="M13 142Q51 95 111 149M13 160Q51 113 111 167M13 178Q51 131 111 185M209 149Q269 95 307 142M209 167Q269 113 307 160M209 185Q269 131 307 178" fill="none" stroke="#C8456D" stroke-width="7" stroke-linecap="round"/><path d="M13 160Q51 113 111 167M209 167Q269 113 307 160" fill="none" stroke="#FFF0B5" stroke-width="3"/><circle cx="160" cy="160" r="87" fill="url(#gold)" stroke="#FFF0B5" stroke-width="3"/><circle cx="160" cy="160" r="76" fill="#A23A70" stroke="#F5D58D" stroke-width="3"/><g fill="#F6CA75" stroke="#FFF0B5" stroke-width="1.5">${Array.from({ length: 12 }, (_, i) => `<ellipse cx="160" cy="102" rx="12" ry="24" transform="rotate(${i * 30} 160 160)"/>`).join("")}</g><circle cx="160" cy="160" r="36" fill="url(#purple)" stroke="#FFF0B5" stroke-width="4"/><path d="M160 134l8 17 19 3-14 13 4 19-17-10-17 10 4-19-14-13 19-3Z" fill="url(#gold)"/>`,
  kite: `<path d="M0-52 34 0 0 62-34 0Z" fill="url(#purple)" stroke="#FFF0B5" stroke-width="3"/>`,
};

/* ---------- optional flyover helper (kept for API compatibility) ---------- */
const paths = {
  soar: [
    [0, "-55vmin", "85vh", -24],
    [20, "16vw", "48vh", 12],
    [40, "40vw", "22vh", -13],
    [60, "62vw", "48vh", 17],
    [80, "84vw", "26vh", -10],
    [100, "calc(100vw + 55vmin)", "-45vmin", 22],
  ],
  sweep: [
    [0, "-55vmin", "57vh", -14],
    [20, "18vw", "35vh", 9],
    [40, "39vw", "55vh", -8],
    [60, "61vw", "33vh", 8],
    [80, "84vw", "52vh", -7],
    [100, "calc(100vw + 55vmin)", "35vh", 14],
  ],
  glide: [
    [0, "calc(100vw + 55vmin)", "28vh", 13],
    [20, "82vw", "34vh", -6],
    [40, "60vw", "53vh", 5],
    [60, "39vw", "39vh", -5],
    [80, "17vw", "60vh", 6],
    [100, "-55vmin", "68vh", -12],
  ],
};
export function createFestivalFlyover({
  artwork,
  path = "sweep",
  duration = FLYOVER_DURATION,
  size = "clamp(140px, 43vmin, 340px)",
}) {
  const frames = paths[path] || paths.sweep;
  const keyframes = frames
    .map(
      ([at, x, y, angle]) =>
        `${at}%{transform:translate3d(${x},${y},0) rotate(${angle}deg)}`,
    )
    .join("");
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>*{box-sizing:border-box}html,body{margin:0;width:100%;height:100%;overflow:hidden;background:transparent;pointer-events:none}.flyover{position:absolute;top:0;left:0;width:0;height:0;animation:travel ${duration}ms linear both;will-change:transform}.artwork{position:absolute;width:${size};height:auto;max-width:48vw;transform:translate(-50%,-50%);overflow:visible;filter:drop-shadow(0 7px 8px #26083F55);animation:arrive ${duration}ms linear both}@keyframes travel{${keyframes}}@keyframes arrive{0%,100%{opacity:0}8%,92%{opacity:1}}@media(prefers-reduced-motion:reduce){.flyover{display:none;animation:none}.artwork{animation:none}}</style></head><body><div class="flyover" aria-hidden="true"><svg class="artwork" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 340" focusable="false"><defs>${gold}</defs>${artwork}</svg></div></body></html>`;
}

/* ---------- scene scaffolding ---------- */
const scene = (body, css = "", script = "") =>
  `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:transparent;pointer-events:none}body{animation:sceneFade 10s both}svg.stage{width:100%;height:100%;position:absolute;inset:0}@keyframes sceneFade{0%,100%{opacity:0}6%,92%{opacity:1}}${css}@media(prefers-reduced-motion:reduce){body{display:none}}</style></head><body>${body}${script ? `<script>${script}</script>` : ""}</body></html>`;
const svg = (content) =>
  `<svg class="stage" viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg"><defs>${gold}${extras}</defs>${content}</svg>`;
const cfg = (html) => ({
  enabled: true,
  version: 4,
  duration: FLYOVER_DURATION,
  oncePerSession: false,
  html,
});

/* ---------- particle engine: holi powder clouds + new-year fireworks ---------- */
const canvas =
  '<canvas id="fx" style="position:absolute;inset:0;width:100%;height:100%"></canvas><div id="big" style="position:absolute;inset:0;display:grid;place-items:center;text-align:center;font:700 clamp(40px,12vmin,130px)/1.05 Georgia,serif;color:#F7DC95;text-shadow:0 4px 28px #26083F;opacity:0"></div>';
const engine = (mode, year) =>
  `const mode=${JSON.stringify(mode)},year=${JSON.stringify(String(year))},c=document.getElementById('fx'),big=document.getElementById('big'),x=c.getContext('2d');
let w,h,ps=[],last=0,t0=performance.now(),next=0;
function size(){const d=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0)}
size();addEventListener('resize',size);
const holi=mode==='holi';
const COL=holi?['#ff2e8a','#ffd100','#00c2d1','#7b2ff7','#ff7a00','#43d17a']:['#ffe9a8','#ff5c8a','#6fe3ff','#b88cff','#ffb347'];
const pick=()=>COL[Math.floor(Math.random()*COL.length)];
function puff(side){const y=h*(.18+Math.random()*.64),col=pick(),dir=side<0?1:-1,ox=side<0?-20:w+20;
 for(let i=0;i<9;i++)ps.push({k:'c',a:ox,b:y+(Math.random()-.5)*90,vx:dir*(w*.22+Math.random()*w*.2),vy:(Math.random()-.5)*90,r:30+Math.random()*30,g:70+Math.random()*50,life:1.6+Math.random()*.8,max:2.4,c:col});
 for(let i=0;i<46;i++)ps.push({k:'g',a:ox,b:y,vx:dir*(w*.25+Math.random()*w*.35),vy:(Math.random()-.5)*260,r:1+Math.random()*2.2,life:1+Math.random()*1.2,max:2.2,c:col});}
function burst(a,b){const col=pick(),col2=pick(),n=70,sp=110+Math.random()*90;
 for(let i=0;i<n;i++){const an=i/n*Math.PI*2,s=sp*(i%2?1:.62);ps.push({k:'s',a,b,vx:Math.cos(an)*s,vy:Math.sin(an)*s,r:1.6+Math.random(),life:1.3+Math.random()*.5,max:1.8,c:i%2?col:col2});}}
function rocket(){const a=w*(.15+Math.random()*.7),tb=h*(.15+Math.random()*.35),T=.7;ps.push({k:'r',a,b:h,vx:0,vy:-(h-tb)/T,life:T,max:T,c:'#fff0b5',r:2.6});}
function tick(now){const t=(now-t0)/1000,dt=Math.min(.04,(now-(last||now))/1000);last=now;
 if(t>10){x.clearRect(0,0,w,h);return}
 x.globalCompositeOperation='destination-out';x.fillStyle='rgba(0,0,0,'+(holi?1:.2)+')';x.fillRect(0,0,w,h);
 x.globalCompositeOperation=holi?'source-over':'lighter';
 if(holi){if(t>.3&&t<8.4&&t>=next){puff(-1);puff(1);next=t+1.1}}
 else{
  if(t<3.2){const f=t%1;big.textContent=String(3-Math.floor(t));big.style.opacity=String(1-f*f);big.style.transform='scale('+(1.3-.3*f)+')';}
  else{if(t>=3.2&&t<8.2&&t>=next){rocket();next=t+.75}
   big.style.transform='none';
   if(!big.dataset.set){big.dataset.set='1';big.innerHTML='Happy New Year<br>'+year}
   big.style.opacity=String(Math.max(0,Math.min((t-4.6)/1,(10-t)/1.2,1)));}
 }
 const out=[];
 for(const p of ps){p.life-=dt;
  if(p.k==='r'){p.b+=p.vy*dt;if(p.life<=0){burst(p.a,p.b);continue}}
  else{if(p.life<=0)continue;p.a+=p.vx*dt;p.b+=p.vy*dt;
   if(p.k==='s'){p.vx*=.985;p.vy=p.vy*.985+55*dt}
   if(p.k==='g'){p.vy+=40*dt}
   if(p.k==='c'){p.vx*=.96;p.r+=p.g*dt}}
  const al=Math.min(1,p.life/p.max*2);
  if(p.k==='c'){const g=x.createRadialGradient(p.a,p.b,0,p.a,p.b,p.r);g.addColorStop(0,p.c);g.addColorStop(1,p.c+'00');x.globalAlpha=al*.5;x.fillStyle=g;x.beginPath();x.arc(p.a,p.b,p.r,0,6.2832);x.fill()}
  else{x.globalAlpha=Math.min(1,al*1.4);x.fillStyle=p.c;x.beginPath();x.arc(p.a,p.b,p.r,0,6.2832);x.fill()}
  out.push(p)}
 ps=out;x.globalAlpha=1;requestAnimationFrame(tick)}
requestAnimationFrame(tick);`;
const holiYear = "";
const nyYear = (() => {
  const d = new Date();
  return d.getMonth() >= 6 ? d.getFullYear() + 1 : d.getFullYear();
})();

/* ---------- 1. Sankranti: three kites crossing the sky, tails swaying ---------- */
const kite = (a, b, c) =>
  `<g class="bob"><g class="tail"><path d="M0 60C-18 85 18 100 0 125S-18 160 0 185" fill="none" stroke="#F9E5A1" stroke-width="3"/>${[85, 125, 165].map((y, i) => `<path d="M0 ${y}l-9-8v16zM0 ${y}l9-8v16z" fill="${[a, b, c][i]}"/>`).join("")}</g><path d="M0-52 34 0 0 62-34 0Z" fill="${a}" stroke="#FFF0B5" stroke-width="3"/><path d="M0-52 34 0H0Z" fill="${b}"/><path d="M0 62-34 0H0Z" fill="${c}"/><path d="M0-52V62M-34 0H34" stroke="#FFF0B5" stroke-width="2"/></g>`;
const sankranti = scene(
  svg(
    `<g class="fly f1"><g transform="scale(1.2)">${kite("#F28B39", "#E24D80", "#26A8A5")}</g></g><g class="fly f2"><g transform="scale(.9)">${kite("#78339F", "#F4A23C", "#E24D80")}</g></g><g class="fly f3"><g transform="scale(.7)">${kite("#26A8A5", "#FFD66B", "#78339F")}</g></g>`,
  ),
  `.bob{animation:tilt 2.4s ease-in-out infinite alternate}.tail{transform-origin:0 60px;animation:sway 1.1s ease-in-out infinite alternate}.f1{animation:fa 10s cubic-bezier(.4,.1,.5,.9) both}.f2{animation:fb 10s cubic-bezier(.4,.1,.5,.9) both}.f3{animation:fc 10s linear both}@keyframes tilt{from{rotate:-9deg}to{rotate:9deg}}@keyframes sway{from{rotate:-10deg}to{rotate:10deg}}@keyframes fa{0%{transform:translate(-140px,540px)}50%{transform:translate(380px,150px)}100%{transform:translate(960px,-160px)}}@keyframes fb{0%{transform:translate(940px,470px)}50%{transform:translate(470px,260px)}100%{transform:translate(-140px,60px)}}@keyframes fc{0%{transform:translate(-120px,300px)}100%{transform:translate(940px,120px)}}`,
);

/* ---------- 2. Holi: powder clouds thrown from both sides ---------- */
const holi = scene(canvas, "", engine("holi", holiYear));

/* ---------- 3. Ugadi: toran drops in, kalash glows, six tastes orbit ---------- */
const tastes = [
  "#F4A23C",
  "#E8D44D",
  "#E24D80",
  "#7FB05B",
  "#C0502B",
  "#F6EFD2",
];
const ugadi = scene(
  svg(
    `<circle class="aura" cx="400" cy="265" r="190" fill="url(#halo)"/><g class="orbit" transform="translate(400 265)"><g class="spin">${tastes.map((c, i) => `<circle cx="${Math.cos((i / 6) * 6.2832) * 165}" cy="${Math.sin((i / 6) * 6.2832) * 165}" r="11" fill="${c}" stroke="#FFF0B5" stroke-width="2"/>`).join("")}</g></g><g class="toran"><path d="M30 40Q400 150 770 40" fill="none" stroke="#D7B64B" stroke-width="6"/>${Array.from({ length: 13 }, (_, i) => `<g transform="translate(${30 + i * 61.7} ${40 + Math.sin((i / 12) * Math.PI) * 55})"><g class="leaf" style="animation-delay:-${(i % 5) * 0.4}s"><path d="M0 0Q-34 36 0 78 34 36 0 0" fill="#568C43" stroke="#B6D77B" stroke-width="2"/><path d="M0 6V70" stroke="#B6D77B" stroke-width="1.5"/><circle cy="84" r="8" fill="#FFB744"/></g></g>`).join("")}</g><g class="kalash" transform="translate(301 160) scale(.62)">${art.ugadi}</g>`,
  ),
  `.toran{animation:hang 10s both}.leaf{animation:leaf 2.2s ease-in-out infinite alternate}.kalash{animation:appear 10s both}.spin{animation:orbit 10s linear both}.aura{animation:appear 10s both}@keyframes hang{0%{transform:translateY(-200px)}18%{transform:translateY(8px)}24%,90%{transform:translateY(0)}100%{transform:translateY(-200px)}}@keyframes leaf{from{rotate:-6deg}to{rotate:6deg}}@keyframes appear{0%,15%{opacity:0}35%,90%{opacity:1}100%{opacity:0}}@keyframes orbit{from{rotate:0deg}to{rotate:200deg}}`,
);

/* ---------- 4. Eid: crescent rises among twinkling stars, lanterns glow ---------- */
const lantern = (a, d) =>
  `<g class="lantern" style="transform-origin:${a}px 0px;animation-delay:${d}s"><path d="M${a} 0V140" stroke="#EBD58A" stroke-width="3"/><circle cx="${a}" cy="200" r="70" fill="url(#halo)" class="pulse"/><path d="M${a - 24} 152l24-18 24 18v62l-24 18-24-18z" fill="#D7B64B" stroke="#FFF0B5" stroke-width="3"/><rect x="${a - 12}" y="162" width="24" height="42" rx="6" fill="#FFF5C8"/><path d="M${a - 6} 232l6 18 6-18z" fill="#D7B64B"/></g>`;
const stars = Array.from(
  { length: 22 },
  (_, i) =>
    `<circle class="tw" style="animation-delay:-${(i * 0.37) % 3}s" cx="${(i * 97 + 40) % 780}" cy="${(i * 53 + 20) % 300}" r="${i % 3 ? 1.8 : 2.8}" fill="#FFF5C8"/>`,
).join("");
const eid = scene(
  svg(
    `${stars}<g transform="translate(260 40)"><g class="moon">${`<g transform="scale(.8)">${art.eid}</g>`}</g></g>${lantern(110, 0)}${lantern(690, -1)}`,
  ),
  `.moon{animation:moon 10s both}.tw{animation:twinkle 3s ease-in-out infinite}.lantern{animation:swing 2.4s ease-in-out infinite alternate}.pulse{animation:twinkle 2.4s ease-in-out infinite}@keyframes moon{0%{opacity:0;transform:translateY(120px) rotate(-12deg)}30%,90%{opacity:1;transform:translateY(0) rotate(0)}100%{opacity:0}}@keyframes twinkle{0%,100%{opacity:.25}50%{opacity:1}}@keyframes swing{from{rotate:-6deg}to{rotate:6deg}}`,
);

/* ---------- 5. Ganesh Chaturthi: lotus blooms around a golden modak ---------- */
const petal = (a, s, fill) =>
  `<path d="M0 0C-26-30-28-80 0-118 28-80 26-30 0 0Z" transform="rotate(${a}) scale(${s})" fill="${fill}" stroke="#FFF0B5" stroke-width="2"/>`;
const ring = (n, s, fill, off, d) =>
  `<g class="bloom" style="--d:${d}s">${Array.from({ length: n }, (_, i) => petal(off + (360 / n) * i, s, fill)).join("")}</g>`;
const ganesh = scene(
  svg(
    `<circle class="halo" cx="400" cy="250" r="230" fill="url(#halo)"/><g transform="translate(400 255)">${ring(12, 1.35, "#D93F7A", 0, 0.2)}${ring(10, 1.1, "#F27AA6", 18, 0.9)}${ring(8, 0.82, "#FFC2D6", 0, 1.6)}<g class="modak"><path d="M0-40C14-22 26-8 26 8 26 24 13 32 0 32S-26 24-26 8C-26-8-14-22 0-40Z" fill="url(#gold)" stroke="#FFF0B5" stroke-width="3"/><path d="M-14-6Q0 8 14-6M-18 10Q0 24 18 10" fill="none" stroke="#98631D" stroke-width="2.5"/></g></g>${Array.from({ length: 20 }, (_, i) => `<ellipse class="petal" style="animation-delay:${(i % 10) * 0.45}s;--dx:${(i % 2 ? 1 : -1) * (20 + (i % 5) * 12)}px" cx="${(i * 41) % 800}" cy="-20" rx="8" ry="14" fill="${i % 2 ? "#F7A6BF" : "#FFB744"}"/>`).join("")}`,
  ),
  `.bloom{animation:bloom 2.2s cubic-bezier(.2,.9,.2,1) both;animation-delay:var(--d)}.modak{animation:modak 10s both}.halo{animation:appear 10s both}.petal{animation:fall 5.2s linear infinite}@keyframes bloom{from{scale:.05;opacity:0}to{scale:1;opacity:1}}@keyframes modak{0%,22%{opacity:0;scale:.2}34%,90%{opacity:1;scale:1}100%{opacity:0}}@keyframes appear{0%{opacity:0}30%,90%{opacity:1}100%{opacity:0}}@keyframes fall{from{transform:translate(0,0) rotate(0)}to{transform:translate(var(--dx),540px) rotate(40deg)}}`,
);

/* ---------- 6. Dussehra: arrow strikes Ravana, ten heads burst into embers ---------- */
const dussehra = scene(
  svg(
    `<circle class="glow" cx="650" cy="230" r="160" fill="url(#halo)"/><g transform="translate(100 250)"><path d="M0-100Q145 0 0 100" fill="none" stroke="#D7B64B" stroke-width="12"/><path d="M0-100L-35 0 0 100" stroke="#FFF0B5" stroke-width="3" fill="none" class="string"/></g><g class="arrow" stroke="#FFF0B5" stroke-width="5"><path d="M65 250H190"/><path d="M190 250l-20-10v20z" fill="#D7B64B"/></g><g transform="translate(650 250)"><g class="body"><path d="M-65 135V40Q0-15 65 40V135Z" fill="#793A9B" stroke="#D7B64B" stroke-width="4"/></g>${Array.from({ length: 10 }, (_, i) => `<g transform="translate(${(i - 4.5) * 24} ${-30 - Math.abs(i - 4.5) * 5})"><g class="head" style="--dx:${(i - 4.5) * 40}px;--dl:${i * 0.06}s"><circle r="15" fill="#DCA16B"/><path d="M-15-10l-4-20 19 10 19-10-4 20z" fill="#D7B64B"/><path d="M-8 5q8-9 16 0" stroke="#26083F" stroke-width="3" fill="none"/></g></g>`).join("")}</g><circle class="wave" cx="650" cy="250" r="60" fill="none" stroke="#FFD66B" stroke-width="5"/><g transform="translate(650 250)">${Array.from({ length: 22 }, (_, i) => `<circle class="ember" style="--ax:${Math.cos(i * 2.4) * (90 + (i % 5) * 30)}px;--ay:${Math.sin(i * 2.4) * (90 + (i % 4) * 35) - 60}px" r="${3 + (i % 3)}" fill="${i % 2 ? "#FFD66B" : "#FF8A3C"}"/>`).join("")}</g>`,
  ),
  `.glow{animation:flare 10s both}.arrow{animation:shoot 10s both}.string{animation:release 10s both}.body{animation:vanish 10s both}.head{animation:headfly 10s ease-in both;animation-delay:var(--dl)}.wave{transform-origin:650px 250px;animation:wave 10s ease-out both}.ember{animation:ember 10s ease-out both}@keyframes flare{0%,38%{opacity:0}45%{opacity:1}100%{opacity:0}}@keyframes shoot{0%,30%{transform:translateX(-25px)}40%{transform:translateX(485px)}41%,100%{opacity:0;transform:translateX(485px)}}@keyframes release{0%,30%{opacity:1}32%,100%{opacity:.4}}@keyframes vanish{0%,42%{opacity:1}62%,100%{opacity:0}}@keyframes headfly{0%,41%{transform:none;opacity:1}75%{transform:translate(var(--dx),-170px) scale(.2);opacity:0}100%{opacity:0}}@keyframes wave{0%,40%{opacity:0;transform:scale(.2)}43%{opacity:1}75%,100%{opacity:0;transform:scale(4)}}@keyframes ember{0%,41%{opacity:0;transform:translate(0,0)}46%{opacity:1}80%,100%{opacity:0;transform:translate(var(--ax),var(--ay))}}`,
);

/* ---------- 7. Diwali: a row of diyas lights up one by one ---------- */
const diya = (x, i) =>
  `<g transform="translate(${x} 300)" style="--i:${i}"><circle class="dglow" cy="-30" r="75" fill="url(#halo)"/><path class="dbowl" d="M-52 0Q-48 44 0 50 48 44 52 0Z" fill="url(#gold)" stroke="#FFF0B5" stroke-width="3"/><ellipse cy="0" rx="52" ry="11" fill="#773C32" stroke="#FFF0B5" stroke-width="3"/><path d="M-30 22q30 12 60 0" fill="none" stroke="#A65044" stroke-width="4"/><g class="dfl"><path class="dfi" d="M0-62Q-18-34-8-14 0-4 8-14 18-34 0-62Z" fill="url(#flame)"/></g></g>`;
const diwali = scene(
  svg(
    `${[110, 255, 400, 545, 690].map((x, i) => diya(x, i)).join("")}${Array.from({ length: 26 }, (_, i) => `<circle class="spark" style="--i:${i % 5};--dx:${((i * 37) % 60) - 30}px;animation-delay:${2 + (i % 9) * 0.6}s" cx="${100 + ((i * 53) % 600)}" cy="260" r="${1.6 + (i % 3)}" fill="#FFE3A0"/>`).join("")}`,
  ),
  `.dglow,.dfl{opacity:0;animation:ignite .9s ease-out both;animation-delay:calc(var(--i)*1s + .8s)}.dfi{transform-box:fill-box;transform-origin:50% 100%;animation:flicker .45s ease-in-out infinite alternate}.spark{opacity:0;animation:rise 3.2s ease-out both}@keyframes ignite{from{opacity:0;transform:translateY(8px) scale(.3)}to{opacity:1;transform:none}}@keyframes flicker{from{transform:scale(1,1) skewX(-3deg)}to{transform:scale(.88,1.1) skewX(4deg)}}@keyframes rise{0%{opacity:0;transform:translateY(0)}20%{opacity:1}100%{opacity:0;transform:translate(var(--dx),-230px)}}`,
);

/* ---------- 8. Christmas: sleigh crosses a snowy night ---------- */
const deer = (offset) =>
  `<g transform="translate(${offset} 0)" fill="#A86A3B" stroke="#F5D29A" stroke-width="2"><ellipse rx="42" ry="20"/><path d="M-30-5l-20-42-16 5 8 45z"/><ellipse cx="-58" cy="-43" rx="19" ry="12"/><path d="M-62-53l-7-28m7 28 12-25m-19 8-12-9m31 3 8-10" fill="none" stroke-width="4"/><circle cx="-76" cy="-43" r="5" fill="#F04D55"/><g class="legs" fill="none" stroke-width="7" stroke-linecap="round"><path d="M-25 12l-15 30-20 9M22 12l18 30 20 8"/></g></g>`;
const snow = Array.from(
  { length: 36 },
  (_, i) =>
    `<circle class="snow" style="--dx:${(i % 2 ? 1 : -1) * (20 + (i % 4) * 10)}px;animation-duration:${4 + (i % 5) * 0.8}s;animation-delay:-${(i * 0.37) % 4}s" cx="${(i * 47) % 800}" cy="-10" r="${1.8 + (i % 3)}" fill="#fff"/>`,
).join("");
const christmas = scene(
  svg(
    `<circle cx="650" cy="90" r="42" fill="#FFF3C9" opacity=".9"/>${snow}<g class="sleigh"><path d="M-160 12H190" stroke="#EBD58A" stroke-width="3"/>${deer(-120)}${deer(0)}<g transform="translate(100 -30)"><path d="M0 35Q-15 85 120 85L155 35Z" fill="#C52F46" stroke="#EBD58A" stroke-width="5"/><path d="M-10 95Q-30 110 0 110H150" fill="none" stroke="#EBD58A" stroke-width="6"/><ellipse cx="80" cy="20" rx="32" ry="40" fill="#C52F46"/><circle cx="66" cy="-24" r="22" fill="#F1BE91"/><path d="M45-22Q66 25 87-22" fill="#fff"/><path d="M43-40L66-77 91-40Z" fill="#D83A50"/><path d="M42-40H92" stroke="#fff" stroke-width="8"/><circle cx="66" cy="-77" r="7" fill="#fff"/><ellipse cx="132" cy="18" rx="25" ry="34" fill="#B98A4B"/></g></g>`,
  ),
  `.sleigh{animation:ride 10s linear both}.legs{transform-box:fill-box;transform-origin:top;animation:gallop .35s ease-in-out infinite alternate}.snow{animation:snowfall linear infinite}@keyframes ride{from{transform:translate(1150px,150px)}50%{transform:translate(400px,210px)}to{transform:translate(-350px,110px)}}@keyframes gallop{to{transform:skewX(30deg)}}@keyframes snowfall{to{transform:translate(var(--dx),530px)}}`,
);

/* ---------- 9. Raksha Bandhan: rakhi spins in, petals pulse ---------- */
const rakhi = scene(
  svg(
    `<circle class="halo" cx="400" cy="250" r="220" fill="url(#halo)"/><g transform="translate(400 250)"><g class="med"><g transform="translate(-160 -160)">${art.rakhi}</g></g></g>${Array.from({ length: 14 }, (_, i) => `<circle class="sp" style="--ax:${Math.cos(i * 0.9) * 200}px;--ay:${Math.sin(i * 0.9) * 150}px;animation-delay:${1.8 + (i % 7) * 0.25}s" cx="400" cy="250" r="${2.5 + (i % 3)}" fill="#FFF0B5"/>`).join("")}`,
  ),
  `.med{animation:spin 10s both}.halo{animation:appear 10s both}.sp{opacity:0;animation:sparkle 1.6s ease-out both}@keyframes spin{0%{opacity:0;rotate:-120deg;scale:.1}28%{opacity:1;rotate:0deg;scale:1.08}36%,86%{rotate:0deg;scale:1}92%{opacity:1}100%{opacity:0;scale:.9}}@keyframes appear{0%,15%{opacity:0}35%,88%{opacity:1}100%{opacity:0}}@keyframes sparkle{0%{opacity:0;transform:translate(0,0)}25%{opacity:1}100%{opacity:0;transform:translate(var(--ax),var(--ay))}}`,
);

/* ---------- 10. Valentine's: heart beats while small hearts float up ---------- */
const floaters = Array.from(
  { length: 20 },
  (_, i) =>
    `<g transform="translate(${30 + ((i * 83) % 740)} 0)"><g class="up" style="--s:${0.5 + (i % 4) * 0.25};--sw:${(i % 2 ? 1 : -1) * (15 + (i % 3) * 12)}px;animation-delay:${(i % 10) * 0.55}s"><use href="#hrt" fill="${["#E34D81", "#FFB4C9", "#F4A23C", "#A35AC5"][i % 4]}" opacity=".85"/></g></g>`,
).join("");
const valentines = scene(
  svg(
    `<circle class="halo" cx="400" cy="250" r="200" fill="url(#halo)" style="fill:#FFB4C9;opacity:.35"/>${floaters}<g transform="translate(400 255)"><g class="beat"><g transform="translate(-160 -160) scale(1)">${`<path d="M160 271 43 155C-4 104 29 39 88 42q44 0 72 42 28-42 72-42c59-3 92 62 45 113Z" fill="url(#rose)" stroke="#FFE0E9" stroke-width="5"/><path d="M58 129Q31 84 76 65" fill="none" stroke="#FFE6EF" stroke-width="8" stroke-linecap="round" opacity=".8"/><path d="M19 186Q160 247 301 186L289 221Q160 264 31 221Z" fill="url(#gold)" stroke="#FFF0B5" stroke-width="2"/>`}</g></g></g>`,
  ),
  `.beat{animation:beat 1.1s ease-in-out infinite,pop 10s both}.up{opacity:0;animation:float 6.5s ease-in infinite}@keyframes beat{0%,100%{scale:.78}15%{scale:.88}30%{scale:.8}45%{scale:.9}}@keyframes pop{0%{opacity:0}18%,88%{opacity:1}100%{opacity:0}}@keyframes float{0%{opacity:0;transform:translate(0,540px) scale(var(--s))}12%{opacity:.9}100%{opacity:0;transform:translate(var(--sw),-90px) scale(var(--s))}}`,
);

/* ---------- 11. New Year: 3-2-1 countdown, then fireworks and greeting ---------- */
const newyear = scene(canvas, "", engine("newyear", nyYear));

export const festivalAnimations = {
  sankranti: cfg(sankranti),
  holi: cfg(holi),
  ugadi: cfg(ugadi),
  eid: cfg(eid),
  ganesh: cfg(ganesh),
  dussehra: cfg(dussehra),
  diwali: cfg(diwali),
  christmas: cfg(christmas),
  rakhi: cfg(rakhi),
  valentines: cfg(valentines),
  newyear: cfg(newyear),
};
