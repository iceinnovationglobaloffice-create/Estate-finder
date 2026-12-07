
const grid = document.getElementById("propertyGrid");
let allListings = [];
function money(value){return "₦" + Number(value).toLocaleString("en-NG");}
function cleanPhone(value){return String(value || "").replace(/\D/g,"").replace(/^0/,"234");}
function escapeHTML(value){return String(value ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function propertyCard(p){
  const phone=cleanPhone(p.phone);
  const whatsapp=`https://wa.me/${phone}?text=${encodeURIComponent("Hello, I saw your property listing on Estate Finder: "+p.title+". Is it still available?")}`;
  const image=p.image ? `<img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.title)}" loading="lazy" onerror="this.remove()">` : `<div class="placeholder">⌂</div>`;
  return `<article class="property-card"><div class="property-image">${image}<span class="status">Available</span></div><div class="card-body"><div class="price">${money(p.price)} <small>${escapeHTML(p.pricePeriod || "/ year")}</small></div><h3>${escapeHTML(p.title)}</h3><p class="location">⌖ ${escapeHTML(p.location)}</p><div class="features"><span>⌂ ${escapeHTML(p.type)}</span><span>${Number(p.bedrooms)||0} bedrooms</span></div><p class="muted">${escapeHTML(p.description)}</p><div class="card-actions"><a class="call-link" href="tel:${escapeHTML(p.phone)}">Call owner</a><a class="wa-link" href="${whatsapp}" target="_blank" rel="noopener">WhatsApp</a></div></div></article>`;
}
function render(){
  const q=document.getElementById("searchInput").value.trim().toLowerCase();
  const type=document.getElementById("typeFilter").value;
  const max=Number(document.getElementById("maxPrice").value)||Infinity;
  const list=allListings.filter(p=>(!q||`${p.title} ${p.location} ${p.type} ${p.description}`.toLowerCase().includes(q))&&(!type||p.type===type)&&Number(p.price)<=max);
  grid.innerHTML=list.map(propertyCard).join("");
  document.getElementById("resultCount").textContent=`${list.length} ${list.length===1?"property":"properties"}`;
  document.getElementById("emptyState").classList.toggle("hidden",list.length!==0);
}
async function loadListings(){
  try { const response=await fetch("listings.json", {cache:"no-store"}); if(!response.ok) throw new Error("Listings not found"); allListings=await response.json(); if(!Array.isArray(allListings)) allListings=[]; }
  catch(error){ allListings=[]; }
  render();
}
document.getElementById("searchBtn").addEventListener("click",render);
document.getElementById("searchInput").addEventListener("input",render);
document.getElementById("typeFilter").addEventListener("change",render);
document.getElementById("maxPrice").addEventListener("input",render);
document.getElementById("clearFilters").addEventListener("click",()=>{document.getElementById("searchInput").value="";document.getElementById("typeFilter").value="";document.getElementById("maxPrice").value="";render();});
document.getElementById("menuBtn").addEventListener("click",()=>document.getElementById("nav").classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
loadListings();
