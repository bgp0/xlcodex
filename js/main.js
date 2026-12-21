// xlcodex production configuration
const COMPANY_WHATSAPP = "201092454393";

const PROJECTS = [
  {repo:"restaurant-menu-admin",cat:"food",title:"منيو مطعم تفاعلي + لوحة أدمن",desc:"أصناف بالصور والمكونات، سلة طلب، وأدمن يعدّل الأسعار والصور."},
  {repo:"restaurant-website",cat:"food",title:"موقع مطعم وحجز طاولات",desc:"منيو بتبويبات ونموذج حجز طاولة بتصميم فاخر."},
  {repo:"coffee-shop-website",cat:"food",title:"موقع مقهى وحاسبة أسعار",desc:"منيو تفاعلي وحاسبة «اصنع كوبك» بسعر فوري."},
  {repo:"bakery-website",cat:"food",title:"موقع مخبز وطلب مسبق",desc:"قائمة منتجات وسلة طلب مسبق بحساب تلقائي."},
  {repo:"medical-center-website",cat:"health",title:"مركز طبي شامل كل التخصصات",desc:"بحث عن طبيب بالتخصص وحجز موعد بتأكيد فوري."},
  {repo:"dental-clinic-website",cat:"health",title:"عيادة أسنان وحجز",desc:"خدمات وأسعار وأطباء وحجز مواعيد أونلاين."},
  {repo:"delivery-company-website",cat:"business",title:"شركة توصيل وتتبع شحنات",desc:"أداة تتبع شحنة وخدمات وباقات أسعار."},
  {repo:"barber-shop-website",cat:"business",title:"صالون حلاقة وحجز مواعيد",desc:"خدمات وحلاقون وحالة فتح/غلق مباشرة."},
  {repo:"photographer-website",cat:"business",title:"موقع مصوّر ومعرض أعمال",desc:"معرض قابل للفلترة وعارض صور وباقات أسعار."},
  {repo:"gym-fitness-website",cat:"business",title:"نادي رياضي وجدول حصص",desc:"جدول حصص قابل للفلترة وحاسبة BMI وباقات عضوية."},
  {repo:"real-estate-agency-website",cat:"business",title:"وكالة عقارات وحاسبة تمويل",desc:"عقارات قابلة للفلترة وحاسبة قسط شهري."},
  {repo:"travel-agency-website",cat:"business",title:"وكالة سفر ومقدّر تكلفة",desc:"رحلات حسب المنطقة ومقدّر تكلفة إجازة."},
  {repo:"pet-shop-website",cat:"business",title:"متجر حيوانات أليفة وعناية",desc:"كتالوج منتجات وسلة وحاسبة أسعار العناية."},
  {repo:"expense-tracker-app",cat:"tools",title:"متتبع مصاريف وميزانية",desc:"دخل ومصاريف ورسوم بيانية وتصدير CSV."},
  {repo:"security-toolkit-app",cat:"tools",title:"أدوات أمان: كلمات مرور وQR",desc:"مولد كلمات مرور وقوتها ومولد QR يعمل في المتصفح."}
];

const grid = document.getElementById("workGrid");
function renderProjects(filter){
  grid.innerHTML = PROJECTS
    .filter(p => filter === "all" || p.cat === filter)
    .map(p => `<a class="work-card" href="https://bgp0.github.io/${p.repo}/" target="_blank" rel="noopener">
      <img src="assets/${p.repo}.png" alt="${p.title}" loading="lazy">
      <div class="work-body"><h3>${p.title}</h3><p>${p.desc}</p>
      <span class="work-link">جرّب المشروع الحي ←</span></div></a>`)
    .join("");
}
renderProjects("all");
document.getElementById("filters").addEventListener("click", e => {
  const btn = e.target.closest(".filter"); if(!btn) return;
  document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderProjects(btn.dataset.filter);
});

// FAQ accordion
document.querySelectorAll(".faq-item").forEach(item => {
  const q = item.querySelector(".faq-q"), a = item.querySelector(".faq-a");
  q.addEventListener("click", () => {
    const open = item.classList.toggle("open");
    a.style.maxHeight = open ? a.scrollHeight + "px" : "0";
  });
});

// Mobile nav
const burger = document.getElementById("burger"), navLinks = document.getElementById("navLinks");
burger.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.addEventListener("click", () => navLinks.classList.remove("open"));

// Reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(en => { if(en.isIntersecting){ en.target.classList.add("visible"); io.unobserve(en.target);} });
}, {threshold:.12});
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// Order form
const form = document.getElementById("orderForm"), err = document.getElementById("formError");
function buildMessage(){
  const name = document.getElementById("fName").value.trim();
  const business = document.getElementById("fBusiness").value.trim();
  const phone = document.getElementById("fPhone").value.trim();
  const service = document.getElementById("fService").value;
  const details = document.getElementById("fDetails").value.trim();
  if(!name || !phone || !service || !details){
    err.textContent = "من فضلك املأ الحقول المطلوبة المميزة بنجمة *.";
    return null;
  }
  if(!/^[+\d][\d\s-]{6,}$/.test(phone)){
    err.textContent = "من فضلك أدخل رقم هاتف صحيحًا.";
    return null;
  }
  err.textContent = "";
  return `طلب مشروع جديد من موقع xlcodex\nالاسم: ${name}\nالنشاط: ${business || "—"}\nالهاتف: ${phone}\nالخدمة: ${service}\nالتفاصيل: ${details}`;
}
form.addEventListener("submit", e => {
  e.preventDefault();
  const msg = buildMessage(); if(!msg) return;
  window.open(`https://wa.me/${COMPANY_WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
});

document.getElementById("year").textContent = new Date().getFullYear();


// ===== 3D / interactive layer (zero dependencies) =====
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const FINE = matchMedia("(pointer: fine)").matches;

// --- Terminal typing ---
(function terminal(){
  const el = document.getElementById("terminalCode"); if(!el) return;
  const LINES = [
    '<span class="tok-c">// xlcodex — we build websites that sell</span>',
    '<span class="tok-k">const</span> site = <span class="tok-f">xlcodex</span>.<span class="tok-f">build</span>({',
    '  type: <span class="tok-s">"restaurant-menu"</span>, admin: <span class="tok-n">true</span>,',
    '  speed: <span class="tok-s">"fast"</span>, lang: [<span class="tok-s">"ar"</span>, <span class="tok-s">"en"</span>]',
    '});',
    'site.<span class="tok-f">launch</span>(); <span class="tok-c">// 🚀 live in days, not months</span>',
    '<span class="tok-g">✓ deployed</span> — <span class="tok-o">your customers can order now</span>'
  ];
  if(REDUCED){ el.innerHTML = LINES.join("\n"); return; }
  // type plain-text progressively, then swap in highlighted line
  const plain = LINES.map(h => { const d=document.createElement("div"); d.innerHTML=h; return d.textContent; });
  let li=0, ci=0, done=[];
  function tick(){
    if(li >= LINES.length){ setTimeout(()=>{ li=0; ci=0; done=[]; tick(); }, 6000); return; }
    const line = plain[li];
    ci++;
    el.innerHTML = done.concat([line.slice(0,ci).replace(/&/g,"&amp;").replace(/</g,"&lt;")]).join("\n");
    if(ci >= line.length){ done.push(LINES[li]); li++; ci=0; el.innerHTML = done.join("\n"); setTimeout(tick, 340); }
    else setTimeout(tick, 26 + Math.random()*38);
  }
  tick();
})();

// --- Animated counters ---
(function counters(){
  const els = document.querySelectorAll("[data-count]"); if(!els.length) return;
  if(REDUCED) return;
  const cio = new IntersectionObserver(es => es.forEach(en => {
    if(!en.isIntersecting) return; cio.unobserve(en.target);
    const target = +en.target.dataset.count, t0 = performance.now();
    (function step(t){ const k = Math.min(1,(t-t0)/1100);
      en.target.textContent = Math.round(target * (1-Math.pow(1-k,3)));
      if(k<1) requestAnimationFrame(step); })(t0);
  }), {threshold:.5});
  els.forEach(e => cio.observe(e));
})();

// --- 3D tilt + glare on cards (delegated, covers re-rendered portfolio) ---
(function tilt(){
  if(REDUCED || !FINE) return;
  let current = null;
  document.addEventListener("pointermove", e => {
    const card = e.target.closest(".card,.work-card");
    if(current && current !== card){ current.style.transform=""; current=null; }
    if(!card) return; current = card;
    const r = card.getBoundingClientRect();
    const x = (e.clientX-r.left)/r.width, y = (e.clientY-r.top)/r.height;
    card.style.setProperty("--mx", (x*100)+"%");
    card.style.setProperty("--my", (y*100)+"%");
    card.style.transform = `perspective(900px) rotateY(${(x-.5)*10}deg) rotateX(${(.5-y)*10}deg) translateY(-5px)`;
  }, {passive:true});
  document.addEventListener("pointerleave", () => { if(current){ current.style.transform=""; current=null; } });
})();

// --- Magnetic primary buttons ---
(function magnetic(){
  if(REDUCED || !FINE) return;
  document.querySelectorAll(".btn-primary").forEach(btn => {
    btn.addEventListener("pointermove", e => {
      const r = btn.getBoundingClientRect();
      btn.style.transform = `translate(${(e.clientX-r.left-r.width/2)*.18}px, ${(e.clientY-r.top-r.height/2)*.28}px)`;
    });
    btn.addEventListener("pointerleave", () => btn.style.transform = "");
  });
})();

// --- Hero canvas: particle network + rotating wireframe X ---
(function hero3d(){
  const cv = document.getElementById("heroCanvas"); if(!cv) return;
  const ctx = cv.getContext("2d");
  const COLORS = ["63,185,80","86,211,100","121,192,255","210,168,255"];
  let W=0,H=0,parts=[],raf=null,running=false,mx=.5,my=.5,tx=.5,ty=.5,t=0;
  function resize(){
    const r = cv.parentElement.getBoundingClientRect();
    const dpr = Math.min(1.5, devicePixelRatio||1);
    W=r.width; H=r.height; cv.width=W*dpr; cv.height=H*dpr; ctx.setTransform(dpr,0,0,dpr,0,0);
    const n = W<640 ? 34 : 72;
    parts = Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,
      vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,
      r:Math.random()*1.8+.7,c:COLORS[Math.random()*COLORS.length|0]}));
  }
  // wireframe X: points along two crossing 3D bars
  const xpts=[];
  for(let i=0;i<=14;i++){ const u=i/14*2-1;
    xpts.push([u,u,0],[u,-u,0],[u,u,.35],[u,-u,.35],[u,u,-.35],[u,-u,-.35]); }
  function draw(){
    t+=.008; mx+=(tx-mx)*.05; my+=(ty-my)*.05;
    ctx.clearRect(0,0,W,H);
    // particles + links
    for(const p of parts){ p.x+=p.vx; p.y+=p.vy;
      if(p.x<0||p.x>W)p.vx*=-1; if(p.y<0||p.y>H)p.vy*=-1; }
    for(let i=0;i<parts.length;i++)for(let j=i+1;j<parts.length;j++){
      const a=parts[i],b=parts[j],dx=a.x-b.x,dy=a.y-b.y,d=dx*dx+dy*dy;
      if(d<12100){ ctx.strokeStyle=`rgba(63,185,80,${(1-d/12100)*.16})`;
        ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke(); } }
    for(const p of parts){ ctx.fillStyle=`rgba(${p.c},.75)`;
      ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fill(); }
    // rotating X, offset toward pointer (parallax)
    const cx=W/2+(mx-.5)*46, cy=H*.40+(my-.5)*30, S=Math.min(W,H)*.30;
    const ay=t+(mx-.5)*1.1, ax=.55+(my-.5)*.7;
    const proj=xpts.map(([x,y,z])=>{
      let X=x*Math.cos(ay)+z*Math.sin(ay), Z=-x*Math.sin(ay)+z*Math.cos(ay);
      let Y=y*Math.cos(ax)-Z*Math.sin(ax); Z=y*Math.sin(ax)+Z*Math.cos(ax);
      const f=3.2/(3.2+Z); return [cx+X*S*f, cy+Y*S*f, f]; });
    ctx.lineWidth=1.4;
    for(let i=0;i<proj.length;i++)for(let j=i+1;j<proj.length;j++){
      const a=proj[i],b=proj[j],dx=a[0]-b[0],dy=a[1]-b[1];
      if(dx*dx+dy*dy < (S*.24)**2){ ctx.strokeStyle="rgba(86,211,100,.20)";
        ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke(); } }
    for(const [x,y,f] of proj){ ctx.fillStyle="rgba(121,192,255,.8)";
      ctx.beginPath();ctx.arc(x,y,1.7*f,0,7);ctx.fill(); }
    if(running) raf=requestAnimationFrame(draw);
  }
  function start(){ if(!running && !REDUCED){ running=true; raf=requestAnimationFrame(draw);} }
  function stop(){ running=false; if(raf)cancelAnimationFrame(raf); }
  resize(); addEventListener("resize",resize);
  if(REDUCED){ draw(); return; } // single static frame
  new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?start():stop())).observe(cv);
  document.addEventListener("visibilitychange",()=>document.hidden?stop():start());
  cv.parentElement.addEventListener("pointermove",e=>{
    const r=cv.parentElement.getBoundingClientRect();
    tx=(e.clientX-r.left)/r.width; ty=(e.clientY-r.top)/r.height; },{passive:true});
})();
