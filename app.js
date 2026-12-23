// Fontbio Maker frontend. Secure login, credits and payment approval require the PHP backend.
const $ = (id) => document.getElementById(id);
let selectedPlan = {name:"Pro Creator", amount:199};
let freeCredits = 3;
let toastTimer;
function toast(message){const el=$("toast");if(!el)return;el.textContent=message;el.classList.remove("hidden");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.add("hidden"),3200);}
function showTab(id){document.querySelectorAll(".tab-panel").forEach(p=>p.classList.toggle("active",p.id===id));document.querySelectorAll(".tab-btn").forEach(b=>b.classList.toggle("active",b.dataset.tab===id));}
document.querySelectorAll(".tab-btn").forEach(b=>b.addEventListener("click",()=>showTab(b.dataset.tab)));
document.querySelectorAll(".payBtn").forEach(b=>b.addEventListener("click",()=>{selectedPlan={name:b.dataset.plan,amount:Number(b.dataset.amount)};$("selectedPlan").textContent=`Plan: ${selectedPlan.name} • Amount: ₹${selectedPlan.amount}`;$("paymentModal").classList.remove("hidden");}));
$("closePayment")?.addEventListener("click",()=>$("paymentModal").classList.add("hidden"));
$("paymentModal")?.addEventListener("click",e=>{if(e.target.id==="paymentModal")$("paymentModal").classList.add("hidden");});
$("copyUpi")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText("kamlesh936012@nyes");toast("UPI ID copied");}catch(e){toast("UPI ID: kamlesh936012@nyes");}});
$("paymentForm")?.addEventListener("submit",e=>{e.preventDefault();const utr=$("utr").value.trim();if(!/^\d{12}$/.test(utr)){toast("Enter a valid 12-digit UTR.");return;}toast("Frontend only: connect PHP payment-request API before accepting real payment requests.");});
$("generateBio")?.addEventListener("click",()=>{if(freeCredits<=0){toast("Free credits used. Please choose a subscription plan.");showTab("subscriptionPanel");return;}const name=$("bioName").value.trim()||"Your Name";const vibe=$("vibe").value;const words=$("keywords").value.split(",").map(x=>x.trim()).filter(Boolean);const emoji=$("includeEmoji").checked;const icon=emoji?" ✨":"";const ideas=[`${name}${icon} | ${vibe} | ${words.join(" • ")||"Creating my own story"}`,`${emoji?"🚀 ":""}${name} • ${vibe} • Dream big, create more.`,`${name} ${emoji?"🌟 ":""}Building dreams one post at a time.`];$("bioResults").innerHTML="";ideas.forEach(t=>{const card=document.createElement("article");card.className="result-card";const p=document.createElement("p");p.textContent=t;const btn=document.createElement("button");btn.className="btn-outline btn-sm";btn.textContent="Copy";btn.onclick=()=>navigator.clipboard.writeText(t).then(()=>toast("Bio copied"));card.append(p,btn);$("bioResults").append(card);});freeCredits--;$("creditBadge").textContent=`Free Credits: ${freeCredits} / 3`;});
const fontMaps=[
  ["Bold",0x1D400],["Italic",0x1D434],["Bold Italic",0x1D468],["Monospace",0x1D670]
];
function stylize(text,base){return [...text].map(ch=>{const c=ch.codePointAt(0);if(c>=65&&c<=90)return String.fromCodePoint(base+c-65);if(c>=97&&c<=122)return String.fromCodePoint(base+26+c-97);if(c>=48&&c<=57&&base===0x1D400)return ch;return ch;}).join("");}
function updateFonts(){const value=$("fontText").value||"Fontbio Maker";const styles=[["Normal",value],["Fullwidth",[...value].map(c=>{const n=c.codePointAt(0);return n>=33&&n<=126?String.fromCodePoint(n+0xFEE0):c;}).join("")],["Circled",value.toUpperCase()],["Bold",stylize(value,0x1D400)],["Monospace",stylize(value,0x1D670)]];$("fontResults").innerHTML="";styles.forEach(([name,result])=>{const card=document.createElement("article");card.className="font-card";const meta=document.createElement("div");meta.className="font-meta";meta.textContent=name;const preview=document.createElement("div");preview.className="font-preview";preview.textContent=result;const btn=document.createElement("button");btn.className="btn-outline btn-sm";btn.textContent="Copy";btn.onclick=()=>navigator.clipboard.writeText(result).then(()=>toast("Font copied"));card.append(meta,preview,btn);$("fontResults").append(card);});}
$("fontText")?.addEventListener("input",updateFonts);if($("fontResults"))updateFonts();
$("logoutBtn")?.addEventListener("click",()=>{toast("Connect the secure PHP logout endpoint before using accounts.");});
$("loginForm")?.addEventListener("submit",e=>{e.preventDefault();toast("Login backend is not connected yet. Do not use real account passwords.");});
$("registerForm")?.addEventListener("submit",e=>{e.preventDefault();toast("Registration backend is not connected yet.");});
$("showRegister")?.addEventListener("click",e=>{e.preventDefault();$("loginForm").classList.add("hidden");$("showRegister").classList.add("hidden");$("registerForm").classList.remove("hidden");});
$("showLogin")?.addEventListener("click",e=>{e.preventDefault();$("registerForm").classList.add("hidden");$("loginForm").classList.remove("hidden");$("showRegister").classList.remove("hidden");});
$("forgotLink")?.addEventListener("click",e=>{e.preventDefault();toast("Password reset will be enabled with the PHP backend.");});
