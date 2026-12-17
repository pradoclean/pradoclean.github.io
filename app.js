"use strict";
const $=id=>document.getElementById(id);
const normalize=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
let category="", cart={}, activeProduct=null, toastTimer=0;
try{const saved=JSON.parse(localStorage.getItem("pradoclean-quote-v2")||"{}");for(const p of PRODUCTS){const n=Number(saved[p.id]);if(Number.isInteger(n)&&n>0&&n<=999)cart[p.id]=n;}}catch{}
function node(tag,text,cls){const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e}
const iconPaths=["<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/>","<path d=\"M8 3h8v4h-5l-3 5H5l2-6M8 12h8l2 4v5H6v-5zM16 5h4\"/>","<circle cx=\"12\" cy=\"13\" r=\"8\"/><circle cx=\"12\" cy=\"13\" r=\"5\"/><path d=\"M20 2v4m-2-2h4\"/>","<path d=\"m16 3-6 11m-4-1 7 4-3 5-7-4zM7 17l4 2\"/>","<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><circle cx=\"12\" cy=\"13\" r=\"5\"/><path d=\"M7 6h1m3 0h6\"/>","<path d=\"m12 3 8 3v5c0 5-4 8-8 10-4-2-8-5-8-10V6zM8 12l3 3 5-6\"/>","<path d=\"M9 8h6v4l3 2v7H6v-7l3-2zM12 8V3h5M9 3h3\"/>","<ellipse cx=\"9\" cy=\"6\" rx=\"5\" ry=\"3\"/><path d=\"M4 6v12c0 4 10 4 10 0V6m0 5h6v10h-7\"/><ellipse cx=\"9\" cy=\"6\" rx=\"1\" ry=\".6\"/>"];
function glyph(path){const s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("viewBox","0 0 24 24");s.setAttribute("fill","none");s.setAttribute("stroke","currentColor");s.setAttribute("stroke-width","1.7");s.setAttribute("stroke-linecap","round");s.setAttribute("stroke-linejoin","round");s.setAttribute("aria-hidden","true");s.innerHTML=path;return s;}
function categories(){ $("categories").replaceChildren();for(const [i,c] of ["",...CATEGORIES].entries()){const b=node("button");b.append(glyph(iconPaths[i]),node("span",c||"Todos"));b.type="button";b.setAttribute("aria-pressed",String(c===category));b.onclick=()=>{category=c;categories();render();[...$("categories").children][i]?.focus()};$("categories").append(b)}}
function render(){const q=normalize($("search").value.trim());const matches=PRODUCTS.filter(p=>(!category||p.category===category)&&normalize([p.name,p.brand,p.category,p.presentation,p.description].join(" ")).includes(q));$("results").textContent=matches.length+" productos";$("products").replaceChildren();for(const p of matches){const a=node("article","","product"), photo=node("div","","photo"),img=node("img");img.alt=p.name;img.loading="lazy";img.decoding="async";img.width=480;img.height=480;img.src=p.image;img.onerror=()=>{img.hidden=true};photo.append(node("span","Fotografía pendiente"),img);const detailButton=node("button","","photo-open");detailButton.type="button";detailButton.setAttribute("aria-label","Ver detalles de "+p.name);detailButton.append(photo);detailButton.onclick=()=>openDetail(p,detailButton);const b=node("button");b.append(glyph("<path d=\"M2 3h3l3 12h11l3-9H6M9 20h.01M19 20h.01\"/><circle cx=\"9\" cy=\"20\" r=\"1\"/><circle cx=\"19\" cy=\"20\" r=\"1\"/>"),node("span",cart[p.id]?"Añadido · "+cart[p.id]+" +":"Añadir a cotización"));if(cart[p.id])b.classList.add("is-added");b.setAttribute("aria-label","Añadir "+p.name+" a cotización");b.dataset.productId=p.id;b.type="button";b.onclick=()=>{cart[p.id]=Math.min(999,(cart[p.id]||0)+1);save();refreshCardButtons();notify(p.name+" añadido a la cotización")};const name=node("button",p.name,"product-name");name.type="button";name.onclick=()=>openDetail(p,name);const title=node("h3");title.append(name);a.append(detailButton,node("small",p.brand||p.category),title,node("p",p.presentation||(p.brand?p.category:"")),b);b.classList.add("cart-add");$("products").append(a)}if(!matches.length)$("products").append(node("p","No encontramos productos. Prueba otra búsqueda."))}
function save(){try{localStorage.setItem("pradoclean-quote-v2",JSON.stringify(cart))}catch{}$("count").textContent=Object.values(cart).reduce((a,b)=>a+b,0);renderQuote()}
function quantity(n){return Math.min(999,Math.max(1,Math.floor(Number(n)||1)))}
function message(items){return "Hola PradoClean, quisiera consultar precio y disponibilidad de:\n"+items.map(([p,n])=>n+" × "+p.name+(p.presentation?" ("+p.presentation+")":"")+(p.variants?" — confirmar variante":"")).join("\n")}
function waUrl(items){return "https://wa.me/593997085939?text="+encodeURIComponent(message(items))}
function notify(msg){$("toast").textContent=msg;$("toast").classList.add("visible");clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("toast").classList.remove("visible"),2200)}
function refreshCardButtons(){for(const b of document.querySelectorAll(".cart-add")){const n=cart[b.dataset.productId]||0;b.classList.toggle("is-added",n>0);b.querySelector("span").textContent=n?"Añadido · "+n+" +":"Añadir a cotización"}}
function renderQuote(){const list=$("selected");list.replaceChildren();const items=PRODUCTS.filter(p=>cart[p.id]).map(p=>[p,cart[p.id]]);
for(const [p,n] of items){const row=node("div","","quote-row"),img=node("img"),info=node("div","","quote-info"),q=node("input"),del=node("button","×","remove-item");img.src=p.image;img.alt="";img.loading="lazy";info.append(node("strong",p.name),node("small",p.presentation||(p.variants?"Confirmar variante":"Consultar presentación")));q.type="number";q.min=1;q.max=999;q.value=n;q.inputMode="numeric";q.setAttribute("aria-label","Cantidad de "+p.name);q.onchange=()=>{cart[p.id]=quantity(q.value);save();refreshCardButtons()};del.type="button";del.setAttribute("aria-label","Quitar "+p.name);del.onclick=()=>{delete cart[p.id];save();refreshCardButtons()};row.append(img,info,q,del);list.append(row)}
const units=items.reduce((n,x)=>n+x[1],0);$("quote-summary").textContent=items.length+" referencias · "+units+" unidades";$("clear-quote").disabled=!items.length;const send=$("send");if(items.length){send.href=waUrl(items);send.removeAttribute("aria-disabled")}else{list.append(node("p","Tu lista está vacía. Explora el catálogo para añadir productos.","empty-quote"));send.removeAttribute("href");send.setAttribute("aria-disabled","true")}}
function updateDetailQuantity(n){if(!activeProduct)return;const q=quantity(n);$("detail-qty").value=q;$("detail-wa").href=waUrl([[activeProduct,q]])}
// Preserve document position while native dialogs are open, including mobile Safari.
let modalScroll=null;
function openLockedDialog(dialog){
  if(dialog.open)return;
  if(!modalScroll){
    const root=document.documentElement,body=document.body;
    modalScroll={x:window.scrollX,y:window.scrollY,styles:{}};
    for(const prop of ["position","top","left","width","overflow"])modalScroll.styles[prop]=body.style[prop];
    root.classList.add("modal-scroll-lock");
    Object.assign(body.style,{position:"fixed",top:-modalScroll.y+"px",left:-modalScroll.x+"px",width:"100%",overflow:"hidden"});
  }
  try{dialog.showModal()}catch(error){releaseModalScroll();throw error}
}
function releaseModalScroll(){
  if(!modalScroll||document.querySelector("dialog[open]"))return;
  const saved=modalScroll;modalScroll=null;
  const root=document.documentElement,body=document.body;
  const oldBehavior=root.style.scrollBehavior;
  root.style.scrollBehavior="auto";
  Object.assign(body.style,saved.styles);
  root.classList.remove("modal-scroll-lock");
  window.scrollTo(saved.x,saved.y);
  root.style.scrollBehavior=oldBehavior;
}
for(const dialog of [$("product-detail"),$("quote")]){
  dialog.addEventListener("close",releaseModalScroll);
}
function openDetail(p,trigger){activeProduct=p;$("detail-image").src=p.image;$("detail-image").alt=p.name;$("detail-brand").textContent=p.brand||"PradoClean";$("detail-title").textContent=p.name;$("detail-category").textContent=p.category;$("detail-description").textContent=p.description;$("detail-presentation").textContent=p.presentation||"Consultar en tienda";$("detail-variant").hidden=!p.variants;updateDetailQuantity(1);openLockedDialog($("product-detail"));$("product-detail").addEventListener("close",()=>{if(trigger.isConnected)trigger.focus({preventScroll:true})},{once:true})}
function storeStatus(now=new Date()){const parts=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Guayaquil",weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(now).map(x=>[x.type,x.value]));const minutes=Number(parts.hour)*60+Number(parts.minute);return parts.weekday!=="Sun"&&minutes>=540&&minutes<1110}
function refreshStatus(){const el=$("store-status");const open=storeStatus();el.textContent=open?"Abierto ahora":"Cerrado ahora";el.classList.toggle("is-open",open);el.setAttribute("aria-label",el.textContent+" según horario habitual de Loja")}
$("detail-minus").onclick=()=>updateDetailQuantity(Number($("detail-qty").value)-1);
$("detail-plus").onclick=()=>updateDetailQuantity(Number($("detail-qty").value)+1);
$("detail-qty").onchange=()=>updateDetailQuantity($("detail-qty").value);
$("detail-qty").oninput=()=>{if(activeProduct)$("detail-wa").href=waUrl([[activeProduct,quantity($("detail-qty").value)]])};
$("detail-add").onclick=()=>{if(!activeProduct)return;const p=activeProduct;cart[p.id]=Math.min(999,(cart[p.id]||0)+quantity($("detail-qty").value));save();refreshCardButtons();$("product-detail").close();notify(p.name+" añadido a la cotización")};
$("close-detail").onclick=()=>$("product-detail").close();
$("clear-quote").onclick=()=>{if(Object.keys(cart).length&&confirm("¿Vaciar toda la cotización?")){cart={};save();refreshCardButtons()}};
for(const d of [$("quote"),$("product-detail")])d.addEventListener("click",e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
refreshStatus();setInterval(refreshStatus,60000);
$("search").addEventListener("input",render);$("open").onclick=()=>{openLockedDialog($("quote"))};$("close").onclick=()=>{$("quote").close()};$("total-products").textContent=PRODUCTS.length;categories();save();render();