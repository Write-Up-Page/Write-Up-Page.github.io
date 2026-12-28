const graduates=program=>program.prior+Object.values(program.years).reduce((sum,n)=>sum+n,0);

const awardCount=historyEntries.reduce((sum,[,,prizes])=>sum+(prizes?.length??0),0);
const milestones=[...new Set(historyEntries.map(([year])=>year))];
function eventsFor(year){
  return historyEntries.filter(([when])=>when===year).map(([,event,prizes])=>{
    if(typeof event==="string"){
      const p=education.find(program=>program.name===event);
      const count=p.years[year];
      return t(`${tr(p.title)}(${p.name}) <strong>${count}명 배출</strong>`,
        `${p.name} <strong>${count} graduate${count===1?"":"s"}</strong>`);
    }
    return prizes?`${tr(event)} <strong>${prizes.map(tr).join(t(" · ",", "))}</strong>`:tr(event);
  });
}
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const root=document.documentElement, motion=matchMedia("(prefers-reduced-motion: reduce)");
let en=false, category=0;
try { en=localStorage.getItem("wu-lang")==="en" } catch {}
function save(key,value){try{localStorage.setItem("wu-"+key,value)}catch{}}
const t=(ko,english)=>en?english:ko, tr=pair=>pair[+en];
const icon=(id,rotation=0)=>`<svg class="i" viewBox="0 0 24 24" style="transform-origin:center;rotate:${rotation}deg" aria-hidden="true"><use href="#${id}"/></svg>`;
const brand=()=>`<a class="brand" href="#home" aria-label="${club.name} ${t('홈','home')}"><img src="${club.logo}" width="2614" height="502" alt="${club.name}"></a>`;
function themeButton(){
  const dark=root.dataset.theme==="dark";
  $("#theme").innerHTML=icon(dark?"sun":"moon");
  $("#theme").ariaLabel=dark?t("라이트 모드로 전환","Use light mode"):t("다크 모드로 전환","Use dark mode");
}
function chromeView(){
  root.lang=t("ko","en");
  $("#bar").innerHTML=brand()+`
    <div class="tools">
      <nav id="nav" aria-label="${t('메인 메뉴','Main navigation')}">
        <a href="#home" id="home-link">HOME</a><a href="#members">MEMBERS</a><a href="#blog">BLOG</a>
      </nav>
      <div class="lang">
        <button class="lang-btn" id="lang" aria-label="${t('언어 선택','Choose language')}" aria-expanded="false" aria-controls="languages">${icon("globe")}${t("KR","EN")}${icon("chev")}</button>
        <div id="languages" class="lang-menu" hidden>
          <button data-lang="ko" aria-pressed="${!en}">한국어${!en?icon("check"):""}</button>
          <button data-lang="en" aria-pressed="${en}">English${en?icon("check"):""}</button>
        </div>
      </div>
      <button class="icon" id="theme"></button>
      <button class="icon menu-toggle" id="toggle" aria-expanded="false" aria-label="${t('메뉴','Menu')}" aria-controls="nav">${icon("bars")}</button>
    </div>`;
  themeButton();
  $("#foot").innerHTML=`<div>${brand()}<p>© ${new Date().getFullYear()} ${club.name}</p></div>
    <button class="icon top" aria-label="${t('맨 위로','Back to top')}">${icon("arrow",-90)}</button>`;
}
function scene(){
  const ring=`<ellipse cx="330" cy="300" rx="348" ry="130" transform="rotate(-22 330 300)" stroke="currentColor" stroke-opacity=".54" fill="none"/>`;
  return `<div class="scene" aria-hidden="true"><div class="object">
    <div class="shadow"></div>
    <svg class="orbit" viewBox="0 0 660 600">${ring}
      <circle cx="574" cy="125" r="13" fill="url(#ball)"/>
      <circle cx="100" cy="371" r="7" fill="url(#ball)"/>
    </svg>
    <img class="sculpture" fetchpriority="high" src="${club.artwork}" alt="">
    <svg class="orbit" viewBox="0 0 660 600">
      <g transform="rotate(-22 330 300)">
        <path d="M-18 300a348 130 0 0 0 696 0" fill="none" stroke="#a5bed6" stroke-width="1.3" opacity=".83"/>
        <circle cx="114" cy="402" r="10" fill="url(#ball)"/>
        <circle cx="655" cy="346" r="5" fill="var(--gold)"/>
      </g>
    </svg>
    <svg class="key code" viewBox="0 0 100 100"><use href="#key"/>
      <path d="m35 35-12 11 12 10m30-21 12 11-12 10M55 29 45 62" stroke="url(#glyph)" stroke-width="5.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    </svg>
    <svg class="key lock" viewBox="0 0 100 100"><use href="#key"/>
      <path d="M37 43V32a13 13 0 0 1 26 0v11" fill="none" stroke="url(#glyph)" stroke-width="5.5"/>
      <rect x="28" y="37" width="44" height="33" rx="8" fill="url(#glyph)"/>
      <circle cx="50" cy="51" r="4" fill="white"/><path d="M50 51v9" stroke="white" stroke-width="4" stroke-linecap="round"/>
    </svg></div></div>`;
}
let slide=0, playing=!motion.matches, stopGallery;
function gallery(){
  const bar=large=>`
    <div class="album-bar">
      <div class="caption"><b>2026</b> &nbsp;·&nbsp; <span class="counter"></span> / ${album.length}</div>
      <div class="controls">
        <button class="icon" data-step="-1" aria-label="${t("이전 사진","Previous photo")}">${icon("chev",90)}</button>
        ${large?"":'<button class="icon" data-play></button>'}
        <button class="icon" data-step="1" aria-label="${t("다음 사진","Next photo")}">${icon("chev",-90)}</button>
        ${large?`<button class="icon" data-close aria-label="${t("닫기","Close")}" autofocus>${icon("close")}</button>`:""}
      </div>
    </div>`;
  const label=t("2026년 활동 사진","2026 activity photos");
  return `<div class="album" role="group" aria-label="${label}">
    <button class="frame" aria-haspopup="dialog" aria-label="${t("사진 크게 보기","Enlarge photo")}">
      <img class="backdrop" alt="" hidden><img class="shot" alt="" loading="lazy">
      <span class="expand">${icon("expand")}</span>
    </button>
    ${bar(false)}
    <dialog class="viewer" aria-label="${label}">
      ${bar(true)}
      <img class="shot" alt="">
      <div class="film"></div>
    </dialog>
  </div>`;
}
function initGallery(){
  const box=$(".album");
  if(!box)return;
  const frame=$(".frame"), small=$(".frame .shot"), back=$(".backdrop"), viewer=$(".viewer");
  const full=$(".viewer .shot"), film=$(".film"), play=$("[data-play]");
  let visible=false,timer,swipe;
  function schedule(){
    clearInterval(timer);
    play.innerHTML=icon(playing?"pause":"play");
    play.ariaLabel=playing?t("사진 일시 정지","Pause slideshow"):t("사진 자동 재생","Play slideshow");
    if(visible && playing && !viewer.open && !document.hidden)
      timer=setInterval(()=>show(slide+1),2500);
  }
  function show(index){
    if(index!==slide && !viewer.open && !motion.matches && small.naturalWidth){
      const previous=small.cloneNode();
      previous.alt="";
      small.after(previous);
      previous.animate([{opacity:1},{opacity:0}],{duration:420,fill:"forwards"}).onfinish=()=>previous.remove();
    }
    slide=(index+album.length)%album.length;
    const {src,title,portrait}=album[slide], name=tr(title);
    const n=String(slide+1).padStart(2,"0");
    small.classList.toggle("portrait",portrait);
    back.hidden=!portrait;
    if(portrait)back.src=src;
    small.src=src;
    small.alt=name;
    frame.ariaLabel=t("사진 크게 보기","Enlarge photo")+" · "+name;
    $$(".album .counter").forEach(el=>el.textContent=n);
    if(viewer.open){
      full.src=src;
      full.alt=name;
      film.querySelector("[aria-current]")?.removeAttribute("aria-current");
      const current=film.children[slide];
      current.setAttribute("aria-current","true");
      if(film.contains(document.activeElement))current.focus({preventScroll:true});
      film.scrollTo({left:current.offsetLeft-film.offsetLeft+(current.offsetWidth-film.clientWidth)/2,behavior:behavior()});
    }
  }
  function select(index){
    playing=false;
    show(index);
    schedule();
  }
  box.addEventListener("click",e=>{
    if(e.target===viewer || e.target.closest("[data-close]"))return viewer.close();
    const btn=e.target.closest("button");
    if(!btn)return;
    if(btn===play){playing=!playing;schedule()}
    else if(btn===frame){
      if(!film.children.length)film.innerHTML=album.map(({src,title},i)=>
        `<button data-slide="${i}" aria-label="${i+1} · ${tr(title)}"><img src="${src}" alt=""></button>`).join("");
      viewer.showModal();
      show(slide);
      schedule();
    }else if(btn.dataset.step)select(slide+Number(btn.dataset.step));
    else if(btn.dataset.slide)select(Number(btn.dataset.slide));
  });
  viewer.addEventListener("close",schedule);
  box.addEventListener("keydown",e=>{
    if(e.key==="ArrowLeft"||e.key==="ArrowRight"){
      e.preventDefault();
      select(slide+(e.key==="ArrowLeft"?-1:1));
    }
  });
  for(const img of [frame,full]){
    img.addEventListener("touchstart",e=>{swipe=e.touches.length===1?e.touches[0]:null},{passive:true});
    img.addEventListener("touchend",e=>{
      if(!swipe)return;
      const end=e.changedTouches[0], dx=end.clientX-swipe.clientX, dy=end.clientY-swipe.clientY;
      swipe=null;
      if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.4){
        if(e.cancelable)e.preventDefault();
        select(slide+(dx<0?1:-1));
      }
    },{passive:false});
  }
  show(slide);
  schedule();
  const visibility="IntersectionObserver" in window?new IntersectionObserver(([entry])=>{
    visible=entry.intersectionRatio>=.6;
    schedule();
  },{threshold:.6}):null;
  visibility?.observe(frame);
  if(!visibility){visible=true;schedule()}
  document.addEventListener("visibilitychange",schedule);
  stopGallery=()=>{
    visibility?.disconnect();
    clearInterval(timer);
    document.removeEventListener("visibilitychange",schedule);
    stopGallery=null;
  };
}
function about(){
  const stats=[
    [club.since,t("년",""),t("동아리 창설","Founded")],
    ...education.map(p=>[graduates(p),t("명",""),p.name+t(" 배출"," graduates")]),
    [awardCount,t("건",""),t("수상·입상","Awards & placements")]
  ];
  return `<section id="about" class="secondary section center"><div class="wrap">
    <div class="reveal">
      <div class="label">About us</div>
      <h2>${t("우리의 이름은 Write-Up","We are Write-Up")}</h2>
      <p class="intro">${t(`Write-Up은 정보보안과 해킹을 좋아하는 사람들이<br>
        ${club.since}년에 모여 만든 동아리입니다.<br>
        관심 있는 주제를 함께 연구하고<br>
        다양한 프로젝트와 대회에 참여합니다.`,
        `We founded Write-Up in ${club.since} to bring together people<br>
        who share a passion for cybersecurity and hacking.<br>
        We explore research questions that interest us,<br>
        collaborate on projects and take part in competitions.`)}</p>
      <div class="location">${icon("pin")}${tr(club.location)}</div>
    </div>
    <div class="stats">${stats.map(([n,unit,caption],i)=>`
      <div class="stat reveal" style="--delay:${i*90}ms"><b><span data-number="${n}">${n}</span><small>${unit}</small></b><p>${caption}</p></div>`).join("")}</div>
  </div></section>
  <section class="wrap section story">
    <div class="sticky"><div class="reveal left"><div class="label">History</div><h2>${t("우리가 걸어온 길","Our milestones")}</h2>
      ${gallery()}
    </div></div>
    <div>${milestones.map((year,i)=>`<div class="year ${i===0?'active':''} ${year===null?'other':''}">
      <h3 class="reveal right">${year??t("그 외 수상·활동","Other achievements")}</h3>
      <ul>${eventsFor(year).map((event,j)=>`<li class="reveal" style="--delay:${Math.min(j,4)*65}ms">${event}</li>`).join("")}</ul>
    </div>`).join("")}</div>
  </section>`;
}
function member([name,role=0],index){
  let seed=Array.from(name).reduce((s,c)=>s*31+c.charCodeAt(0),0);
  let shape="";
  for(let y=0;y<5;y++) for(let x=0;x<3;x++){
    seed=(Math.imul(1664525,seed)+1013904223)>>>0;
    if(seed%10<5)shape+=`M${x} ${y}h1v1h-1zM${4-x} ${y}h1v1h-1z`;
  }
  const color=["var(--blue)","#bb9100","#3476ab","#627685","#467d9c","#57779b"][index%6];
  return `<div class="person"><svg aria-hidden="true" viewBox="0 0 5 5" class="ident" style="--pixel:${color}"><path fill="currentColor" d="${shape}"/></svg>
    <div><b>${name}</b><p>${t(["멤버","회장","부회장"],["Member","President","Vice President"])[role]}</p></div></div>`;
}
function cover(key){
  let picture;
  const photo=album.find(p=>p.id===key);
  if(photo)picture=`<img loading="lazy" src="${photo.src}" alt="${tr(photo.title)}">`;
  else {
    const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join("");
    const graphics={
      lines:()=>`<rect width="600" height="360" fill="var(--navy)"/>${repeat(32,i=>`<path d="M-10 ${85+i*9}C180 ${-130+i*18} 300 ${500-i*12} 620 ${60+i*6}" fill="none" stroke="${i===24?'var(--gold)':'#e2f6ff'}" stroke-width="2" opacity="${.4+i/60}"/>`)}`,
      dots:()=>`<rect width="600" height="360" fill="#101c33"/>${repeat(18,y=>repeat(30,x=>`<circle cx="${x*21}" cy="${y*21}" r="${5+4.8*Math.cos(Math.hypot(x-14,y-8)*.72)}" fill="${x===14&&y===8?'var(--gold)':x+y<20?'#91b9da':'#346a9e'}"/>`))}`,
      stack:()=>`<rect width="600" height="360" fill="#dfe9f2"/>${repeat(7,i=>`<path d="M300 ${134-i*18}l178 104-178 104-178-104z" fill="hsl(211,75%,${24+i*7}%)" stroke="white" stroke-width="2"/>`)}`
    };
    picture=`<svg aria-hidden="true" viewBox="0 0 600 360" preserveAspectRatio="xMidYMid slice">${graphics[key]()}</svg>`;
  }
  return `<span class="cover">${picture}</span>`;
}
function meta(p){return `<div class="meta"><b>${tr(categories[p.cat])}</b><span>${p.date}</span><span>${p.by}</span></div>`}
function card(p,preview=false){
  return `<a class="post" href="#post/${p.id}">${cover(p.cover)}${meta(p)}<h3>${tr(p.title)}</h3>${preview?"":`<p>${tr(p.text[0])}</p>`}</a>`;
}
function preview(id){
  const people=id==="members";
  const cards=people?club.members.map(member):posts.map(p=>card(p,true));
  if(people){
    // Wrap two members above the president without reordering the directory.
    const lead=club.members.findIndex(([name])=>name==="amier_ge");
    const start=Math.max(lead,0)-2;
    cards.push(...cards.splice(0,(start+cards.length)%cards.length));
  }
  const items=cards.join("");
  return `<section class="section ${people?'secondary':''}">
    <div class="${people?'member-preview':'blog-preview'}">
    <div class="row wrap reveal ${people?'left':'right'}">
      <div><div class="label">${id}</div><h2>${people?t("함께하는 멤버들","Our members"):t("최근 올라온 글","Recent posts")}</h2></div>
      <div class="controls">
        <button class="icon motion" ${motion.matches?'hidden':''} aria-label="${t('일시 정지','Pause')}" aria-pressed="false">${icon("pause")}</button>
        <a class="more" href="#${id}">${t("전체 보기","View all")}${icon("arrow")}</a>
      </div>
    </div>
    <div class="streams reveal ${motion.matches?'manual':''}">
        <div class="stream"><div class="track" style="--speed:${people?cards.length*3.2:68}s"><div class="batch">${items}</div><div class="batch" aria-hidden="true">${items.replaceAll('<a ','<a tabindex="-1" ')}</div></div></div>
    </div>
    </div>
  </section>`;
}
function home(){
  return `<section class="hero"><div class="wrap">
    <div class="copy">
      <div class="label"><svg class="prompt" viewBox="0 0 24 20" aria-hidden="true"><path d="m3 3 7 7-7 7m10-1h8" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/></svg>Cyber Security Club</div>
      <h1>${club.name}<span class="cursor" aria-hidden="true"></span></h1>
      <p class="lead">${t("함께 보안을 탐구하고,<br>배운 것을 기록하며 성장합니다.","We explore cybersecurity together<br>and grow by sharing what we learn.")}</p>
      <a class="cta" href="#about">${t("동아리 알아보기","Explore the club")}${icon("arrow",90)}</a>
    </div>
    ${scene()}</div>
    <a class="scroll" href="#about" aria-label="${t('개요로 이동','Scroll to overview')}"><span>Scroll down</span>${icon("chev")}</a>
  </section>${about()}${preview("members")}${preview("blog")}`;
}
function members(){
  return `<section class="wrap subpage roster"><div class="label">Members</div><h1>${t("멤버","Our members")}</h1><div class="directory">${club.members.map(member).join("")}</div></section>`;
}
function postList(){return posts.filter(p=>!category||p.cat===category).map(p=>card(p)).join("")}
function blog(){
  return `<section class="wrap subpage"><div class="label">Write-Up Blog</div><h1>${t("블로그","Blog")}</h1>
    <p class="lead">${t("Write-Up의 연구와 활동 소식을 전합니다.","Research, activities and news from Write-Up.")}</p>
    <div class="filters">${categories.map((c,i)=>`<button data-cat="${i}" aria-pressed="${category===i}">${tr(c)}</button>`).join("")}</div>
    <div class="posts" aria-live="polite">${postList()}</div></section>`;
}
function detail(p){
  return `<article class="wrap subpage"><a href="#blog" class="crumb">${icon("arrow",180)}${t("블로그","Blog")}</a>
    ${meta(p)}<h1>${tr(p.title)}</h1>${cover(p.cover)}${p.text.map(pair=>`<p>${tr(pair)}</p>`).join("")}
    <a href="#blog" class="more">${t("목록으로 돌아가기","Back to blog")}${icon("arrow")}</a></article>`;
}
/* Scroll effects */
let observer,memberObserver,years=[],last=-1;
function count(el){
  const end=+el.dataset.number, start=end>1000?end-17:0, base=performance.now();
  function tick(now){
    const k=Math.min(1,Math.max(0,(now-base)/1250));
    el.textContent=Math.round(end-(end-start)*(1-k)**3);
    if(k<1&&el.isConnected)requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
function observe(){
  observer?.disconnect();
  memberObserver?.disconnect();
  const memberStream=$(".member-preview .streams");
  years=$$(".year");last=-1;
  initGallery();
  if(motion.matches||!("IntersectionObserver" in window)){
    memberStream?.classList.add("manual");
    $$(".reveal").forEach(el=>el.classList.add("in"));return;
  }
  // Start with the president when the list comes into view, regardless of time spent above it.
  if(memberStream){
    memberObserver=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(entry.intersectionRatio>=.65)memberStream.classList.add("started");
        else if(!entry.isIntersecting&&!memberStream.classList.contains("stopped"))memberStream.classList.remove("started");
      }
    },{threshold:[0,.65]});
    memberObserver.observe(memberStream);
  }
  observer=new IntersectionObserver(entries=>{
    for(const item of entries)if(item.isIntersecting){
      const el=item.target;
      el.classList.add("in");
      const number=el.querySelector("[data-number]");
      if(number)count(number);
      observer.unobserve(el);
    }
  },{rootMargin:"0px 0px -6% 0px"});
  $$(".reveal").forEach(el=>observer.observe(el));
}
function onScroll(){
  $("header").classList.toggle("scrolled",scrollY>15);
  if(!years.length)return;
  let index=0;
  for(let i=1;i<years.length;i++)if(years[i].getBoundingClientRect().top<innerHeight*.51)index=i;
  if(index!==last){
    last=index;
    years.forEach((e,i)=>{
      e.classList.toggle("active",i===index);
    });
  }
}
addEventListener("scroll",onScroll,{passive:true});
addEventListener("resize",onScroll);
addEventListener("pointermove",e=>{
  const obj=$(".object");
  if(!obj||e.pointerType!=="mouse"||motion.matches||scrollY>innerHeight)return;
  obj.style.setProperty("--rx",(0.5-e.clientY/innerHeight)*9+"deg");
  obj.style.setProperty("--ry",(e.clientX/innerWidth-0.5)*13+"deg");
},{passive:true});
const behavior=()=>motion.matches?"instant":"smooth";
function go(target,smooth=true){
  scrollTo({top:target==="about"?$("#about").getBoundingClientRect().top+scrollY-$("header").offsetHeight:0,behavior:smooth?behavior():"instant"});
}
function navigate(keepPosition=false){
  const id=location.hash.slice(1);
  const post=posts.find(p=>id==="post/"+p.id);
  const page=post?"post":["members","blog"].includes(id)?id:"home";
  const wasHome=!!$(".hero");
  const keepHome=wasHome&&page==="home"&&!keepPosition;
  const y=scrollY;
  if(!keepHome){
    stopGallery?.();
    chromeView();
    $("#main").innerHTML=post?detail(post):({members,blog,home})[page]();
    document.title=post?tr(post.title)+" — Write-Up":"Write-Up — "+({members:t("멤버","Members"),blog:t("블로그","Blog"),home:t("정보보안 동아리","Cyber Security Club")})[page];
    $('nav a[href="#'+(post?'blog':page)+'"]').setAttribute("aria-current","page");
    observe();
  }
  if(keepPosition)scrollTo(0,y);
  else go(id,keepHome);
  onScroll();
}
function menus(open=""){
  $("#languages").hidden=open!=="lang";
  $("#lang").setAttribute("aria-expanded",open==="lang");
  $("#nav").classList.toggle("open",open==="nav");
  $("#toggle").setAttribute("aria-expanded",open==="nav");
  $("#toggle").innerHTML=icon(open==="nav"?"close":"bars");
}
document.addEventListener("click",e=>{
  const el=e.target.closest("button,a");
  if(el?.id==="lang")return menus($("#languages").hidden?"lang":"");
  if(el?.id==="toggle")return menus($("#nav").classList.contains("open")?"":"nav");
  menus();
  if(!el)return;
  if(el.id==="home-link"){
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    if(location.hash!==el.hash)history.pushState(null,"",el.hash);
    location.reload();
    return;
  }
  if(el.id==="theme"){
    root.dataset.theme=root.dataset.theme==="dark"?"light":"dark";
    save("theme",root.dataset.theme);themeButton();
  }else if(el.dataset.lang){
    en=el.dataset.lang==="en";save("lang",el.dataset.lang);
    navigate(true);$("#lang").focus({preventScroll:true});
  }else if(el.dataset.cat!==undefined){
    category=+el.dataset.cat;
    $$(".filters button").forEach(b=>b.setAttribute("aria-pressed",el===b));
    $(".posts").innerHTML=postList();
    if(!motion.matches)$(".posts").animate([{opacity:0,transform:"translateY(10px)"},{opacity:1,transform:"none"}],{duration:350,easing:"ease-out"});
  }else if(el.classList.contains("motion")){
    const streams=el.closest("section").querySelector(".streams");
    const stopped=streams.classList.toggle("stopped");
    el.setAttribute("aria-pressed",stopped);
    el.ariaLabel=stopped?t("재생","Play"):t("일시 정지","Pause");
    el.innerHTML=icon(stopped?"play":"pause");
  }else if(el.classList.contains("top"))go("home");
  else if(el.hash==="#about"&&$(".hero")&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
    e.preventDefault();
    if(location.hash!==el.hash)history.pushState(null,"",el.hash);
    go("about");
  }
  else if(el.hash&&el.hash===location.hash){e.preventDefault();go(el.hash.slice(1))}
});
document.addEventListener("keydown",e=>{
  if(e.key==="Escape"){
    if(!$("#languages").hidden)$("#lang").focus();
    else if($("#nav").classList.contains("open"))$("#toggle").focus();
    menus();
  }
});
history.scrollRestoration="manual";
addEventListener("hashchange",()=>navigate());
motion.addEventListener("change",()=>{playing=!motion.matches;navigate(true)});
navigate();
