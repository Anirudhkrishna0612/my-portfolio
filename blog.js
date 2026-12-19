(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const bar=$('.bprog');addEventListener('scroll',()=>{if(bar)bar.style.width=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)*100+'%'},{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.08});$$('.rv').forEach(e=>io.observe(e));
const q=$('#bq'),tg=$$('#btags button');let tag='all';
const f=()=>{const t=(q?q.value:'').toLowerCase();let n=0;$$('.feat').forEach(c=>{const ok=(tag==='all'||c.dataset.tags.includes(tag))&&c.dataset.text.includes(t);c.hidden=!ok;if(ok)n++});const x=$('#bnone');if(x)x.hidden=n>0};
if(q)q.addEventListener('input',f);tg.forEach(b=>b.onclick=()=>{tg.forEach(x=>x.classList.remove('on'));b.classList.add('on');tag=b.dataset.t;f()});
$$('[data-copy]').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(location.href);b.textContent='Link copied ✓'}catch{b.textContent=location.href}});
const up=$('#up');if(up){addEventListener('scroll',()=>up.classList.toggle('show',scrollY>600),{passive:true});up.onclick=()=>scrollTo({top:0,behavior:'smooth'})}})();
