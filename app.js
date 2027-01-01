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
document.body.insertAdjacentHTML("afterbegin",`<svg width="0" height="0" style="position:absolute" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
<defs>
  <!-- Preserve the gold and lift the lettering and blue inlay for dark backgrounds. -->
  <filter id="wordmark-night" color-interpolation-filters="sRGB">
    <feColorMatrix type="matrix" values="-.2923 0 -2.1234 0 1.1758
                                        -.4463 0 -1.2815 0 1.1276
                                       -1.3331 0  -.7435 0 1.2128
                                             0 0       0 1 0"/>
  </filter>
  <path id="globe" d="M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20"/>
  <path id="moon" d="M20.7 14.2A9.1 9.1 0 0 1 9.8 3.3a9.1 9.1 0 1 0 10.9 10.9Z"/>
  <path id="sun" d="M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.6 1.6m12.8 12.8L20 20M4 20l1.6-1.6M18.4 5.6 20 4"/>
  <path id="arrow" d="M4 12h16m-7-7 7 7-7 7"/>
  <path id="chev" d="m5 9 7 7 7-7"/>
  <path id="pin" d="M20 10q0 5-8 12Q4 15 4 10a8 8 0 0 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0"/>
  <path id="check" d="m4 12 5 5 11-11"/>
  <path id="bars" d="M3 7h18M3 16h18"/>
  <path id="close" d="m5 5 14 14M5 19 19 5"/>
  <path id="pause" d="M8 5v14M16 5v14" stroke-width="3"/>
  <path id="play" d="M6 4v16l13-8Z" fill="currentColor"/>
  <linearGradient id="edge" x2=".2" y2="1">
    <stop stop-color="#fff"/><stop offset=".62" stop-color="#d6e3ef"/><stop offset=".85" stop-color="#9db6ce"/><stop offset="1" stop-color="#e6f0fa"/>
  </linearGradient>
  <linearGradient id="face" x2=".75" y2="1">
    <stop stop-color="#fff"/><stop offset=".48" stop-color="#fbfbfa"/><stop offset="1" stop-color="#dae6f4"/>
  </linearGradient>
  <linearGradient id="glyph" x2="0" y2="1"><stop stop-color="#3973aa"/><stop offset="1" stop-color="#003670"/></linearGradient>
  <g id="key">
    <rect x="6" y="7" width="88" height="87" rx="24" fill="url(#edge)" stroke="#8aa8c8" stroke-opacity=".55"/>
    <rect x="6" y="4" width="88" height="83" rx="23" fill="url(#face)" stroke="#c4d4e2"/>
    <rect x="7.2" y="5" width="85.5" height="80.4" rx="22" fill="none" stroke="white" stroke-width="1.9"/>
  </g>
  <radialGradient id="ball" cx=".3" cy=".2" r=".88"><stop stop-color="#d4ebff"/><stop offset=".42" stop-color="#5384b5"/><stop offset="1" stop-color="#003670"/></radialGradient>
</defs>
</svg>`);
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const root=document.documentElement, motion=matchMedia("(prefers-reduced-motion: reduce)");
let en=false;
try { en=localStorage.getItem("wu-lang")==="en" } catch {}
function save(key,value){try{localStorage.setItem("wu-"+key,value)}catch{}}
const t=(ko,english)=>en?english:ko, tr=pair=>pair[+en];
// Public URLs point to real Pages directories. The offline copy stays in one file.
const standalone=!document.currentScript.src;
const siteRoot=new URL(".",document.currentScript.src||location.href);
const offline=standalone||location.protocol==="file:";
const asset=src=>new URL(src,siteRoot).href;
function pageHref(route=""){
  if(!offline)return route?"/"+route+"/":"/";
  const file=standalone?location.pathname:new URL("index.html",siteRoot).pathname;
  return file+(route?"?page="+encodeURIComponent(route):"");
}
function currentRoute(){
  if(offline)return new URLSearchParams(location.search).get("page")||root.dataset.route||"";
  return location.pathname.replace(/index\.html$/,"").replace(/^\/|\/$/g,"");
}
const icon=(id,rotation=0)=>`<svg class="i" viewBox="0 0 24 24" style="transform-origin:center;rotate:${rotation}deg" aria-hidden="true"><use href="#${id}"/></svg>`;
const brand=()=>`<a class="brand" href="${pageHref()}" aria-label="${club.name} ${t('홈','home')}"><img src="${asset(club.logo)}" width="2614" height="502" alt="${club.name}"></a>`;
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
        <a href="${pageHref()}" id="home-link">HOME</a><a href="${pageHref("members")}">MEMBERS</a><a href="${pageHref("blog")}">BLOG</a>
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
  $("#foot").innerHTML=`<div>${brand()}<p>© ${club.name}. All rights reserved.</p></div>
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
    <img class="sculpture" fetchpriority="high" src="${asset(club.artwork)}" alt="">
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
let slide=0, stopGallery;
function gallery(){
  return `<div class="album" role="group" aria-label="${t("2026년 활동 사진","2026 activity photos")}">
    <div class="frame"></div>
    <div class="album-bar">
      <div class="caption"><b>2026</b> &nbsp;·&nbsp; <span class="counter"></span> / ${album.length}</div>
      <div class="controls">
        <button class="icon" data-step="-1" aria-label="${t("이전 사진","Previous photo")}">${icon("chev",90)}</button>
        <button class="icon" data-step="1" aria-label="${t("다음 사진","Next photo")}">${icon("chev",-90)}</button>
      </div>
    </div>
  </div>`;
}
function initGallery(){
  const box=$(".album");
  if(!box)return;
  const frame=box.querySelector(".frame"), counter=box.querySelector(".counter");
  let visible=false,timer,swipe,upcoming;
  let target=slide,request=0,loading=false;

  // Decode a complete layer offscreen. Never change the fit of a visible photo.
  async function prepare(index){
    const {src,title,portrait}=album[index];
    const layer=document.createElement("div");
    layer.className="slide";
    function addImage(className,alt){
      const img=new Image();
      img.className=className;
      img.alt=alt;
      img.src=asset(src);
      layer.append(img);
      return img.decode();
    }
    try {
      const ready=[];
      if(portrait)ready.push(addImage("backdrop",""));
      ready.push(addImage(portrait?"shot portrait":"shot",tr(title)));
      await Promise.all(ready);
      return layer;
    }catch{
      // A failed download should leave the last good photo on screen.
      return null;
    }
  }
  function schedule(){
    clearTimeout(timer);
    if(loading || !visible || motion.matches || document.hidden)return;
    const next=(target+1)%album.length;
    if(upcoming?.index!==next)upcoming={index:next,ready:prepare(next)};
    timer=setTimeout(()=>show(next),2500);
  }
  async function show(index){
    clearTimeout(timer);
    const id=++request;
    target=(index+album.length)%album.length;
    loading=true;
    const layer=await (upcoming?.index===target?upcoming.ready:prepare(target));
    if(id!==request)return;
    loading=false;
    upcoming=null;
    if(layer){
      const previous=frame.lastElementChild;
      previous?.setAttribute("aria-hidden","true");
      frame.append(layer);
      slide=target;
      counter.textContent=String(slide+1).padStart(2,"0");
      if(previous && !motion.matches){
        // The outgoing picture stays opaque until the new one covers it.
        const fade=layer.animate([{opacity:0},{opacity:1}],{duration:720,easing:"ease-in-out"});
        fade.onfinish=()=>previous.remove();
      }else previous?.remove();
    }
    schedule();
  }
  for(const button of box.querySelectorAll("[data-step]")){
    button.addEventListener("click",()=>show(target+Number(button.dataset.step)));
  }
  box.addEventListener("keydown",e=>{
    if(e.key==="ArrowLeft"||e.key==="ArrowRight"){
      e.preventDefault();
      show(target+(e.key==="ArrowLeft"?-1:1));
    }
  });
  frame.addEventListener("touchstart",e=>{swipe=e.touches.length===1?e.touches[0]:null},{passive:true});
  frame.addEventListener("touchend",e=>{
    if(!swipe)return;
    const end=e.changedTouches[0], dx=end.clientX-swipe.clientX, dy=end.clientY-swipe.clientY;
    swipe=null;
    if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.4){
      if(e.cancelable)e.preventDefault();
      show(target+(dx<0?1:-1));
    }
  },{passive:false});
  show(slide);
  const visibility="IntersectionObserver" in window?new IntersectionObserver(([entry])=>{
    visible=entry.intersectionRatio>=.6;
    schedule();
  },{threshold:.6}):null;
  visibility?.observe(frame);
  if(!visibility){visible=true;schedule()}
  document.addEventListener("visibilitychange",schedule);
  stopGallery=()=>{
    ++request;
    visible=false;
    visibility?.disconnect();
    clearTimeout(timer);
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
      <h2>Write-Up</h2>
      <p class="intro">${t(`Write-Up은 수원대학교의 정보보안과 해킹을 좋아하는 사람들이 ${club.since}년에 모여 만든 동아리입니다.<br>
        관심 있는 주제를 함께 연구하고 다양한 프로젝트와 대회에 참여합니다.`,
        `Write-Up was founded at the University of Suwon in ${club.since}<br>
        by people who share a passion for cybersecurity and hacking.<br>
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
  return `<div class="person" data-role="${role===1?1:role===2?2:0}"><svg aria-hidden="true" viewBox="0 0 5 5" class="ident" style="--pixel:${color}"><path fill="currentColor" d="${shape}"/></svg>
    <div><b>${postText(name)}</b><p>${t(["멤버","회장","부회장"],["Member","President","Vice President"])[role]}</p></div></div>`;
}
function memberTrack(){
  const cards=club.members.map(member);
  if(!cards.length)return "";
  // Place two members above the president so the first view stays centered.
  const lead=club.members.findIndex(([,role])=>role===1);
  const start=Math.max(lead,0)-2;
  cards.push(...cards.splice(0,(start+cards.length)%cards.length));
  const items=cards.join("");
  return `<div class="track" style="--speed:${cards.length*2.5}s"><div class="batch">${items}</div><div class="batch" aria-hidden="true">${items}</div></div>`;
}
function memberPreview(){
  return `<section class="section secondary">
    <div class="member-preview">
    <div class="row wrap reveal left">
      <div><div class="label">Members</div><h2>${t("함께하는 멤버들","Our members")}</h2></div>
      <div class="controls">
        <button class="icon motion" ${motion.matches?'hidden':''} aria-label="${t('일시 정지','Pause')}" aria-pressed="false">${icon("pause")}</button>
        <a class="more" href="${pageHref("members")}">${t("전체 보기","View all")}${icon("arrow")}</a>
      </div>
    </div>
    <div class="streams reveal ${motion.matches?'manual':''}">
        <div class="stream">${memberTrack()}</div>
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
      <button class="cta" data-about>${t("동아리 알아보기","Explore the club")}${icon("arrow",90)}</button>
    </div>
    ${scene()}</div>
    <button class="scroll" data-about aria-label="${t('개요로 이동','Scroll to overview')}"><span>Scroll down</span>${icon("chev")}</button>
  </section>${about()}${memberPreview()}${blogPreview()}`;
}
function members(){
  return `<section class="wrap subpage roster"><div class="label">Members</div><h1>${t("멤버","Our members")}</h1><div class="directory">${club.members.map(member).join("")}</div></section>`;
}
const posts=[];
let categories=[],feedLoaded=false;
let filterId=new URLSearchParams(location.search).get("category")||"";
const published = document.querySelector("#published");
const publishedEn = document.querySelector("#published-en");
const postText = text => text.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
function fromFeed(record){
  if(!/^(?:welcome|[0-9a-f]{32})$/.test(record.id)||!/^\d{4}-\d\d-\d\d$/.test(record.date)) throw Error("Invalid post");
  const pair=(value,enValue)=>[postText(value),postText(enValue||value)];
  const category=categories.find(c=>c.id===record.kind);
  const cover=/^[a-f0-9]{32}\.webp$/.test(record.cover)&&record.images?.includes(record.cover)
    ? "blog/"+record.id+"/"+record.cover : null;
  return {id:record.id,date:record.date,author:postText(record.author),kind:record.kind,cover,
    category:pair(category?.name||record.categoryName||(record.kind==="notice"?"공지":"미분류"),category?.en||record.categoryEn||(record.kind==="notice"?"Notice":"")),
    title:pair(record.title,record.titleEn),paragraphs:[pair(record.summary,record.summaryEn)],rawTitle:[record.title,record.titleEn||record.title]};
}
if(published) {
  posts.unshift(fromFeed(JSON.parse(published.dataset.post)));
  try{root.dataset.theme=localStorage.getItem("wu-theme")||"light"}catch{}
}
function postMeta(post){
  const label=post.pinned?`<b class="pinned"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="M14 3l7 7m-1-1-5 5v4l-2 2-9-9 2-2h4l5-5M9 15l-6 6"/></svg>${t("공지 · 상단 고정","Pinned notice")}</b>`:`<b>${tr(post.category)}</b>`;
  return `<div class="post-meta">${label}<time datetime="${post.date}">${post.date.replaceAll("-",".")}</time><span>${post.author}</span></div>`;
}
function postCard(post,level,copy=false){
  return `<a class="post-card" href="${pageHref("blog/"+post.id)}"${copy?' tabindex="-1"':''}>
    <div class="post-cover${post.cover?' has-photo':''}"><img src="${asset(post.cover||club.artwork)}" loading="lazy" alt=""></div>
    <div>${postMeta(post)}
      <h${level}>${tr(post.title)}</h${level}>
      <p>${tr(post.paragraphs[0])}</p>
      <span class="more">${t("글 읽기","Read post")}${icon("arrow")}</span>
    </div>
  </a>`;
}
function latestPosts(){
  const latest=posts.slice(0,4);
  if(!latest.length)return feedLoaded?`<p class="empty-category">${t("아직 올라온 글이 없어요.","No posts yet.")}</p>`:"";
  const batch=copy=>`<div class="batch"${copy?' aria-hidden="true"':''}>${latest.map(post=>postCard(post,3,copy)).join("")}</div>`;
  return `<div class="track" style="--speed:${latest.length*11}s">${batch(false)}${latest.length>1&&!motion.matches?batch(true):""}</div>`;
}
function blogPreview(){
  return `<section class="wrap section blog-preview">
    <div class="row reveal left">
      <div><div class="label">Blog</div><h2>${t("최근 올라온 글","Latest posts")}</h2></div>
      <div class="controls">
        <button class="icon motion" ${motion.matches?'hidden':''} aria-label="${t("최근 글 일시 정지","Pause latest posts")}" aria-pressed="false">${icon("pause")}</button>
        <a class="more" href="${pageHref("blog")}">${t("전체 보기","View all")}${icon("arrow")}</a>
      </div>
    </div>
    <div class="streams reveal ${motion.matches?'manual':''}">
      <div class="stream" data-feed>${latestPosts()}</div>
    </div>
  </section>`;
}
function categoryFilters(){
  if(!feedLoaded)return "";
  return [{id:"",name:"전체",en:"All"},...categories].map(c=>
    `<button type="button" data-filter="${postText(c.id)}" aria-pressed="${filterId===c.id}">${postText(t(c.name,c.en||c.name))}</button>`
  ).join("");
}
function filteredPosts(){
  const selected=posts.filter(p=>!filterId||p.kind===filterId);
  if(feedLoaded&&!selected.length)return `<p class="empty-category">${t("아직 이곳에 올라온 글이 없어요.","No posts here yet.")}</p>`;
  return selected.map(post=>postCard(post,2)).join("");
}
function blog(){
  return `<section class="wrap subpage blog">
    <div class="label">Write-Up Blog</div><div class="row"><h1>${t("블로그","Blog")}</h1>
    ${offline?"":`<a class="more" href="/write/">${t("글쓰기","Write")}${icon("arrow")}</a>`}</div>
    <div class="filters" role="group" aria-label="${t("카테고리","Categories")}">${categoryFilters()}</div>
    <div class="post-list" data-feed aria-live="polite">${filteredPosts()}</div>
  </section>`;
}
function article(post){
  return `<article class="wrap subpage article">
    <a class="more crumb" href="${pageHref("blog")}">${icon("arrow",180)}${t("블로그","Blog")}</a>
    <h1>${tr(post.title)}</h1>${postMeta(post)}
    <div class="post-body">${published?(en&&publishedEn?publishedEn:published).innerHTML:post.paragraphs.map(pair=>`<p>${tr(pair)}</p>`).join("")}</div>
  </article>`;
}
function articleContents(){
  const body=$(".post-body");
  let sections=$$(".post-body :is(h2,h3,h4,h5,h6)").filter(el=>el.textContent.trim());
  // Earlier newsletters used standalone bold paragraphs as section titles.
  if(!sections.length){
    sections=$$(".post-body > p").filter(p=>{
      const text=p.textContent.trim();
      return text && text.length<=100 && p.querySelector("strong")?.textContent.trim()===text;
    });
  }
  if(!sections.length)return;
  const label=t("목차","Contents");
  const aside=document.createElement("aside");
  aside.className="contents";
  aside.setAttribute("aria-label",label);
  aside.innerHTML=`<strong>${label}</strong>
    <button class="contents-toggle" aria-controls="sections" aria-expanded="false">${label}${icon("chev")}</button>
    <div id="sections"></div>`;
  body.before(aside);
  body.closest("article").classList.add("has-contents");
  const toggle=$(".contents-toggle"),list=$("#sections");
  toggle.onclick=()=>toggle.setAttribute("aria-expanded",String(toggle.getAttribute("aria-expanded")!=="true"));
  const level=el=>Number(el.tagName[1])||2;
  const base=Math.min(...sections.map(level));
  let current=-1,requested=-1;
  const buttons=sections.map((section,index)=>{
    section.classList.add("section-target");
    section.tabIndex=-1;
    const button=document.createElement("button");
    button.textContent=section.textContent.trim();
    button.style.setProperty("--depth",level(section)-base);
    button.onclick=()=>{
      toggle.setAttribute("aria-expanded","false");
      for(let el=section.closest("details");el;el=el.parentElement.closest("details"))el.open=true;
      requested=index;
      section.focus({preventScroll:true});
      section.scrollIntoView({behavior:behavior(),block:"start"});
      update();
    };
    list.append(button);
    return button;
  });
  // Ease toward one moving destination, without queuing scroll animations.
  let frame=0,destination=0;
  function stopFollowing(){
    cancelAnimationFrame(frame);
    frame=0;
  }
  function follow(){
    frame=0;
    if(!list.isConnected || !list.clientHeight)return;
    const delta=destination-list.scrollTop;
    if(motion.matches || Math.abs(delta)<3){
      list.scrollTop=destination;
      return;
    }
    list.scrollTop+=delta*.2;
    frame=requestAnimationFrame(follow);
  }
  for(const event of ["wheel","pointerdown","touchstart","focusin"])
    list.addEventListener(event,stopFollowing,{passive:true});
  function update(){
    const line=$("header").offsetHeight+40;
    let index=0,top=line,next=-1,nextTop;
    for(let i=0;i<sections.length;i++){
      const rect=sections[i].getBoundingClientRect();
      if(!rect.height)continue;
      if(rect.top>line){
        next=i;
        nextTop=rect.top;
        break;
      }
      index=i;
      top=rect.top;
    }
    // Near the end there may not be enough space to align a clicked title at the top.
    const atEnd=scrollY+innerHeight>=root.scrollHeight-2;
    if(atEnd){
      index=requested>=0 && sections[requested].getBoundingClientRect().top>=line-20?requested:sections.length-1;
    }else if(requested>=0 && sections[requested].getBoundingClientRect().top<=line){
      requested=-1;
    }
    if(index!==current){
      buttons[current]?.removeAttribute("aria-current");
      current=index;
      buttons[index].setAttribute("aria-current","location");
    }
    // Let the reader scroll the mobile menu and navigate by keyboard freely.
    if(toggle.offsetWidth || list.contains(document.activeElement) || list.scrollHeight<=list.clientHeight){
      stopFollowing();
      return;
    }
    // Interpolate between titles as the reader moves through each section.
    const center=button=>button.offsetTop+button.offsetHeight/2;
    let position=center(buttons[index]);
    if(!atEnd && next>index){
      const progress=(line-top)/(nextTop-top);
      position+=progress*(center(buttons[next])-position);
    }
    destination=Math.max(0,Math.min(list.scrollHeight-list.clientHeight,position-list.clientHeight/2));
    if(!frame && Math.abs(list.scrollTop-destination)>.5)frame=requestAnimationFrame(follow);
  }
  return update;
}
/* Scroll effects */
let updateContents;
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
  updateContents?.();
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
  const id=currentRoute();
  const post=posts.find(item=>id==="blog/"+item.id);
  const page=id==="members"?"members":(id==="blog"||post)?"blog":"home";
  const y=scrollY;
  stopGallery?.();
  chromeView();
  $("#main").innerHTML=post?article(post):({home,members,blog})[page]();
  updateContents=post?articleContents():null;
  const titles={members:t("멤버","Members"),blog:t("블로그","Blog"),home:t("정보보안 동아리","Cyber Security Club")};
  document.title=post?tr(post.rawTitle||post.title)+" — Write-Up":"Write-Up — "+titles[page];
  const active=pageHref(page==="home"?"":page);
  $$("nav a").find(link=>link.getAttribute("href")===active)?.setAttribute("aria-current","page");
  observe();
  if(keepPosition)scrollTo(0,y);
  else go("home",false);
  onScroll();
}
// Keep previously shared links usable without leaving fragments in the address bar.
function openPage(){
  const hash=location.hash.slice(1);
  const legacy={home:"",about:"",member:"members",members:"members",blog:"blog"};
  const oldPost=/^post\/(welcome|[0-9a-f]{32})$/.test(hash)?{id:hash.slice(5)}:null;
  if(oldPost||Object.hasOwn(legacy,hash)){
    const route=oldPost?"blog/"+oldPost.id:legacy[hash];
    if(route!==currentRoute()){
      location.replace(pageHref(route));
      return;
    }
    history.replaceState(null,"",location.pathname+location.search);
  }
  navigate();
  if(hash==="about")go("about",false);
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
  if(el.hasAttribute("data-filter")){
    filterId=el.dataset.filter;
    $$(".filters button").forEach(b=>b.setAttribute("aria-pressed",String(b===el)));
    $("[data-feed]").innerHTML=filteredPosts();
    const url=new URL(location.href);
    if(filterId)url.searchParams.set("category",filterId);else url.searchParams.delete("category");
    history.replaceState(null,"",url);
    return;
  }
  if(el.id==="home-link" && el.href===location.href){
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    location.reload();
    return;
  }
  if(el.id==="theme"){
    root.dataset.theme=root.dataset.theme==="dark"?"light":"dark";
    save("theme",root.dataset.theme);themeButton();
  }else if(el.dataset.lang){
    en=el.dataset.lang==="en";save("lang",el.dataset.lang);
    navigate(true);$("#lang").focus({preventScroll:true});
  }else if(el.classList.contains("motion")){
    const streams=el.closest("section").querySelector(".streams");
    const stopped=streams.classList.toggle("stopped");
    el.setAttribute("aria-pressed",stopped);
    el.ariaLabel=stopped?t("재생","Play"):t("일시 정지","Pause");
    el.innerHTML=icon(stopped?"play":"pause");
  }else if(el.classList.contains("top"))go("home");
  else if(el.hasAttribute("data-about"))go("about");
});
document.addEventListener("keydown",e=>{
  if(e.key==="Escape"){
    if(!$("#languages").hidden)$("#lang").focus();
    else if($("#nav").classList.contains("open"))$("#toggle").focus();
    menus();
  }
});
history.scrollRestoration="manual";
addEventListener("hashchange",openPage);
motion.addEventListener("change",()=>navigate(true));
openPage();
async function readPublicData(path) {
  const response=await fetch(asset(path),{cache:"no-cache"});
  if(!response.ok)throw Error('Content unavailable');
  return response.json();
}
if(!offline && $(".member-preview .stream, .directory")){
  readPublicData("members/roster.json").then(rows=>{
    club.members=rows;
    const directory=$(".directory");
    if(directory) directory.innerHTML=rows.map(member).join("");
    const stream=$(".member-preview .stream");
    if(stream) stream.innerHTML=memberTrack();
  }).catch(()=>{ $(".member-preview .stream, .directory").textContent=t("멤버를 불러오지 못했습니다.","Could not load members."); });
}
if(!offline && $("[data-feed]")) {
  Promise.all([readPublicData("blog/posts.json"),readPublicData("blog/categories.json").catch(()=>[])]).then(([feed,groups])=>{
    categories=groups;
    if(!categories.some(c=>c.id===filterId))filterId="";
    posts.unshift(...feed.sort((a,b)=>(b.createdAt||b.date).localeCompare(a.createdAt||a.date)).map(fromFeed));
    feedLoaded=true;
    const homePage=currentRoute()==="";
    if(!homePage)$(".filters").innerHTML=categoryFilters();
    $("[data-feed]").innerHTML=homePage?latestPosts():filteredPosts();
  }).catch(()=>{ $("[data-feed]").textContent=t("게시글을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.","Could not load posts. Please try again later."); });
}
