if(window.CanvasRenderingContext2D&&!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){r=Math.min(r,w/2,h/2);this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath()};
let R=[],tab="off",AW=[],ak="";
const ORD=["1st","2nd","3rd","4th"],MED=["#e3b94a","#c9d0d8","#c98b55"];
const CROWN='<span class="cr" style="position:absolute;top:10px;right:12px"><svg width="22" height="17" viewBox="0 0 26 20" aria-hidden="true"><path d="M2 18 L0 4 L7 9 L13 0 L19 9 L26 4 L24 18 Z" fill="#d4a24c"/></svg></span>';
const SHIELD='<svg width="30" height="34" viewBox="0 0 30 34" aria-hidden="true"><path d="M15 1 L28 6 V17 C28 25 22 31 15 33 C8 31 2 25 2 17 V6 Z" style="fill:var(--c)" stroke="#d4a24c" stroke-width="2"/><path d="M9 17 L15 11 L21 17 V24 H9 Z" fill="#f6dfa0"/></svg>';
const SHARE='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7a1228" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4"/></svg>';
const chip=(k,t)=>`<span class="ch" style="background:${H[k].c};color:${tcol(k)}">${t||H[k].n}</span>`;
const PL=(r,p)=>(r.places||[]).filter(x=>x.p===p);
function points(){const p={red:0,blue:0,green:0,yellow:0};R.forEach(r=>{const t=PTS[r.events.kind];(r.places||[]).forEach(x=>{if(p[x.h]!==undefined)p[x.h]+=t[x.p-1]})});return p}
let hk="";
function houses(){const p=points(),a=Object.keys(H).sort((x,y)=>p[y]-p[x]),z=p[a[0]]===0,key=a.map(k=>k+p[k]).join();$("#hpShare").hidden=z;if(key===hk)return;hk=key;
const HM=[200,165,140,120],HD=[320,265,220,180];
$("#houses").innerHTML=[1,0,2,3].map((i,j)=>{const k=a[i],rk=z?3:a.findIndex(y=>p[y]===p[k]),lead=!z&&rk===0,n=H[k].n.toUpperCase().split(" ");
return `<div class="pcol">${lead?CROWN2:""}<div class="pname">${n[0]}<br class="pbr"> ${n[1]}</div><div class="pblk" style="background:${H[k].c};color:${tcol(k)};--h:${HM[rk]}px;--hd:${HD[rk]}px;animation-delay:${j*.2}s"><div class="prank" style="color:${k==="yellow"?"#7a1228":"#f6dfa0"}">${z?"\u2013":rk+1}</div><div class="ppts">${p[k]}</div><div class="plab">POINTS</div></div></div>`}).join("")}
const CROWN2='<div class="cr"><svg width="30" height="23" viewBox="0 0 26 20" aria-hidden="true"><path d="M2 18 L0 4 L7 9 L13 0 L19 9 L26 4 L24 18 Z" fill="#d4a24c"/></svg></div>';
function line(r){const e=r.events,w=PL(r,1);return e.kind==="group"?`${e.name}: ${w.map(x=>H[x.h].n).join(" & ")} win`:`${e.name}: 1st ${w.map(x=>esc(x.n)+" ("+H[x.h].n+")").join(" & ")}`}
let tk="";function tape(){const a=R.slice(0,10).map(line).join(" \u25C6 ")||"Results will appear here as they are published";const s=`<span class="hf"><b style="background:#d4a24c;color:#4a0a17;padding:3px 10px;border-radius:4px;margin:0 14px">RESULT PUBLISHED</b>${a} \u25C6 </span>`,h=s+s;if(h===tk)return;tk=h;const t=$("#tape");t.innerHTML=h;t.style.animationDuration=Math.max(40,t.offsetWidth/2/40)+"s"}
function card(r,i){const e=r.events,g=e.kind==="group";let b="";
if(g)b=r.places.slice().sort((m,n)=>m.p-n.p).map(x=>`<div class="gr" style="background:${H[x.h].c};color:${tcol(x.h)}${x.p===1?";box-shadow:0 0 0 2px #fbf3e3,0 0 0 4px #d4a24c":""}"><span class="md" style="background:${MED[x.p-1]}">${x.p}</span><span class="d gn">${H[x.h].n}</span></div>`).join("");
else b=r.places.slice().sort((m,n)=>m.p-n.p).map(x=>`<div class="rw"><span class="md" style="background:${MED[x.p-1]}">${x.p}</span><b style="flex:1;min-width:0;overflow-wrap:anywhere">${esc(x.n)}</b><span class="ch2" style="background:${H[x.h].c};color:${tcol(x.h)}">${H[x.h].n}</span></div>`).join("");
return `<div class="cd" style="animation-delay:${Math.min(i,6)*.1}s"><button class="sh" data-id="${r.event_id}" aria-label="Share result">${SHARE}</button><div style="font-size:12px;font-weight:800;letter-spacing:.14em;color:#8a5a1f">${e.stage==="off"?"OFFSTAGE":"ONSTAGE"} &middot; ${g?"GROUP":"INDIVIDUAL"}</div><div class="d" style="font-size:32px;font-weight:700;margin:4px 0 14px;padding-right:50px">${esc(e.name)}</div>${b}</div>`}
function list(){const a=R.filter(r=>r.events.stage===tab);
$("#list").innerHTML=a.length?a.map(card).join(""):`<div class="cd" style="text-align:center;padding:40px 22px;grid-column:1/-1"><div class="d" style="font-size:34px;font-weight:700;color:#7a1228">${tab==="on"?"Onstage events: coming soon":"Results will appear here soon"}</div></div>`;
$("#tOff").classList.toggle("on",tab==="off");$("#tOn").classList.toggle("on",tab==="on")}
const lau=(c,s,st)=>{const L=[[8,30,-35],[6,23,-15],[7,16,10],[11,10,35]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="2.4" ry="4.4" transform="rotate(${r} ${x} ${y})"/><ellipse cx="${44-x}" cy="${y}" rx="2.4" ry="4.4" transform="rotate(${-r} ${44-x} ${y})"/>`).join("");return `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 44 44"><path d="M13 37C5 31 3 20 8 10M31 37c8-6 10-17 5-27" fill="none" stroke="${st||"#b9772f"}" stroke-width="1.6" stroke-linecap="round"/><g fill="${c}">${L}</g><path d="M22 14l2.4 5 5.4.6-4 3.7 1.1 5.3L22 26l-4.9 2.6 1.1-5.3-4-3.7 5.4-.6z" fill="${c}"/></svg>`};
function awardsView(){const key=AW.map(a=>a.slug+a.name+a.house).join("|");$("#awardsSec").hidden=!AW.length;if(key===ak)return;ak=key;
$("#awards").innerHTML=AW.map(a=>`<div class="aw"><button class="sh2" data-aw="${a.slug}" aria-label="Share award">${SHARE}</button>${lau("#d4a24c",44)}<div class="at">${esc(a.title)}</div><div class="ar"></div><div class="an">${esc(a.name)}</div><span class="ab" style="background:${H[a.house].c};color:${tcol(a.house)}">${H[a.house].n}</span></div>`).join("")}
$("#awards").onclick=e=>{const b=e.target.closest("[data-aw]");if(b)share(0,false,AW.find(x=>x.slug===b.dataset.aw))};
async function load(){const{data,error}=await sb.from("results").select("*,events!inner(name,stage,kind,status)").eq("status","published").eq("events.status","active").order("published_at",{ascending:false});
if(error){console.error(error);return}R=data||[];houses();tape();list();
const ar=await sb.from("awards").select("*").eq("status","published").order("sort");AW=ar.error?[]:(ar.data||[]).filter(a=>H[a.house]&&a.name);awardsView()}
$("#tOff").onclick=()=>{tab="off";list()};$("#tOn").onclick=()=>{tab="on";list()};
$("#list").onclick=e=>{const b=e.target.closest(".sh");if(b)share(+b.dataset.id)};
const hpRows=()=>{const p=points(),a=Object.keys(H).sort((m,n)=>p[n]-p[m]);return a.map(k=>({p:a.findIndex(y=>p[y]===p[k])+1,h:k,pts:p[k]}))};
async function share(id,hp,aw){const r=(hp||aw)?null:R.find(z=>z.event_id===id),e=hp?{name:"House Points"}:aw?{name:aw.title}:r.events,g=!hp&&!aw&&e.kind==="group";
await Promise.all([document.fonts.load("700 40px 'Cormorant Garamond'"),document.fonts.load("800 30px Mulish")]);
const L=s=>new Promise(o=>{const i=new Image();i.onload=()=>o(i);i.src=s});
const[bg,em,ql]=await Promise.all([L("hero.jpg"),L("emea.png"),L("qila.png")]);
const c=document.createElement("canvas");c.width=1080;c.height=1350;const x=c.getContext("2d");
const T=(t,px,y,col,w,f,al,ls,xx)=>{x.font=`${w||800} ${px}px '${f||"Mulish"}',sans-serif`;x.fillStyle=col;x.textAlign=al||"center";x.letterSpacing=(ls||0)+"px";x.fillText(t,xx==null?540:xx,y)};
const fit=(t,mx,px,w,f)=>{x.letterSpacing="0px";while(px>24){x.font=`${w} ${px}px '${f}',sans-serif`;if(x.measureText(t).width<=mx)break;px-=2}return px};
const RR=(a,b,w,h,r,fill,st,lw)=>{x.beginPath();x.roundRect(a,b,w,h,r);if(fill){x.fillStyle=fill;x.fill()}if(st){x.lineWidth=lw;x.strokeStyle=st;x.stroke()}};
const pill=(t,xr,yc,k,s)=>{s=s||1;x.font=`800 ${30*s}px 'Mulish',sans-serif`;x.letterSpacing="0px";const w=372*s;RR(xr-w,yc-30*s,w,60*s,30*s,H[k].c);T(t,30*s,yc+11*s,tcol(k),800,"Mulish","center",0,xr-w/2);return w};
x.fillStyle="#f2e6d2";x.fillRect(0,0,1080,1350);x.drawImage(bg,0,-384,1080,1438);
const gr=x.createLinearGradient(0,420,0,570);gr.addColorStop(0,"rgba(242,230,210,0)");gr.addColorStop(1,"#f2e6d2");x.fillStyle=gr;x.fillRect(0,420,1080,150);x.fillStyle="#f2e6d2";x.fillRect(0,570,1080,780);
T("COLLEGE ARTS FEST \u00B7 "+(hp?"STANDINGS":aw?"AWARD":"RESULT"),27,545,"#8a5a1f",800,"Mulish","center",6);
RR(60,570,960,160,18,"#7a1228","#d4a24c",6);RR(51,561,978,178,24,null,"#b9772f",4);
T(e.name,fit(e.name,860,84,700,"Cormorant Garamond"),655,"#f6dfa0",700,"Cormorant Garamond");
T(aw?"WINNER":hp?"AFTER "+R.length+" RESULT"+(R.length===1?"":"S"):(e.stage==="off"?"OFFSTAGE":"ONSTAGE")+" \u00B7 "+(g?"GROUP":"INDIVIDUAL"),27,705,"#e9d29a",800,"Mulish","center",5);
const pls=hp?hpRows():aw?[]:(r.places||[]).slice().sort((m,n)=>m.p-n.p),col=g||hp;
if(pls.length){const st=Math.min(135,411/pls.length),rh=st-21,sc=rh/114;pls.forEach((z,j)=>{const y=780+j*st,my=y+rh/2,nx=42+128*sc;
RR(42,y,996,rh,30*sc,col?H[z.h].c:"#fbf3e3",col?null:"#e0c590",3);if(col&&z.p===1)RR(37,y-5,1006,rh+10,30*sc+5,null,"#d4a24c",4);
x.beginPath();x.arc(42+69*sc,my,39*sc,0,7);x.fillStyle=MED[z.p-1]||"#e6d3ae";x.fill();T(String(z.p),38*sc,my+13*sc,"#33160f",800,"Mulish","center",0,42+69*sc);
if(col){T(H[z.h].n,fit(H[z.h].n,hp?560:800,64*sc,700,"Cormorant Garamond"),my+20*sc,tcol(z.h),700,"Cormorant Garamond","left",0,nx);if(hp)T(String(z.pts),84*sc,my+26*sc,tcol(z.h),700,"Cormorant Garamond","right",0,1008)}
else{pill(H[z.h].n,1008,my,z.h,sc);T(z.n,fit(z.n,1008-372*sc-20-nx,42*sc,800,"Mulish"),my+14*sc,"#33160f",800,"Mulish","left",0,nx)}})}
if(aw){const li=await L("data:image/svg+xml;charset=utf-8,"+encodeURIComponent(lau("#d4a24c",210)));RR(42,780,996,330,36,"#fbf3e3","#e0c590",3);x.drawImage(li,84,840,210,210);T(aw.name,fit(aw.name,650,92,700,"Cormorant Garamond"),915,"#33160f",700,"Cormorant Garamond","left",0,340);pill(H[aw.house].n,712,1010,aw.house,1)}
x.drawImage(em,42,1190,81,108);x.drawImage(ql,924,1184,114,114);
T("QILA Students' Union 2026\u201327",45,1236,"#4a0a17",700,"Cormorant Garamond");T("EMEA TRAINING COLLEGE KONDOTTY",23,1276,"#8a5a1f",800,"Mulish","center",2);
x.lineWidth=9;x.strokeStyle="#b9772f";x.strokeRect(4.5,4.5,1071,1341);
c.toBlob(b=>{openSheet(b,new File([b],"kalika-"+e.name.replace(/\W+/g,"-").toLowerCase()+".png",{type:"image/png"}),hp?"Share house points":aw?"Share this award":"Share this result")},"image/png")}
let spUrl="";
function openSheet(b,f,t){$("#spt").textContent=t||"Share this result";if(spUrl)URL.revokeObjectURL(spUrl);spUrl=URL.createObjectURL(b);$("#spimg").src=spUrl;
const can=!!(navigator.canShare&&navigator.canShare({files:[f]}));
$("#spShare").hidden=!can;$("#spSave").className="spb2"+(can?" g":"");
$("#spShare").onclick=async()=>{try{await navigator.share({files:[f]})}catch(_){}};
$("#spSave").onclick=()=>{const a=document.createElement("a");a.href=spUrl;a.download=f.name;document.body.appendChild(a);a.click();a.remove()};
$("#sp").hidden=false}
const closeSp=()=>{$("#sp").hidden=true};
$("#hpShare").onclick=()=>share(0,true);$("#spClose").onclick=closeSp;$("#spk").onclick=closeSp;
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeSp()});
load();sb.channel("r").on("postgres_changes",{event:"*",schema:"public",table:"results"},load).on("postgres_changes",{event:"*",schema:"public",table:"awards"},load).subscribe();setInterval(load,45000);
