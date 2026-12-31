/* ===== EDIT CLIENT DETAILS HERE ===== */
const CONFIG = {
  phone: "9415440118",       // 10 digit number, e.g. "9XXXXXXXXX"
  whatsapp: "919415440118",    // with country code, e.g. "919XXXXXXXXX"
  email: "bobbyglasshouse@yahoo.co.in",       // e.g. "info@yourdomain.com"
  address: "111/479 Braham Nagar, Kanpur - 208012", // shop address
  mapLink: "https://www.google.com/maps/search/?api=1&query=Bobby+Glass+House+111%2F479+Braham+Nagar+Kanpur+208012", // Google Maps link of the shop
  mapEmbed: "",    // optional: the src="..." URL from Google Maps > Share > Embed a map
  formEndpoint: "" // optional: Formspree / own backend URL to receive queries
};

/* Logos: put files in assets/logos/ (png or jpg). The name is shown until the file is there. */
const logoPath = name => "assets/logos/" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + ".png";
function logoFail(img) {
  if (img.src.endsWith(".png")) img.src = img.src.replace(/png$/, "jpg");
  else img.replaceWith(img.alt);
}
const logoCard = p => `<div class="partner" role="button" tabindex="0" data-name="${p.name}" aria-label="About ${p.name}"><img src="${p.logo}" alt="${p.name}" onerror="logoFail(this)"></div>`;

/* Cashless insurance tie-ups. logo: "assets/name.png" (optional) */
const PARTNERS = ["ICICI Lombard", "Bajaj General", "Chola MS", "Generali Central", "IndusInd General (Reliance)", "Shriram General", "Go Digit", "IFFCO Tokio", "HDFC ERGO", "Tata AIG", "SBI General", "Universal Sompo", "New India Assurance", "United India", "Liberty General", "Navi General", "Kotak Mahindra General"]
  .map(name => ({ name, logo: logoPath(name) }));

const PRODUCTS = [
  { type:"front", name:"Laminated Windshield", text:"Safety glass that holds together when cracked." },
  { type:"front", name:"Rain / Humidity / Solar Sensor Windshield", text:"For cars with rain, humidity or solar sensors." },
    { type:"front", name:"ADAS Sensor Windshield", text:"For cars with a front camera for driver assistance." },
  { type:"other", name:"Rear Windshield", text:"The back glass of your car, matched to your model." },
  { type:"other", name:"Rear Defogger Windshield", text:"Rear glass with heating lines that clear fog." },
  { type:"other", name:"Front / Rear Door Glass", text:"Window glass for the front and rear doors." },
  { type:"other", name:"Front / Rear Quarter Glass", text:"The small side glass near the pillars." },
  { type:"other", name:"Last Fix Glass", text:"Fixed glass that does not roll down." },
  { type:"other", name:"Sunroof Glass", text:"Roof glass. Ask about availability for your car." }
];

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.classList.add("js");

/* Contact details */
$("#callLink").textContent = CONFIG.phone || "Phone number coming soon";
if (CONFIG.phone) $("#callLink").href = "tel:+91" + CONFIG.phone;
$("#mailLink").textContent = CONFIG.email || "Email coming soon";
if (CONFIG.email) $("#mailLink").href = "mailto:" + CONFIG.email;
$("#address").textContent = CONFIG.address;
$("#addressLine").hidden = !CONFIG.address;
if (CONFIG.whatsapp) $("#waLink").href = "https://wa.me/" + CONFIG.whatsapp;
else { $("#waLink").href = "#contact"; $("#waLink").removeAttribute("target"); }
$("#year").textContent = new Date().getFullYear();

/* Partners (list doubled for seamless loop) */
const partnerHTML = PARTNERS.map(logoCard).join("");
$("#partnerTrack").innerHTML = partnerHTML + partnerHTML;

/* Products + filter */
function showProducts(filter) {
  $("#products").innerHTML = PRODUCTS
    .filter(p => filter === "all" || p.type === filter)
    .map((p,i) => `<div class="card product pop" style="animation-delay:${i*.08}s">
      <svg viewBox="0 0 200 100" aria-hidden="true"><path d="M45 18 Q100 6 155 18 L182 82 Q100 94 18 82Z" fill="url(#glass)" stroke="#fff" stroke-width="3"/><path d="M62 30 L44 68 M80 28 L70 50" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>
      <h3>${p.name}</h3><p>${p.text}</p><a href="#contact">Enquire →</a></div>`).join("");
}
showProducts("all");
$$(".filters button").forEach(b => b.onclick = () => {
  $$(".filters button").forEach(x => x.classList.toggle("active", x === b));
  showProducts(b.dataset.filter);
});

/* Slider */
const slides = $$(".slide");
let current = 0, timer;
slides.forEach((_, i) => {
  const d = document.createElement("button");
  d.setAttribute("aria-label", "Slide " + (i+1));
  d.onclick = () => go(i);
  $("#dots").append(d);
});
function go(n) {
  current = (n + slides.length) % slides.length;
  slides.forEach((s,i) => s.classList.toggle("active", i === current));
  $$("#dots button").forEach((d,i) => d.classList.toggle("active", i === current));
  play();
}
function play() {
  clearTimeout(timer);
  if (!reduced) timer = setTimeout(() => go(current+1), 5000);
}
$(".next").onclick = () => go(current+1);
$(".prev").onclick = () => go(current-1);
let startX = 0;
$(".slider").addEventListener("touchstart", e => startX = e.touches[0].clientX, {passive:true});
$(".slider").addEventListener("touchend", e => {
  const dx = e.changedTouches[0].clientX - startX;
  if (Math.abs(dx) > 50) go(current + (dx < 0 ? 1 : -1));
}, {passive:true});
go(0);

/* Mobile menu */
function menu(open) {
  $("#nav").classList.toggle("open", open);
  $("#burger").classList.toggle("open", open);
  $("#burger").setAttribute("aria-expanded", open);
}
$("#burger").onclick = () => menu(!$("#nav").classList.contains("open"));
$$("#nav a").forEach(a => a.addEventListener("click", () => menu(false)));

/* Scroll effects */
function onScroll() {
  const y = scrollY, max = document.body.scrollHeight - innerHeight;
  $("#progress").style.width = (y / max * 100) + "%";
  $("#header").classList.toggle("scrolled", y > 40);
  $("#toTop").classList.toggle("show", y > 500);
  const t = $("#timeline"), r = t.getBoundingClientRect();
  t.style.setProperty("--fill", Math.min(100, Math.max(0, (innerHeight*.7 - r.top) / r.height * 100)) + "%");
}
addEventListener("scroll", onScroll, {passive:true});
onScroll();
$("#toTop").onclick = () => scrollTo({top:0, behavior: reduced ? "auto" : "smooth"});

const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); }
}), {threshold:.12});
$$(".reveal").forEach(el => io.observe(el));

/* Video: show the real video if the file exists, else the animation */
const vid = $("#vid");
vid.addEventListener("loadedmetadata", () => { vid.hidden = false; $("#demo").hidden = true; });
vid.load();
const captions = ["1. Inspect the damage","2. Remove the old glass","3. Apply new adhesive","4. Fit the new windshield"];
const times = [0, 1600, 2800, 4400];
function runCaptions() {
  times.forEach((t,i) => setTimeout(() => $("#caption").textContent = captions[i], t));
}
runCaptions();
setInterval(runCaptions, 8000);

/* Enquiry form */
const form = $("#form"), statusEl = $("#status");
form.addEventListener("input", e => e.target.classList.remove("invalid"));
form.addEventListener("submit", async e => {
  e.preventDefault();
  const bad = [...form.elements].filter(el => el.willValidate && (!el.checkValidity() || (el.required && !el.value.trim())));
  bad.forEach(el => el.classList.add("invalid"));
  if (bad.length) {
    statusEl.textContent = "Please fill the highlighted fields (10 digit mobile number).";
    bad[0].focus();
    return;
  }
  const data = Object.fromEntries(new FormData(form));
  const button = form.querySelector("button");

  if (CONFIG.formEndpoint) {
    button.disabled = true;
    statusEl.textContent = "Sending...";
    try {
      const res = await fetch(CONFIG.formEndpoint, {
        method:"POST",
        headers:{ "Content-Type":"application/json", Accept:"application/json" },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      statusEl.textContent = "✅ Thank you! Our team will contact you soon.";
    } catch {
      statusEl.textContent = "❌ Could not send. Please call us instead.";
    }
    button.disabled = false;
  } else if (CONFIG.whatsapp) {
    const text = "New query for Bobby Glass House\n" +
      Object.entries(data).map(([k,v]) => `${k}: ${v}`).join("\n");
    open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    statusEl.textContent = "WhatsApp is opening. Press Send there to reach our team.";
  } else {
    statusEl.textContent = "⚠️ Online enquiry is not active yet, so this was not sent.";
  }
});

/* ===== Interactive upgrade ===== */
const PARTS = [
  ["Front Windshield","Laminated safety glass. Cracks here can block the driver's view.","Front windshield"],
  ["Rear Glass","Often has defogger lines. Tell us your car model so we can match it.","Rear glass"],
  ["Front Door Glass","Tempered glass that usually breaks into small pieces.","Door / quarter glass"],
  ["Quarter Glass","The small glass near the rear of the car.","Door / quarter glass"],
  ["Sunroof Glass","Roof glass. Tell us your car model so we can check availability.","Sunroof glass"],
  ["Back Door Glass","The window glass on the rear door.","Door / quarter glass"]
];
let picked = "";
$$(".part").forEach(el => {
  const pick = () => {
    const [name, text, service] = PARTS[el.dataset.part];
    $$(".part").forEach(p => p.classList.toggle("sel", p === el));
    $("#partName").textContent = name;
    $("#partText").textContent = text;
    $("#partBtn").hidden = false;
    picked = service;
    const box = $(".result");
    box.classList.remove("flash"); void box.offsetWidth; box.classList.add("flash");
  };
  el.addEventListener("click", pick);
  el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
});
$("#partBtn").addEventListener("click", () => form.elements.service.value = picked);

$("#range").addEventListener("input", e => $("#cmp").style.setProperty("--pos", e.target.value + "%"));

const boxes = $$(".docs input");
boxes.forEach(b => b.addEventListener("change", () => {
  const n = boxes.filter(x => x.checked).length;
  $("#docBar").style.width = n / boxes.length * 100 + "%";
  $("#docText").textContent = n === boxes.length ? "✅ All set! Send us your query." : `${n} of ${boxes.length} ready`;
}));

/* Ripple on buttons */
document.addEventListener("pointerdown", e => {
  const b = e.target.closest(".btn");
  if (!b || reduced) return;
  const r = b.getBoundingClientRect(), s = document.createElement("span");
  s.className = "ripple";
  s.style.left = e.clientX - r.left + "px";
  s.style.top = e.clientY - r.top + "px";
  b.append(s);
  setTimeout(() => s.remove(), 600);
});

/* 3D tilt cards + hero parallax (mouse only) */
document.addEventListener("animationend", e => { if (e.target.classList.contains("pop")) e.target.classList.remove("pop"); });
if (!reduced && matchMedia("(hover: hover)").matches) {
  document.addEventListener("pointermove", e => {
    const card = e.target.closest(".card");
    $$(".card").forEach(c => { if (c !== card) c.style.transform = ""; });
    if (!card || (card.classList.contains("reveal") && !card.classList.contains("show"))) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    card.style.transform = `perspective(700px) rotateY(${x*12}deg) rotateX(${-y*12}deg) translateY(-6px)`;
  });
  $(".slider").addEventListener("pointermove", e => {
    const x = (e.clientX / innerWidth - .5) * 30, y = (e.clientY / innerHeight - .5) * 20;
    $$(".art").forEach(a => a.style.translate = `${x}px ${y}px`);
  });
}

/* Floating glass pieces in the hero */
const canvas = $("#shards"), ctx = canvas.getContext("2d");
if (!reduced) {
  const bits = Array.from({length:35}, () => ({x:Math.random(), y:Math.random(), s:4+Math.random()*10, v:.0004+Math.random()*.001, a:Math.random()*6}));
  let visible = true;
  new IntersectionObserver(([e]) => visible = e.isIntersecting).observe(canvas);
  (function draw() {
    if (visible) {
      if (canvas.width !== canvas.clientWidth || canvas.height !== canvas.clientHeight) {
        canvas.width = canvas.clientWidth; canvas.height = canvas.clientHeight;
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "rgba(186,230,253,.25)";
      bits.forEach(b => {
        b.y -= b.v; b.a += .01;
        if (b.y < -.05) b.y = 1.05;
        ctx.save(); ctx.translate(b.x*canvas.width, b.y*canvas.height); ctx.rotate(b.a);
        ctx.beginPath(); ctx.moveTo(0,-b.s); ctx.lineTo(b.s*.7,b.s*.6); ctx.lineTo(-b.s*.5,b.s*.4); ctx.fill();
        ctx.restore();
      });
    }
    requestAnimationFrame(draw);
  })();
}

/* Highlight the current menu item */
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) $$("#nav a").forEach(a => a.classList.toggle("current", a.getAttribute("href") === "#" + e.target.id));
}), {rootMargin:"-40% 0px -55% 0px"});
$$("main section[id]").forEach(s => spy.observe(s));

/* ===== Chat assistant ===== */
const AI_ENDPOINT = ""; // set to "/api/chat" after deploying api/chat.js for real AI replies

const BOT_RULES = [
  [/compan|insurer|tie.?up|partner|icici|hdfc|tata|sbi|bajaj/i, "Cashless tie-ups: ICICI Lombard, Bajaj General, Chola MS, Generali Central, IndusInd General (Reliance), Shriram General, Go Digit, IFFCO Tokio, HDFC ERGO, Tata AIG, SBI General, Universal Sompo, New India Assurance, United India, Liberty General, Navi General, Kotak Mahindra General."],
  [/brand|\bais\b|saint|pilkington/i, "Our glass brands are AIS, Saint-Gobain and Pilkington."],
  [/insur|claim|cashless|bima/i, "We help with insurance claims. Keep your policy copy, RC, driving licence, KYC (Aadhaar and PAN card) and damage photos ready. Cashless approval depends on your policy and insurer."],
  [/document|paper|kagaz/i, "Usually needed: policy copy, RC, driving licence, KYC (Aadhaar and PAN card) and photos of the damage."],
  [/door ?step|home|office|ghar|visit/i, "Doorstep service is available in serviceable areas. Share your location in the query form and our team will confirm."],
  [/price|cost|rate|charge|kitna|paisa/i, "Price depends on your car model and glass type. Send your car details in the query form for a quote."],
  [/time|long|drive|der|kab/i, "Our technician will tell you the fitting time and safe drive away time for your car."],
  [/chip|repair|crack|broken|toot/i, "Send us a photo. Repair or replacement depends on the size and position of the damage."],
  [/glass|windshield|sheesha|shisha/i, "We handle front windshields, rear glass, door glass and quarter glass."],
  [/contact|phone|number|call|address|whatsapp/i, `Phone: ${CONFIG.phone || "coming soon"}. You can also send the query form on this page.`],
  [/\b(hi|hello|hey|namaste)\b/i, "Hello! How can I help with your car glass?"]
];

document.body.insertAdjacentHTML("beforeend", `
<button class="bot-btn" id="botBtn" aria-label="Open chat assistant" aria-expanded="false">🤖</button>
<div class="bot" id="bot" role="dialog" aria-label="BGH assistant" hidden>
  <div class="bot-head"><b>BGH Assistant</b><button id="botClose" aria-label="Close chat">✕</button></div>
  <div class="bot-log" id="botLog" aria-live="polite"></div>
  <div class="bot-chips"><button>Insurance claim</button><button>Doorstep service</button><button>Price</button><button>Documents</button></div>
  <form id="botForm"><input id="botInput" placeholder="Type your question" aria-label="Your question" maxlength="300" autocomplete="off"><button aria-label="Send">➤</button></form>
</div>`);

const history = [];
function say(text, who) {
  const p = document.createElement("p");
  p.className = who;
  p.textContent = text;
  $("#botLog").append(p);
  $("#botLog").scrollTop = $("#botLog").scrollHeight;
  return p;
}
const ruleReply = q => (BOT_RULES.find(([re]) => re.test(q)) || [0, "I am not sure about that. Please fill the query form and our team will contact you."])[1];

async function ask(q) {
  q = q.trim();
  if (!q) return;
  say(q, "me");
  history.push({ role:"user", content:q });
  const wait = say("Typing…", "them");
  let answer;
  try {
    if (!AI_ENDPOINT) throw 0;
    const res = await fetch(AI_ENDPOINT, { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({ messages:history.slice(-7) }) });
    if (!res.ok) throw 0;
    answer = (await res.json()).reply;
    if (!answer) throw 0;
  } catch {
    await new Promise(r => setTimeout(r, 500));
    answer = ruleReply(q);
  }
  wait.textContent = answer;
  history.push({ role:"assistant", content:answer });
  $("#botLog").scrollTop = $("#botLog").scrollHeight;
}
function openBot(open) {
  $("#bot").hidden = !open;
  $("#botBtn").setAttribute("aria-expanded", open);
  if (open && !$("#botLog").children.length) say("Namaste! I am the BGH virtual assistant. Ask me about car glass or insurance claims.", "them");
  if (open) $("#botInput").focus();
}
$("#botBtn").onclick = () => openBot($("#bot").hidden);
$("#botClose").onclick = () => openBot(false);
$("#botForm").addEventListener("submit", e => { e.preventDefault(); ask($("#botInput").value); $("#botInput").value = ""; });
$$(".bot-chips button").forEach(b => b.onclick = () => ask(b.textContent));

/* ===== Wow effects ===== */
/* Tap the hero to crack it, then it "repairs" itself */
let lastCrack = 0;
$(".slider").addEventListener("click", e => {
  if (reduced || e.target.closest("a,button") || Date.now() - lastCrack < 800) return;
  lastCrack = Date.now();
  const box = $(".slider").getBoundingClientRect(), x = e.clientX - box.left, y = e.clientY - box.top;
  let d = "", ring = [];
  for (let i = 0; i < 9; i++) {
    const a = i / 9 * Math.PI * 2 + Math.random() * .4, r = 80 + Math.random() * 75;
    d += `M160 160L${160 + Math.cos(a)*r} ${160 + Math.sin(a)*r}`;
    ring.push(`${160 + Math.cos(a)*r*.45} ${160 + Math.sin(a)*r*.45}`);
  }
  $(".slider").insertAdjacentHTML("beforeend",
    `<svg class="crack" viewBox="0 0 320 320" style="left:${x}px;top:${y}px"><path d="${d}M${ring.join("L")}Z"/></svg>
     <span class="fixed-msg" style="left:${x}px;top:${y}px">✨ Fixed by BGH!</span>`);
  setTimeout(() => $$(".crack,.fixed-msg").slice(0, 2).forEach(n => n.remove()), 3800);
});

/* Foggy windshield */
const fog = $("#fog"), fx = fog.getContext("2d");
let last = null, fogWidth = 0;
function paintFog() {
  fogWidth = fog.width = fog.clientWidth; fog.height = fog.clientHeight;
  fx.globalCompositeOperation = "source-over";
  fx.fillStyle = "#cbd5e1"; fx.fillRect(0, 0, fog.width, fog.height);
  for (let i = 0; i < 220; i++) {
    fx.beginPath(); fx.fillStyle = "rgba(255,255,255,.7)";
    fx.arc(Math.random()*fog.width, Math.random()*fog.height, 1 + Math.random()*4, 0, 7); fx.fill();
  }
  fx.fillStyle = "#334155"; fx.font = "600 18px Poppins, sans-serif"; fx.textAlign = "center";
  fx.fillText("Swipe here 👆", fog.width/2, fog.height/2);
}
paintFog();
addEventListener("resize", () => { if (fog.clientWidth !== fogWidth) paintFog(); });
$("#refog").onclick = paintFog;
fog.addEventListener("pointermove", e => {
  const r = fog.getBoundingClientRect(), p = [e.clientX - r.left, e.clientY - r.top];
  fx.globalCompositeOperation = "destination-out";
  fx.lineWidth = 70; fx.lineCap = "round";
  fx.beginPath(); fx.moveTo(...(last || p)); fx.lineTo(p[0] + .1, p[1]); fx.stroke();
  last = p;
});
["pointerleave","pointerup","pointercancel","pointerdown"].forEach(t => fog.addEventListener(t, () => last = null));

/* Glow that follows the mouse on cards */
document.addEventListener("pointermove", e => {
  const c = e.target.closest(".card");
  if (!c) return;
  const r = c.getBoundingClientRect();
  c.style.setProperty("--mx", e.clientX - r.left + "px");
  c.style.setProperty("--my", e.clientY - r.top + "px");
});

/* Celebration when a query goes through */
new MutationObserver(() => {
  if (reduced || !/^(✅|WhatsApp)/.test(statusEl.textContent)) return;
  for (let i = 0; i < 80; i++) {
    const c = document.createElement("i");
    c.className = "confetti";
    c.style.cssText = `left:${Math.random()*100}vw;background:hsl(${Math.random()*360} 90% 60%);animation-delay:${Math.random()*.6}s;--dx:${Math.random()*160-80}px`;
    document.body.append(c);
    setTimeout(() => c.remove(), 3200);
  }
}).observe(statusEl, {childList:true});

/* ===== Customer video reviews =====
   Put real customer videos in assets/ (ask their permission first). */
const REVIEWS = [
  { video:"assets/review1.mp4", poster:"assets/review1.jpg", name:"Customer Review 1" },
  { video:"assets/review2.mp4", poster:"assets/review2.jpg", name:"Customer Review 2" },
  { video:"assets/review3.mp4", poster:"assets/review3.jpg", name:"Customer Review 3" },
  { video:"assets/review4.mp4", poster:"assets/review4.jpg", name:"Customer Review 4" }
];
REVIEWS.forEach(r => {
  const card = document.createElement("div"), video = document.createElement("video"),
        empty = document.createElement("div"), name = document.createElement("p");
  card.className = "review reveal";
  empty.className = "empty";
  empty.innerHTML = "<i>▶</i><span>Customer video coming soon</span>";
  name.textContent = r.name;
  video.controls = true; video.playsInline = true; video.preload = "metadata"; video.hidden = true;
  video.addEventListener("loadedmetadata", () => { video.hidden = false; empty.hidden = true; });
  video.addEventListener("play", () => $$("video").forEach(v => { if (v !== video) v.pause(); }));
  video.poster = r.poster;
  video.src = r.video;
  card.append(empty, video, name);
  $("#reviewList").append(card);
  io.observe(card);
  spy.observe($("#reviews"));
});

/* ===== Windshield brand partners =====
   Add only brands the shop really sells. logo: "assets/name.png" */
const BRANDS = ["AIS","Saint-Gobain","Pilkington"].map(name => ({ name, logo: logoPath(name) }));
const brandHTML = BRANDS.map(logoCard).join("");
$("#brandTrack").innerHTML = brandHTML.repeat(6); // repeated for a seamless loop

/* ===== Luxury work videos + map ===== */
const luxWatch = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting && !reduced && !$("#theatre").open) e.target.play().catch(() => {});
  else e.target.pause();
}), {threshold:.5});
$$(".lux video").forEach(v => { v.muted = true; luxWatch.observe(v); });

const theatre = $("#theatre"), tVideo = $("#tVideo");
let shown = 0;
const visibleCars = () => $$(".lux figure").filter(f => !f.hidden);
function showCar(n) {
  const list = visibleCars();
  shown = (n + list.length) % list.length;
  const car = list[shown];
  tVideo.src = car.querySelector("video").getAttribute("src");
  $("#tName").textContent = car.dataset.name;
  $$("video").forEach(v => { if (v !== tVideo) v.pause(); });
  tVideo.play().catch(() => {});
}
$$(".lux .play").forEach(b => b.addEventListener("click", () => {
  theatre.showModal();
  showCar(visibleCars().indexOf(b.closest("figure")));
}));
$("#tPrev").onclick = () => showCar(shown - 1);
$("#tNext").onclick = () => showCar(shown + 1);
$(".t-close").onclick = () => theatre.close();
theatre.addEventListener("click", e => { if (e.target === theatre) theatre.close(); });
theatre.addEventListener("close", () => {
  tVideo.pause();
  $$(".lux video").forEach(v => { luxWatch.unobserve(v); luxWatch.observe(v); });
});
$("#tAsk").addEventListener("click", () => {
  form.elements.car.value = $("#tName").textContent;
  theatre.close();
});
$$(".lux-filters button").forEach(b => b.onclick = () => {
  $$(".lux-filters button").forEach(x => x.classList.toggle("active", x === b));
  $$(".lux figure").forEach(f => {
    f.hidden = b.dataset.brand !== "all" && f.dataset.brand !== b.dataset.brand;
    if (!f.hidden) f.classList.add("show");
  });
});

if (CONFIG.mapLink) { $("#mapBtn").href = CONFIG.mapLink; $("#mapBtn").hidden = false; }
if (CONFIG.mapEmbed) { $("#mapFrame").src = CONFIG.mapEmbed; $("#mapFrame").hidden = false; }
if (CONFIG.mapLink || CONFIG.mapEmbed) $("#mapText").textContent = "Visit our shop.";

/* ===== Partner and brand information (tap a logo) ===== */
const BRAND_INFO = {
  "AIS": "Asahi India Glass, an Indian company set up in 1984 with Japan's Asahi Glass (now AGC) and Maruti Suzuki. It makes laminated windshields and toughened car glass.",
  "Saint-Gobain": "A French company with roots going back to 1665. Its car glass business is known as Saint-Gobain Sekurit.",
  "Pilkington": "A British glass maker founded in 1826, known for developing the float glass process. It has been part of Japan's NSG Group since 2006."
};
const INSURER_INFO = {
  "ICICI Lombard": "A private general insurer promoted by ICICI Bank.",
  "Bajaj General": "A private general insurer of the Bajaj group, earlier known as Bajaj Allianz General.",
  "Chola MS": "A joint venture of India's Murugappa Group and Japan's Mitsui Sumitomo.",
  "Generali Central": "Earlier known as Future Generali. Linked with the Generali group of Italy and Central Bank of India.",
  "IndusInd General (Reliance)": "Earlier known as Reliance General Insurance.",
  "Shriram General": "The general insurance company of the Shriram group.",
  "Go Digit": "A private insurer known for its digital, app and web based service.",
  "IFFCO Tokio": "A joint venture of IFFCO and Japan's Tokio Marine group.",
  "HDFC ERGO": "A general insurer of the HDFC Bank group and ERGO of Germany.",
  "Tata AIG": "A joint venture of the Tata Group and AIG.",
  "SBI General": "A general insurer promoted by State Bank of India.",
  "Universal Sompo": "A joint venture between Indian partners and Japan's Sompo.",
  "New India Assurance": "A Government of India owned general insurer, founded in 1919.",
  "United India": "A Government of India owned general insurer.",
  "Liberty General": "A private insurer associated with the Liberty Mutual group of the USA.",
  "Navi General": "The general insurance company of the Navi group.",
  "Kotak Mahindra General": "Now known as Zurich Kotak General Insurance."
};
const info = $("#info");
let asked = "";
function showInfo(card) {
  const name = card.dataset.name, isBrand = name in BRAND_INFO, img = card.querySelector("img");
  asked = name;
  $("#iLogo").hidden = !img;
  if (img) { $("#iLogo").src = img.src; $("#iLogo").alt = name + " logo"; }
  $("#iType").textContent = isBrand ? "Glass brand" : "Insurance partner";
  $("#iName").textContent = name;
  $("#iText").textContent = isBrand ? BRAND_INFO[name] : INSURER_INFO[name];
  $("#iList").innerHTML = (isBrand
    ? ["Availability depends on your car model", "Ask us for a price for your car", "Fitting at our shop or doorstep"]
    : ["Keep ready: policy, RC, driving licence, Aadhaar and PAN", "A surveyor inspects the vehicle", "Cashless approval depends on your policy"]
  ).map(t => `<li>${t}</li>`).join("");
  info.showModal();
}
$("#partners").addEventListener("click", e => { const c = e.target.closest(".partner"); if (c) showInfo(c); });
$("#partners").addEventListener("keydown", e => {
  const c = e.target.closest(".partner");
  if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); showInfo(c); }
});
$(".i-close").onclick = () => info.close();
info.addEventListener("click", e => { if (e.target === info) info.close(); });
$("#iAsk").addEventListener("click", () => {
  if (asked in BRAND_INFO) form.elements.message.value = `I am interested in ${asked} glass.`;
  else {
    form.elements.service.value = "Insurance claim";
    form.elements.insured.value = "Yes";
    form.elements.message.value = `My insurance company is ${asked}.`;
  }
  info.close();
});

/* ===== Developer credit: add your contact here ===== */
const DEVELOPER = {
  phone: "7275591869",   // 10 digit WhatsApp number
  email: "zaidali.za2635@gmail.com"
};
if (DEVELOPER.phone) { $("#devPhone").href = "https://wa.me/91" + DEVELOPER.phone; $("#devPhone").hidden = false; }
if (DEVELOPER.email) { $("#devMail").href = "mailto:" + DEVELOPER.email; $("#devMail").hidden = false; }