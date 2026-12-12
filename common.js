const sb=supabase.createClient(CONFIG.url,CONFIG.key);
const H={red:{n:"Red Rifles",c:"#b3202a",t:"#b3202a"},blue:{n:"Blue Thunder",c:"#1f4e9e",t:"#1f4e9e"},green:{n:"Green Warriors",c:"#2c7a4b",t:"#2c7a4b"},yellow:{n:"Yellow Vortex",c:"#e3ae1e",t:"#a87a00"}};
const PTS={individual:[5,3,1],group:[10,5,3]};
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const tcol=k=>k==="yellow"?"#33160f":"#fff";
