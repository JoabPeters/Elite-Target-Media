/* Elite Target Media — resilient interactions and lightweight 3D. */
(function(){
"use strict";
const WHATSAPP_NUMBER="2348062315437"; // Replace with your verified international WhatsApp number if it changes.
const LOGO="assets/elite-target-mark.svg";
const pages=[["Home","index.html","home"],["Services","services.html","services"],["Website Design","website-design.html","website"],["Portfolio","portfolio.html","portfolio"],["About","about.html","about"],["Contact","contact.html","contact"]];
const safe=(fn)=>{try{return fn()}catch(err){console.error("Elite Target Media:",err);return null}};
function init(){
 safe(()=>{
  const head=document.getElementById("header");
  if(head)head.innerHTML='<header class="site-header"><div class="wrap nav"><a class="brand" href="index.html"><img src="'+LOGO+'" alt="Elite Target Media logo"><span class="et-nav-mark" aria-hidden="true">ET</span><span><b>ELITE TARGET MEDIA</b><small>TARGET. CONVERT. GROW.</small></span></a><button class="nav-toggle" aria-label="Toggle navigation" aria-expanded="false">☰</button><nav class="nav-links">'+pages.map(p=>'<a href="'+p[1]+'" class="'+(document.body.dataset.page===p[2]?"active":"")+'">'+p[0]+'</a>').join("")+'<a class="nav-cta" href="booking.html">Book a project ↗</a></nav></div></header>';
 });
 safe(()=>{
  const foot=document.getElementById("footer");
  if(foot)foot.innerHTML='<footer class="site-footer"><div class="wrap"><div class="footer-grid"><div><a class="brand" href="index.html"><img src="'+LOGO+'" alt="Elite Target Media logo"><span><b style="color:white">ELITE TARGET MEDIA</b><small style="color:#c9a6ff">TARGET. CONVERT. GROW.</small></span></a><p>We help brands target the right audience, convert attention into action and grow with purpose through media and digital marketing.</p><div class="footer-social"><a href="#" aria-label="Instagram placeholder">ig</a><a href="#" aria-label="Facebook placeholder">f</a><a href="#" aria-label="LinkedIn placeholder">in</a></div></div><div><h4>EXPLORE</h4><div class="footer-links"><a href="index.html">Home</a><a href="about.html">About us</a><a href="portfolio.html">Portfolio</a><a href="contact.html">Contact</a><a href="booking.html">Book a project</a></div></div><div><h4>OUR SERVICES</h4><div class="footer-links"><a href="website-design.html">Website Design</a><a href="services.html#advertising">Social Media Ads</a><a href="services.html#video">Video Production</a><a href="services.html#brand">Brand Promotion</a><a href="services.html#campaigns">Media Campaigns</a><a href="services.html#paid-advertising">Paid Advertising</a><a href="services.html#seo">SEO</a><a href="services.html#google-business-profile">Google Business Profile</a></div></div><div><h4>CONTACT</h4><div class="footer-links"><span>+234 806 231 5437</span><span>hello@elitetargetmedia.com</span><span>Your city, Nigeria</span><a href="contact.html">Contact details ↗</a></div></div></div><div class="footer-bottom"><span>© 2026 Elite Target Media. All rights reserved.</span><span>Built with purpose. Designed for growth.</span></div></div></footer>';
 });
 safe(()=>{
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
  const counters=[...document.querySelectorAll(".counter")];
  counters.forEach(el=>{const n=Number(el.dataset.count)||0;el.textContent=n+"+";});
  const animate=el=>{if(el.dataset.done==="1")return;el.dataset.done="1";const end=Number(el.dataset.count)||0;const start=performance.now(),duration=900;const tick=now=>{const p=Math.min(1,(now-start)/duration);el.textContent=Math.round(end*(1-Math.pow(1-p,3)))+"+";if(p<1)requestAnimationFrame(tick);else el.textContent=end+"+";};requestAnimationFrame(tick);};
  if("IntersectionObserver"in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){animate(e.target);io.unobserve(e.target)}}),{threshold:0,rootMargin:"0px 0px 100px 0px"});counters.forEach(el=>io.observe(el));}
  else counters.forEach(el=>el.textContent=(Number(el.dataset.count)||0)+"+");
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
 safe(initHeroLetters);
 safe(initSharedWorld);
 safe(initMarquee);
 safe(initOrbitCarousel);
 safe(initTestimonialLoop);
 safe(initTilt);
 safe(initCursorGlow);
 safe(initHeroScroll);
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
 if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 document.querySelectorAll(".card,.service-card").forEach(card=>{
  let rect;const move=(x,y)=>{rect=rect||card.getBoundingClientRect();const px=(x-rect.left)/rect.width-.5,py=(y-rect.top)/rect.height-.5;card.style.transform="perspective(850px) rotateX("+(-py*7)+"deg) rotateY("+(px*8)+"deg) translateZ(5px)";card.style.backgroundImage="radial-gradient(circle at "+(px*100+50)+"% "+(py*100+50)+"%,rgba(162,89,245,.10),transparent 55%)";};
  card.addEventListener("pointermove",e=>move(e.clientX,e.clientY));card.addEventListener("pointerleave",()=>{card.style.transform="";card.style.backgroundImage="";});card.addEventListener("pointerdown",e=>{if(e.pointerType==="touch")move(e.clientX,e.clientY);});card.addEventListener("pointerup",()=>{card.style.transform="";card.style.backgroundImage="";});
 });
}
function initHeroLetters(){
 const canvas=document.getElementById("et-hero-canvas"),fallback=document.querySelector(".et-letter-fallback");
 if(!canvas)return;
 const reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 if(reduced||!window.THREE){return;}
 let renderer,scene,camera,group,raf=0,visible=true,mouseX=0,mouseY=0,scroll=0,arrow,impact,lightSweep;
 try{
  const small=innerWidth<600||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4);
  renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:!small,powerPreference:"low-power"});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);
  scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(38,canvas.clientWidth/Math.max(1,canvas.clientHeight),.1,100);
  camera.position.set(4.8,-3.0,10.5);camera.lookAt(0,0.3,0);
  scene.add(new THREE.AmbientLight(0xffffff,.75));
  const top=new THREE.DirectionalLight(0xffffff,2.1);top.position.set(-2,7,5);scene.add(top);
  const rim=new THREE.PointLight(0xa259f5,4,18);rim.position.set(4,2,4);scene.add(rim);
  const magenta=new THREE.PointLight(0xe34bff,3,18);magenta.position.set(-5,1,-2);scene.add(magenta);
  const floorLight=new THREE.PointLight(0xa259f5,2.5,12);floorLight.position.set(0,-3,2);scene.add(floorLight);
  group=new THREE.Group();scene.add(group);
  const purple=new THREE.MeshPhysicalMaterial({color:0x4b1f94,metalness:.62,roughness:.22,clearcoat:.9,clearcoatRoughness:.12,emissive:0x321064,emissiveIntensity:.4});
  const edge=new THREE.MeshStandardMaterial({color:0xa259f5,emissive:0xa259f5,emissiveIntensity:1.1,metalness:.4,roughness:.2});
  const makeBar=(w,h,d,x,y,z)=>{const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d,2,2,2),purple);mesh.position.set(x,y,z);group.add(mesh);const glow=new THREE.Mesh(new THREE.BoxGeometry(w+.025,h+.025,d+.025),new THREE.MeshBasicMaterial({color:0xa259f5,wireframe:true,transparent:true,opacity:.24}));glow.position.copy(mesh.position);group.add(glow);return mesh;};
  const letterE=new THREE.Group();group.add(letterE);
  const eBars=[[.52,2.9,.62,-1.45,0,0],[1.55,.52,.62,-.92,1.19,0],[1.2,.48,.62,-1.08,0,0],[1.55,.52,.62,-.92,-1.19,0]];
  eBars.forEach(v=>{const m=makeBar(...v);letterE.add(m);});
  const letterT=new THREE.Group();group.add(letterT);
  [[2.15,.55,.62,.78,1.19,0],[.58,2.9,.62,.78,-.03,0]].forEach(v=>{const m=makeBar(...v);letterT.add(m);});
  letterE.position.x=-.05;letterT.position.x=1.15;
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(12,8),new THREE.MeshBasicMaterial({color:0x4b1f94,transparent:true,opacity:.12}));floor.rotation.x=-Math.PI/2;floor.position.y=-2.0;group.add(floor);
  const rings=[];[2.4,3.05,3.7].forEach((r,i)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(r,.018,6,96),edge);m.rotation.x=.25+i*.22;m.rotation.y=i*.4;m.userData.speed=(i%2?-.003:.002);scene.add(m);rings.push(m);});
  arrow=new THREE.Group();const shaft=new THREE.Mesh(new THREE.CylinderGeometry(.055,.055,1.65,12),edge);shaft.position.y=.65;const tip=new THREE.Mesh(new THREE.ConeGeometry(.2,.45,16),new THREE.MeshPhysicalMaterial({color:0xffffff,emissive:0xa259f5,emissiveIntensity:1,metalness:.3,roughness:.15,clearcoat:1}));tip.position.y=1.65;arrow.add(shaft,tip);scene.add(arrow);arrow.position.set(.2,3.5,.5);
  impact=new THREE.Mesh(new THREE.TorusGeometry(.45,.035,8,64),edge);impact.rotation.x=Math.PI/2;impact.position.set(.25,-1.45,.7);scene.add(impact);
  const sparkleCount=small?18:45,positions=[];for(let i=0;i<sparkleCount;i++)positions.push((Math.random()-.5)*9,(Math.random()-.5)*6,(Math.random()-.5)*4);
  const pg=new THREE.BufferGeometry();pg.setAttribute("position",new THREE.Float32BufferAttribute(positions,3));const sparkles=new THREE.Points(pg,new THREE.PointsMaterial({color:0xf0dcff,size:small?.055:.07,transparent:true,opacity:.85}));scene.add(sparkles);
  const resize=()=>{const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();};window.addEventListener("resize",resize,{passive:true});
  canvas.addEventListener("pointermove",e=>{const r=canvas.getBoundingClientRect();mouseX=(e.clientX-r.left)/r.width-.5;mouseY=(e.clientY-r.top)/r.height-.5;},{passive:true});
  window.addEventListener("scroll",()=>{scroll=window.scrollY||0;},{passive:true});
  if("DeviceOrientationEvent"in window)window.addEventListener("deviceorientation",e=>{if(e.gamma!=null)mouseX=Math.max(-.4,Math.min(.4,e.gamma/100));if(e.beta!=null)mouseY=Math.max(-.3,Math.min(.3,(e.beta-45)/130));},{passive:true});
  let impactStart=performance.now(),tapTime=-10000;\n  canvas.addEventListener("pointerdown",()=>{tapTime=performance.now();},{passive:true});
  const io=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)start();else stop();},{threshold:0});io.observe(canvas);
  const stop=()=>{if(raf)cancelAnimationFrame(raf);raf=0;};
  const draw=now=>{if(!visible||document.hidden)return;const t=(now-impactStart)/1000;group.rotation.y=t*(Math.PI*2/14);group.position.y=Math.sin(t*.8)*.09;const tapAge=(now-tapTime)/1000;const bounce=tapAge>=0&&tapAge<.9?Math.sin(tapAge*Math.PI/.9)*.12:0;group.scale.setScalar(1+bounce);letterE.rotation.y+=(mouseX*.15+Math.sin(t*.45)*.035-letterE.rotation.y)*.035;letterT.rotation.y+=(mouseX*.18+Math.sin(t*.5+1)*.04-letterT.rotation.y)*.035;letterE.position.y=Math.sin(t*.9)*.045;letterT.position.y=Math.sin(t*.9+1)*.06;group.rotation.x+=(mouseY*.12+Math.sin(scroll*.0008)*.12-group.rotation.x)*.025;group.rotation.z+=(mouseX*.10-group.rotation.z)*.025;camera.position.x+=(4.8+mouseX*1.2-camera.position.x)*.025;camera.position.y+=(-3+mouseY*.8-camera.position.y)*.025;camera.lookAt(0,.3,0);
   rings.forEach(r=>{r.rotation.z+=r.userData.speed;r.rotation.y+=r.userData.speed*.3});
   const phase=(t%3.2)/3.2;arrow.position.y=3.5-4.9*(phase<.55?Math.pow(phase/.55,2):1);arrow.rotation.z=Math.sin(t*1.5)*.05;
   const pulse=phase>.53&&phase<.9?(phase-.53)/.37:(tapAge>=0&&tapAge<.65?1-tapAge/.65:0);impact.scale.setScalar(.7+pulse*2.2);impact.material.opacity=1-pulse*.9;impact.visible=pulse>0;
   sparkles.rotation.y+=.0008;renderer.render(scene,camera);raf=requestAnimationFrame(draw);
  };
  function start(){if(!raf&&visible&&!document.hidden)raf=requestAnimationFrame(draw);}
  document.addEventListener("visibilitychange",()=>document.hidden?stop():start());start();
  if(fallback)fallback.style.display="none";
 }catch(err){console.warn("ET 3D hero fallback active",err);if(renderer)renderer.dispose();canvas.style.display="none";if(fallback)fallback.style.display="flex";}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>safe(init),{once:true});else safe(init);
})();