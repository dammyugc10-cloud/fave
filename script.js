const services = [
  ["Shopify Promotion","https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80","Store optimization, promotion and conversion strategy.","From $250"],
  ["Dropshipping Build","https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=900&q=80","A complete store built for reliable growth.","From $500"],
  ["TikTok Setup","https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=900&q=80","Campaign structure, creative and tracking setup.","From $300"],
  ["Shopify SEO","https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=900&q=80","Technical and on-page optimization for organic reach.","From $200"],
  ["Store Design","https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&w=900&q=80","A polished, conversion-led ecommerce design.","From $450"],
  ["Product Research","https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80","Data-led product validation and market research.","From $150"]
];
document.getElementById("serviceGrid").innerHTML = services.map(([title,img,desc,price]) => `
  <article class="service-item"><img src="${img}" alt="${title}" loading="lazy"><div class="service-copy"><h3>${title}</h3><div class="service-rating"><span class="stars">★★★★★</span> 5.0</div><p>${desc}</p><strong>${price}</strong></div></article>
`).join("");

const reviews = [
  {name:"Amelia R.",project:"Shopify store redesign",text:"The final result looked polished from every angle and my customers noticed. Communication was clear and delivery was ahead of schedule.",date:"November 2025"},
  {name:"Sofia M.",project:"TikTok ads setup",text:"Sales picked up within weeks and the whole process felt effortless. Fave was professional, responsive, and genuinely invested in the outcome.",date:"October 2025"},
  {name:"Charlotte W.",project:"Dropshipping build",text:"Everything was organized clearly, the store was delivered beautifully, and I would happily work with this team again.",date:"September 2025"}
];
let reviewIndex = 0;
function renderReview(){
  const r=reviews[reviewIndex];
  document.getElementById("featuredReview").innerHTML=`<article class="featured-card"><div class="review-top"><div class="avatar">${r.name[0]}</div><div><strong>${r.name}</strong><span>Verified client</span></div></div><p>${r.text}</p><div class="review-bottom"><span>${r.project}</span><span>${r.date}</span></div></article>`;
}
renderReview();
document.getElementById("prevReview").onclick=()=>{reviewIndex=(reviewIndex+reviews.length-1)%reviews.length;renderReview()};
document.getElementById("nextReview").onclick=()=>{reviewIndex=(reviewIndex+1)%reviews.length;renderReview()};

const projects=[
  {category:"Fashion",name:"Clothing Dropshipping Store",image:"https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80",desc:"A mobile-first fashion store with automated inventory, supplier integration and a streamlined checkout.",tags:["Shopify","Automation","Ecommerce"]},
  {category:"Beauty",name:"PMU Store Design",image:"https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80",desc:"A premium beauty shopping experience designed around trust, product education and conversion.",tags:["Store Design","UX","Email Marketing"]},
  {category:"Beauty",name:"Sustainable Skincare Store",image:"https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=900&q=80",desc:"Clean, editorial ecommerce design for a sustainable skincare brand.",tags:["Shopify","Product Pages","SEO"]},
  {category:"Jewelry",name:"Luxury Jewelry Campaign",image:"https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80",desc:"A multi-channel campaign focused on audience quality, creative testing and measurable ROAS.",tags:["Paid Social","Creative","Analytics"]},
  {category:"Home Decor",name:"Modern Lighting Store",image:"https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=900&q=80",desc:"An elevated storefront for a handcrafted lighting collection with trade and product discovery features.",tags:["Web Design","UX","Conversion"]},
  {category:"Fashion",name:"Trendy Fashion Store",image:"https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80",desc:"A visual-first fashion store built for fast browsing and a frictionless mobile checkout.",tags:["Brand Identity","Responsive","Shopify"]},
  {category:"Watches",name:"Watch Sales Dashboard",image:"https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=80",desc:"Analytics-led campaign reporting used to scale the best-performing channels.",tags:["TikTok Ads","Google Ads","ROAS"]},
  {category:"Hair Care",name:"Hair Growth Ecommerce",image:"https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=900&q=80",desc:"A content-rich haircare storefront supported by SEO and CRM marketing.",tags:["SEO","CRM","Content"]},
  {category:"Achievements",name:"Search Growth Certificate",image:"https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",desc:"Organic visibility growth through technical SEO, backlinks and search-led content.",tags:["Google Search","SEO","Analytics"]}
];
let activeCategory="All Projects";
const categories=["All Projects","Fashion","Beauty","Jewelry","Watches","Hair Care","Home Decor","Achievements"];
function renderPills(){
  document.getElementById("categoryPills").innerHTML=categories.map(c=>`<button class="${c===activeCategory?"active":""}" data-category="${c}">${c}</button>`).join("");
  document.querySelectorAll("[data-category]").forEach(b=>b.onclick=()=>{activeCategory=b.dataset.category;renderPills();renderProjects()});
}
function renderProjects(){
  let list=projects.filter(p=>activeCategory==="All Projects"||p.category===activeCategory);
  if(document.getElementById("sortProjects").value==="az")list=[...list].sort((a,b)=>a.name.localeCompare(b.name));
  document.getElementById("portfolioGrid").innerHTML=list.map((p,i)=>`<button class="project-card" data-project="${projects.indexOf(p)}"><div class="project-image"><img src="${p.image}" alt="${p.name}" loading="lazy"></div><small>${p.category}</small><strong>${p.name}</strong></button>`).join("");
  document.querySelectorAll(".project-card").forEach(b=>b.onclick=()=>openProject(Number(b.dataset.project)));
}
renderPills();renderProjects();
document.getElementById("sortProjects").onchange=renderProjects;

function openProject(index){
  const p=projects[index], modal=document.getElementById("projectModal");
  modal.innerHTML=`<div class="project-modal"><div class="modal-image"><img src="${p.image}" alt="${p.name}"><button class="modal-close" aria-label="Close project">×</button></div><div class="modal-copy"><span>${p.category}</span><h2>${p.name}</h2><p>${p.desc}</p><div class="project-tags">${p.tags.map(t=>`<span>${t}</span>`).join("")}</div></div></div>`;
  modal.classList.add("open");modal.setAttribute("aria-hidden","false");
  modal.querySelector(".modal-close").onclick=closeProject;
}
function closeProject(){const m=document.getElementById("projectModal");m.classList.remove("open");m.setAttribute("aria-hidden","true")}
document.getElementById("projectModal").onclick=e=>{if(e.target.id==="projectModal")closeProject()};

document.querySelectorAll(".tabs button").forEach(button=>{
  button.onclick=()=>showTab(button.dataset.tab);
});
function showTab(name){
  document.querySelectorAll(".tabs button").forEach(b=>b.classList.toggle("active",b.dataset.tab===name));
  document.querySelectorAll(".tab-panel").forEach(p=>p.classList.toggle("active",p.id===name));
  if(innerWidth<1024)document.querySelector(".content-card").scrollIntoView({behavior:"smooth",block:"start"});
}
document.querySelectorAll("[data-jump]").forEach(b=>b.onclick=()=>showTab(b.dataset.jump));

document.getElementById("contactForm").onsubmit=e=>{
  e.preventDefault();
  const name=new FormData(e.target).get("name");
  e.target.innerHTML=`<div class="contact-success"><strong>Thanks, ${name}!</strong><p>Your message is ready to send.</p></div>`;
};

const chat=document.getElementById("chatWindow"),fab=document.getElementById("chatFab");
fab.onclick=()=>{chat.classList.add("open");chat.setAttribute("aria-hidden","false");fab.style.display="none"};
document.getElementById("closeChat").onclick=()=>{chat.classList.remove("open");chat.setAttribute("aria-hidden","true");fab.style.display="grid"};
document.getElementById("sendChat").onclick=()=>{
  const msg=document.getElementById("chatMessage").value.trim();
  if(!msg)return;
  window.open(`https://wa.me/2349033720251?text=${encodeURIComponent(msg)}`,"_blank","noopener,noreferrer");
};
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeProject();if(chat.classList.contains("open"))document.getElementById("closeChat").click()}});
