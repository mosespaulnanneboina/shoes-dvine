// D’VINE Shoes — catalogue, 360° viewer, compare, quiz, cart & WhatsApp order
const $=id=>document.getElementById(id);
const WA="917075312352";
// id,brand,name,for,type,price,c1,c2,rating,cushion,weight,material,drop,tags
const PAL=[["#1b1b1f","#ff5a1f"],["#ffffff","#d9d9de"],["#ff8fb1","#ffffff"],["#2a2d6e","#ffffff"],["#f2efe6","#0f6b3a"],["#7b5cff","#d6ff3f"],["#2d9cff","#ffffff"],["#34495e","#9fb3c8"],["#4a2c1a","#2b170c"],["#c94f6d","#f4d3dc"],["#556b2f","#f2c14e"],["#d9c6a5","#ffffff"]];
const B={Nike:[["Pegasus Runner","Men","Sports",10995,0,"n_peg"],["Air Force 1 ’07 LV8","Men","Casual",10995,1],["Cortez Heritage","Women","Casual",8995,4,"n_cor"],["Zoom Runner Navy","Men","Sports",9995,3,"n_navy"]],
Adidas:[["Ultraboost Light","Men","Sports",17999,3,"a_ub"],["Samba OG","Women","Casual",9999,4,"a_sam"],["Superstar Kids","Kids","Casual",5999,1,"a_ss"]],
Puma:[["RS-X Reinvention","Men","Casual",8999,1,"p_rsx"],["Velocity Nitro","Women","Sports",11999,5,"p_vel"],["Smash Kids","Kids","Sports",2999,6,"p_sm"],["Carina Street","Women","Casual",5499,2,"p_car"]]};
const STORE=[["Cloud Runner Duo","Men","Sports",2799,"#c9c4bb","#1b1b1f","p2"],["High-Top Court Sneaker","Men","Casual",2999,"#ffffff","#c98a3c","p4"],["Retro Trainer Grey","Men","Casual",1999,"#b9bcc2","#ffffff","p5"],["Green Court Skater","Men","Casual",2499,"#1f7a4a","#ffffff","p6"],["Retro Trainer Blush","Women","Casual",1999,"#ffffff","#d9a7a0","p7"],["Chunky Taupe Sneaker","Women","Casual",2299,"#a99a8c","#c8a2c8","p8"],["Mint Skater Sneaker","Women","Casual",2499,"#a9d6c0","#4d5a45","p9"],["Knit Cloud Runner White","Men","Casual",1799,"#e8e8ec","#ffffff","p11"],["Knit Cloud Runner Black","Men","Casual",1799,"#1b1b1f","#444444","p12"],["Grey Street Runner","Men","Sports",2199,"#8d8f95","#1b1b1f","p13"],["Olive Retro Runner","Men","Casual",1899,"#7a8450","#e8efe0","p14"],["Sand Sculpt Sneaker","Men","Casual",2799,"#c8b27a","#d9c6a5","p15"],["Low Court Duo","Men","Casual",2299,"#1b1b1f","#b9bcc2","p17"],["Platform Court Beige","Women","Casual",2099,"#ffffff","#bfa98a","p18"],["Stealth Sculpt Black","Men","Casual",2799,"#1b1b1f","#111111","p19"]];
let _i=0;const S=[];
const lum=h=>{const n=parseInt(h.slice(1),16);return(n>>16)*.3+((n>>8)&255)*.59+(n&255)*.11};
const SP={Sports:["Responsive foam","255 g","Breathable mesh","8 mm","run gym light"],Casual:["EVA midsole","340 g","Leather & suede","8 mm","casual classic"],Formal:["Padded insole","480 g","Genuine leather","18 mm","formal classic durable"]};
function mk(brand,name,f,t,price,c1,c2,img){const i=++_i,s=SP[t],l=lum(c1);
 S.push({id:i,brand,name,for:f,type:t,price,c1,c2,img,rating:+(4.1+(i*7%9)/10).toFixed(1),cush:s[0],wt:s[1],mat:s[2],drop:s[3],tags:s[4]+" "+(l<90?"dark":l>200?"neutral":"bright")+" "+["bold","classic","minimal"][i%3]+" "+["comfort","light","durable"][i%3]})}
STORE.forEach(r=>mk("In-Store",...r));
for(const b in B)B[b].forEach(r=>mk(b,r[0],r[1],r[2],r[3],...PAL[r[4]],r[5]));
const vis=(s,id)=>s.img?`<img src="${IM[s.img]}" alt="${s.name}" loading="lazy" ${s.img.includes("_")?'style="object-fit:contain;padding:8px"':""}>`:shoe(s.c1,s.c2,id);

const rs=n=>"₹"+n.toLocaleString("en-IN");
function shoe(c1,c2,id){
 const u="g"+(id||"x")+Math.random().toString(36).slice(2,6);
 return `<svg viewBox="0 0 300 170" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c1}" stop-opacity=".82"/></linearGradient></defs>
<path d="M18 116C18 84 38 74 60 62L88 32C108 22 128 40 150 52C190 56 232 72 272 102C288 112 288 126 272 126H30C22 126 18 122 18 116Z" fill="url(#${u})" stroke="#0002"/>
<path d="M150 52C165 74 190 88 230 96" fill="none" stroke="#fff6" stroke-width="3"/>
<path d="M60 62C72 78 70 100 52 118L30 126H18C18 84 38 74 60 62Z" fill="#0000001c"/>
<path d="M95 40L120 62M110 36L135 60M125 40L148 62" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/>
<path d="M104 112C140 92 190 96 236 112L248 118L100 118Z" fill="${c2}"/>
<path d="M12 124H282C292 124 292 150 276 150H28C14 150 10 134 12 124Z" fill="#fff" stroke="#0002"/>
<path d="M16 138H286" stroke="${c2}" stroke-width="5"/></svg>`;}
// hero + marquee
$("heroShoe").innerHTML='<img src="'+IM.p2+'" style="width:100%;display:block;border-radius:28px;box-shadow:0 30px 60px #0003">';document.querySelectorAll(".lg").forEach(e=>e.src=IM.logo);
$("mq").innerHTML=("NIKE<i>●</i>ADIDAS<i>●</i>PUMA<i>●</i>BATA<i>●</i>").repeat(8);
// filters
let fB="All",fF="All",fT="All";
function mkChips(el,arr,set,key){$(el).innerHTML=arr.map(v=>`<button class="chip ${v=="All"?"on":""}" data-v="${v}">${v}</button>`).join("");
 $(el).onclick=e=>{const b=e.target.closest("button");if(!b)return;[...$(el).children].forEach(c=>c.classList.remove("on"));b.classList.add("on");set(b.dataset.v);draw()}}
mkChips("fb",["All","In-Store","Nike","Adidas","Puma"],v=>fB=v);mkChips("ff",["All","Men","Women","Kids"],v=>fF=v);mkChips("ft",["All","Sports","Casual"],v=>fT=v);
let cmpSel=[];
function card(s,i){return `<div class="card" style="animation-delay:${i*40}ms"><span class="tag">${s.for} · ${s.type}</span>
<div class="pic" onclick="openM(${s.id})">${vis(s,s.id)}</div><div class="brand">${s.brand.toUpperCase()}</div><h3>${s.name}</h3><div class="meta">★ ${s.rating} · ${s.cush}</div>
<div class="row"><span class="price">${rs(s.price)}</span><div class="mini"><button onclick="openM(${s.id})">360°</button><button class="cb ${cmpSel.includes(s.id)?"on":""}" onclick="addCmp(${s.id})">Compare</button></div></div></div>`}
function draw(){const l=S.filter(s=>(fB=="All"||s.brand==fB)&&(fF=="All"||s.for==fF)&&(fT=="All"||s.type==fT));
 $("grid").innerHTML=l.length?l.map(card).join(""):"<p class='meta'>No shoes match — ask us, we can order any brand.</p>"}
draw();
// modal + 360
let ang=0,auto,cur,size=null;
function openM(id){cur=S.find(s=>s.id==id);size=null;
 const layers=cur.img?Array.from({length:7},(_,i)=>`<div style="position:absolute;inset:0;transform:translateZ(${(i-3)*3}px);filter:brightness(${.9+i*.015})"><img src="${IM[cur.img]}" style="width:100%;height:100%;object-fit:${cur.img.includes("_")?"contain":"cover"};border-radius:14px"></div>`).join(""):Array.from({length:11},(_,i)=>`<div style="position:absolute;inset:0;transform:translateZ(${(i-5)*5}px);filter:brightness(${.82+i*.018})">${shoe(cur.c1,cur.c2,cur.id+"l"+i)}</div>`).join("");
 $("modal").innerHTML=`<button class="x" onclick="closeM()">×</button><div class="v360"><div class="view" id="vw"><div class="rot" id="rot" ${cur.img?(cur.img.includes("_")?'style="width:300px;height:250px"':'style="width:210px;height:262px"'):""}>${layers}</div></div><div class="shadow"></div><div class="hint">↔ Drag to rotate 360°</div></div>
 <div class="mi"><div class="brand">${cur.brand.toUpperCase()}</div><h2>${cur.name}</h2><div class="meta">${cur.for} · ${cur.type} · ★ ${cur.rating}</div><div class="price" style="font-size:26px;margin:10px 0">${rs(cur.price)}</div>
 <div class="spec"><span><b>Cushioning:</b> ${cur.cush}</span><span><b>Weight:</b> ${cur.wt}</span><span><b>Upper:</b> ${cur.mat}</span><span><b>Drop:</b> ${cur.drop}</span></div>
 <b style="font-size:13px">Select size (UK)</b><div class="sizes">${(cur.for=="Kids"?[1,2,3,4,5]:cur.for=="Women"?[3,4,5,6,7]:[6,7,8,9,10,11]).map(n=>`<button class="sz" onclick="pickSz(this,${n})">${n}</button>`).join("")}</div>
 <button class="btn" onclick="add()">Add to cart</button> <button class="btn ghost" onclick="addCmp(${cur.id});closeM();location.hash='compare'">Compare</button></div>`;
 $("ov").classList.add("show");document.body.style.overflow="hidden";
 const vw=$("vw"),rot=$("rot");let drag=false,sx=0,a0=0;ang=-25;
 const set=()=>rot.style.transform=`rotateY(${ang}deg)`;set();
 clearInterval(auto);auto=setInterval(()=>{if(!drag){ang+=.7;set()}},16);
 vw.onpointerdown=e=>{drag=true;sx=e.clientX;a0=ang;vw.setPointerCapture(e.pointerId)};
 vw.onpointermove=e=>{if(drag){ang=a0+(e.clientX-sx)*.8;set()}};vw.onpointerup=()=>drag=false;}
function closeM(){$("ov").classList.remove("show");document.body.style.overflow="";clearInterval(auto)}
function pickSz(b,n){size=n;document.querySelectorAll(".sz").forEach(x=>x.classList.remove("on"));b.classList.add("on")}
// cart
let C=[];
function add(){if(!size){toast("Please select a size");return}
 const f=C.find(c=>c.id==cur.id&&c.size==size);f?f.q++:C.push({id:cur.id,size,q:1});upd();closeM();toast("Added to cart ✓");}
function qty(i,d){C[i].q+=d;if(C[i].q<1)C.splice(i,1);upd()}
function upd(){$("cc").animate&&$("cc").animate([{transform:"scale(1)"},{transform:"scale(1.6)"},{transform:"scale(1)"}],{duration:420});$("cc").textContent=C.reduce((a,c)=>a+c.q,0);
 $("cl").innerHTML=C.length?C.map((c,i)=>{const s=S.find(x=>x.id==c.id);return `<div class="ci">${vis(s,"c"+i)}<div><b>${s.name}</b><br><span class="meta">${s.brand} · UK ${c.size}</span><br>${rs(s.price)}</div><div class="qty"><button onclick="qty(${i},-1)">−</button> ${c.q} <button onclick="qty(${i},1)">+</button></div></div>`}).join(""):"<p class='meta' style='margin-top:20px'>Your cart is empty.</p>";
 $("tot").textContent=rs(C.reduce((a,c)=>a+c.q*S.find(x=>x.id==c.id).price,0))}
function cart(o){$("dr").classList.toggle("open",!!o)}
function order(){if(!C.length){toast("Cart is empty");return}
 const n=$("on").value.trim(),ph=$("op").value.trim(),m=$("om").value,a=$("adr").value.trim();
 if(!n||!ph||(m=="Home delivery"&&!a)){toast("Please fill name, phone"+(m=="Home delivery"?" and address":""));return}
 const d=new Date().toLocaleString("en-IN",{dateStyle:"medium",timeStyle:"short"}),f=x=>"₹"+x.toLocaleString("en-IN");let tot=0;
 let t=`*NEW ORDER — D’VINE Shoes*\n${d}\n\n*Customer:* ${n}\n*Phone:* ${ph}\n*Receive by:* ${m}\n`+(m=="Home delivery"?`*Address:* ${a}\n`:`*Pickup at:* D’VINE Shoes, New Hafeezpet, Hyderabad\n`)+`\n*ORDER DETAILS*\n`;
 C.forEach((c,i)=>{const s=S.find(x=>x.id==c.id),l=s.price*c.q;tot+=l;t+=`\n${i+1}. *${s.brand=="In-Store"?"":s.brand+" "}${s.name}*\n    ${s.for} · ${s.type}\n    Size: UK ${c.size}  |  Qty: ${c.q}\n    ${f(s.price)} × ${c.q} = ${f(l)}\n`});
 t+=`\n*Total pairs:* ${C.reduce((x,c)=>x+c.q,0)}\n*GRAND TOTAL: ${f(tot)}*\n\nPlease confirm availability and payment details. Thank you!`;
 const u=`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;$("wl").href=u;$("wl").style.display="block";
 if(!window.open(u,"_blank"))location.href=u}
function toast(m){const t=$("toast");t.textContent=m;t.classList.add("on");setTimeout(()=>t.classList.remove("on"),2200)}
// compare
const opt='<option value="">— choose a shoe —</option>'+S.map(s=>`<option value="${s.id}">${s.brand} ${s.name}</option>`).join("");
$("sa").innerHTML=$("sb").innerHTML=opt;
function addCmp(id){if(cmpSel.includes(id))cmpSel=cmpSel.filter(x=>x!=id);else{cmpSel.push(id);if(cmpSel.length>2)cmpSel.shift()}
 $("sa").value=cmpSel[0]||"";$("sb").value=cmpSel[1]||"";pv();draw();toast(cmpSel.length<2?"Pick one more to compare":"Ready — scroll to Compare");if(cmpSel.length==2)cmp(true)}
function fromLink(u){u=u.toLowerCase();let best=null,sc=0;
 S.forEach(s=>{const w=(s.brand+" "+s.name).toLowerCase().split(" ");const k=w.filter(x=>u.includes(x)).length;if(k>sc){sc=k;best=s}});
 if(best&&sc>=2)return best;
 try{const p=new URL(u).pathname.split("/").filter(Boolean);const slug=(p.find(x=>/[a-z]{4,}/.test(x)&&!/^\d+$/.test(x))||"custom shoe").replace(/[-_]/g," ").replace(/\d{4,}/g,"");
  const br=["nike","adidas","puma","bata"].find(b=>u.includes(b))||"Other";
  return{id:0,brand:br[0].toUpperCase()+br.slice(1),name:slug.trim().replace(/\b\w/g,c=>c.toUpperCase()),for:"—",type:"—",price:null,c1:"#8a8a99",c2:"#ccc",rating:null,cush:"—",wt:"—",mat:"—",drop:"—"}}catch(e){return null}}
function pick(sel,lnk){const l=$(lnk).value.trim();if(l)return fromLink(l);const v=$(sel).value;return v?S.find(s=>s.id==v):null}
function pv(){[["sa","pa"],["sb","pb"]].forEach(([s,p])=>{const v=$(s).value;$(p).innerHTML=v?vis(S.find(q=>q.id==v),"p"+p):""})}
$("sa").onchange=$("sb").onchange=pv;
function cmp(q){const a=pick("sa","la"),b=pick("sb","lb");
 if(!a||!b){if(!q)toast("Choose or paste two shoes");return}
 if($("la").value.trim())$("pa").innerHTML=vis(a,"pa");if($("lb").value.trim())$("pb").innerHTML=vis(b,"pb");
 const r=(k,f,w)=>{let x=f(a),y=f(b),ca="",cb="";if(w&&x!=null&&y!=null&&x!=y){(w=="lo"?x<y:x>y)?ca="win":cb="win"}
  return `<div class="tr"><span class="${ca}">${x==null?"—":x}</span><span class="k">${k}</span><span class="${cb}">${y==null?"—":y}</span></div>`};
 $("tbl").innerHTML=`<div class="tr h"><span>${a.brand} ${a.name}</span><span>vs</span><span>${b.brand} ${b.name}</span></div>`+
 r("Price",s=>s.price?rs(s.price):null,"lo").replace(/(win">)/g,"$1")+r("Rating",s=>s.rating?"★ "+s.rating:null,"hi")+r("For",s=>s.for)+r("Type",s=>s.type)+r("Cushioning",s=>s.cush)+r("Weight",s=>s.wt)+r("Upper",s=>s.mat)+r("Drop",s=>s.drop)+
 `<div class="tr"><span>${a.id?`<button class="btn" onclick="openM(${a.id})">View 360°</button>`:"Not in stock — we can order it"}</span><span></span><span>${b.id?`<button class="btn" onclick="openM(${b.id})">View 360°</button>`:"Not in stock — we can order it"}</span></div>`;
 $("tbl").classList.add("show")}
// quiz
const Q=[
["What is the occasion?",[["🏃","Running / workouts","run"],["🛍️","Everyday casual","casual"],["🎉","Outings & parties","casual"],["🏋️","Gym & training","gym"]]],
["Who is it for?",[["👨","Men","Men"],["👩","Women","Women"],["🧒","Kids","Kids"]]],
["What is your budget?",[["💸","Under ₹3,000","low"],["👌","₹3,000 – ₹9,000","mid"],["💎","Above ₹9,000","high"]]],
["Pick your style",[["🔥","Bold & loud","bold"],["🎩","Timeless classic","classic"],["🤍","Clean & minimal","minimal"]]],
["What matters most?",[["☁️","All-day comfort","comfort"],["🪶","Lightweight","light"],["🛡️","Durability","durable"]]],
["Favourite colour family?",[["🖤","Dark & deep","dark"],["🌈","Bright & vivid","bright"],["🤍","Neutral & soft","neutral"]]]];
let qi=0,ans=[];
function qr(){if(qi>=Q.length)return res();$("qb").style.width=qi/Q.length*100+"%";
 $("qa").innerHTML=`<div class="q">${qi+1}/6 · ${Q[qi][0]}</div><div class="opts">${Q[qi][1].map((o,i)=>`<button class="opt" style="animation-delay:${i*70}ms" onclick="ansQ('${o[2]}',this)"><span>${o[0]}</span>${o[1]}</button>`).join("")}</div>`}
var busy=0;function ansQ(v,b){if(busy)return;busy=1;if(b)b.classList.add("picked");setTimeout(()=>{busy=0;ans.push(v);qi++;qr()},420)}
function res(){$("qb").style.width="100%";const who=ans[1],bud=ans[2];
 const sc=S.map(s=>{let p=0;const t=s.tags.split(" "),b=s.price<3000?"low":s.price<9000?"mid":"high";
  if(s.for==who)p+=6;if(b==bud)p+=3;[ans[0],ans[3],ans[4],ans[5]].forEach(a=>{if(t.includes(a))p+=2});if(s.type=="Formal"&&ans[0]=="formal")p+=2;return[p,s]}).sort((x,y)=>y[0]-x[0]).slice(0,3);
 $("qa").innerHTML=`<div class="q">Your top matches 🎉</div><div class="recs">${sc.map(([p,s])=>card(s,0)).join("")}</div><button class="btn ghost" style="margin-top:20px" onclick="qi=0;ans=[];qr()">Retake quiz</button>`}
qr();
// consult
function consult(){const n=$("cn").value.trim()||"a customer";window.open(`https://wa.me/${WA}?text=${encodeURIComponent(`Hi D’VINE Shoes, I am ${n}. I need help with: ${$("ct").value}.\n${$("cm").value}`)}`,"_blank")}
// reveal
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(e=>io.observe(e));
adr=$("adr");const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)document.querySelectorAll(".links a").forEach(a=>a.classList.toggle("act",a.getAttribute("href")=="#"+e.target.id))}),{rootMargin:"-45% 0px -50% 0px"});["shop","compare","match","consult","store"].forEach(i=>so.observe($(i)));$("g1").src=IM.shop;$("g2").src=IM.wall;$("g3").src=IM.p17;upd();
