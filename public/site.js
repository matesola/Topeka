const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const topics=[
['Filmy','film',0,'Kterých pět filmů ti letos zůstalo v hlavě?','Spasitel|Odyssea|Poberta|Sicario|Duna: Část třetí','Matěj K.'],
['Písně','music',1,'Které písně ti letos hrály v hlavě?','Roads · Portishead|Teardrop · Massive Attack|Nude · Radiohead|Pink Moon · Nick Drake|Holocene · Bon Iver','Bára'],
['Knihy','books',3,'Které knížky bys letos půjčil i s věnováním?','Saturnin|Piranesi|Zbabělci|Malý princ|Sto roků samoty','@ctu.v.tramvaji'],
['Jídlo','food',4,'Na co máš chuť ještě teď?','Tátova kulajda|Ramen v Berlíně|Langoš u rybníka|Švestky ze zahrady|Nedělní bábovka','Jana P.'],
['Zážitky','heart',2,'Do kterých pěti chvil by ses na okamžik vrátil?','První sólo na pódiu|Ráno na Sněžce|Noční koupání|Výlet s dědou|Sníh v Praze','Jakub'],
['Seriály','film',1,'U čeho nešlo zůstat u jednoho dílu?','Odloučení|Slow Horses|Kancl|Medvěd|Diplomatka','Olda'],
['Hry','star',3,'Do kterých světů ses rád vracel?','Hades|Dave the Diver|Celeste|Portal 2|Stardew Valley','Jirka'],
['Podcasty','music',4,'Kdo ti dělal společnost ve sluchátkách?','Vinohradská 12|Přepište dějiny|Vlevo dole|Opravdové zločiny|Balanc','Petra'],
['Koncerty','music',2,'Kde ti letos naskočila husí kůže?','Jazz ve sklepě|Kapela na náplavce|Ségřin první koncert|Busker v Lisabonu|Sbor na náměstí','Iva'],
['Podniky','food',3,'Kam bys vzal nejlepší kamarády?','Bistro za rohem|Pekárna u mostu|Kafe na trhu|Hospoda na kopci|Zmrzlina v přístavu','Eva'],
['Místa','star',0,'Která místa si chceš uchovat v paměti?','Azory|Lavička pod Petřínem|Vídeň v dešti|Babiččina kuchyň|Kokořínsko','@misa'],
['Cesty','star',1,'Které výlety stály za to?','Vlakem k Baltu|Lužnice na kánoi|Pěšky přes Brdy|S mámou do Říma|Pod stan na Šumavu','Jan'],
['Malé radosti','heart',4,'Pět drobností, které ti letos zlepšovaly den.','Čisté povlečení|Kafe na balkoně|Pes v peřinách|Dopis od mámy|Cesta domů pěšky','Magda'],
['Objevy','star',0,'Co jsi letos zkusil poprvé a už si to necháš?','Domácí kimči|Plavání za svítání|Noční vlaky|Audioknihy|Keramika','Tomáš'],
['Lidi','heart',3,'Kdo ti letos udělal život hezčí?','Brácha|Tereza|Parta od vody|Paní z pekárny|Děda','Anička'],
['Poprvé','star',2,'Co se ti letos stalo úplně poprvé?','Sám v kině|Na surfu|Dort bez receptu|Na pódiu|Vlastní klíče','Petr'],
['Hlášky','star',1,'Které věty u vás letos zlidověly?','A máš na to mapu?|Vem si radši dva.|To rozchodíme.|Kdo snědl středu?|Už jen jeden díl.','Mája'],
['Přešlapy','heart',2,'Čemu se už dneska dokážeš zasmát?','Vlak opačným směrem|Sůl do bábovky|Odpovědět všem|Dovolená bez plavek|Klíče v lednici','David'],
['Ještě jednou','heart',0,'Co by sis z roku 2026 klidně zopakoval?','Týden bez signálu|Půlnoční palačinky|Tancování v kuchyni|První výplata|Prázdné kino','Alena'],
['Audioknihy','books',1,'Kterých pět příběhů ti letos znělo v uších?','Hořím|Páté jablko|Vlk a dýka|Štvanice|Jak se dělá zoo','Klára'],
['Aplikace','star',3,'Kterých pět aplikací sis nechal na první obrazovce?','Mapy.com|Sváťa|BOOKITCA|Fotky|Poznámky','Karel'],
['Vlastní téma','star',1,'Vymysli název a doplň pět položek.','První položka|Druhá položka|Třetí položka|Čtvrtá položka|Pátá položka',''],
['Alba','music',4,'Které desky sis letos pouštěl pořád dokola?','The Mountain · Gorillaz|Popstar · Tinashe|Dopamine Chamber · Fontaines D.C.|Sexistential · Robyn|Inferno · Boards of Canada','Bára']
];
const last=21,homeTopics=[0,5,22,2,6,4],groups=[['Kultura',[0,5,22,1,2,19,6,7,8]],['Venku i u stolu',[3,9,10,11]],['Můj rok',[4,12,13,14,15,16,17,18,20]]];
const make=(tag,cls='',str='')=>{let el=document.createElement(tag);el.className=cls;el.textContent=str;return el};
function btn(label,cls,action,key=''){let b=make('button',cls,label);if(key){let i=make('i');i.innerHTML=icon(key);b.prepend(i)}b.onclick=action;return b}
function keys(){let vp=window.visualViewport;$('#toast').style.setProperty('--keys',(vp&&vp.scale<1.01?Math.max(0,Math.round(innerHeight-vp.height-vp.offsetTop)):0)+'px')}
function note(msg){clearTimeout(toastTimer);keys();$('#toast').textContent=msg;$('#toast').hidden=false;toastTimer=setTimeout(()=>$('#toast').hidden=true,3200)}
let selected=0,mode='home',active=null,collection=[],toastTimer,ready=false,invitation=null,timer,photoPending=false,flip;
const storageKey='topetka-2026-v2',mobile=matchMedia('(max-width:800px)'),motion=matchMedia('(prefers-reduced-motion: reduce)');
const unique=()=>crypto.randomUUID();
const emptyPhotos=()=>Array(5).fill(null);
// Stored pětky are checked one by one: a bad record is skipped, missing values get defaults
function readDraft(d){
if(!d||typeof d!=='object'||!Number.isInteger(d.n)||d.n<0||d.n>22||!Array.isArray(d.items))return null;
const s=(v,l)=>typeof v==='string'?v.slice(0,l):'',int=(v,max,def)=>Number.isInteger(v)&&v>=0&&v<=max?v:def;
const items=[0,1,2,3,4].map(i=>s(d.items[i],64)),photos=[0,1,2,3,4].map(i=>typeof d.photos?.[i]==='string'?d.photos[i]:null);
return {...d,id:typeof d.id==='string'&&d.id?d.id:crypto.randomUUID(),title:s(d.title,56),items,author:s(d.author,26),bonus:s(d.bonus,64),photos,color:int(d.color,palette.length-1,0),style:int(d.style,4,3),format:int(d.format,2,0),rank:d.rank!==false}
}
function readCollection(a){return Array.isArray(a)?a.map(readDraft).filter(Boolean):[]}
try{
let raw=localStorage.getItem(storageKey),saved=raw&&JSON.parse(raw);
if(raw){collection=readCollection(saved);if(!Array.isArray(saved)||collection.length!==saved.length)try{localStorage.setItem(storageKey+'-unreadable',raw)}catch{}}
else{
let old=JSON.parse(localStorage.getItem('topetka-2026-v1'));
if(old)collection=[old.draft,...old.collection].filter((d,i,arr)=>d&&arr.findIndex(x=>x?.id===d.id)===i).map(d=>({...d,n:d.n===19?last:d.n}));collection=readCollection(collection)
}
}catch{}
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const listIndex={};
for(const [n,rows] of Object.entries(catalogue))listIndex[n==='20'?19:n]=rows.map(([title,info,aliases=''])=>{
let by=[1,2,20].includes(+n)?info.split(' · ')[0]:'',v=title+(by?' · '+by:'');
return {title,info,key:normalize(title),other:normalize(by+' '+aliases),value:v.length<=64?v:title}
});
setupCharts();
const ids=()=>$('#count').textContent=collection.length;
function count(){ids();$('#count').hidden=!collection.length}
let saveTimer=0;
function rememberSoon(){clearTimeout(saveTimer);saveTimer=setTimeout(remember,350)}
function flushSave(){if(saveTimer)remember()}
addEventListener('pagehide',flushSave);document.addEventListener('visibilitychange',()=>{if(document.hidden)flushSave()});
function remember(){
clearTimeout(saveTimer);saveTimer=0;if(!active)return;
let item=structuredClone(active);
collection=[item,...collection.filter(d=>d.id!==item.id)];
count();let saved=true;
try{localStorage.setItem(storageKey,JSON.stringify(collection))}catch{saved=false}
$('#savedNote').textContent=saved?'Uloženo v tomto prohlížeči':'Uloženo jen do zavření stránky'
}
function modal(title,chart=false){hideHints();$('#modal').classList.toggle('chart',chart);$('#modalName').textContent=title;$('#content').replaceChildren();if(!$('#modal').open)$('#modal').showModal();$('#modal').scrollTop=0;return $('#content')}
function closeModal(){$('#modal').close()}
$('#close').onclick=closeModal;$('#modal').onclick=e=>{if(e.target===$('#modal')){let b=e.target.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closeModal()}};
paths.link='M10 13a5 5 0 0 0 7 0l4-4a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-4 4a5 5 0 0 0 7 7l2-2';
paths.image='M3 3h18v18H3zM3 17l6-6 7 7m-2-2 3-3 4 4M16 8a1 1 0 1 0 0 .1';
function setTheme(t,save){document.documentElement.dataset.theme=t;$('meta[name=theme-color]').content=t==='dark'?'#141311':'#faf9f4';$('#theme').setAttribute('aria-pressed',t==='dark');$('#theme').setAttribute('aria-label',t==='dark'?'Světlý vzhled':'Tmavý vzhled');if(save)try{localStorage.setItem('topetka-theme',t)}catch{}}
setTheme(document.documentElement.dataset.theme==='dark'?'dark':'light');
$('#theme').onclick=()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark',true);
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',e=>{let s=null;try{s=localStorage.getItem('topetka-theme')}catch{}if(!s)setTheme(e.matches?'dark':'light')});
$$('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon));$('#hello').innerHTML=hand;
function sample(n){let [title,art,color,,items,author]=topics[n];return {n,title,art,color,items:items.split('|'),author,style:3,format:0,rank:![4,12,14,18].includes(n)}}
function wave(el){if(!motion.matches)el.animate([{transform:'rotate(0)'},{transform:'rotate(-9deg)'},{transform:'rotate(14deg)'},{transform:'rotate(-5deg)'},{transform:'rotate(5deg)'}],{duration:540,easing:'ease-in-out'})}
$('#hello').onpointerenter=e=>wave(e.currentTarget);
for(const n of homeTopics){
const [name,key]=topics[n];$('#topics').append(btn(name,'chip',()=>choose(n),n===6?'game':key));
let b=btn('','',()=>choose(n));b.setAttribute('aria-label','Ukázka · '+name);$('#dots').append(b)
}
let more=btn('Další','chip',allTopics,'add');more.append(make('span','extra','témata'));more.setAttribute('aria-label','Další témata');$('#topics').append(more);
function choose(n,animate=true){
selected=n;let d=sample(n);
$('#sample').setAttribute('aria-label','Ukázka · '+d.title+' · '+d.items.join(', '));
if(ready)paintGallery($('#sample'),d);
$('.next').style.background=palette[(d.color+1)%5];$('.last').style.background=palette[(d.color+2)%5];
$$('#topics button').forEach((b,j)=>b.setAttribute('aria-pressed',homeTopics[j]===n));
$$('#dots button').forEach((b,j)=>b.setAttribute('aria-pressed',homeTopics[j]===n));
if(animate){flip?.cancel();flip=$('#sample').animate(motion.matches?[{opacity:.2},{opacity:1}]:[{transform:'translate(6%,-2%) rotate(9deg)',opacity:.2},{transform:'rotate(5deg)',opacity:1}],{duration:250,easing:'cubic-bezier(.23,1,.32,1)'})}
}
const hl=homeTopics.length;$('#next').onclick=()=>choose(homeTopics[(homeTopics.indexOf(selected)+1)%hl]);$('#prev').onclick=()=>choose(homeTopics[(homeTopics.indexOf(selected)+hl-1)%hl]);
function swipe(el,action){
let x,y,t,id=null;el.onpointerdown=e=>{if(id!==null&&el.hasPointerCapture(id))return;id=e.pointerId;x=e.clientX;y=e.clientY;t=e.timeStamp;el.setPointerCapture(id)};
el.onpointercancel=e=>{if(e.pointerId===id)id=null};
el.onpointerup=e=>{if(e.pointerId!==id)return;id=null;if(Math.abs(e.clientY-y)<65){let dist=e.clientX-x,far=Math.abs(dist);if(far>40||far>18&&far/Math.max(1,e.timeStamp-t)>.2)action(dist<0?1:-1);else if(el.id==='pile'&&far<8)action(1)}}
}
swipe($('#pile'),i=>choose(homeTopics[(homeTopics.indexOf(selected)+i+homeTopics.length)%homeTopics.length]));swipe($('#output'),i=>setLook(lookOrder[(lookOrder.indexOf(active.style)+i+5)%5]));
function allTopics(){
let c=modal('Vyber si téma');
function pick(n){closeModal();if(mode==='edit'){
if(n===active.n)return;
active.n=n;active.title=n===last?'':topics[n][0];active.art=topics[n][1];fillForm();sync();if(n===last)$('#custom').focus();
}else begin(n)}
c.append(btn('Vlastní téma','primary own',()=>pick(last),'pen'));
groups.forEach(([name,arr])=>{let g=make('div','group');c.append(make('h3','',name),g);arr.forEach(n=>g.append(btn(topics[n][0],'chip',()=>pick(n))))})
}
$('#change').onclick=allTopics;
$('#about').onclick=()=>{
let c=modal('Jak to funguje?');
[['Vyber si téma','Filmy, jídlo, malé radosti… nebo si vymysli vlastní.'],['Vyber pět nej','Otevři TOP 50 nebo začni psát. Stačí, že tě to dostalo letos. Film může být klidně z roku 1995. Můžeš sem vložit i celý seznam, každou položku na nový řádek.'],['Dej pětce podobu','Koláž udělá z každé položky útržek: z filmu vstupenku, ze seriálu dlaždici ze streamovací služby, z alba desku. Přejeď přes plakát do strany nebo si vyber jeden z pěti stylů. Galerie sama doplní obálky titulů z TOP 50. Klepnutím na obálku ji můžeš stáhnout nebo nahradit vlastní fotkou.'],['Pošli ji dál','Jedním klepnutím na Instagram, X, Threads nebo Facebook, případně stáhni obrázek nebo pošli odkaz. Kdo ho otevře, uvidí tvou pětku a může si rovnou vytvořit vlastní na stejné téma.']].forEach(([h,p])=>c.append(make('h3','',h),make('p','',p)));
c.append(make('p','','Pětky i fotky se ukládají jen v tomhle prohlížeči. Odkaz ukáže i obálky z katalogu. Vlastní fotky uvidíš jen v uloženém obrázku. Kdokoli s odkazem ji může přečíst i přeposlat. Kopii odkazu nelze později odvolat.'));
let details=make('details');details.append(make('summary','','Odkud jsou tipy na rok 2026?'),make('p','','Výběr k 20. 12. 2026. Každá TOP 50 uvádí zdroj a způsob řazení. Obrázky pocházejí z katalogů Kinomaniak, Filmtoro, TVmaze, Apple Music, Deezer, Kosmas, Audiolibrix, Audioteka, Podcast roku a Databáze her. Vyhledávání probíhá přímo v prohlížeči.'));
for(let u of [...new Set([...references,...Object.values(charts).flatMap(x=>x.slice(2).map(y=>y[1]))].map(x=>new URL(x).hostname))]){let a=make('a','source',u.replace(/^www\./,''));a.href=[...references,...Object.values(charts).flatMap(x=>x.slice(2).map(y=>y[1]))].find(x=>new URL(x).hostname===u);a.rel='noreferrer';a.target='_blank';details.append(a)}
c.append(details,btn('Rozumím','primary own',closeModal))
};
function show(page){hideHints();mode=page;$('#home').hidden=page!=='home';$('#editor').hidden=page!=='edit';$('#viewer').hidden=page!=='view';$('#editor').classList.remove('visual');window.scrollTo(0,0)}
function goHome(){flushSave();if(location.hash)history.replaceState(null,'',location.pathname);show('home');choose(selected,false)}
$('#brand').onclick=goHome;$('#back').onclick=goHome;$('#start').onclick=()=>begin(selected);
function begin(n,source=null,keep=false){
let d=sample(n);d.items=Array(5).fill('');d.author='';d.bonus='';if(n===last)d.title='';
if(source){d.lookChosen=true;for(let k of ['title','style','format','color','rank'])d[k]=source[k]}
openEditor(d,keep)
}
function openEditor(d,keep=false){
flushSave();
if(location.hash&&!keep)history.replaceState(null,'',location.pathname);
active=structuredClone(d);active.id??=unique();active.photos??=emptyPhotos();show('edit');$('#savedNote').textContent='';fillForm();loadPictures(active);
if(active.n===last&&!active.title)$('#custom').focus({preventScroll:true})
}
const fields=[],hints=make('div','hints');hints.id='hints';hints.hidden=true;hints.setAttribute('role','listbox');hints.setAttribute('aria-label','Tipy na rok 2026');
let hintField=null,focused=-1,choices=[];
function hideHints(){
if(hintField){hintField.setAttribute('aria-expanded','false');hintField.removeAttribute('aria-activedescendant')}
hints.hidden=true;hintField=null;focused=-1;choices=[]
}
function pickHint(i){
let inp=hintField;if(!inp||!choices[i])return;
inp.value=choices[i].value;let n=fields.indexOf(inp);hideHints();sync();
let next=fields.find((v,j)=>j>n&&!v.value.trim());if(next)next.focus();else inp.blur()
}
function suggest(inp){
hideHints();
let q=normalize(inp.value),rows=listIndex[active.n];
if(!rows||q.length<2||document.activeElement!==inp)return;
const used=fields.filter(f=>f!==inp).map(f=>normalize(f.value));
let terms=q.split(' ');
function score(r){if(r.key.startsWith(q))return 1;if(r.key.includes(' '+q))return 2;if(r.other.startsWith(q))return 3;if((r.key+' '+r.other).includes(q))return 4;return 5}
choices=rows.filter(r=>!used.includes(normalize(r.value))&&!used.includes(r.key)&&terms.every(w=>(r.key+' '+r.other).includes(w))).sort((a,b)=>score(a)-score(b)||a.title.length-b.title.length).slice(0,4);
if(!choices.length||choices.some(r=>normalize(r.value)===q))return;
hintField=inp;inp.setAttribute('aria-expanded','true');inp.parentNode.append(hints);hints.replaceChildren();
let caption=make('div','hintTitle','Tipy · 2026');caption.setAttribute('role','presentation');hints.append(caption);
choices.forEach(({title,info,id},j)=>{let b=btn('','hint',()=>pickHint(j));b.id='hint'+j;b.tabIndex=-1;b.setAttribute('role','option');if(id)b.append(thumb({id}));b.append(make('strong','',title),make('small','',info));b.onmousedown=e=>e.preventDefault();hints.append(b)});
hints.hidden=false;positionHints()
}
function positionHints(){
if(!hintField)return;let r=hintField.parentNode.getBoundingClientRect(),vp=window.visualViewport,above=r.top-(vp?.offsetTop||0)-10,below=(vp?.height||innerHeight)+(vp?.offsetTop||0)-r.bottom-10;
let top=below<235&&above>below;hints.classList.toggle('above',top);hints.style.maxHeight=Math.max(94,Math.min(260,top?above:below))+'px'
}
window.visualViewport?.addEventListener('resize',()=>{positionHints();keys()});window.visualViewport?.addEventListener('scroll',()=>{positionHints();keys()});
window.addEventListener('scroll',positionHints,{passive:true});
function onKey(e,i){
if(e.isComposing)return;
if(hintField===e.target){
if(['ArrowDown','ArrowUp'].includes(e.key)){
e.preventDefault();focused=focused<0?(e.key==='ArrowDown'?0:choices.length-1):(focused+(e.key==='ArrowDown'?1:-1)+choices.length)%choices.length;
$$('.hint').forEach((b,i)=>b.setAttribute('aria-selected',focused===i?'true':'false'));hintField.setAttribute('aria-activedescendant','hint'+focused);$('#hint'+focused).scrollIntoView({block:'nearest'});return
}
if(e.key==='Escape'){hideHints();return}
if(e.key==='Enter'&&focused>=0){e.preventDefault();pickHint(focused);return}
}
if(e.key==='Enter'){e.preventDefault();hideHints();(fields[i+1]||$('#signature')).focus()}
}
function paste(e,i){
let values=e.clipboardData?.getData('text/plain').split(/\r?\n/).map(x=>x.replace(/^\s*(?:\d{1,2}[.)]\s+|[-•*–]\s+)/,'').trim()).filter(Boolean);
if(!values||values.length<2)return;
e.preventDefault();hideHints();
const open=fields.map((f,j)=>j).filter(j=>j===i||j>i&&!fields[j].value.trim());
let inserted=0;for(let j of open){if(!values[inserted])break;fields[j].value=values[inserted++].slice(0,64)}
sync();fields[open[inserted-1]].focus();if(values.length>inserted||values.some(v=>v.length>64))note('Zkontroluj vložený seznam. Některé řádky se nevešly.')
}
function move(i,j,quiet=false){
if(j<0||j>4||i===j)return;
hideHints();let vals=fields.map(f=>f.value);vals.splice(j,0,vals.splice(i,1)[0]);active.photos.splice(j,0,active.photos.splice(i,1)[0]);fields.forEach((f,k)=>f.value=vals[k]);sync();
if(!quiet&&!motion.matches)fields[j].parentNode.animate([{background:'#ffda4255'}, {background:'transparent'}],{duration:420})
}
let drag=null,edgeRaf=0;
function dragTo(){
if(!drag)return;const {i,h,row}=drag;
let d=drag.cy-drag.y+scrollY-drag.sy;d=drag.d=Math.max(-i*h,Math.min((4-i)*h,d));
row.style.transform='translateY('+d+'px) scale(1.02)';
const j=Math.max(0,Math.min(4,i+Math.round(d/h)));if(j!==drag.j){drag.j=j;slide(i,j,h);navigator.vibrate?.(5)}
cancelAnimationFrame(edgeRaf);
const vh=window.visualViewport?.height||innerHeight,edge=drag.cy<70?-1:drag.cy>vh-70?1:0;
if(edge)edgeRaf=requestAnimationFrame(()=>{const before=scrollY;scrollBy(0,edge*9);if(scrollY!==before)dragTo()})
}
function slide(i,j,h){
const at=k=>k===i?j:i<j&&k>i&&k<=j?k-1:j<i&&k>=j&&k<i?k+1:k;
fields.forEach((f,k)=>{if(k!==i)f.parentNode.style.transform=at(k)===k?'':'translateY('+(at(k)-k)*h+'px)'});
if(active.rank)$$('.field>span').forEach((el,k)=>el.textContent=at(k)+1)
}
function drop(e,cancel=false){
if(!drag||e.pointerId!==drag.id)return;
const {i,j,d,h,on}=drag;drag=null;cancelAnimationFrame(edgeRaf);if(!on)return;
$('#fields').classList.remove('sorting');
fields.forEach(f=>{f.parentNode.style.transform='';f.parentNode.classList.remove('drag')});
if(cancel){render();return}
move(i,j,true);
const el=fields[j].parentNode,from=d-(j-i)*h;
if(motion.matches||Math.abs(from)<1)return;
el.classList.add('drag');
el.animate([{transform:'translateY('+from+'px) scale(1.02)'},{transform:'none'}],{duration:200,easing:'cubic-bezier(.23,1,.32,1)'}).finished.catch(()=>{}).then(()=>{if(!drag)el.classList.remove('drag')})
}
for(let i=0;i<5;i++){
let row=make('div','field'),inp=make('input'),num=make('span');
inp.maxLength=64;inp.setAttribute('aria-label','Položka '+(i+1));inp.setAttribute('enterkeyhint','next');inp.autocomplete='off';inp.autocorrect='off';inp.spellcheck=false;
inp.oninput=e=>{sync();if(!e.isComposing)suggest(inp)};
inp.onfocus=()=>{if(hintField!==inp)hideHints()};
inp.onblur=()=>{setTimeout(()=>{if(hintField===inp&&document.activeElement!==inp)hideHints()},140)};
inp.onkeydown=e=>onKey(e,i);inp.onpaste=e=>paste(e,i);
const grip=btn('','grip',null,'grip');
grip.setAttribute('aria-label','Přesunout položku '+(i+1)+'. Táhni, nebo použij šipky.');grip.title='Táhni a změň pořadí';
grip.onkeydown=e=>{const dir=e.key==='ArrowUp'?-1:e.key==='ArrowDown'?1:0;if(!dir||i+dir<0||i+dir>4)return;e.preventDefault();move(i,i+dir);fields[i+dir].parentNode.querySelector('.grip').focus()};
grip.onpointerdown=e=>{
if(drag||e.button>0)return;e.preventDefault();
drag={id:e.pointerId,i,j:i,d:0,y:e.clientY,sy:scrollY,h:row.offsetHeight,on:true,row};
grip.setPointerCapture(e.pointerId);hideHints();
if(fields.includes(document.activeElement))document.activeElement.blur();
$$('.field.drag').forEach(el=>el.classList.remove('drag'));row.classList.add('drag');$('#fields').classList.add('sorting');
row.style.transform='scale(1.02)';navigator.vibrate?.(8);
};
grip.onpointermove=e=>{
if(!drag||e.pointerId!==drag.id)return;
drag.cy=e.clientY;dragTo()
};
grip.onpointerup=drop;grip.onpointercancel=grip.onlostpointercapture=e=>drop(e,true);
row.append(num,inp,grip);$('#fields').append(row);fields.push(inp)
}
$('#custom').oninput=$('#rank').onchange=$('#signature').oninput=$('#bonus').oninput=sync;
$('#bonus').onkeydown=e=>{if(e.key==='Enter')$('#signature').focus()};
$('#custom').onkeydown=e=>{if(e.key==='Enter')fields[0].focus()};
$('#signature').onkeydown=e=>{if(e.key==='Enter'){e.target.blur();if(mobile.matches)$('#see').click()}};
function fillForm(){
const n=active.n,[name,,,tip,examples]=topics[n];
chartButton(n);$('#editing').textContent=name;$('#prompt').textContent=tip;$('#custom').hidden=n!==last;$('#custom').value=active.title;
fields.forEach((el,i)=>{el.value=active.items[i];el.placeholder=examples.split('|')[i];
if(listIndex[n]){el.setAttribute('role','combobox');el.setAttribute('aria-autocomplete','list');el.setAttribute('aria-controls','hints');el.setAttribute('aria-expanded','false')}
else for(let k of ['role','aria-autocomplete','aria-controls','aria-expanded'])el.removeAttribute(k)});
$('#signature').value=active.author;$('#bonus').value=active.bonus||'';$('#rank').checked=active.rank;render()
}
function sync(){
active.items=fields.map(f=>f.value);active.author=$('#signature').value.trim();active.bonus=$('#bonus').value.trim();active.rank=$('#rank').checked;
if(active.n===last)active.title=$('#custom').value.trim();
if(active.items.some(t=>t.trim())||active.author||active.bonus||active.photos.some(Boolean)||active.n===last&&active.title||collection.some(x=>x.id===active.id))rememberSoon();
render()
}
function valid(){
let f=active.title?fields.find(el=>!el.value.trim()):$('#custom');
if(f){$('#editor').classList.remove('visual');note(active.title?'Ještě doplň všech pět položek.':'Pojmenuj svou pětku.');f.focus();return false}
if(!ready||photoPending){note('Ještě chvilku, připravuju obrázek.');return false}return true
}
const formats=['Příspěvek 4:5','Story 9:16','Čtverec 1:1'];
const colorOrder=[0,6,7,1,4,2,8,3,9,10,5];
colorOrder.forEach(i=>{const v=palette[i];let b=btn('','',()=>{active.color=i;sync()});b.setAttribute('aria-label',colornames[i]);b.title=colornames[i];b.style.setProperty('--color',v);$('#colors').append(b)});
const lookOrder=[3,0,1,2,4];
lookOrder.forEach(i=>{let b=btn(looks[i],'styleChoice',()=>setLook(i));b.dataset.look=i;b.setAttribute('aria-label',looks[i]);$('#styles').append(b)});
function setLook(i){
active.lookChosen=true;if(active.style===i)return;
active.style=i;sync();
if(!motion.matches)$('#output').animate([{transform:'rotate(-3deg) scale(.96)',opacity:.65},{transform:'rotate(0)',opacity:1}],{duration:245,easing:'ease-out'})
}
$('#ratio').onclick=()=>{
let c=modal('Formát obrázku');
formats.forEach((name,i)=>{let b=btn(name,'formatLine',()=>{active.format=i;sync();closeModal()});
let shape=make('div','shape');shape.style.aspectRatio=1080/mediaSizes[i];b.prepend(shape);b.append(make('small','','1080 × '+mediaSizes[i]));b.setAttribute('aria-pressed',active.format===i);c.append(b)})
};
$('#see').onclick=()=>{hideHints();$('#editor').classList.add('visual');window.scrollTo(0,0)};
$('#editAgain').onclick=()=>{$('#editor').classList.remove('visual');window.scrollTo(0,0)};
function render(){
$$('.field>span').forEach((el,i)=>el.textContent=active.rank?i+1:'★');
$('#progress').textContent=active.items.filter(v=>v.trim()).length+' / 5';
$$('#colors button').forEach((el,i)=>el.setAttribute('aria-pressed',colorOrder[i]===active.color));
$$('#styles button').forEach(el=>el.setAttribute('aria-pressed',+el.dataset.look===active.style));
$('#ratio').textContent=formats[active.format];$('#ratio').insertAdjacentHTML('beforeend',icon('down'));
$('#look').textContent=active.title||'Moje pětka';
$('#photos').hidden=active.style!==4;
if(active.style===4)photoButtons();
paintOutput()
}
// The card is painted once per frame and only while it is on screen (on a phone it hides behind Náhled)
let paintFrame=0,paintDirty=false;
function paintOutput(){paintDirty=true;if(!paintFrame)paintFrame=requestAnimationFrame(()=>{paintFrame=0;const out=$('#output');if(!ready||mode!=='edit'||!out.getBoundingClientRect().width)return;paintDirty=false;paintGallery(out,active)})}
new ResizeObserver(()=>{if(paintDirty)paintOutput()}).observe($('#output'));
document.fonts.addEventListener('loadingdone',()=>{if(ready&&mode==='edit')paintOutput()});
let dbPromise;
function photoStore(method,id,val){
if(!dbPromise)dbPromise=new Promise((ok,no)=>{let req=indexedDB.open('topetka-photos',1);req.onupgradeneeded=()=>req.result.createObjectStore('pictures');req.onsuccess=()=>ok(req.result);req.onerror=()=>no(req.error)});
return dbPromise.then(db=>new Promise((ok,no)=>{
let tx=db.transaction('pictures',method==='get'?'readonly':'readwrite'),st=tx.objectStore('pictures'),req=method==='put'?st.put(val,id):st[method](id);
tx.oncomplete=()=>ok(req.result);tx.onabort=()=>no(tx.error)
}))
}
async function fromBlob(blob){
let im=new Image();im.src=URL.createObjectURL(blob);
try{await im.decode();return im}finally{URL.revokeObjectURL(im.src)}
}
async function loadPictures(d){
let missing=(d.photos||[]).filter(key=>key&&!pictures.has(key));if(!missing.length)return;
photoPending=true;
try{await Promise.all(missing.map(async key=>{let blob=await photoStore('get',key);if(blob)pictures.set(key,await fromBlob(blob));else throw Error()}))}
catch{note('Některé fotky se v prohlížeči nenašly.')}
finally{photoPending=false;if(mode==='edit'&&active===d)render()}
}
function removePicture(key){if(!key)return;pictures.delete(key);photoStore('delete',key).catch(()=>{})}
let photoRow=0;
function pickPhoto(i){photoRow=i;$('#photoFile').value='';$('#photoFile').click()}
function photoButtons(){
let p=$('#photos');p.replaceChildren(make('small','','Obrázky'));
active.photos.forEach((key,i)=>{
let auto=coverFor(active,i);let b=btn('','photoButton',()=>{
if(auto){
const c=modal(auto.title),img=thumb(auto);img.className='coverLarge';
const save=btn('Stáhnout obálku','shareLine',()=>{
const link=make('a');link.href=artUrl(auto.id);link.download=normalize(auto.title).replaceAll(' ','-')+'.webp';document.body.append(link);link.click();link.remove()
},'download');
c.append(img,save,btn('Nahradit vlastní fotkou','shareLine',()=>{closeModal();pickPhoto(i)},'image'));
return
}
if(!key){pickPhoto(i);return}
let c=modal('Fotka '+(i+1));c.append(btn('Změnit fotku','primary own',()=>{closeModal();pickPhoto(i)},'image'),btn('Odebrat','quiet deletePhoto',()=>{removePicture(key);active.photos[i]=null;sync();closeModal()},'trash'))
},!key&&!auto?'image':'');if(auto)b.append(thumb(auto));
if(key&&pictures.has(key)){let cv=make('canvas');cv.width=90;cv.height=70;cv.getContext('2d').drawImage(pictures.get(key),0,0,90,70);b.append(cv)}
b.setAttribute('aria-label','Fotka '+(i+1)+' · '+(active.items[i]||'Přidat'));b.title=auto?'Stáhnout nebo nahradit obálku':active.items[i]||'Přidat fotku';p.append(b)
})
}
$('#photoFile').onchange=async e=>{
let f=e.target.files[0];if(!f||photoPending)return;
const d=active,i=photoRow;photoPending=true;
try{
let image=await fromBlob(f),cv=make('canvas');cv.width=640;cv.height=505;
const ratio=Math.max(640/image.width,505/image.height);let w=image.width*ratio,h=image.height*ratio;
cv.getContext('2d').drawImage(image,(640-w)/2,(505-h)/2,w,h);
let blob=await new Promise(r=>cv.toBlob(r,'image/jpeg',.91));let key=unique(),thumb=await fromBlob(blob);
if(active!==d||mode!=='edit')return;
let stored=true;try{await photoStore('put',key,blob)}catch{stored=false}
if(active!==d||mode!=='edit'){if(stored)photoStore('delete',key).catch(()=>{});return}
const old=d.photos[i];
if(!stored&&old){note('Novou fotku se nepodařilo uložit. Zůstává původní.');return}
pictures.set(key,thumb);d.photos[i]=key;sync();if(old)removePicture(old);
if(!stored)note('Fotka zůstane jen do zavření stránky. Stáhni si PNG.')
}catch{note('Fotku nejde otevřít. Zkus JPG, PNG nebo WebP.')}finally{photoPending=false}
};
function mine(){
flushSave();let c=modal('Moje pětky'),list=collection;
c.append(make('p','',list.length?'Tvoje pětky v tomhle prohlížeči.':'Zatím tu žádná pětka není. Jakmile začneš psát, najdeš ji tady.'));
list.forEach(d=>{
let r=make('div','saved'),b=btn('','',()=>{closeModal();openEditor(d)}),v=make('canvas'),s=make('span','',d.title||'Bez názvu');
let mini=()=>{let cv=make('canvas');paint(cv,d);v.width=140;v.height=140*cv.height/cv.width;v.getContext('2d').drawImage(cv,0,0,v.width,v.height);cv.width=cv.height=1};
if(d.style===4)Promise.all([preloadCovers(d),loadPictures(d)]).then(mini);else mini();
s.append(make('small','',(!d.title||d.items.some(v=>!v.trim())?'Rozepsáno · ':'')+(d.items.find(t=>t.trim())||d.author||'Moje pětka')));b.append(v,s);
let del=btn('','round',()=>{let m=modal('Smazat pětku?');m.append(make('p','',d.title||'Bez názvu'),btn('Smazat','primary',()=>{collection=collection.filter(x=>x.id!==d.id);try{localStorage.setItem(storageKey,JSON.stringify(collection))}catch{collection=list;mine();return}d.photos?.forEach(removePicture);if(active?.id===d.id)goHome();count();mine()}),btn('Zrušit','quiet deletePhoto',mine))},'trash');del.setAttribute('aria-label','Smazat '+d.title);r.append(b,del);c.append(r)
});
c.append(btn('Nová pětka','primary own',()=>{goHome();allTopics()},'add'))
}
$('#mine').onclick=mine;
function textVersion(){return active.title+' · 2026\n\n'+active.items.map((s,i)=>(active.rank?i+1+'. ':'• ')+s.trim()).join('\n')+(active.bonus?.trim()?'\n(čestné uznání: '+active.bonus.trim()+')':'')+(active.author?'\n\n'+active.author:'')+'\n#topětka'}
function filename(){return 'topetka-2026-'+normalize(active.title).replaceAll(' ','-')+'.png'}
async function png(){
const d=structuredClone(active);
if(!await preloadCovers(d)){note('Některé obálky se nenačetly. Zkus to znovu.');return null}
const cv=make('canvas');paint(cv,d);return new Promise(resolve=>cv.toBlob(resolve,'image/png'))
}
const shareText=()=>'Moje top 5 roku 2026: '+active.title.trim()+'. Jaká je tvoje?';
function openShare(where,url){
const t=shareText(),u=encodeURIComponent(url);
const href={x:'https://x.com/intent/post?text='+encodeURIComponent(t)+'&url='+u,threads:'https://www.threads.net/intent/post?text='+encodeURIComponent(t+' '+url),fb:'https://www.facebook.com/sharer/sharer.php?u='+u}[where];
window.open(href,'_blank','noopener');closeModal()
}
async function storyBlob(){
const d=structuredClone(active);d.format=0;
if(!await preloadCovers(d)){note('Některé obálky se nenačetly. Zkus to znovu.');return null}
const card=make('canvas');paint(card,d);
const cv=make('canvas');cv.width=1080;cv.height=1920;const x=cv.getContext('2d'),dark=d.color===5,fg=dark?ink:'#f8f6e9';
x.fillStyle=dark?palette[0]:'#19191b';x.fillRect(0,0,1080,1920);
const w=900,h=Math.round(card.height*w/card.width);
x.save();x.translate(540,250+h/2);x.rotate(-.025);x.shadowColor='rgba(30,20,5,.3)';x.shadowBlur=50;x.shadowOffsetY=22;x.fillStyle='#000';x.fillRect(-w/2,-h/2,w,h);x.shadowColor='transparent';x.drawImage(card,-w/2,-h/2,w,h);x.restore();
x.fillStyle=fg;x.textAlign='center';
x.font=posterFont(54,'Book');x.fillText('Jaká je tvoje top 5?',540,1600);
x.font=posterFont(104,'Heavy');x.fillText('topetka.cz',540,1730);
return new Promise(resolve=>cv.toBlob(resolve,'image/png'))
}
async function shareInstagram(){
const blob=await storyBlob();if(!blob)return;
const file=new File([blob],filename().replace('.png','-story.png'),{type:'image/png'});
try{if(navigator.canShare?.({files:[file]})){await navigator.share({files:[file]});closeModal();return}}catch(e){if(e.name==='AbortError')return}
let a=make('a'),url=URL.createObjectURL(blob);a.download=file.name;a.href=url;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
closeModal();note('Obrázek do Stories je stažený. Instagram ho z webu přijmout neumí, nahraj ho v aplikaci.')
}
async function download(){
if(!valid())return;const name=filename(),blob=await png();
if(!blob){note('Obrázek se nepodařilo vytvořit. Zkus změnit formát.');return}
let a=make('a'),url=URL.createObjectURL(blob);a.download=name;a.href=url;
document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)
}
$('#download').onclick=download;
function encodeLink(){
let a=active,arr=[a.n,a.title,a.items.map(s=>s.trim()),a.author,a.color,a.style,a.format,+a.rank];if(a.bonus?.trim())arr.push(a.bonus.trim());
let code=btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(arr)))).replaceAll('/','_').replaceAll('+','-').replaceAll('=','');
return location.origin+'/p/'+code
}
function decodeLink(){
let raw=location.hash.slice(3);if(raw.length>3800||!/^[-_a-zA-Z0-9]+$/.test(raw))throw Error();
let bytes=Uint8Array.from(atob(raw.replaceAll('_','/').replaceAll('-','+')),x=>x.charCodeAt(0));
let [n,title,items,author,color,style,format,rank,bonus='']=JSON.parse(new TextDecoder().decode(bytes));
let str=(v,l)=>typeof v==='string'&&v.length<=l&&!/[\x00-\x1F]/.test(v);
if(![n,color,style,format,rank].every((v,i)=>Number.isInteger(v)&&v>=0&&v<=[topics.length-1,palette.length-1,4,2,1][i])||!str(bonus,64)||!str(title,56)||!title.trim()||!str(author,26)||!Array.isArray(items)||items.length!==5||!items.every(x=>str(x,64)&&x.trim()))throw Error();
return {n,title,items,author,color,style,format,rank:!!rank,bonus,art:topics[n][1]}
}
async function copyText(s,title){
try{await navigator.clipboard.writeText(s);closeModal();note(title==='Odkaz'?'Odkaz na pětku je ve schránce.':'Text je ve schránce.')}catch{let m=modal(title+' ke zkopírování'),t=make('textarea');t.value=s;m.append(t);t.select()}
}
async function sendImage(){
let blob=await png();if(!blob)return;
let file=new File([blob],filename(),{type:'image/png'});
try{if(navigator.canShare?.({files:[file]})){await navigator.share({files:[file],title:active.title+' · 2026'});closeModal();return}}catch(e){if(e.name==='AbortError')return}
let m=modal('Hotový obrázek'),img=make('img','preview-image');img.alt=active.title;img.src=URL.createObjectURL(blob);$('#modal').addEventListener('close',()=>URL.revokeObjectURL(img.src),{once:true});m.append(img,btn('Stáhnout PNG','primary',download,'download'))
}
$('#share').onclick=()=>{
if(!valid())return;
let m=modal('Pošli pětku dál'),url=encodeLink(),photos=active.style===4&&active.photos?.some(Boolean);
let link=btn('Zkopírovat odkaz','shareLine',()=>copyText(url,'Odkaz'),'link');
if(active.n===last)m.append(btn('Poslat jen téma, ať vyplní svoje','shareLine',()=>shareTopic(),'grid'));
m.append(make('p','',photos?'Vlastní fotky se uloží do obrázku. V odkazu se místo nich ukážou dostupné obálky z katalogu.':'Kdo dostane odkaz, uvidí tvou kartu a může si rovnou vytvořit vlastní.'));
const nets=make('div','platforms');
nets.append(btn('Instagram','net',shareInstagram),btn('X','net',()=>openShare('x',url)),btn('Threads','net',()=>openShare('threads',url)),btn('Facebook','net',()=>openShare('fb',url)));
m.append(nets);
if(navigator.share)m.append(btn('Jinam (WhatsApp, Messenger…)','shareLine',async()=>{try{await navigator.share({title:active.title+' · topětka',text:shareText(),url});closeModal()}catch(e){if(e.name!=='AbortError')copyText(url,'Odkaz')}},'share'));
m.append(link,btn(navigator.share?'Sdílet obrázek':'Zobrazit obrázek','shareLine',sendImage,'image'),btn('Kopírovat jako text','shareLine',()=>copyText(textVersion(),'Text'),'copy'));
m.append(btn('Náhled odkazu','source',()=>linkPreview(url)))
};
// In-app preview of what the post will show (the /i/ image and title); a new tab has no way back in the home screen app
function linkPreview(url){
let m=modal('Takhle se ukáže odkaz'),card=make('div','linkCard'),img=make('img','preview-image');
img.alt='Náhled odkazu: '+active.title;img.src=url.replace('/p/','/i/')+'?v=8';
img.onerror=()=>{img.replaceWith(make('p','','Náhled je dostupný jen na topetka.cz.'))};
card.append(img,make('b','',(active.author.trim()||'Moje pětka')+': '+active.title.trim()+' 2026'),make('span','','topetka.cz'));
m.append(card,btn('Zpět ke sdílení','shareLine',()=>$('#share').click(),'link'))
}
if(location.pathname.startsWith('/p/'))history.replaceState(null,'','/#p='+location.pathname.slice(3));
function topicLink(){return location.origin+'/#t='+btoa(String.fromCharCode(...new TextEncoder().encode(active.title.trim()))).replaceAll('/','_').replaceAll('+','-').replaceAll('=','')}
async function shareTopic(){
const url=topicLink(),text='Vyplň svou top 5: '+active.title.trim();
if(navigator.share){try{await navigator.share({title:active.title.trim()+' · topětka',text,url});closeModal();return}catch(e){if(e.name==='AbortError')return}}
copyText(text+' '+url,'Odkaz')
}
function route(){
if(location.hash.startsWith('#t=')){try{const raw=location.hash.slice(3);if(raw.length>400||!/^[-_a-zA-Z0-9]+$/.test(raw))throw 0;const title=new TextDecoder().decode(Uint8Array.from(atob(raw.replaceAll('_','/').replaceAll('-','+')),x=>x.charCodeAt(0))).trim();if(!title||title.length>56||/[\x00-\x1F]/.test(title))throw 0;begin(last,{title,style:3,format:0,color:0,rank:true},true);return}catch{goHome();note('Odkaz na téma je neúplný.');return}}
const chartId=Object.keys(charts).find(n=>location.hash==='#'+normalize(charts[n][0]));
if(chartId!==undefined){begin(+chartId,null,true);showChart();return}
if(!location.hash.startsWith('#p=')){goHome();return}
try{
invitation=decodeLink();let d=invitation;show('view');paintGallery($('#shared'),d);
$('#shared').setAttribute('aria-label',(d.author?d.author+': ':'')+d.title+' 2026. '+d.items.map((v,i)=>(d.rank?(i+1)+'. ':'')+v).join(d.rank?'. ':', ')+'.'+(d.bonus?' Čestné uznání: '+d.bonus+'.':''));
$('#invite').textContent='Stejné téma, tvůj výběr. '+d.title+' · 2026';
$('#accept').onclick=()=>begin(d.n,d);$('#browse').onclick=()=>{goHome();allTopics()}
}catch{goHome();note('Odkaz je neúplný. Požádej o přeposlání celé adresy.')}
}
window.addEventListener('hashchange',route);
choose(0,false);count();
Promise.all([loadArt(),...['700','italic 400','italic 700'].map(s=>document.fonts.load(s+' 25px Allo').catch(()=>{}))]).then(()=>{ready=true;choose(selected,false);if(mode==='edit')render();else if(location.hash)route()});
window.addEventListener('storage',e=>{
if(e.key!==storageKey)return;
try{let fresh=JSON.parse(e.newValue||'[]');if(Array.isArray(fresh)){collection=readCollection(fresh);count()}}catch{}
})
