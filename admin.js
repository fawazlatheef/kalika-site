let FS=false,FSE=false,AWD=[],AWE=false,EV=[],RS={},ST=[],cur=null,flt="all";
const ORD=["1st","2nd","3rd"];
const lbl=e=>{if(e.status==="cancelled")return['cx','Cancelled'];const r=RS[e.id];return!r?['','Not entered']:r.status==="published"?['pb','Published']:['dr','Draft']};
async function boot(){const{data:{session}}=await sb.auth.getSession();if(session)start();else $("#login").hidden=false}
$("#go").onclick=async()=>{const{error}=await sb.auth.signInWithPassword({email:$("#u").value.trim().toLowerCase()+"@kalika.app",password:$("#p").value});if(error)$("#msg").textContent="Wrong username or password";else start()};
$("#out").onclick=async()=>{await sb.auth.signOut();location.reload()};
async function start(){$("#login").hidden=true;$("#app").hidden=false;await refresh()}
async function refresh(){const[e,r,s]=await Promise.all([sb.from("events").select("*").order("stage").order("no"),sb.from("results").select("*"),sb.from("students").select("name,house").order("name")]);
if(e.error||r.error||s.error){alert("Could not load. Please log in again.");return}
EV=e.data;RS={};r.data.forEach(x=>RS[x.event_id]=x);ST=s.data;const aw=await sb.from("awards").select("*").order("sort");AWE=!!aw.error;AWD=aw.error?[]:aw.data;const fs=await sb.from("settings").select("value").eq("key","fest_finished").maybeSingle();FSE=!!fs.error;FS=!fs.error&&!!fs.data&&fs.data.value==="true";drawFest();drawAw();draw()}
function draw(){const q=$("#q").value.toLowerCase();
$("#evs").innerHTML=EV.filter(e=>(flt==="all"||e.stage===flt)&&e.name.toLowerCase().includes(q)).map(e=>{const[c,t]=lbl(e);return`<div class="ev" data-id="${e.id}" style="${e.status==="cancelled"?"opacity:.55":""}"><div style="flex:1"><b>${esc(e.name)}</b><div style="font-size:12px;color:#8a5a1f">${e.stage==="off"?"Offstage":"Onstage"} &middot; ${e.kind}</div></div><span class="bd ${c}">${t}</span></div>`}).join("")||"<p>No events</p>";
document.querySelectorAll("[data-f]").forEach(b=>b.classList.toggle("on",b.dataset.f===flt))}
$("#evs").onclick=e=>{const d=e.target.closest(".ev");if(d)edit(+d.dataset.id)};
$("#q").oninput=draw;
document.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{flt=b.dataset.f;draw()});
let pl=[];
const opts=(a,v)=>a.map(([k,t])=>`<option value="${k}"${k===v?" selected":""}>${t}</option>`).join("");
function rp(){const g=cur.kind==="group";$("#pls").innerHTML=pl.map((x,i)=>`<div class="pl"><div style="display:flex;gap:8px;align-items:center"><select class="in" style="width:88px;flex:none" data-i="${i}" data-k="p">${opts([[1,"1st"],[2,"2nd"],[3,"3rd"]],x.p)}</select><select class="in" style="flex:1;min-width:0" data-i="${i}" data-k="h"><option value="">House&hellip;</option>${opts(Object.keys(H).map(k=>[k,H[k].n]),x.h)}</select><button class="bt g" data-rm="${i}" aria-label="Remove" style="padding:10px 16px">&times;</button></div>${g?"":`<select class="in" data-i="${i}" data-k="n"><option value="">Student&hellip;</option>${ST.filter(s=>s.house===x.h).map(s=>`<option${s.name===x.n?" selected":""}>${esc(s.name)}</option>`).join("")}</select>`}</div>`).join("")}
function edit(id){cur=EV.find(e=>e.id===id);const r=RS[id]||{};pl=r.places&&r.places.length?r.places.map(x=>({...x})):[{p:1},{p:2},{p:3}];
$("#sheet").innerHTML=`<h3 class="d" style="font-size:28px;margin:0 0 8px">${esc(cur.name)}</h3><input id="en" class="in" value="${esc(cur.name)}"><div id="pls"></div><button class="bt g" id="ap" style="width:100%;margin-top:14px">+ Add another place (tie)</button><div class="g2"><button class="bt g" id="sd">Save as draft</button><button class="bt" id="sp">Publish</button></div>${r.status==="published"?'<div class="g2"><button class="bt g" id="un">Unpublish</button><button class="bt g" id="clr">Clear result</button></div>':RS[id]?'<div class="g2"><button class="bt g" id="clr" style="grid-column:1/-1">Clear result</button></div>':""}<div class="g2"><button class="bt g" id="cx">${cur.status==="cancelled"?"Restore event":"Cancel event"}</button><button class="bt g" id="cl">Close</button></div><div class="dz"><div class="dzt">DANGER ZONE</div><button class="bt r" id="dl" style="padding:7px 16px;font-size:12px;height:auto">Delete permanently</button></div>`;
$("#ed").hidden=false;rp();
$("#pls").onchange=e=>{const t=e.target,i=+t.dataset.i,k=t.dataset.k;if(k==="p")pl[i].p=+t.value;else if(k==="h"){pl[i].h=t.value||undefined;delete pl[i].n}else pl[i].n=t.value||undefined;rp()};
$("#pls").onclick=e=>{const b=e.target.closest("[data-rm]");if(b){pl.splice(+b.dataset.rm,1);rp()}};
$("#ap").onclick=()=>{pl.push({p:pl.length?pl[pl.length-1].p:1});rp()};
$("#sd").onclick=()=>save("draft");$("#sp").onclick=()=>save("published");if($("#un"))$("#un").onclick=()=>save("draft");
$("#cl").onclick=()=>$("#ed").hidden=true;
if($("#clr"))$("#clr").onclick=async()=>{if(!confirm("Clear this result? The event goes back to Not entered"+(r.status==="published"?" and its house points are removed.":".")))return;const{error}=await sb.from("results").delete().eq("event_id",cur.id);if(error)return alert("Could not clear: "+error.message);$("#ed").hidden=true;refresh()};
$("#cx").onclick=async()=>{const c=cur.status!=="cancelled";if(c&&!confirm("Cancel this event? It will disappear from the site"+(r.status==="published"?" and its house points will be removed.":".")))return;await sb.from("events").update({status:c?"cancelled":"active"}).eq("id",cur.id);$("#ed").hidden=true;refresh()};
$("#dl").onclick=async()=>{if(prompt("This deletes the event and its result for good. Type DELETE to confirm.")!=="DELETE")return;await sb.from("events").delete().eq("id",cur.id);$("#ed").hidden=true;refresh()}}
async function save(status){const g=cur.kind==="group",done=pl.filter(x=>x.h&&(g||x.n)).map(x=>g?{p:x.p,h:x.h}:{p:x.p,h:x.h,n:x.n}).sort((a,b)=>a.p-b.p);
if(status==="published"){if(!done.some(x=>x.p===1))return alert("Add at least one 1st place first");if(pl.some(x=>x.h&&!g&&!x.n))return alert("Pick the student for every house you chose")}
const nm=$("#en").value.trim();if(nm&&nm!==cur.name)await sb.from("events").update({name:nm}).eq("id",cur.id);
const{error}=await sb.from("results").upsert({event_id:cur.id,status,published_at:status==="published"?new Date().toISOString():null,places:done});
if(error)return alert("Could not save: "+error.message);$("#ed").hidden=true;refresh()}
$("#pa").onclick=async()=>{const ids=Object.values(RS).filter(x=>x.status==="draft"&&x.places&&x.places.some(p=>p.p===1)).map(x=>x.event_id);if(!ids.length)return alert("No drafts ready to publish");if(!confirm("Publish "+ids.length+" drafts now?"))return;await sb.from("results").update({status:"published",published_at:new Date().toISOString()}).in("event_id",ids);refresh()};
$("#ad").onclick=async()=>{const name=prompt("New event name?");if(!name)return;const stage=prompt("Stage: type off or on","on");const kind=prompt("Type individual or group","individual");
if(!["off","on"].includes(stage)||!["individual","group"].includes(kind))return alert("Please type exactly off/on and individual/group");
const no=Math.max(0,...EV.filter(e=>e.stage===stage).map(e=>e.no))+1;await sb.from("events").insert({no,name:name.trim(),stage,kind});refresh()};
$("#ra").onclick=async()=>{if(prompt("This removes EVERY result and all house points. Type RESET to confirm.")!=="RESET")return;const{error}=await sb.from("results").delete().neq("event_id",0);if(error)return alert("Could not clear: "+error.message);refresh()};
function drawAw(){$("#aws").innerHTML=AWE?'<p style="font-weight:700;color:#b3202a">Special awards are not set up yet. Run add-awards.sql in Supabase (SQL Editor) first.</p>':AWD.map(a=>{const[c,t]=a.status==="published"?["pb","Published"]:a.name?["dr","Draft"]:["","Not announced"];return`<div class="ev" data-aw="${a.slug}"><div style="flex:1"><b>${esc(a.title)}</b>${a.name?`<div style="font-size:12px;color:#8a5a1f">${esc(a.name)} &middot; ${H[a.house]?H[a.house].n:""}</div>`:""}</div><span class="bd ${c}">${t}</span></div>`}).join("")}
$("#aws").onclick=e=>{const d=e.target.closest(".ev");if(d)editAw(d.dataset.aw)};
function editAw(slug){const a=AWD.find(x=>x.slug===slug);let h0=a.house||"",n0=a.name||"";
const opts=()=>ST.filter(s=>s.house===h0).map(s=>`<option${s.name===n0?" selected":""}>${esc(s.name)}</option>`).join("");
$("#sheet").innerHTML=`<h3 class="d" style="font-size:28px;margin:0 0 8px">${esc(a.title)}</h3><select id="ah" class="in"><option value="">House&hellip;</option>${Object.keys(H).map(k=>`<option value="${k}"${h0===k?" selected":""}>${H[k].n}</option>`).join("")}</select><select id="an2" class="in"><option value="">Student&hellip;</option>${opts()}</select><div class="g2"><button class="bt g" id="asd">Save as draft</button><button class="bt" id="asp">Publish</button></div><div class="g2"><button class="bt g" id="acl">Clear</button><button class="bt g" id="acx">Close</button></div>`;
$("#ed").hidden=false;
$("#ah").onchange=()=>{h0=$("#ah").value;n0="";$("#an2").innerHTML='<option value="">Student&hellip;</option>'+opts()};
const save=async st=>{const h=$("#ah").value,n=$("#an2").value;if(st==="published"&&(!h||!n))return alert("Pick the house and the student first");const{error}=await sb.from("awards").update({status:st,published_at:st==="published"?new Date().toISOString():null,house:h||null,name:n||null}).eq("slug",slug);if(error)return alert("Could not save: "+error.message);$("#ed").hidden=true;refresh()};
$("#asd").onclick=()=>save("draft");$("#asp").onclick=()=>save("published");
$("#acl").onclick=async()=>{if(!confirm("Clear this award?"))return;const{error}=await sb.from("awards").update({status:"draft",published_at:null,house:null,name:null}).eq("slug",slug);if(error)return alert("Could not clear: "+error.message);$("#ed").hidden=true;refresh()};
$("#acx").onclick=()=>$("#ed").hidden=true}
document.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{const m=b.dataset.m;$("#evpane").hidden=m!=="ev";$("#awpane").hidden=m!=="aw";document.querySelectorAll("[data-m]").forEach(x=>x.classList.toggle("on",x.dataset.m===m))});
function drawFest(){$("#fest").innerHTML=FSE?'<p style="margin:0;font-weight:700;color:#b3202a">Fest status is not set up yet. Run update-awards2.sql in Supabase (SQL Editor) first.</p>':`<div style="display:flex;align-items:center;gap:10px"><div style="flex:1"><div class="dzt" style="margin:0">FEST STATUS</div><div class="d" style="font-size:24px;font-weight:700">${FS?"Finished":"In progress"}</div></div><span class="bd ${FS?"pb":"dr"}">${FS?"Champions shown":"Leading"}</span></div><button class="bt${FS?" g":""}" id="ff" style="width:100%;margin-top:10px">${FS?"Reopen fest":"Mark fest as finished"}</button>`;
if($("#ff"))$("#ff").onclick=async()=>{if(!confirm(FS?"Reopen the fest? The champions banner will go away.":"Mark the fest as finished? The site will show the champions."))return;const{error}=await sb.from("settings").upsert({key:"fest_finished",value:String(!FS)});if(error)return alert("Could not save: "+error.message);refresh()}}
boot();
