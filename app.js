(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// smooth scrolling
const lenis=window.Lenis&&!calm?new Lenis({lerp:.11}):null;
const menu=$('#menu');$('#mb').onclick=()=>menu.classList.toggle('open');
$$('a[href^="#"]').forEach(a=>a.onclick=e=>{e.preventDefault();menu.classList.remove('open');const t=$(a.getAttribute('href'));lenis?lenis.scrollTo(t,{offset:-64}):t.scrollIntoView()});
// loader
let n=0;const ld=setInterval(()=>{n+=4;$('#load b').textContent=Math.min(n,100);if(n>=100){clearInterval(ld);$('#load').classList.add('gone')}},30);
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('on')),{threshold:.08});$$('.in').forEach(e=>io.observe(e));
// topographic lines that bend around the pointer
const tc=$('#topo'),g=tc.getContext('2d');let mx=-999,my=-999;addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY});
const topo=t=>{const w=tc.clientWidth,h=tc.clientHeight;if(tc.width!==w||tc.height!==h){tc.width=w;tc.height=h}g.clearRect(0,0,w,h);g.strokeStyle='#1d211826';
 for(let y=0;y<h+40;y+=34){g.beginPath();for(let x=0;x<=w+16;x+=16){const d=Math.hypot(x-mx,y-my),v=y+Math.sin(x*.008+y*.02+t/1400)*22+Math.sin(x*.021-t/1900)*9-Math.exp(-d*d/16000)*55;x?g.lineTo(x,v):g.moveTo(x,v)}g.stroke()}};
// every [data-p] section gets its scroll progress as --p
const P=$$('[data-p]');
function frame(t){lenis?.raf(t);const H=innerHeight;
 P.forEach(s=>{const r=s.getBoundingClientRect();if(r.bottom<-50||r.top>H+50)return;
  const tall=r.height>H*1.6;let p=tall?-r.top/(r.height-H):(H-r.top)/(H+r.height);if(s.classList.contains('say'))p=(H*.75-r.top)/H;p=Math.max(0,Math.min(1,p));s.style.setProperty('--p',p.toFixed(4));
  if(s.id==='top'){topo(t)}
 });requestAnimationFrame(frame)}
requestAnimationFrame(frame);
const R={about:'Anirudh Krishna S\nBackend and full-stack developer. ECE, Sathyabama.\nSuper Dream batch student representative.',
experience:'IT Intern (Java Full-Stack), Altius Telecom Infrastructure (May-Jun 2025)\n- Zenith Prove: online exam system\n- Contact Flow: contact manager',
projects:'LogisticsAI Hub: supply chain platform\nTrafficPulse: civic and traffic platform (frontend)\nMetroConnect: transit command center\nZenith Prove: online exams\nContact Flow: contact manager',
hackathons:'1. VIT Chennai: Hack The Horizon (2024)\n2. Innoverse 26: MetroConnect\n3. Sathyabama: Industry Innovation, top 5 of 55, ₹10,000\n4. VIT Vellore: VinHack',
skills:'Java, Go, JavaScript, SQL, C, Python\nSpring Boot, Spring Security, JPA, Hibernate, MySQL\nAngular, RxJS, HTML5, CSS3\nGit, Postman',
education:'B.E. ECE, Sathyabama (2024-2028)',contact:'anirudhkrishna006@gmail.com\nlinkedin.com/in/anirudhkrishna006\ngithub.com/Anirudhkrishna0612'};
const run=x=>{x=x.trim().toLowerCase();if(!x)return;const o=$('#out');if(x==='clear'){o.textContent='';return}o.textContent+=(o.textContent?'\n\n':'')+`$ ${x}\n${Object.hasOwn(R,x)?R[x]:'Unknown command. Tap one of the buttons.'}`;o.scrollTop=o.scrollHeight};
$$('[data-c]').forEach(b=>b.onclick=()=>run(b.dataset.c));$('#in').onkeydown=e=>{if(e.key==='Enter'){run(e.target.value);e.target.value=''}};run('about');
const get=async u=>{const a=new AbortController();setTimeout(()=>a.abort(),20000);const r=await fetch(u,{signal:a.signal});if(!r.ok)throw 0;return r.json()};
async function load(){try{const d=await get('/api/leetcode');if(d.total!=null)return d}catch{}
 const B='https://alfa-leetcode-api.onrender.com/',U='anirudhkrishna0';
 const[s,k,cal,lg]=await Promise.all([get(B+U+'/solved'),get(B+'skillStats/'+U).catch(()=>null),get(B+U+'/calendar').catch(()=>null),get(B+'languageStats?username='+U).catch(()=>null)]);
 if(s.solvedProblem==null)throw 0;
 return{total:s.solvedProblem,easy:s.easySolved,medium:s.mediumSolved,hard:s.hardSolved,tags:k?.data?.matchedUser?.tagProblemCounts||k?.matchedUser?.tagProblemCounts||k?.tagProblemCounts||k,calendar:cal,langs:lg?.data?.matchedUser?.languageProblemCount||lg?.matchedUser?.languageProblemCount||lg?.languageProblemCount||(Array.isArray(lg)?lg:undefined)}}
function show(d){const tg=d.tags||{},TL=['fundamental','intermediate','advanced'],has=TL.some(l=>(tg[l]||[]).length),db=TL.flatMap(l=>tg[l]||[]).filter(x=>x.tagName==='Database').reduce((a,x)=>a+x.problemsSolved,0);$$('[data-lang]').forEach(b=>{const v=has?(b.dataset.lang==='SQL'?db:Math.max(0,d.total-db)):0;b.textContent=v>0?v:''});$$('[data-lc]').forEach(e=>e.textContent=d.total);$('#easy').textContent=d.easy;$('#med').textContent=d.medium;$('#hard').textContent=d.hard;
 const t=d.total||1,a=d.easy/t*100,b=a+d.medium/t*100;[['a',a],['b',b],['c',100]].forEach(([k,v])=>$('#ring').style.setProperty('--'+k,v+'%'));
 const all=['fundamental','intermediate','advanced'].flatMap(l=>(d.tags?.[l]||[]).map(x=>({...x,l}))).sort((x,y)=>y.problemsSolved-x.problemsSolved),max=all[0]?.problemsSolved||1;
 $('#topics').textContent=all.length?'':'Topic data is unavailable right now.';
 ['fundamental','intermediate','advanced'].forEach(l=>{const list=all.filter(x=>x.l===l);if(!list.length)return;const col=document.createElement('div'),h=document.createElement('h3');h.textContent=l;col.append(h);
  list.forEach(x=>{const c=document.createElement('span'),n=document.createElement('b');c.textContent=x.tagName;n.textContent=x.problemsSolved;c.append(n);col.append(c)});$('#topics').append(col)});
 const c=d.calendar;if(!c)return;let m=c.submissionCalendar||{};if(typeof m==='string')m=JSON.parse(m);
 $('#days').textContent=c.totalActiveDays??'–';
 const by={};for(const k in m)by[Math.floor(k/86400)]=m[k];const now=Math.floor(Date.now()/864e5);$('#heat').textContent='';
 for(let x=now-181-((now-181+4)%7);x<=now;x++){const i=document.createElement('i'),n=by[x]||0;if(n)i.style.background='var(--sea)',i.style.opacity=Math.min(1,.4+n*.15);i.title=new Date(x*864e5).toDateString()+': '+n;$('#heat').append(i)}}
const SNAP={"total": 138, "easy": 83, "medium": 53, "hard": 2, "tags": {"fundamental": [{"tagName": "Array", "problemsSolved": 68}, {"tagName": "Two Pointers", "problemsSolved": 21}, {"tagName": "String", "problemsSolved": 19}, {"tagName": "Sorting", "problemsSolved": 17}, {"tagName": "Matrix", "problemsSolved": 14}, {"tagName": "Simulation", "problemsSolved": 11}, {"tagName": "Stack", "problemsSolved": 11}, {"tagName": "Linked List", "problemsSolved": 10}, {"tagName": "Queue", "problemsSolved": 7}, {"tagName": "Enumeration", "problemsSolved": 2}], "intermediate": [{"tagName": "Math", "problemsSolved": 27}, {"tagName": "Hash Table", "problemsSolved": 23}, {"tagName": "Greedy", "problemsSolved": 14}, {"tagName": "Depth-First Search", "problemsSolved": 13}, {"tagName": "Binary Search", "problemsSolved": 12}, {"tagName": "Breadth-First Search", "problemsSolved": 9}, {"tagName": "Graph Theory", "problemsSolved": 8}, {"tagName": "Database", "problemsSolved": 8}, {"tagName": "Tree", "problemsSolved": 7}, {"tagName": "Binary Tree", "problemsSolved": 7}, {"tagName": "Sliding Window", "problemsSolved": 5}, {"tagName": "Recursion", "problemsSolved": 4}, {"tagName": "Bit Manipulation", "problemsSolved": 4}, {"tagName": "Design", "problemsSolved": 4}, {"tagName": "Ordered Set", "problemsSolved": 2}], "advanced": [{"tagName": "Dynamic Programming", "problemsSolved": 6}, {"tagName": "Union-Find", "problemsSolved": 5}, {"tagName": "Divide and Conquer", "problemsSolved": 4}, {"tagName": "Monotonic Queue", "problemsSolved": 3}, {"tagName": "Data Stream", "problemsSolved": 2}, {"tagName": "Quickselect", "problemsSolved": 2}, {"tagName": "Monotonic Stack", "problemsSolved": 2}, {"tagName": "Backtracking", "problemsSolved": 1}, {"tagName": "Topological Sort", "problemsSolved": 1}]}};show(SNAP);$('#days').textContent=39;$('#status').textContent='Snapshot from December 2026. Checking for live numbers…';
load().then(d=>{show(d);$('#status').textContent='Live from my LeetCode profile.';try{localStorage.lc=JSON.stringify(d)}catch{}}).catch(()=>{try{show(JSON.parse(localStorage.lc));$('#status').textContent='Showing the last saved numbers.'}catch{$('#status').textContent='Showing my December 2026 snapshot. Live numbers are unavailable right now.'}});
document.addEventListener('click',e=>{const b=e.target.closest('.proj>li>button');if(!b)return;const li=b.parentElement;$$('.proj>li.open').forEach(x=>x!==li&&(x.classList.remove('open'),x.firstChild.setAttribute('aria-expanded','false')));const o=li.classList.toggle('open');b.setAttribute('aria-expanded',o)});
})();