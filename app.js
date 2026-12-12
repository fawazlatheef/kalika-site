let R=[],tab="off";
const ORD=["1st","2nd","3rd","4th"],MED=["#e3b94a","#c9d0d8","#c98b55"];
const CROWN='<span class="cr" style="position:absolute;top:10px;right:12px"><svg width="22" height="17" viewBox="0 0 26 20" aria-hidden="true"><path d="M2 18 L0 4 L7 9 L13 0 L19 9 L26 4 L24 18 Z" fill="#d4a24c"/></svg></span>';
const SHIELD='<svg width="30" height="34" viewBox="0 0 30 34" aria-hidden="true"><path d="M15 1 L28 6 V17 C28 25 22 31 15 33 C8 31 2 25 2 17 V6 Z" style="fill:var(--c)" stroke="#d4a24c" stroke-width="2"/><path d="M9 17 L15 11 L21 17 V24 H9 Z" fill="#f6dfa0"/></svg>';
const SHARE='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7a1228" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4"/></svg>';
const chip=(k,t)=>`<span class="ch" style="background:${H[k].c};color:${tcol(k)}">${t||H[k].n}</span>`;
const PL=(r,p)=>(r.places||[]).filter(x=>x.p===p);
function points(){const p={red:0,blue:0,green:0,yellow:0};R.forEach(r=>{const t=PTS[r.events.kind];(r.places||[]).forEach(x=>{if(p[x.h]!==undefined)p[x.h]+=t[x.p-1]})});return p}
let hk="";
function houses(){const p=points(),a=Object.keys(H).sort((x,y)=>p[y]-p[x]),z=p[a[0]]===0,key=a.map(k=>k+p[k]).join();if(key===hk)return;hk=key;
const HM=[185,140,115,90],HD=[300,235,190,150];
$("#houses").innerHTML=[1,0,2,3].map((i,j)=>{const k=a[i],rk=z?3:a.findIndex(y=>p[y]===p[k]),lead=!z&&rk===0,n=H[k].n.toUpperCase().split(" ");
return `<div class="pcol">${lead?CROWN2:""}<div class="pname">${n[0]}<br class="pbr"> ${n[1]}</div><div class="pblk" style="background:${H[k].c};color:${tcol(k)};--h:${HM[rk]}px;--hd:${HD[rk]}px;animation-delay:${j*.2}s"><div class="prank" style="color:${k==="yellow"?"#7a1228":"#f6dfa0"}">${z?"\u2013":rk+1}</div><div class="ppts">${p[k]}</div><div class="plab">POINTS</div></div></div>`}).join("")}
const CROWN2='<div class="cr"><svg width="30" height="23" viewBox="0 0 26 20" aria-hidden="true"><path d="M2 18 L0 4 L7 9 L13 0 L19 9 L26 4 L24 18 Z" fill="#d4a24c"/></svg></div>';
function line(r){const e=r.events,w=PL(r,1);return e.kind==="group"?`${e.name}: ${w.map(x=>H[x.h].n).join(" & ")} win`:`${e.name}: 1st ${w.map(x=>esc(x.n)+" ("+H[x.h].n+")").join(" & ")}`}
function tape(){const a=R.slice(0,10).map(line).join(" \u25C6 ")||"Results will appear here as they are published";
const s=`<span class="hf"><b style="background:#d4a24c;color:#4a0a17;padding:3px 10px;border-radius:4px;margin:0 14px">RESULT PUBLISHED</b>${a} \u25C6 </span>`;$("#tape").innerHTML=s+s}
function card(r,i){const e=r.events,g=e.kind==="group";let b="";
if(g){const ru=r.places.filter(x=>x.p>1).sort((m,n)=>m.p-n.p);b=PL(r,1).map(x=>`<div style="padding:11px 14px;border-radius:12px;background:${H[x.h].c};color:${tcol(x.h)};text-align:center;margin-bottom:8px"><div style="font-size:11px;font-weight:800;letter-spacing:.16em;opacity:.85">WINNER</div><div class="d" style="font-size:28px;font-weight:700;line-height:1.15;margin-top:2px">${H[x.h].n}</div></div>`).join("")+(ru.length?`<div style="display:flex;gap:8px;margin-top:6px;flex-wrap:wrap">${ru.map(x=>`<span style="flex:1 1 calc(50% - 4px);min-width:110px;box-sizing:border-box;text-align:center;padding:8px 6px;border-radius:10px;font-size:12.5px;font-weight:800;white-space:nowrap;background:${H[x.h].c};color:${tcol(x.h)}">${ORD[x.p-1]} ${H[x.h].n}</span>`).join("")}</div>`:"")}
else b=r.places.slice().sort((m,n)=>m.p-n.p).map(x=>`<div class="rw"><span class="md" style="background:${MED[x.p-1]}">${x.p}</span><b style="flex:1">${esc(x.n)}</b>${chip(x.h)}</div>`).join("");
return `<div class="cd" style="animation-delay:${Math.min(i,6)*.1}s"><button class="sh" data-id="${r.event_id}" aria-label="Share result">${SHARE}</button><div style="font-size:12px;font-weight:800;letter-spacing:.14em;color:#8a5a1f">${e.stage==="off"?"OFFSTAGE":"ONSTAGE"} &middot; ${g?"GROUP":"INDIVIDUAL"}</div><div class="d" style="font-size:32px;font-weight:700;margin:4px 0 14px;padding-right:50px">${esc(e.name)}</div>${b}</div>`}
function list(){const a=R.filter(r=>r.events.stage===tab);
$("#list").innerHTML=a.length?a.map(card).join(""):`<div class="cd" style="text-align:center;padding:40px 22px;grid-column:1/-1"><div class="d" style="font-size:34px;font-weight:700;color:#7a1228">${tab==="on"?"Onstage events: coming soon":"Results will appear here soon"}</div></div>`;
$("#tOff").classList.toggle("on",tab==="off");$("#tOn").classList.toggle("on",tab==="on")}
async function load(){const{data,error}=await sb.from("results").select("*,events!inner(name,stage,kind,status)").eq("status","published").eq("events.status","active").order("published_at",{ascending:false});
if(error){console.error(error);return}R=data||[];houses();tape();list()}
$("#tOff").onclick=()=>{tab="off";list()};$("#tOn").onclick=()=>{tab="on";list()};
$("#list").onclick=e=>{const b=e.target.closest(".sh");if(b)share(+b.dataset.id)};
async function share(id){const r=R.find(z=>z.event_id===id),e=r.events,g=e.kind==="group";
await Promise.all([document.fonts.load("700 40px 'Cormorant Garamond'"),document.fonts.load("800 30px Mulish")]);
const L=s=>new Promise(o=>{const i=new Image();i.onload=()=>o(i);i.src=s});
const[bg,em,ql]=await Promise.all([L("hero.jpg"),L("emea.png"),L("qila.png")]);
const c=document.createElement("canvas");c.width=1080;c.height=1350;const x=c.getContext("2d");
const T=(t,px,y,col,w,f,al,ls,xx)=>{x.font=`${w||800} ${px}px '${f||"Mulish"}',sans-serif`;x.fillStyle=col;x.textAlign=al||"center";x.letterSpacing=(ls||0)+"px";x.fillText(t,xx==null?540:xx,y)};
const fit=(t,mx,px,w,f)=>{x.letterSpacing="0px";while(px>20){x.font=`${w} ${px}px '${f}',sans-serif`;if(x.measureText(t).width<=mx)break;px-=2}return px};
const RR=(a,b,w,h,r,fill,st,lw)=>{x.beginPath();x.roundRect(a,b,w,h,r);if(fill){x.fillStyle=fill;x.fill()}if(st){x.lineWidth=lw;x.strokeStyle=st;x.stroke()}};
const pill=(t,xr,yc,k,s,fw)=>{s=s||1;x.font=`800 ${30*s}px 'Mulish',sans-serif`;x.letterSpacing="0px";const w=fw||x.measureText(t).width+54*s;RR(xr-w,yc-30*s,w,60*s,30*s,H[k].c);T(t,30*s,yc+11*s,tcol(k),800,"Mulish","center",0,xr-w/2);return w};
x.fillStyle="#f2e6d2";x.fillRect(0,0,1080,1350);x.drawImage(bg,0,-384,1080,1438);
const gr=x.createLinearGradient(0,420,0,570);gr.addColorStop(0,"rgba(242,230,210,0)");gr.addColorStop(1,"#f2e6d2");x.fillStyle=gr;x.fillRect(0,420,1080,150);x.fillStyle="#f2e6d2";x.fillRect(0,570,1080,780);
T("COLLEGE ARTS FEST \u00B7 RESULT",27,545,"#8a5a1f",800,"Mulish","center",6);
RR(60,570,960,160,18,"#7a1228","#d4a24c",6);RR(51,561,978,178,24,null,"#b9772f",4);
T(e.name,fit(e.name,860,84,700,"Cormorant Garamond"),655,"#f6dfa0",700,"Cormorant Garamond");
T((e.stage==="off"?"OFFSTAGE":"ONSTAGE")+" \u00B7 "+(g?"GROUP":"INDIVIDUAL"),27,705,"#e9d29a",800,"Mulish","center",5);
const pls=(r.places||[]).slice().sort((m,n)=>m.p-n.p);
if(g){const w=pls.filter(z=>z.p===1),o=pls.filter(z=>z.p>1).map(z=>[z.h,ORD[z.p-1]+" "+H[z.h].n]),bh=w.length>1?125:205,y0=w.length>1?780:(o.length?792:850);w.forEach((z,j)=>{const y=y0+j*(bh+12);RR(42,y,996,bh,w.length>1?24:28,H[z.h].c);T("WINNER",w.length>1?22:25,y+(w.length>1?38:56),tcol(z.h),800,"Mulish","center",7);T(H[z.h].n,fit(H[z.h].n,900,w.length>1?64:92,700,"Cormorant Garamond"),y+(w.length>1?98:150),tcol(z.h),700,"Cormorant Garamond")});
if(o.length){const gap=16,bw=(996-gap*(o.length-1))/o.length,rh=w.length>1?84:96,ry=y0+w.length*bh+(w.length-1)*12+16;o.forEach(([k,t],j)=>{const bx=42+j*(bw+gap);RR(bx,ry,bw,rh,22,H[k].c);const fs=fit(t,bw-36,w.length>1?28:32,800,"Mulish");T(t,fs,ry+rh/2+fs*.36,tcol(k),800,"Mulish","center",0,bx+bw/2)})}}
else if(pls.length){const st=Math.min(135,411/pls.length),rh=st-21,sc=rh/114;x.font=`800 ${30*sc}px 'Mulish',sans-serif`;x.letterSpacing="0px";const pw=Math.max(...Object.values(H).map(h=>x.measureText(h.n).width))+56*sc;pls.forEach((z,j)=>{const y=780+j*st,my=y+rh/2,nx=42+128*sc;RR(42,y,996,rh,30*sc,"#fbf3e3","#e0c590",3);x.beginPath();x.arc(42+69*sc,my,39*sc,0,7);x.fillStyle=MED[z.p-1];x.fill();T(String(z.p),38*sc,my+13*sc,"#33160f",800,"Mulish","center",0,42+69*sc);const w=pill(H[z.h].n,1008,my,z.h,sc,pw);T(z.n,fit(z.n,1008-w-20-nx,42*sc,800,"Mulish"),my+14*sc,"#33160f",800,"Mulish","left",0,nx)})}
x.drawImage(em,42,1190,81,108);x.drawImage(ql,924,1184,114,114);
T("QILA Students' Union 2026\u201327",45,1236,"#4a0a17",700,"Cormorant Garamond");T("EMEA TRAINING COLLEGE KONDOTTY",23,1276,"#8a5a1f",800,"Mulish","center",2);
x.lineWidth=9;x.strokeStyle="#b9772f";x.strokeRect(4.5,4.5,1071,1341);
c.toBlob(async b=>{const f=new File([b],"kalika-"+e.name.replace(/\W+/g,"-").toLowerCase()+".png",{type:"image/png"});
if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:"Kalika 2026",text:e.name+" \u00B7 Kalika 2026 results"})}catch(_){}}
else{const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=f.name;a.click()}},"image/png")}
load();sb.channel("r").on("postgres_changes",{event:"*",schema:"public",table:"results"},load).subscribe();setInterval(load,45000);
