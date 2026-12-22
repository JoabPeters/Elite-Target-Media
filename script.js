/* Elite Target Media — resilient interactions and lightweight 3D. */
(function(){
"use strict";
const WHATSAPP_NUMBER="2348062315437";
const LOGO="assets/elite-target-logo.svg";
const pages=[["Home","index.html","home"],["Services","services.html","services"],["Website Design","website-design.html","website"],["Portfolio","portfolio.html","portfolio"],["About","about.html","about"],["Contact","contact.html","contact"]];
const safe=(fn)=>{try{return fn()}catch(err){console.error("Elite Target Media:",err);return null}};
function init(){
 safe(()=>{
  const head=document.getElementById("header");
  if(head)head.innerHTML='<header class="site-header"><div class="wrap nav"><a class="brand" href="index.html"><img src="'+LOGO+'" alt="Elite Target Media logo"><span><b>ELITE TARGET MEDIA</b><small>TARGET. CONVERT. GROW.</small></span></a><button class="nav-toggle" aria-label="Toggle navigation" aria-expanded="false">☰</button><nav class="nav-links">'+pages.map(p=>'<a href="'+p[1]+'" class="'+(document.body.dataset.page===p[2]?"active":"")+'">'+p[0]+'</a>').join("")+'<a class="nav-cta" href="booking.html">Book a project ↗</a></nav></div></header>';
 });
 safe(()=>{
  const foot=document.getElementById("footer");
  if(foot)foot.innerHTML='<footer class="site-footer"><div class="wrap"><div class="footer-grid"><div><a class="brand" href="index.html"><img src="'+LOGO+'" alt="Elite Target Media logo"><span><b style="color:white">ELITE TARGET MEDIA</b><small style="color:#c9a6ff">TARGET. CONVERT. GROW.</small></span></a><p>We help brands target the right audience, convert attention into action and grow with purpose through media and digital marketing.</p><div class="footer-social"><a href="#" aria-label="Instagram placeholder">ig</a><a href="#" aria-label="Facebook placeholder">f</a><a href="#" aria-label="LinkedIn placeholder">in</a></div></div><div><h4>EXPLORE</h4><div class="footer-links"><a href="index.html">Home</a><a href="about.html">About us</a><a href="portfolio.html">Portfolio</a><a href="contact.html">Contact</a><a href="booking.html">Book a project</a></div></div><div><h4>OUR SERVICES</h4><div class="footer-links"><a href="website-design.html">Website Design</a><a href="services.html#advertising">Social Media Ads</a><a href="services.html#video">Video Production</a><a href="services.html#brand">Brand Promotion</a><a href="services.html#campaigns">Media Campaigns</a></div></div><div><h4>CONTACT</h4><div class="footer-links"><span>+234 806 231 5437</span><span>hello@elitetargetmedia.com</span><span>Your city, Nigeria</span><a href="contact.html">Contact details ↗</a></div></div></div><div class="footer-bottom"><span>© 2026 Elite Target Media. All rights reserved.</span><span>Built with purpose. Designed for growth.</span></div></div></footer>';
 });
 safe(()=>{
  const toggle=document.querySelector(".nav-toggle"),nav=document.querySelector(".nav-links");
  if(toggle&&nav){toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.textContent=open?"×":"☰"});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.textContent="☰";toggle.setAttribute("aria-expanded","false")}));}
 });
 safe(()=>{
  if(!document.querySelector(".whatsapp")){const wa=document.createElement("a");wa.className="whatsapp";wa.href="https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent("Hello Elite Target Media, I would like to make an enquiry.");wa.target="_blank";wa.rel="noopener";wa.setAttribute("aria-label","Chat with Elite Target Media on WhatsApp");wa.textContent="◉";document.body.appendChild(wa);}
  const top=document.createElement("button");top.className="top";top.textContent="↑";top.setAttribute("aria-label","Back to top");document.body.appendChild(top);window.addEventListener("scroll",()=>top.classList.toggle("show",window.scrollY>450),{passive:true});top.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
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
  if(bf)bf.addEventListener("submit",e=>{e.preventDefault();if(!bf.reportValidity())return;const d=values(bf),msg=["NEW PROJECT BOOKING — ELITE TARGET MEDIA","Name: "+d.name,"Phone / WhatsApp: "+d.phone,"Email: "+d.email,"Business: "+(d.business||"Not provided"),"Service: "+d.service,d.websiteType?"Website type: "+d.websiteType:"","Description: "+d.description,"Preferred start date: "+(d.startDate||"Not specified"),"Heard about us: "+(d.source||"Not specified"),"Website delivery target: within 2 weeks after 50% payment."].filter(Boolean).join("\n");const link=document.getElementById("booking-link"),success=document.getElementById("booking-success");if(link)link.href=waLink(msg);if(success){success.classList.remove("hidden");success.scrollIntoView({behavior:"smooth",block:"center"});}});
  const cf=document.getElementById("contact-form");
  if(cf)cf.addEventListener("submit",e=>{e.preventDefault();if(!cf.reportValidity())return;const d=values(cf),msg=["CONTACT MESSAGE — ELITE TARGET MEDIA","Name: "+d.name,"Email: "+d.email,"Subject: "+(d.subject||"General enquiry"),"Message: "+d.message].join("\n");const link=document.getElementById("contact-link"),success=document.getElementById("contact-success");if(link)link.href=waLink(msg);if(success)success.classList.remove("hidden");});
 });
 safe(initThree);
 safe(initSharedWorld);
 safe(initMarquee);
 safe(initOrbitCarousel);
 safe(initTestimonialLoop);
 safe(initTilt);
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
  const ringMat=mat(0xa259f5,.65),pale=mat(0xd9baff,.48),cubeMat=mat(0x7c43c7,.36),sphereMat=mat(0xb98aff,.35);
  const ring=new THREE.Group();world.add(ring);
  [3.1,2.45,1.8].forEach((r,i)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(r,.045+i*.012,8,72),i===1?pale:ringMat);m.rotation.x=.35+i*.35;m.userData.spin=(i%2?-.0018:.0014);ring.add(m);});
  const core=new THREE.Mesh(new THREE.SphereGeometry(.32,16,12),mat(0xa259f5,.7));ring.add(core);
  const items=[];const count=small?12:26;
  for(let i=0;i<count;i++){
   const kind=i%3;let geo;
   if(kind===0)geo=new THREE.SphereGeometry(.12+(i%4)*.035,10,8);
   else if(kind===1)geo=new THREE.TorusGeometry(.16+(i%3)*.04,.025,6,18);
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
   ring.rotation.z+=.0012;ring.rotation.y+=.0006;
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
 const names=["WEBSITE DESIGN","SOCIAL MEDIA ADVERTISING","VIDEO PRODUCTION","BRAND PROMOTION","WEBSITE PROMOTION","MEDIA CAMPAIGNS"];
 const sequence=names.concat(names);
 bar.innerHTML='<div class="et-marquee-track">'+sequence.map(n=>'<span>✦ '+n+'</span>').join("")+"</div>";
 anchor.insertAdjacentElement("afterend",bar);
}


function initOrbitCarousel(){
 const source=document.querySelector(".portfolio .cards.three")||document.querySelector("body[data-page='services'] .cards.two");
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

function initTilt(){
 if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 document.querySelectorAll(".card,.service-card").forEach(card=>{
  let rect;const move=(x,y)=>{rect=rect||card.getBoundingClientRect();const px=(x-rect.left)/rect.width-.5,py=(y-rect.top)/rect.height-.5;card.style.transform="perspective(850px) rotateX("+(-py*7)+"deg) rotateY("+(px*8)+"deg) translateZ(5px)";card.style.backgroundImage="radial-gradient(circle at "+(px*100+50)+"% "+(py*100+50)+"%,rgba(162,89,245,.10),transparent 55%)";};
  card.addEventListener("pointermove",e=>move(e.clientX,e.clientY));card.addEventListener("pointerleave",()=>{card.style.transform="";card.style.backgroundImage="";});card.addEventListener("pointerdown",e=>{if(e.pointerType==="touch")move(e.clientX,e.clientY);});card.addEventListener("pointerup",()=>{card.style.transform="";card.style.backgroundImage="";});
 });
}
function initThree(){
 const canvas=document.getElementById("target-canvas"),fallback=document.querySelector(".target-fallback");
 if(!canvas||!window.THREE)return;
 let renderer,scene,camera,frame=0,raf=0,visible=true,tiltX=0,tiltY=0,dragX=0,dragY=0;
 try{
  renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:"low-power"});renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);
  scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(38,1,.1,100);camera.position.z=8;
  scene.add(new THREE.AmbientLight(0xffffff,1.3));const light=new THREE.PointLight(0xb875ff,3,20);light.position.set(3,4,6);scene.add(light);
  const group=new THREE.Group();scene.add(group);
  const makeRing=(radius,tube,color,speed)=>{const mesh=new THREE.Mesh(new THREE.TorusGeometry(radius,tube,12,96),new THREE.MeshStandardMaterial({color,metalness:.55,roughness:.25,emissive:color,emissiveIntensity:.35}));mesh.userData.speed=speed;group.add(mesh);return mesh;};
  const r1=makeRing(2.25,.09,0xa259f5,.003),r2=makeRing(1.72,.07,0xd8b8ff,-.004),r3=makeRing(1.18,.055,0xffffff,.006);r2.rotation.x=.55;r3.rotation.y=.7;
  const core=new THREE.Mesh(new THREE.SphereGeometry(.38,32,24),new THREE.MeshStandardMaterial({color:0x4b1f94,metalness:.4,roughness:.2,emissive:0x7b36d0,emissiveIntensity:1}));group.add(core);
  const arrow=new THREE.Group();const shaft=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,2.5,12),new THREE.MeshStandardMaterial({color:0xffffff,metalness:.7,roughness:.25,emissive:0x9d62ed,emissiveIntensity:.5}));shaft.rotation.z=-Math.PI/2;shaft.position.x=1.6;arrow.add(shaft);const tip=new THREE.Mesh(new THREE.ConeGeometry(.17,.45,16),new THREE.MeshStandardMaterial({color:0xe7d5ff,metalness:.5,roughness:.2}));tip.rotation.z=-Math.PI/2;tip.position.x=2.95;arrow.add(tip);arrow.rotation.z=-.55;group.add(arrow);
  const resize=()=>{const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();};window.addEventListener("resize",resize,{passive:true});resize();
  const draw=()=>{if(!visible||document.hidden)return;frame++;[r1,r2,r3].forEach(m=>m.rotation.z+=m.userData.speed);group.rotation.y+=(tiltY-group.rotation.y)*.04;group.rotation.x+=(tiltX-group.rotation.x)*.04;renderer.render(scene,camera);raf=requestAnimationFrame(draw);};
  const start=()=>{if(!raf&&!document.hidden&&visible)raf=requestAnimationFrame(draw);},stop=()=>{if(raf)cancelAnimationFrame(raf);raf=0;};
  const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)start();else stop();},{threshold:0});observer.observe(canvas);
  canvas.addEventListener("pointermove",e=>{const b=canvas.getBoundingClientRect();tiltY=((e.clientX-b.left)/b.width-.5)*.65;tiltX=-((e.clientY-b.top)/b.height-.5)*.5;});
  canvas.addEventListener("pointerleave",()=>{tiltX=0;tiltY=0;});
  if("DeviceOrientationEvent"in window)window.addEventListener("deviceorientation",e=>{if(e.gamma!==null)tiltY=Math.max(-.45,Math.min(.45,e.gamma/90));if(e.beta!==null)tiltX=Math.max(-.35,Math.min(.35,(e.beta-45)/180));},{passive:true});
  document.addEventListener("visibilitychange",()=>document.hidden?stop():start());start();if(fallback)fallback.style.opacity="0";canvas.style.position="relative";canvas.style.zIndex="1";
 }catch(err){console.warn("3D target unavailable; CSS fallback remains active.",err);if(renderer)renderer.dispose();canvas.style.display="none";if(fallback)fallback.style.opacity="1";}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>safe(init),{once:true});else safe(init);
})();