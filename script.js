/* Elite Target Media — resilient interactions and lightweight 3D. */
(function(){
"use strict";
const WHATSAPP_NUMBER="2348062315437"; // Replace with your verified international WhatsApp number if it changes.
const LOGO="assets/logo-mark.png";
const STATS = { projects: 500, clients: 250, years: 10 }; // Replace these with real numbers.
const pages=[["Home","index.html","home"],["Services","services.html","services"],["Website Design","website-design.html","website"],["Portfolio","portfolio.html","portfolio"],["News","website-launch.html","news"],["About","about.html","about"],["Contact","contact.html","contact"],["Updates","website-launch.html","news"]];
const safe=(fn)=>{try{return fn()}catch(err){console.error("Elite Target Media:",err);return null}};
function init(){
 safe(()=>{
  const head=document.getElementById("header");
  if(head)head.innerHTML='<header class="site-header"><div class="wrap nav"><a class="brand" href="index.html"><span class="et-3d-logo et-nav-logo" role="img" aria-label="Elite Target Media logo"><span class="et-logo-glow"></span><span class="et-logo-stack"><img class="et-logo-layer" src="assets/logo-mark.png" alt="" aria-hidden="true" style="--layer:0;--shade:0.620"><img class="et-logo-layer" src="assets/logo-mark.png" alt="" aria-hidden="true" style="--layer:1;--shade:0.654"><img class="et-logo-layer" src="assets/logo-mark.png" alt="" aria-hidden="true" style="--layer:2;--shade:0.688"><img class="et-logo-layer" src="assets/logo-mark.png" alt="" aria-hidden="true" style="--layer:3;--shade:0.722"><img class="et-logo-layer" src="assets/logo-mark.png" alt="" aria-hidden="true" style="--layer:4;--shade:0.756"><img class="et-logo-layer" src="assets/logo-mark.png" alt="" aria-hidden="true" style="--layer:5;--shade:0.790"><img class="et-logo-layer" src="assets/logo-mark.png" alt="" aria-hidden="true" style="--layer:6;--shade:0.824"><img class="et-logo-layer" src="assets/logo-mark.png" alt="" aria-hidden="true" style="--layer:7;--shade:0.858"><img class="et-logo-layer" src="assets/logo-mark.png" alt="" aria-hidden="true" style="--layer:8;--shade:0.892"><img class="et-logo-layer" src="assets/logo-mark.png" alt="" aria-hidden="true" style="--layer:9;--shade:0.926"><img class="et-logo-layer" src="assets/logo-mark.png" alt="" aria-hidden="true" style="--layer:10;--shade:0.960"><img class="et-logo-layer" src="assets/logo-mark.png" alt="" aria-hidden="true" style="--layer:11;--shade:0.994"></span><span class="et-logo-fallback" aria-hidden="true">ET</span></span><span><b>ELITE TARGET MEDIA</b><small>TARGET. CONVERT. GROW.</small></span></a><button class="nav-toggle" aria-label="Toggle navigation" aria-expanded="false">☰</button><nav class="nav-links">'+pages.map(p=>'<a href="'+p[1]+'" class="'+(document.body.dataset.page===p[2]?"active":"")+'">'+p[0]+'</a>').join("")+'<a class="nav-cta" href="booking.html">Book a project ↗</a></nav></div></header>';
 });
 safe(()=>{
  const foot=document.getElementById("footer");
  if(foot)foot.innerHTML='<footer class="site-footer"><div class="wrap"><div class="footer-grid"><div><a class="brand" href="index.html"><span class="et-3d-logo et-footer-logo" role="img" aria-label="Elite Target Media logo"><span class="et-logo-glow"></span><span class="et-logo-stack"><img class="et-logo-layer" src="assets/logo-mark.png" alt="" aria-hidden="true" style="--layer:0;--shade:0.620"><img class="et-logo-layer" src="assets/logo-mark.png" alt="" aria-hidden="true" style="--layer:1;--shade:0.654"><img class="et-logo-layer" src="assets/logo-mark.png" alt="" aria-hidden="true" style="--layer:2;--shade:0.688"><img class="et-logo-layer" src="assets/logo-mark.png" alt="" aria-hidden="true" style="--layer:3;--shade:0.722"><img class="et-logo-layer" src="assets/logo-mark.png" alt="" aria-hidden="true" style="--layer:4;--shade:0.756"><img class="et-logo-layer" src="assets/logo-mark.png" alt="" aria-hidden="true" style="--layer:5;--shade:0.790"><img class="et-logo-layer" src="assets/logo-mark.png" alt="" aria-hidden="true" style="--layer:6;--shade:0.824"><img class="et-logo-layer" src="assets/logo-mark.png" alt="" aria-hidden="true" style="--layer:7;--shade:0.858"><img class="et-logo-layer" src="assets/logo-mark.png" alt="" aria-hidden="true" style="--layer:8;--shade:0.892"><img class="et-logo-layer" src="assets/logo-mark.png" alt="" aria-hidden="true" style="--layer:9;--shade:0.926"><img class="et-logo-layer" src="assets/logo-mark.png" alt="" aria-hidden="true" style="--layer:10;--shade:0.960"><img class="et-logo-layer" src="assets/logo-mark.png" alt="" aria-hidden="true" style="--layer:11;--shade:0.994"></span><span class="et-logo-fallback" aria-hidden="true">ET</span></span><span><b style="color:white">ELITE TARGET MEDIA</b><small style="color:#c9a6ff">TARGET. CONVERT. GROW.</small></span></a><p>We help brands target the right audience, convert attention into action and grow with purpose through media and digital marketing.</p><div class="footer-social"><a href="https://www.instagram.com/elite.targetmedia?gwpx=MXBxdTkzOHp3MWdraQ==" target="_blank" rel="noopener noreferrer" class="social-icon social-instagram" aria-label="Elite Target Media on Instagram" title="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></svg></a><a href="#" class="social-icon social-facebook" aria-label="Facebook profile (add your profile link)" title="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8z"/></svg></a><a href="#" class="social-icon social-linkedin" aria-label="LinkedIn profile (add your profile link)" title="LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M5.2 8.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM3.6 10h3.2v10H3.6zm5.2 0h3.1v1.4h.1a3.4 3.4 0 0 1 3.1-1.7c3.3 0 3.9 2.2 3.9 5V20h-3.2v-4.7c0-1.1 0-2.6-1.6-2.6s-1.9 1.2-1.9 2.5V20H8.8z"/></svg></a><a href="https://vt.tiktok.com/ZSGnyjtGr/" target="_blank" rel="noopener noreferrer" class="social-icon social-tiktok" aria-label="Elite Target Media on TikTok" title="TikTok"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16.6 3c.2 2 1.3 3.2 3.4 3.3v3.1a8 8 0 0 1-3.4-.9v6.3a6.1 6.1 0 1 1-6.1-6.1c.4 0 .8 0 1.2.1v3.3a3 3 0 1 0 1.8 2.7V3z"/></svg></a><a href="https://www.youtube.com/@ElitetargetMedia" target="_blank" rel="noopener noreferrer" class="social-icon social-youtube" aria-label="Elite Target Media on YouTube" title="YouTube"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M23 7.1a3 3 0 0 0-2.1-2.1C19 4.5 12 4.5 12 4.5s-7 0-8.9.5A3 3 0 0 0 1 7.1 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.9 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.9 31 31 0 0 0-.5-4.9ZM9.5 15.5v-7l6 3.5z"/></svg></a><a href="https://x.com/elitetargemedia" target="_blank" rel="noopener noreferrer" class="social-icon social-x" aria-label="Elite Target Media on X" title="X"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.7 5.7 22H2.5l7.3-8.4L1.8 2h6.5l4.4 6.7zm-1.1 18h1.7L7.3 3.9H5.5z"/></svg></a><a href="#" class="social-icon social-pinterest" aria-label="Pinterest profile (add your profile link)" title="Pinterest"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2a10 10 0 0 0-3.6 19.3c0-.8 0-1.8.2-2.7l1.3-5.5s-.3-.6-.3-1.5c0-1.4.8-2.5 1.9-2.5.9 0 1.3.7 1.3 1.5 0 .9-.6 2.2-.9 3.5-.3 1 .5 1.8 1.5 1.8 1.8 0 3.2-1.9 3.2-4.7 0-2.4-1.7-4.1-4.2-4.1-2.9 0-4.6 2.2-4.6 4.5 0 .9.3 1.9.8 2.4.1.1.1.2.1.4l-.3 1c0 .2-.2.3-.4.2-1.3-.6-2.1-2.3-2.1-3.8 0-3.1 2.3-6.6 7-6.6 3.7 0 6.6 2.6 6.6 6.1 0 3.7-2.3 6.8-5.5 6.8-1.1 0-2.1-.6-2.5-1.3l-.7 2.7c-.2 1-.9 2-1.3 2.7A10 10 0 1 0 12 2Z"/></svg></a></div></div><div><h4>EXPLORE</h4><div class="footer-links"><a href="index.html">Home</a><a href="about.html">About us</a><a href="portfolio.html">Portfolio</a><a href="contact.html">Contact</a><a href="booking.html">Book a project</a></div></div><div><h4>OUR SERVICES</h4><div class="footer-links"><a href="website-design.html">Website Design</a><a href="services.html#advertising">Social Media Ads</a><a href="services.html#video">Video Production</a><a href="services.html#brand">Brand Promotion</a><a href="services.html#campaigns">Media Campaigns</a><a href="services.html#paid-advertising">Paid Advertising</a><a href="services.html#seo">SEO</a><a href="services.html#google-business-profile">Google Business Profile</a></div></div><div><h4>CONTACT</h4><div class="footer-links"><span>+234 806 231 5437</span><a href="mailto:elitetargetm@gmail.com">elitetargetm@gmail.com</a><span>Your city, Nigeria</span><a href="contact.html">Contact details ↗</a></div></div></div><div class="footer-bottom"><span>© 2026 Elite Target Media. All rights reserved.</span><span>Built with purpose. Designed for growth.</span></div></div></footer>';
 });
 safe(()=>{
  document.querySelectorAll(".et-3d-logo").forEach(logo=>{
   logo.querySelectorAll(".et-logo-layer").forEach(img=>{img.addEventListener("error",()=>logo.classList.add("logo-failed"),{once:true});if(img.complete&&img.naturalWidth===0)logo.classList.add("logo-failed");});
   let activePointer=null;
   const tilt=e=>{const r=logo.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;logo.style.setProperty("--tilt-x",(-y*18)+"deg");logo.style.setProperty("--tilt-y",(x*24)+"deg");};
   logo.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse"){logo.classList.add("is-interacting");tilt(e);}});
   logo.addEventListener("pointermove",e=>{if(e.pointerType==="mouse"||activePointer===e.pointerId){logo.classList.add("is-interacting");tilt(e);}});
   logo.addEventListener("pointerleave",()=>{activePointer=null;logo.classList.remove("is-interacting");logo.style.removeProperty("--tilt-x");logo.style.removeProperty("--tilt-y");});
   logo.addEventListener("pointerdown",e=>{if(e.pointerType==="touch"){activePointer=e.pointerId;logo.classList.add("is-interacting");tilt(e);}});
   logo.addEventListener("pointerup",()=>{activePointer=null;window.setTimeout(()=>{logo.classList.remove("is-interacting");logo.style.removeProperty("--tilt-x");logo.style.removeProperty("--tilt-y");},650);});
   logo.addEventListener("pointercancel",()=>{activePointer=null;logo.classList.remove("is-interacting");});
  });
 });
 safe(()=>{
  const header=document.querySelector(".site-header");const updateHeader=()=>{if(header)header.classList.toggle("is-scrolled",window.scrollY>8)};updateHeader();window.addEventListener("scroll",updateHeader,{passive:true});
  const toggle=document.querySelector(".nav-toggle"),nav=document.querySelector(".nav-links");
  if(toggle&&nav){toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.textContent=open?"×":"☰"});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.textContent="☰";toggle.setAttribute("aria-expanded","false")}));}
 });
 safe(()=>{
  if(!document.querySelector(".whatsapp")){const wa=document.createElement("a");wa.className="whatsapp";wa.href="https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent("Hello Elite Target Media, I am interested in your services: Website Design, Paid Advertising, SEO, Google Business Profile, Video Production and Brand Promotion. Please share details and next steps.");wa.target="_blank";wa.rel="noopener";wa.setAttribute("aria-label","Chat with Elite Target Media on WhatsApp");wa.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16.02 3.2A12.65 12.65 0 0 0 5.16 22.35L3.5 28.4l6.2-1.63A12.65 12.65 0 1 0 16.02 3.2Zm0 23.05c-2 0-3.86-.53-5.47-1.46l-.39-.23-3.68.97.98-3.59-.25-.4a10.35 10.35 0 1 1 8.81 4.71Zm5.68-7.76c-.31-.16-1.83-.9-2.12-1-.28-.1-.49-.16-.7.16-.2.31-.8 1-.98 1.2-.18.21-.36.24-.67.08-.31-.16-1.3-.48-2.48-1.53-.92-.82-1.54-1.83-1.72-2.14-.18-.31-.02-.48.14-.64.14-.14.31-.36.46-.54.15-.18.2-.31.31-.52.1-.21.05-.39-.03-.55-.08-.15-.7-1.68-.96-2.3-.25-.6-.51-.52-.7-.53h-.6c-.21 0-.55.08-.83.39-.28.31-1.08 1.05-1.08 2.57s1.1 2.98 1.25 3.19c.15.21 2.17 3.31 5.25 4.64.73.31 1.3.5 1.74.64.73.23 1.39.2 1.91.12.58-.09 1.83-.75 2.09-1.48.26-.73.26-1.36.18-1.49-.08-.13-.28-.21-.59-.36Z"/></svg>';document.body.appendChild(wa);}
  if(!document.querySelector(".top")){const top=document.createElement("button");top.className="top";top.textContent="↑";top.setAttribute("aria-label","Back to top");document.body.appendChild(top);window.addEventListener("scroll",()=>top.classList.toggle("show",window.scrollY>400),{passive:true});top.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));}
 });
 safe(()=>{
  const reveals=[...document.querySelectorAll(".reveal")];
  reveals.forEach(el=>el.classList.add("reveal-pending"));
  const revealAll=()=>reveals.forEach(el=>{el.classList.remove("reveal-pending");el.classList.add("visible")});
  if("IntersectionObserver"in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove("reveal-pending");e.target.classList.add("visible");io.unobserve(e.target)}}),{threshold:0,rootMargin:"0px 0px 180px 0px"});reveals.forEach(el=>io.observe(el));}
  else revealAll();
  window.setTimeout(revealAll,1500);
 });
 safe(()=>{
  document.querySelectorAll(".counter[data-stat]").forEach(el=>{const n=Number(STATS[el.dataset.stat]);if(Number.isFinite(n)){el.textContent=n+"+";el.dataset.count=String(n);}});
  const counters=[...document.querySelectorAll(".counter[data-stat]")];
  const animate=el=>{if(el.dataset.done==="1")return;el.dataset.done="1";const end=Number(STATS[el.dataset.stat]),start=performance.now(),duration=1200;const tick=now=>{const p=Math.min(1,(now-start)/duration);el.textContent=Math.round(end*(1-Math.pow(1-p,3)))+"+";if(p<1)requestAnimationFrame(tick);else el.textContent=end+"+";};requestAnimationFrame(tick);};
  if("IntersectionObserver"in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){animate(e.target);io.unobserve(e.target);}}),{threshold:.25});counters.forEach(el=>io.observe(el));}
  else counters.forEach(el=>el.textContent=Number(STATS[el.dataset.stat])+"+");
 });
 safe(()=>{
  const service=document.getElementById("service"),typeRow=document.getElementById("website-type-row"),type=document.getElementById("website-type");
  function syncType(){if(!service||!typeRow||!type)return;const show=service.value==="Website Design";typeRow.classList.toggle("hidden",!show);type.required=show;if(!show)type.value="";}
  if(service){service.addEventListener("change",syncType);const q=new URLSearchParams(location.search);if(q.has("service")){service.value=q.get("service");syncType();}}
  const date=document.getElementById("start-date");if(date){const d=new Date();date.min=[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");}
  const waLink=msg=>"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(msg);
  const values=form=>Object.fromEntries(new FormData(form).entries());
  const bf=document.getElementById("booking-form");
  if(bf)bf.addEventListener("submit",e=>{e.preventDefault();if(!bf.reportValidity())return;const d=values(bf),msg=["NEW PROJECT BOOKING — ELITE TARGET MEDIA","Name: "+d.name,"Phone / WhatsApp: "+d.phone,"Email: "+d.email,"Business: "+(d.business||"Not provided"),"Service: "+d.service,d.websiteType?"Website type: "+d.websiteType:"","Description: "+d.description,"Preferred start date: "+(d.startDate||"Not specified"),"Heard about us: "+(d.source||"Not specified"),"Website delivery target: within 2 weeks after 50% payment.","New services include Paid Advertising (Google Ads, Facebook/Instagram and TikTok), SEO, and Google Business Profile setup and optimisation."].filter(Boolean).join("\n");const link=document.getElementById("booking-link"),success=document.getElementById("booking-success");if(link)link.href=waLink(msg);if(success){success.classList.remove("hidden");success.scrollIntoView({behavior:"smooth",block:"center"});}});
  const cf=document.getElementById("contact-form");
  if(cf)cf.addEventListener("submit",e=>{e.preventDefault();if(!cf.reportValidity())return;const d=values(cf),msg=["CONTACT MESSAGE — ELITE TARGET MEDIA","Name: "+d.name,"Email: "+d.email,"Subject: "+(d.subject||"General enquiry"),"Message: "+d.message].join("\n");const link=document.getElementById("contact-link"),success=document.getElementById("contact-success");if(link)link.href=waLink(msg);if(success)success.classList.remove("hidden");});
 });
 safe(initChristmasSnow);
 safe(initHeroLetters);
 // Global polygon/particle background disabled; it caused the unwanted bottom layer.
 safe(initMarquee);
 safe(initOrbitCarousel);
 safe(initTestimonialLoop);
 safe(initTilt);
 safe(initCursorGlow);
 safe(initHeroScroll);
}


function initChristmasSnow(){
 if(document.getElementById("et-christmas-snow"))return;
 if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const canvas=document.createElement("canvas");canvas.id="et-christmas-snow";canvas.setAttribute("aria-hidden","true");Object.assign(canvas.style,{position:"fixed",top:"0",left:"0",right:"0",bottom:"0",width:"100vw",height:"100vh",zIndex:"9999",pointerEvents:"none",display:"block"});document.body.insertBefore(canvas,document.body.firstChild);
 const ctx=canvas.getContext("2d",{alpha:true});if(!ctx){canvas.remove();return;}
 const flakes=[];let width=0,height=0,dpr=1,raf=0,last=0,wind=0,windTarget=0;
 const mobile=()=>window.innerWidth<650,count=()=>mobile()?22:52,rand=(a,b)=>Math.random()*(b-a)+a;
 function makeFlake(initial){const radius=rand(1.1,3.6);return{x:rand(0,width||window.innerWidth),y:initial?rand(-height,height):rand(-45,-8),r:radius,speed:rand(.55,1.65)*(radius/2.1),drift:rand(-.42,.42),phase:rand(0,Math.PI*2),spin:rand(-.012,.012),angle:rand(0,Math.PI*2),alpha:rand(.72,1)};}
 function resize(){width=window.innerWidth;height=window.innerHeight;dpr=Math.min(window.devicePixelRatio||1,1.15);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);canvas.style.width=width+"px";canvas.style.height=height+"px";ctx.setTransform(dpr,0,0,dpr,0,0);const wanted=count();while(flakes.length<wanted)flakes.push(makeFlake(true));if(flakes.length>wanted)flakes.length=wanted;}
 function draw(f){ctx.save();ctx.translate(f.x,f.y);ctx.rotate(f.angle);ctx.strokeStyle="rgba(255,255,255,"+f.alpha+")";ctx.lineWidth=Math.max(.65,f.r*.22);ctx.lineCap="round";ctx.shadowColor="rgba(210,230,255,.75)";ctx.shadowBlur=f.r*3;for(let arm=0;arm<6;arm++){ctx.save();ctx.rotate(arm*Math.PI/3);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,f.r*2.25);ctx.stroke();for(const point of [.58,.82]){const y=f.r*2.25*point,branch=f.r*.72;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(-branch,y-branch*.62);ctx.moveTo(0,y);ctx.lineTo(branch,y-branch*.62);ctx.stroke();}ctx.restore();}ctx.beginPath();ctx.arc(0,0,Math.max(.45,f.r*.2),0,Math.PI*2);ctx.fillStyle="rgba(255,255,255,.95)";ctx.fill();ctx.restore();}
 function frame(now){if(document.hidden){raf=0;return;}if(now-last<32){raf=requestAnimationFrame(frame);return;}const dt=Math.min(2,(now-last)/16.67||1);last=now;wind+=(windTarget-wind)*.0025;if(Math.random()<.006)windTarget=rand(-.65,.65);ctx.clearRect(0,0,width,height);for(const f of flakes){f.phase+=.012*dt;f.x+=(f.drift+wind+Math.sin(f.phase)*.22)*dt;f.y+=f.speed*dt;f.angle+=f.spin*dt;if(f.y>height+12||f.x<-30||f.x>width+30){Object.assign(f,makeFlake(false));if(f.x<-30)f.x=width+10;if(f.x>width+30)f.x=-10;}draw(f);}raf=requestAnimationFrame(frame);}
 resize();window.addEventListener("resize",resize,{passive:true});document.addEventListener("visibilitychange",()=>{if(document.hidden){if(raf)cancelAnimationFrame(raf);raf=0;}else if(!raf){last=performance.now();raf=requestAnimationFrame(frame);}});raf=requestAnimationFrame(frame);
}

function initSharedWorld(){
 if(document.getElementById("et-world-canvas"))return;
 const reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 const canvas=document.createElement("canvas");canvas.id="et-world-canvas";canvas.setAttribute("aria-hidden","true");
 const fallback=document.createElement("div");fallback.className="et-world-fallback";fallback.setAttribute("aria-hidden","true");
 document.body.insertBefore(fallback,document.body.firstChild);
 if(reduced||!window.THREE){return;}
 document.body.insertBefore(canvas,fallback);
 let renderer,scene,camera,world,raf=0,active=true,scrollY=0,px=0,py=0,tiltX=0,tiltY=0;
 try{
  const small=window.innerWidth<600||navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4;
  renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:!small,powerPreference:"low-power"});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
  renderer.setSize(window.innerWidth,window.innerHeight,false);
  scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(55,window.innerWidth/window.innerHeight,.1,100);camera.position.z=12;
  scene.add(new THREE.AmbientLight(0xffffff,1.15));
  const glow=new THREE.PointLight(0xa259f5,2.2,35);glow.position.set(3,4,7);scene.add(glow);
  world=new THREE.Group();scene.add(world);
  const mat=(color,opacity=.55)=>new THREE.MeshStandardMaterial({color,metalness:.35,roughness:.32,transparent:true,opacity,emissive:color,emissiveIntensity:.22});
  const pale=mat(0xd9baff,.48),cubeMat=mat(0x7c43c7,.36),sphereMat=mat(0xb98aff,.35);
  const logoMaterial=new THREE.MeshBasicMaterial({transparent:true,opacity:.23,depthWrite:false});
  const logoPlane=new THREE.Mesh(new THREE.PlaneGeometry(7.8,8.05),logoMaterial);logoPlane.position.set(0,0,-3.2);world.add(logoPlane);
  try{new THREE.TextureLoader().load("assets/elite-target-company-logo.svg",texture=>{texture.colorSpace=THREE.SRGBColorSpace;logoMaterial.map=texture;logoMaterial.needsUpdate=true;},undefined,()=>{logoPlane.visible=false;});}catch(_){logoPlane.visible=false;}
  const items=[];const count=small?12:26;
  for(let i=0;i<count;i++){
   const kind=i%3;let geo;
   if(kind===0)geo=new THREE.SphereGeometry(.12+(i%4)*.035,10,8);
   else if(kind===1)geo=new THREE.IcosahedronGeometry(.15+(i%3)*.035,0);
   else geo=new THREE.BoxGeometry(.2,.2,.2);
   const mesh=new THREE.Mesh(geo,kind===0?sphereMat:kind===1?pale:cubeMat);
   const a=i*2.399,rad=4.2+(i%5)*.65;
   mesh.position.set(Math.cos(a)*rad,Math.sin(a*1.3)*3.5,((i%7)-3)*.65);
   mesh.userData={a,rad,speed:.00025+(i%4)*.00009,baseY:mesh.position.y,phase:i*.7};
   world.add(mesh);items.push(mesh);
  }
  const points=[];const pCount=small?28:70;
  for(let i=0;i<pCount;i++){points.push((Math.random()-.5)*18,(Math.random()-.5)*12,(Math.random()-.5)*7);}
  const pg=new THREE.BufferGeometry();pg.setAttribute("position",new THREE.Float32BufferAttribute(points,3));
  const particle=new THREE.Points(pg,new THREE.PointsMaterial({color:0xd7baff,size:small?.035:.045,transparent:true,opacity:.55}));world.add(particle);
  const resize=()=>{const w=window.innerWidth,h=window.innerHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();};window.addEventListener("resize",resize,{passive:true});
  window.addEventListener("scroll",()=>{scrollY=window.scrollY||0;},{passive:true});
  const pointer=e=>{px=(e.clientX/window.innerWidth-.5)*.55;py=(e.clientY/window.innerHeight-.5)*.4;};window.addEventListener("pointermove",pointer,{passive:true});
  if("DeviceOrientationEvent"in window)window.addEventListener("deviceorientation",e=>{if(e.gamma!=null)tiltY=Math.max(-.25,Math.min(.25,e.gamma/180));if(e.beta!=null)tiltX=Math.max(-.2,Math.min(.2,(e.beta-45)/300));},{passive:true});
  const stop=()=>{if(raf)cancelAnimationFrame(raf);raf=0;};
  const draw=()=>{if(!active||document.hidden)return;const t=performance.now();
   logoPlane.rotation.y+=.0007;logoPlane.rotation.z=Math.sin(t*.0002)*.025;
   items.forEach(m=>{m.rotation.x+=m.userData.speed;m.rotation.y+=m.userData.speed*.7;m.position.y=m.userData.baseY+Math.sin(t*.00035+m.userData.phase)*.22;});
   particle.rotation.y+=.00018;
   world.rotation.x+=(tiltX+py*.16-world.rotation.x)*.018;
   world.rotation.y+=(tiltY+px*.2+Math.sin(scrollY*.0005)*.12-world.rotation.y)*.018;
   world.position.y+=(-scrollY*.00055-world.position.y)*.02;
   renderer.render(scene,camera);raf=requestAnimationFrame(draw);
  };
  const start=()=>{if(!raf&&active&&!document.hidden)raf=requestAnimationFrame(draw);};
  document.addEventListener("visibilitychange",()=>document.hidden?stop():start());
  const io=new IntersectionObserver(entries=>{active=entries[0].isIntersecting;if(active)start();else stop();},{threshold:0});io.observe(document.body);
  start();fallback.style.display="none";
 }catch(err){console.warn("Shared 3D world fallback active",err);if(renderer)renderer.dispose();canvas.remove();fallback.style.display="block";}
}
function initMarquee(){
 if(document.querySelector(".et-marquee"))return;
 const anchor=document.querySelector("main .hero,main .page-hero,main .website-hero");
 if(!anchor)return;
 const bar=document.createElement("div");bar.className="et-marquee";bar.setAttribute("aria-label","Elite Target Media services");
 const names=["WEBSITE DESIGN","PAID ADVERTISING","SEO","GOOGLE BUSINESS PROFILE","VIDEO PRODUCTION","BRAND PROMOTION","WEBSITE PROMOTION","MEDIA CAMPAIGNS"];
 const sequence=names.concat(names);
 bar.innerHTML='<div class="et-marquee-track">'+sequence.map(n=>'<span>✦ '+n+'</span>').join("")+"</div>";
 anchor.insertAdjacentElement("afterend",bar);
}


function initOrbitCarousel(){
 const source=document.querySelector("body[data-page='home'] .section.soft .cards.three")||document.querySelector(".portfolio .cards.three")||document.querySelector("body[data-page='services'] .cards.two");
 if(!source||document.querySelector(".et-orbit-wrap"))return;
 const originals=[...source.children].slice(0,6);if(originals.length<3)return;
 const wrap=document.createElement("div");wrap.className="et-orbit-wrap";wrap.setAttribute("aria-label","Auto-rotating 3D project and services carousel");
 const ring=document.createElement("div");ring.className="et-orbit";
 originals.forEach((node,i)=>{const card=document.createElement("article");card.className="et-orbit-card";const heading=node.querySelector("h2,h3");const para=node.querySelector("p");const label=node.querySelector("small");card.innerHTML=(label?'<small>'+label.textContent+'</small>':"")+'<h3></h3><p></p>';card.querySelector("h3").textContent=heading?heading.textContent:"Explore our work";card.querySelector("p").textContent=para?para.textContent:"Creative digital solutions for growing brands.";card.style.setProperty("--angle",(360/originals.length*i)+"deg");ring.appendChild(card);});
 wrap.appendChild(ring);const hint=document.createElement("p");hint.className="et-orbit-hint";hint.textContent="Swipe or drag to explore · Rotation pauses while you interact";wrap.appendChild(hint);source.insertAdjacentElement("afterend",wrap);
 let down=false,last=0,rotation=0;
 const pause=()=>wrap.classList.add("is-paused"),resume=()=>wrap.classList.remove("is-paused");
 wrap.addEventListener("pointerdown",e=>{down=true;last=e.clientX;pause();wrap.setPointerCapture(e.pointerId);});
 wrap.addEventListener("pointermove",e=>{if(!down)return;rotation+=(e.clientX-last)*.45;last=e.clientX;ring.style.transform="translate(-50%,-50%) rotateY("+rotation+"deg)";});
 const end=()=>{down=false;window.setTimeout(resume,900);};wrap.addEventListener("pointerup",end);wrap.addEventListener("pointercancel",end);wrap.addEventListener("pointerleave",()=>{if(down)end();});
}
function initTestimonialLoop(){
 const cards=[...document.querySelectorAll("blockquote.card")];if(cards.length<2)return;
 const track=cards[0].parentElement;if(!track||track.dataset.looped)return;
 track.dataset.looped="1";track.classList.add("et-testimonials");cards.forEach(card=>track.appendChild(card.cloneNode(true)));
}


function initCursorGlow(){
 if(!matchMedia("(hover:hover) and (pointer:fine)").matches)return;
 const glow=document.createElement("div");glow.className="et-cursor-glow";document.body.appendChild(glow);
 window.addEventListener("pointermove",e=>{glow.style.left=e.clientX+"px";glow.style.top=e.clientY+"px";},{passive:true});
}
function initHeroScroll(){
 const hero=document.querySelector(".hero"),stage=document.querySelector(".et-hero-stage");if(!hero||!stage)return;
 const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;if(reduced)return;
 let ticking=false;
 window.addEventListener("scroll",()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{const r=hero.getBoundingClientRect(),p=Math.max(0,Math.min(1,-r.top/Math.max(1,r.height)));stage.style.transform="translateY("+(p*28)+"px) scale("+(1-p*.16)+")";stage.style.opacity=String(1-p*.65);ticking=false;});},{passive:true});
}

function initTilt(){
 if(matchMedia("(prefers-reduced-motion: reduce)").matches||!matchMedia("(hover:hover) and (pointer:fine)").matches)return;
 document.querySelectorAll(".card,.service-card").forEach(card=>{
  let rect;const move=(x,y)=>{rect=rect||card.getBoundingClientRect();const px=(x-rect.left)/rect.width-.5,py=(y-rect.top)/rect.height-.5;card.style.transform="perspective(850px) rotateX("+(-py*7)+"deg) rotateY("+(px*8)+"deg) translateZ(5px)";card.style.backgroundImage="radial-gradient(circle at "+(px*100+50)+"% "+(py*100+50)+"%,rgba(162,89,245,.10),transparent 55%)";};
  card.addEventListener("pointermove",e=>move(e.clientX,e.clientY));card.addEventListener("pointerleave",()=>{card.style.transform="";card.style.backgroundImage="";});card.addEventListener("pointerdown",e=>{if(e.pointerType==="touch")move(e.clientX,e.clientY);});card.addEventListener("pointerup",()=>{card.style.transform="";card.style.backgroundImage="";});
 });
}
function initHeroLetters(){
 const canvas=document.getElementById("et-hero-canvas"),fallback=document.querySelector(".et-letter-fallback");
 if(!canvas)return;
 const reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 if(reduced||!window.THREE)return;
 let renderer,scene,camera,group,raf=0,visible=true,mouseX=0,mouseY=0,scroll=0,tapTime=-10000,hover=0,lastFrame=0;
 try{
  const lowPower=window.innerWidth<700||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4);
  renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:!lowPower,powerPreference:"low-power"});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,lowPower?1:1.5));
  scene=new THREE.Scene();
  camera=new THREE.PerspectiveCamera(34,1,.1,100);camera.position.set(2.1,-1.65,7.5);camera.lookAt(0,.05,0);
  scene.add(new THREE.AmbientLight(0xffffff,.9));
  const key=new THREE.DirectionalLight(0xffffff,2.3);key.position.set(-3,5,7);scene.add(key);
  const rimA=new THREE.PointLight(0xa259f5,3.8,18);rimA.position.set(4,2,4);scene.add(rimA);
  const rimB=new THREE.PointLight(0xd64cff,2.8,18);rimB.position.set(-4,0,-3);scene.add(rimB);
  group=new THREE.Group();scene.add(group);
  const purple=new THREE.MeshPhysicalMaterial({color:0x4b1f94,metalness:.48,roughness:.24,clearcoat:1,clearcoatRoughness:.12,emissive:0x321064,emissiveIntensity:.22});
  const edgeGlow=new THREE.MeshPhysicalMaterial({color:0xa259f5,metalness:.35,roughness:.22,clearcoat:.8,emissive:0x5d20a8,emissiveIntensity:.42});
  function extrudedLetter(points,material){
   const shape=new THREE.Shape();shape.moveTo(points[0][0],points[0][1]);for(let i=1;i<points.length;i++)shape.lineTo(points[i][0],points[i][1]);shape.closePath();
   const geo=new THREE.ExtrudeGeometry(shape,{depth:.72,bevelEnabled:true,bevelSegments:lowPower?2:3,steps:1,bevelSize:.075,bevelThickness:.075,curveSegments:lowPower?7:9});
   geo.computeVertexNormals();geo.computeBoundingBox();const b=geo.boundingBox;geo.translate(-(b.max.x+b.min.x)/2,-(b.max.y+b.min.y)/2,-(b.max.z+b.min.z)/2);
   return new THREE.Mesh(geo,material);
  }
  const eShape=[[-1.05,-1.5],[-1.05,1.5],[1.05,1.5],[1.05,1.02],[-.42,1.02],[-.42,.24],[.72,.24],[.72,-.24],[-.42,-.24],[-.42,-1.02],[1.05,-1.02],[1.05,-1.5]];
  const tShape=[[-1.05,1.5],[1.05,1.5],[1.05,1.02],[.27,1.02],[.27,-1.5],[-.27,-1.5],[-.27,1.02],[-1.05,1.02]];
  const eGroup=new THREE.Group(),tGroup=new THREE.Group();eGroup.add(extrudedLetter(eShape,purple));tGroup.add(extrudedLetter(tShape,purple));
  const eRim=extrudedLetter(eShape,edgeGlow),tRim=extrudedLetter(tShape,edgeGlow);eRim.scale.set(1.008,1.008,1.008);tRim.scale.set(1.008,1.008,1.008);eRim.position.z=-.035;tRim.position.z=-.035;eGroup.add(eRim);tGroup.add(tRim);
  eGroup.position.x=-1.16;tGroup.position.x=1.16;group.add(eGroup,tGroup);
  const logoMat=new THREE.MeshBasicMaterial({transparent:true,opacity:.17,depthWrite:false});
  const logoPlane=new THREE.Mesh(new THREE.PlaneGeometry(6.2,6.2),logoMat);logoPlane.position.set(0,0,-1.35);group.add(logoPlane);
  new THREE.TextureLoader().load("assets/elite-target-mark.svg",tex=>{tex.colorSpace=THREE.SRGBColorSpace;logoMat.map=tex;logoMat.needsUpdate=true;},undefined,()=>{logoPlane.visible=false;});
  const resize=()=>{const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();};resize();window.addEventListener("resize",resize,{passive:true});
  canvas.addEventListener("pointermove",e=>{const r=canvas.getBoundingClientRect();mouseX=((e.clientX-r.left)/r.width-.5)*2;mouseY=((e.clientY-r.top)/r.height-.5)*2;hover=1;},{passive:true});
  canvas.addEventListener("pointerleave",()=>{hover=0;},{passive:true});canvas.addEventListener("pointerdown",()=>{tapTime=performance.now();},{passive:true});
  window.addEventListener("scroll",()=>{scroll=window.scrollY||0;},{passive:true});
  if("DeviceOrientationEvent"in window)window.addEventListener("deviceorientation",e=>{if(e.gamma!=null)mouseX=Math.max(-.7,Math.min(.7,e.gamma/75));if(e.beta!=null)mouseY=Math.max(-.5,Math.min(.5,(e.beta-45)/95));},{passive:true});
  const stop=()=>{if(raf)cancelAnimationFrame(raf);raf=0;};function start(){if(!raf&&visible&&!document.hidden)raf=requestAnimationFrame(draw);}
  const io=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)start();else stop();},{threshold:0});io.observe(canvas);
  const draw=now=>{if(!visible||document.hidden)return;if(now-lastFrame<32){raf=requestAnimationFrame(draw);return;}lastFrame=now;const t=now/1000,tapAge=(now-tapTime)/1000,bounce=tapAge>=0&&tapAge<.8?Math.sin(tapAge*Math.PI/.8)*.12:0,s=1+bounce+hover*.018;group.scale.set(s,s,s);group.rotation.y+=(Math.sin(t*.45)*.08+mouseX*.16-group.rotation.y)*.035;group.rotation.x+=(.07+mouseY*.12+Math.sin(scroll*.0007)*.08-group.rotation.x)*.035;group.rotation.z+=(mouseX*.025-group.rotation.z)*.025;group.position.y=Math.sin(t*.75)*.045;eGroup.rotation.y+=(mouseX*.10+Math.sin(t*.55)*.018-eGroup.rotation.y)*.04;tGroup.rotation.y+=(mouseX*.13+Math.sin(t*.5+1)*.025-tGroup.rotation.y)*.04;const pulse=tapAge>=0&&tapAge<.65?1-tapAge/.65:0;rimA.intensity=3.8+pulse*2.2;rimB.intensity=2.8+pulse*1.5;renderer.render(scene,camera);raf=requestAnimationFrame(draw);};
  document.addEventListener("visibilitychange",()=>document.hidden?stop():start());start();if(fallback)fallback.style.display="none";
 }catch(err){console.warn("ET hero fallback active",err);if(renderer)renderer.dispose();canvas.style.display="none";if(fallback)fallback.style.display="flex";}
}

function initLaunchPostActions(){
 const post=document.querySelector(".launch-announcement");
 if(!post||post.dataset.actionsReady)return;
 post.dataset.actionsReady="1";
 const like=post.querySelector(".launch-like"),label=post.querySelector(".launch-like-label"),status=post.querySelector(".launch-action-status"),share=post.querySelector(".launch-share");
 const key="etm-launch-liked-v1";
 let liked=false;
 try{liked=localStorage.getItem(key)==="1";}catch(_){}
 const paint=()=>{like.setAttribute("aria-pressed",String(liked));like.classList.toggle("is-liked",liked);label.textContent=liked?"Liked":"Like";like.querySelector("span").textContent=liked?"♥":"♡";};
 paint();
 like.addEventListener("click",()=>{liked=!liked;try{if(liked)localStorage.setItem(key,"1");else localStorage.removeItem(key);}catch(_){}paint();status.textContent=liked?"You liked this announcement on this device.":"Like removed.";});
 share.addEventListener("click",async()=>{
  const data={title:"Elite Target Media is live!",text:"A new digital home for bold ideas. Explore the new Elite Target Media website.",url:"https://elitetargetmedia.name.ng/"};
  try{if(navigator.share){await navigator.share(data);status.textContent="Thanks for sharing!";}else if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(data.text+" "+data.url);status.textContent="Website link copied. Share it with your friends!";}else{window.prompt("Copy this website link to share:",data.url);status.textContent="Share the website with your friends!";}}
  catch(err){if(err&&err.name!=="AbortError")status.textContent="Sharing wasn't available. Please copy the website address."; }
 });
}

if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>{safe(init);safe(initLaunchPostActions);},{once:true});else{safe(init);safe(initLaunchPostActions);}
})();