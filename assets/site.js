document.documentElement.classList.add("js");
const menu=document.querySelector(".menu"),nav=document.getElementById("nav");
menu.addEventListener("click",()=>menu.setAttribute("aria-expanded",nav.classList.toggle("open")));
const form=document.getElementById("partform");
if(form){
  const m=JSON.parse(form.dataset.msg),dots=[...form.querySelectorAll("[data-area]")],err=form.querySelector(".err");
  const sync=()=>dots.forEach(d=>d.classList.toggle("on",d.dataset.area===form.elements.area.value));
  dots.forEach(d=>d.addEventListener("click",()=>{form.elements.area.value=d.dataset.area;sync()}));
  form.addEventListener("change",sync);
  // Returns the finished message, or null after pointing at the missing fields
  const message=()=>{
    const bad=["model","part"].map(n=>form.elements[n]).filter(i=>{const b=!i.value.trim();i.setAttribute("aria-invalid",b);return b});
    err.hidden=!bad.length;
    if(bad.length){bad[0].focus();form.dispatchEvent(new CustomEvent("invalid-fields",{detail:bad}));return null}
    const area=form.querySelector("[name=area]:checked"),v=n=>form.elements[n].value.trim();
    return [m.m_hello,area&&`${m.m_area}: ${area.dataset.label}`,`${m.m_model}: ${v("model")}`,`${m.m_part}: ${v("part")}`,v("vin")&&`${m.m_vin}: ${v("vin")}`].filter(Boolean).join("\n");
  };
  form.addEventListener("submit",e=>{e.preventDefault();const t=message();if(t)window.open(`https://wa.me/${form.elements.branch.value}?text=${encodeURIComponent(t)}`,"_blank","noopener")});
  document.getElementById("bymail").addEventListener("click",()=>{const t=message();if(t)location.href=`mailto:${form.dataset.email}?subject=${encodeURIComponent(m.r_title)}&body=${encodeURIComponent(t)}`});
}
// ---------- Motion ----------
document.querySelectorAll(".top nav a,.picker button").forEach(e=>e.style.setProperty("--i",[...e.parentNode.children].filter(c=>c.tagName===e.tagName).indexOf(e)));
if(matchMedia("(prefers-reduced-motion:no-preference)").matches&&"IntersectionObserver" in window){
  const all=s=>[...document.querySelectorAll(s)];
  // Splits text into words, never letters, so Arabic stays joined
  const split=e=>{const t=e.textContent.trim().split(/\s+/);e.replaceChildren(...t.flatMap((w,i)=>{const s=document.createElement("span");s.className="w";s.style.setProperty("--i",i);s.textContent=w;return i?[" ",s]:[s]}))};
  const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){seen.unobserve(e.target);e.target.classList.add("in");if(e.target._count)e.target._count()}}),{threshold:.12,rootMargin:"0px 0px -7% 0px"});
  const add=(els,c)=>els.forEach(e=>{e.classList.add(c);seen.observe(e)});
  const stagger=sel=>all(sel).forEach(p=>[...p.children].forEach((c,i)=>c.style.setProperty("--d",i*.12+"s")));
  stagger("dl");stagger(".branches");stagger(".flow");stagger("footer .wrap");
  const plain=all("main h2").filter(h=>!h.children.length);plain.forEach(split);add(plain,"rw");
  add(all("main h2").filter(h=>h.children.length),"rv");
  add(all("main section:not(.hero):not(.pagehead) :is(h2+p,h2+p~p,.acts,fieldset,.f,.sign,.direct p:not(.acts)),footer .wrap>*").filter(e=>!e.matches(".err,.tm")),"rv");
  add(all("dl>div,.branches li,.flow li"),"rl");
  add(all("figure,section.storage"),"rp");add(all(".grid"),"rg");
  // 2,000 counts up
  all(".storage strong bdi").forEach(b=>{const h=b.closest("h2"),end=parseInt(b.textContent.replace(/\D/g,""));
    h._count=()=>{const t0=performance.now();b.style.cssText=`display:inline-block;min-width:${b.offsetWidth}px`;const f=t=>{const p=Math.min(1,Math.max(0,(t-t0)/1900));b.textContent=Math.round(end*(1-(1-p)**4)).toLocaleString("en-US");if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}});
  // Opening statement lights up word by word as it is scrolled
  const st=all(".statement p:first-child");st.forEach(p=>{p.classList.add("st");split(p)});
  const hero=document.querySelector(".hero");let queued=false;
  const tick=()=>{queued=false;
    if(innerHeight+scrollY>document.documentElement.scrollHeight-4)all(".rv,.rw,.rl,.rp,.rg").forEach(e=>e.classList.add("in"));
    st.forEach(p=>{const r=p.getBoundingClientRect(),n=p.querySelectorAll(".w"),k=(innerHeight*.92-r.top)/(innerHeight*.42);n.forEach((w,i)=>w.style.setProperty("--o",Math.min(1,Math.max(.22,k*(n.length+4)-i)/1).toFixed(2)))});
    if(hero&&scrollY<innerHeight*1.2)hero.style.setProperty("--sy",(scrollY*.12).toFixed(1))};
  const queue=()=>{if(!queued){queued=true;requestAnimationFrame(tick)}};
  addEventListener("scroll",queue,{passive:true});addEventListener("resize",queue);tick();
  if(hero&&matchMedia("(hover:hover)").matches)hero.addEventListener("pointermove",e=>{hero.style.setProperty("--mx",(e.clientX/innerWidth*2-1).toFixed(2));hero.style.setProperty("--my",(e.clientY/innerHeight*2-1).toFixed(2))});
  if(form)form.addEventListener("invalid-fields",e=>e.detail.forEach(i=>{i.classList.remove("shake");void i.offsetWidth;i.classList.add("shake")}));
}
