const looks=['Plakát','Editorial','Účtenka','Koláž','Galerie'];
const pictures=new Map();
const tones=['#ac441b','#5840a2','#be2f1e','#196648','#a32058','#151417','#1d5a94','#a44a17','#4b6510','#106561','#76561c'];
const tints=['#f7edd1','#ebe6f6','#ffebe0','#e4eee6','#fae6e9','#191820','#e3eef8','#fbeadc','#eef3db','#e0f2ef','#f5eedf'];
const mediaSizes=[1350,1920,1080];
function paint(canvas,data){
if(data.style===0){basic(canvas,data);return}
let {items,author,rank,color,style,format}=data,bonus=(data.bonus||'').trim(),bx=bonus?(format===2?50:60):0;
let title=data.title.trim()||'Moje pětka',square=format===2,story=format===1,dark=color===5;
const H=mediaSizes[format],h=story?1490:H;
canvas.width=1080;canvas.height=H;
const c=canvas.getContext('2d'),accent=dark?'#ffcd56':tones[color],black=dark?paper:ink,stock=dark?'#222125':paper,base=tints[color];
const fill=(col,x,y,w,z)=>{c.fillStyle=col;c.fillRect(x,y,w,z)};
// The year as a tilted tile, same mark as the site header; s is the text size
const yearRed=color===2?'#181714':'#ff5435',badge=(x,y,s,rot,bgc=yearRed,fgc='#fff')=>layer(x,y,rot,()=>{c.fillStyle=bgc;c.beginPath();c.roundRect(-s*1.2,-s*.66,s*2.4,s*1.32,s*.27);c.fill();set('2026',0,s*.06,s*2.1,s,'Heavy',fgc,'center',-.02)});
const rect=(col,x,y,w,z,r=3)=>{c.lineWidth=r;c.strokeStyle=col;c.strokeRect(x,y,w,z)};
function line(col,x,y,end,size=3,dash=[]){c.save();c.strokeStyle=col;c.setLineDash(dash);c.beginPath();c.moveTo(x,y);c.lineTo(end,y);c.lineWidth=size;c.stroke();c.restore()}
function circle(col,x,y,r){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=col;c.fill()}
// Wordmark with a faint extra p (top + pětka); returns its width
function mark(x,y,size,face,col,tracking,caps=false){let w=0;for(let [t,a,k] of [['to',1,1],['p',caps?.32:.24,.62],['pětka',1,1]]){if(caps)t=t.toLocaleUpperCase('cs');c.save();c.globalAlpha=a;set(t,x+w,y,999,size,face,col,'left',tracking);c.restore();w+=measure(t,face,size,tracking)*k}return w}
function layer(x,y,angle,fn){c.save();c.translate(x,y);c.rotate(angle);fn();c.restore()}
function measure(v,face,size,tracking){c.font=posterFont(size,face);c.letterSpacing=(size*tracking)+'px';return c.measureText(v).width}
function set(v,x,y,width,size,face='Heavy',col=black,align='left',tracking=-.03,lines=1){
if(!v)return;
let a=[v],m=measure(v,face,size,tracking);
if(lines>1&&m>width*1.35){
let words=v.split(/\s+/),best=m;
for(let i=1;i<words.length;i++){
let pair=[words.slice(0,i).join(' '),words.slice(i).join(' ')],k=Math.max(...pair.map(t=>c.measureText(t).width));if(k<best){best=k;a=pair}
}
if(a.length===1&&m>width*2.15){let chars=Array.from(v),n=Math.ceil(chars.length/2);a=[chars.slice(0,n).join(''),chars.slice(n).join('')]}
}
let fs=Math.min(size*(a.length===1?1:.76),size*width/Math.max(1,...a.map(t=>c.measureText(t).width)));
c.save();c.fillStyle=col;c.textAlign=align;c.textBaseline='middle';measure(v,face,fs,tracking);
a.forEach((v,i)=>c.fillText(v,x,y+(i-(a.length-1)/2)*fs*1.12+(face==='Italic'?-.05:0)*fs,width));c.restore()
}
const rankAt=i=>rank?'0'+(i+1):'★';
function blank(x,y,w,col){c.save();c.globalAlpha=.25;line(col,x,y,x+w,4);c.restore()}
const grainIt=(alpha=1)=>{c.save();c.resetTransform();c.globalAlpha=alpha;c.fillStyle=c.createPattern(grain,'repeat');c.fillRect(0,0,1080,H);c.restore()};
fill(base,0,0,1080,H);
if(story)c.translate(0,215);
if(style===1){
let head=square?277:355,foot=h-(square?120:156),step=(foot-head-bx)/5;
line(accent,60,44,1020,5);line(accent,60,54,1020,1.5);
mark(65,96,33,'Heavy',accent,.17,true);
set('◆',540,97,46,26,'Book',accent,'center');
badge(948,104,60,-.05,accent,stock);
set(title,540,(head+123)/2,924,square?114:152,'Italic',accent,'center',-.045,2);
line(accent,60,head,1020,2);
items.forEach((v,i)=>{
let y=head+step*(i+.5);
if(i)line(accent,502,head+i*step,578,1.7);
set(rankAt(i),75,y,80,37,'Italic',accent,'left',0);
if(v.trim())set(v.trim(),540,y,790,Math.min(72,step*.49),'Book',black,'center',-.04,2);
else blank(315+i%2*60,y,450-i%2*120,accent)
});
line(accent,60,foot,1020,2);
if(bonus){c.save();c.globalAlpha=.8;set('Čestné uznání: '+bonus,540,foot-bx/2,880,square?31:36,'Italic',accent,'center',-.01);c.restore()}
set(author||'Můj výběr',540,(foot+h)/2-12,850,54,'Italic',accent,'center');
line(accent,60,h-33,1020,5);
grainIt(.7)
}
if(style===2){
fill(palette[color],0,-220,1080,H+440);
let x=96,w=888,top=55,end=h-55;
c.save();c.beginPath();c.moveTo(x,top);for(let n=0;n<37;n++){let sx=x+n*24;c.lineTo(sx+12,top-12);c.lineTo(sx+24,top)}
for(let n=37;n>0;n--){let sx=x+n*24;c.lineTo(sx,end);c.lineTo(sx-12,end+12);c.lineTo(sx-24,end)}
c.closePath();c.fillStyle='#fffcf2';c.shadowColor='#210d0529';c.shadowBlur=22;c.shadowOffsetY=12;c.fill();c.restore();
let head=square?280:341,foot=h-(square?300:348),step=(foot-head-bx)/5;
mark(150,top+62,65,'Heavy',ink,-.03);badge(842,top+60,62,-.07);
line(ink,151,top+116,929,3,[14,10]);
set(title.toLocaleUpperCase('cs'),540,(head+top+116)/2,775,square?59:82,'Narrow',ink,'center',.015,2);
line(ink,151,head,929,4);
items.forEach((v,i)=>{
let y=head+(i+.5)*step;
set(rank?rankAt(i):'1×',152,y,94,41,'Code',ink);
if(v.trim())set(v.trim(),258,y,669,Math.min(53,step*.52),'Code',ink,'left',-.015,2);
else blank(258,y,330+(i%3)*78,ink)
});
line(ink,151,foot,929,3,[14,10]);
if(bonus){c.save();c.globalAlpha=.75;set('+ čestné uznání: '+bonus,151,foot-bx/2,778,square?27:31,'Code',ink,'left',.02);c.restore()}
set('CELKEM',151,foot+47,405,46,'Code',ink);
set(String(items.filter(x=>x.trim()).length)+' / 5',929,foot+47,235,46,'Code',ink,'right');
line(ink,151,foot+92,929,3);
set(author||'DÍKY, ROKU 2026!',540,foot+(square?132:144),760,39,'Code',ink,'center');
let seed=123;for(let ch of title+items.join(''))seed=(Math.imul(seed,31)+ch.charCodeAt(0))>>>0;
for(let i=238;i<842;){seed=(Math.imul(1664525,seed)+1013904223)>>>0;let bar=3+seed%9;fill(ink,i,foot+(square?169:202),bar,square?43:53);i+=bar+3+(seed>>10&7)}
grainIt(.85)
}
if(style===3){
const tint=dark?'#19191b':palette[color],blackInk='#141414',news='#f8f6e9',fg2=dark?news:blackInk,slab=dark?'#38373d':blackInk,head=square?286:358,foot=h-(square?135:185),step=(foot-head-bx)/5;
fill(tint,0,-220,1080,H+440);
function ripped(x,y,w,z,col,seed){
c.save();c.beginPath();c.moveTo(x,y);for(let i=0;i<w;i+=7)c.lineTo(x+i,y+Math.sin(i*seed)*3);c.lineTo(x+w,y);c.lineTo(x+w,y+z);
for(let i=w;i>=0;i-=9)c.lineTo(x+i,y+z+Math.cos(i*seed)*4);c.closePath();c.fillStyle=col;c.fill();c.restore()
}
layer(65,67,-.05,()=>{ripped(0,-29,244,67,news,3);mark(15,1,52,'Heavy',blackInk,-.06)});
badge(884,square?60:74,58,.06);
layer(532,head*.66,-.045,()=>{ripped(-480,-head*.21,956,head*.428,dark?news:blackInk,2);set(title.toLocaleUpperCase('cs'),-450,1,897,head*.27,'Narrow',dark?blackInk:news,'left',-.02,2)});
const P={white:'#fffdf6',news:news,kraft:'#dcc59c',red:'#e4452d',blue:'#2f4fa8',lemon:'#ffe66b',board:'#20382d',cream:'#efe4c6',brown:'#2b2118'};
const A=[0,1,2,3,4].filter(k=>k!==(dark?0:color)).map(k=>palette[k]);
const kind={0:'kino',8:'koncert',10:'misto',11:'cesta',5:'stream',1:'kazeta',19:'audio',6:'hra',2:'kniha',22:'deska',7:'radio',3:'jidlo',9:'podnik'}[data.n]||'vzkaz';
const code=s=>{let x=7;for(const ch of s)x=(Math.imul(x,31)+ch.charCodeAt(0))>>>0;return x};
let sd=code(title)+data.n*131+color*17;
const rnd=()=>(sd=(Math.imul(1664525,sd)+1013904223)>>>0)/4294967296;
const order=[0,1,2,3,4];for(let k=4;k>0;k--){const j=Math.floor(rnd()*(k+1));[order[k],order[j]]=[order[j],order[k]]}
const shift=Math.floor(rnd()*5),light=col=>{const n=parseInt(col.slice(1,7),16);return (n>>16)*.3+(n>>8&255)*.59+(n&255)*.11>150};
function body(col,path){c.save();c.shadowColor='#1a120840';c.shadowBlur=step*.09;c.shadowOffsetY=step*.035;c.fillStyle=col;c.beginPath();path();c.closePath();c.fill();c.restore()}
function end(x,a,b,type,dir){
const len=Math.abs(b-a),s=Math.sign(b-a);
if(type==='zig'){const n=Math.max(3,Math.round(len/13)),d=(b-a)/n;for(let j=0;j<n;j++){c.lineTo(x-dir*7,a+(j+.5)*d);c.lineTo(x,a+(j+1)*d)}}
else if(type==='scallop'){const n=Math.max(3,Math.round(len/22)),d=(b-a)/n;for(let j=0;j<n;j++)c.arc(x,a+(j+.5)*d,Math.abs(d)/2,-s*Math.PI/2,s*Math.PI/2,true)}
else if(type==='torn'){for(let k=6;k<len;k+=6){const yy=a+s*k;c.lineTo(x+dir*(Math.sin(yy*.9)*3+Math.sin(yy*.31+x)*4-4),yy)}c.lineTo(x,b)}
else if(type==='point'){c.lineTo(x+dir*len*.36,(a+b)/2);c.lineTo(x,b)}
else c.lineTo(x,b)
}
function slip(W,H,l,r,notch){const t=-H/2,b=H/2,k=H*.085;return()=>{
c.moveTo(0,t);if(notch){c.lineTo(notch-k,t);c.arc(notch,t,k,Math.PI,0,true)}c.lineTo(W,t);end(W,t,b,r,1);
if(notch){c.lineTo(notch+k,b);c.arc(notch,b,k,0,Math.PI,true)}c.lineTo(0,b);end(0,b,t,l,-1)}}
function ring(col,x,y,r,w){c.save();c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.stroke();c.restore()}
function bars(x,y,w,z,seed,col){for(let k=x;k<x+w-3;){seed=(Math.imul(1664525,seed)+1013904223)>>>0;const bar=Math.min(x+w-k,2+seed%6);fill(col,k,y,bar,z);k+=bar+2+(seed>>10&3)}}
function hatch(x,y,w,z,col,gap){c.save();c.beginPath();c.rect(x,y,w,z);c.clip();c.strokeStyle=col;c.lineWidth=gap*.5;for(let k=-z;k<w+z;k+=gap){c.beginPath();c.moveTo(x+k,y+z);c.lineTo(x+k+z,y);c.stroke()}c.restore()}
let low=0;
function wide(t,sub,over,max,H,face){const m=Math.max(measure(t,face,H*(sub?.4:.5),-.022),sub?measure(sub,'Book',H*.21,-.012):0);return Math.round(Math.min(max,Math.max(low,m+over)))}
const long=(t,sub,w,H,face)=>!!t&&measure(t,face,H*(sub?.4:.5),-.022)>w*1.35;
function words(t,sub,x,y,w,H,col,face,rows=2,track=-.022){
if(!t){blank(x+4,y,Math.min(w*.62,330),col);return}
if(sub){const two=rows>1&&long(t,sub,w,H,face);set(t,x,y-H*(two?.1:.14),w,H*(two?.38:.4),face,col,'left',track,two?2:1);set(sub,x,y+H*(two?.36:.23),w,H*(two?.17:.21),'Book',col,'left',-.012)}
else set(t,x,y,w,H*(track>0?.56:.5),face,col,'left',track,rows)
}
function piece(o,main,sub,no,Hf,max){
const H=Hf*(o.tall||1),lead=H*(o.stripes?.34:o.l==='point'?.34:0),rz=H*.92,pad=H*.15,dz=H*({bars:.74,stamp:.98}[o.side]||0)+(o.both?H*.34:0);
const face=o.face||'Heavy',txt=o.upper?main.toLocaleUpperCase('cs'):main,ink0=o.ink||blackInk,soft=o.soft||ink0;
const W=wide(txt,sub,lead+rz+dz+pad*2,max,H,face),path=slip(W,H,o.l,o.r,o.notch?lead+rz:0);
body(o.paper,path);
c.save();c.beginPath();path();c.clip();
if(o.band){fill(o.band,0,-H/2,W,H*.25);for(const k of [.2,.8])circle(tint,W*k,-H*.375,H*.05)}
if(o.lines){for(let k=-1;k<=2;k++)fill('#7fa3d955',0,k*H*.24+H*.05,W,2);fill('#e4452d88',lead+rz-4,-H/2,2.5,H)}
if(o.stripes){hatch(0,-H/2,lead-H*.08,H,o.stripes,H*.17);if(o.both)hatch(W-H*.26,-H/2,H*.26,H,o.stripes,H*.17)}
if(o.wood){c.lineWidth=H*.1;c.strokeStyle=o.wood;c.strokeRect(0,-H/2,W,H)}
if(o.stain)ring('#7a4a1e44',W-H*.62,H*.05,H*.34,H*.05);
c.restore();
if(o.frame){c.lineWidth=2.5;c.strokeStyle=ink0;c.strokeRect(H*.14,-H*.4,W-H*.28,H*.8)}
if(o.notch){c.save();c.strokeStyle=soft;c.lineWidth=2.5;c.setLineDash([7,7]);c.beginPath();c.moveTo(lead+rz,-H*.36);c.lineTo(lead+rz,H*.36);c.stroke();c.restore()}
if(o.l==='point'){circle(tint,H*.2,0,H*.07);ring(soft,H*.2,0,H*.07,2);c.save();c.strokeStyle='#8a7350';c.lineWidth=3;c.beginPath();c.moveTo(H*.2,0);c.quadraticCurveTo(-H*.1,-H*.1,-H*.42,-H*.5);c.stroke();c.restore()}
const rx=lead+rz/2+(o.frame?H*.08:0),drop=o.band?H*.12:0;
if(o.rank==='disc'){circle(o.fill||tint,rx,0,H*.3);set(no,rx,1,H*.42,H*.4,'Note',light(o.fill||tint)?blackInk:news,'center')}
else if(o.rank==='ring'){ring(ink0,rx,0,H*.29,3.5);set(no,rx,1,H*.4,H*.36,face==='Note'?'Note':'Heavy',ink0,'center')}
else if(o.rank==='tally'&&rank){c.save();c.strokeStyle=ink0;c.lineWidth=4.5;c.lineCap='round';const n=+no,g=H*.105,x1=rx-g*(Math.min(n,4)-1)/2;for(let k=0;k<Math.min(n,4);k++){c.beginPath();c.moveTo(x1+k*g+3,-H*.2);c.lineTo(x1+k*g-3,H*.2);c.stroke()}if(n>4){c.beginPath();c.moveTo(x1-g*.7,H*.12);c.lineTo(x1+g*3.7,-H*.12);c.stroke()}c.restore()}
else{if(o.rl)set(o.rl,rx,-H*.28,rz*.86,H*.155,'Code',soft,'center',.06);set(no,rx,(o.rl?H*.1:0)+drop,rz*.72,H*(o.rl?.5:o.band?.48:.56),o.numFace||'Heavy',o.numInk||ink0,'center')}
const tx=lead+rz+(o.notch?pad:o.frame?pad*.7:pad*.25),tw=W-tx-dz-pad;
const tape1=o.tall<.8,two=!tape1&&long(txt,sub,tw,H,face),cap=o.cap&&(o.band||!two);
if(cap)set(o.cap,o.band?W/2:tx,o.band?-H*.375:-H*.3,o.band?W*.5:tw,H*.155,'Code',o.band?news:soft,o.band?'center':'left',.09);
words(txt,sub,tx,(cap&&!o.band?H*.12:0)+drop,tw,H*(o.band?(two?.76:.92):cap?.92:1),ink0,face,tape1?1:2,tape1?.02:-.022);
if(o.side==='bars')bars(W-dz+H*.08,-H*.32,dz-H*.24,H*.64,code(main)||9,ink0);
if(o.side==='stamp')layer(W-dz*.5,0,-.2,()=>{ring(o.stamp,0,0,H*.37,4);ring(o.stamp,0,0,H*.29,1.5);set(o.mark,0,1,H*.5,H*.15,'Code',o.stamp,'center',.06)});
if(o.hole)circle(tint,W/2,H*.35,H*.07);
if(o.pin){circle('#1a120833',W/2+3,-H*.36,H*.09);circle(P.red,W/2,-H*.4,H*.09);circle('#ffffff99',W/2-H*.03,-H*.43,H*.025)}
if(o.tape)layer(W-H*.5,-H*.48,.09,()=>fill('#fffdf699',-H*.4,-H*.1,H*.8,H*.2))
}
const tickets=L=>[
{paper:P.white,notch:1,rl:L.rl[0],cap:L.caps[0],soft:'#6b675f',side:'bars'},
{paper:A[0],l:'scallop',r:'scallop',frame:1,rank:'ring',cap:L.caps[1]},
{paper:P.kraft,r:'zig',rl:L.rl[1],cap:L.caps[2],soft:'#5a4627',side:'stamp',stamp:'#c4321f',mark:L.mark},
{paper:slab,ink:news,soft:tint,r:'torn',rank:'disc',cap:L.caps[3]},
{paper:P.news,l:'zig',stripes:A[1],notch:1,rl:L.rl[2],cap:L.caps[4]}];
const sets={
kino:()=>tickets({caps:['KINO TOPĚTKA · SÁL 5','VSTUPENKA','LETNÍ KINO','PŮLNOČNÍ PROJEKCE','FILMOVÝ FESTIVAL'],rl:['ŘADA','ŘADA','DEN'],mark:'VSTUP'}),
koncert:()=>tickets({caps:['VSTUP NA STÁNÍ','VSTUPENKA','LETNÍ SCÉNA','KLUB · PO PŮLNOCI','FESTIVALOVÁ PÁSKA'],rl:['BRÁNA','ŘADA','DEN'],mark:'VSTUP'}),
cesta:()=>tickets({caps:['JÍZDENKA · 2. TŘÍDA','MÍSTENKA','ZPÁTEČNÍ','NOČNÍ SPOJ','PALUBNÍ LÍSTEK'],rl:['VŮZ','KOLEJ','GATE'],mark:'PLATÍ'}),
misto:()=>tickets({caps:['VSTUPENKA','ROZHLEDNA','POHLEDNICE','NOČNÍ PROHLÍDKA','TURISTICKÁ ZNÁMKA'],rl:['MÍSTO','MÍSTO','MÍSTO'],mark:'2026'}),
kniha:()=>[
{paper:'#fbf5e2',lines:1,rl:'SIGN.',hole:1,side:'stamp',stamp:P.blue,mark:'PŮJČENO'},
{paper:'#dfe9f3',rl:'REGÁL',cap:'KATALOG · 2026',notch:1},
{paper:P.white,l:'torn',rl:'SIGN.',side:'stamp',stamp:'#c4321f',mark:'VRÁTIT'},
{paper:'#f6dfe2',rl:'POLICE',cap:'ČÍTÁRNA',hole:1},
{paper:P.kraft,rl:'SIGN.',cap:'VÝPŮJČNÍ LÍSTEK',soft:'#5a4627',notch:1}],
jidlo:(L=['DENNÍ NABÍDKA','DNES DOPORUČUJEME','JEŠTĚ JEDNOU'])=>[
{paper:P.white,l:'point',rank:'ring',cap:L[0],soft:'#6b675f'},
{paper:P.board,ink:'#f4f1e6',soft:'#cfe3d2',wood:'#b98d56',face:'Note',numFace:'Note',cap:L[1]},
{paper:P.white,l:'zig',r:'zig',face:'Code',upper:1,rl:'KS',side:'bars'},
{paper:P.news,l:'zig',r:'zig',stripes:A[0],both:1,rank:'disc',fill:A[0]},
{paper:P.kraft,rank:'tally',stain:1,cap:L[2],soft:'#5a4627'}],
podnik:()=>sets.jidlo(['STÁLÝ HOST','DNES OTEVŘENO','ŠTAMGAST']),
vzkaz:()=>[
{paper:P.lemon,rank:'ring',face:'Note',tape:1},
{paper:P.white,band:P.red,cap:'ROK 2026',numInk:P.red},
{paper:P.white,l:'zig',lines:1,face:'Note',numFace:'Note',numInk:P.blue},
{paper:slab,ink:news,upper:1,face:'Narrow',tall:.74},
{paper:A[0],pin:1,rank:'disc',fill:news}]};
const cases={
kazeta:{end:1,tag:'C-90',rl:'STRANA',notes:['NAHLAS','','VÝBĚR 2026','',''],shell:['#1c1b1a','#e9e4d4','#2c2a28',A[1],'#1c1b1a']},
audio:{end:1,tag:'AUDIO',rl:'DÍL',notes:['NA CESTU','','','PŘED SPANÍM',''],shell:['#2c2a28','#1c1b1a','#e9e4d4','#1c1b1a',A[1]]},
hra:{end:2,tag:'SAVE',rl:'SLOT',notes:['HIGH SCORE','','1UP','',''],shell:['#c9c6bd','#2a2928',A[0],'#c9c6bd','#2a2928']}};
function spine(T,v,main,sub,no,H,max){
const shell=T.shell[v],ink1=light(shell)?blackInk:news,lab=[P.white,P.lemon,A[2],P.news,A[3]||P.white][v],band=[P.red,blackInk,blackInk,P.blue,P.red][v];
const rz=H*.9,ez=H*.6,W=wide(main,sub,rz+ez+H*(T.end===2?1.3:.4),max,H,'Note');
body(shell,()=>c.roundRect(0,-H/2,W,H,H*.07));
set(T.rl,rz/2,-H*.27,rz*.8,H*.13,'Code',ink1,'center',.08);set(no,rz/2,H*.1,rz*.7,H*.48,'Heavy',ink1,'center');
const lw=W-rz-ez;c.save();c.beginPath();c.roundRect(rz,-H*.37,lw,H*.74,H*.05);c.clip();fill(lab,rz,-H/2,lw,H);fill(band,rz,H*.25,lw,H*.045);fill(band,rz,H*.31,lw,H*.02);c.restore();
const tw=lw-H*.28-(T.end===2?H*.9:0),two=long(main,sub,tw,H*.84,'Note');
words(main,sub,rz+H*.14,-H*.05,tw,H*(two?.7:.84),blackInk,'Note');
set(T.tag,W-ez/2,-H*.2,ez*.8,H*.14,'Code',ink1,'center',.06);
c.save();c.globalAlpha=.45;
if(T.end===1)for(const k of [.34,.66]){ring(ink1,W-ez*k,H*.16,H*.085,3);circle(ink1,W-ez*k,H*.16,H*.025)}
else if(T.end===2)for(let k=0;k<4;k++)fill(ink1,W-ez*.8+k*ez*.17,H*.02,ez*.07,H*.3);
else for(let k=0;k<3;k++)fill(ink1,W-ez*.78,H*.04+k*H*.11,ez*.56,H*.04);
c.restore();
if(T.end===2){const u=H*.028,px=rz+lw-H*.16-u*25,py=-H*.05-u*3;for(let n=0;n<3;n++)for(const [a,b,w] of [[1,0,2],[4,0,2],[0,1,7],[1,3,5],[2,4,3],[3,5,1]])fill(n<3-(v%3)?P.red:'#00000022',px+n*u*9+a*u,py+b*u,w*u,u*(b===1?2:1))}
if(T.notes[v]&&!two)layer(rz+lw-H*.72,-H*.4,-.05,()=>{const w=measure(T.notes[v],'Code',H*.125,.06)+H*.2;fill(P.red,-w/2,-H*.1,w,H*.2);set(T.notes[v],0,1,w,H*.125,'Code',P.white,'center',.06)})
}
function tv(x,y,s,col){c.save();c.strokeStyle=col;c.fillStyle=col;c.lineWidth=s*.12;c.lineJoin='round';c.beginPath();c.roundRect(x,y-s*.36,s,s*.66,s*.14);c.stroke();c.beginPath();c.moveTo(x+s*.4,y-s*.17);c.lineTo(x+s*.66,y-s*.03);c.lineTo(x+s*.4,y+.11*s);c.closePath();c.fill();c.fillRect(x+s*.28,y+s*.38,s*.44,s*.1);c.restore()}
function stream(v,main,no,H,max,hit){
const paper=[P.white,A[0],dark?slab:'#1c1b1f',P.news,A[1]][v],ink1=light(paper)?blackInk:news,info=hit?.info||'';
const plat=hit&&typeof platforms!=='undefined'?platforms[hit.title]:'',sn=info.match(/(\d+)\. řad/);
const tag=sn?'ŘADA '+sn[1]:/^Novinka/.test(info)?'NOVINKA':/^Finále/.test(info)?'FINÁLE':'';
const rz=H*.9,tz=tag?measure(tag,'Code',H*.13,.08)+H*.5:H*.3,W=wide(main,'',rz+tz+H*.1,max,H,'Heavy');
body(paper,()=>c.roundRect(0,-H/2,W,H,H*.16));
circle(ink1,rz/2+H*.05,-H*.03,H*.31);set(no,rz/2+H*.05,-H*.02,H*.42,H*.4,'Heavy',paper,'center');
const tx=rz+H*.1,tw=W-tx-tz,two=long(main,'',tw,H*.86,'Heavy');
if(plat&&!two){tv(tx,H*.215,H*.24,ink1);set(plat.toLocaleUpperCase('cs'),tx+H*.33,H*.22,tw-H*.33,H*.16,'Code',ink1,'left',.07)}
words(main,'',tx,plat&&!two?-H*.1:-H*.04,tw,H*(two?.78:.86),ink1,'Heavy');
if(tag){const w=tz-H*.3;c.save();c.strokeStyle=ink1;c.lineWidth=2.5;c.beginPath();c.roundRect(W-tz+H*.08,-H*.32,w,H*.24,H*.12);c.stroke();c.restore();set(tag,W-tz+H*.08+w/2,-H*.2,w,H*.13,'Code',ink1,'center',.08)}
const bx=H*.14,bw=W-H*.28,p=.18+(code(main||'x')%73)/100;
c.save();c.globalAlpha=.18;fill(ink1,bx,H*.39,bw,H*.045);c.restore();fill(P.red,bx,H*.39,bw*Math.min(1,p),H*.045)
}
function disc(v,main,sub,no,H,max){
const sleeve=[P.news,A[0],blackInk,P.kraft,A[1]][v],lab=[P.red,P.news,tint,P.red,P.news][v],ink1=light(sleeve)?blackInk:news,R=H*.57,sx=R*1.52;
const W=wide(main,sub,sx+H*.45,max,H,'Heavy');
body('#161514',()=>c.arc(R,0,R,0,Math.PI*2));
for(const k of [.9,.78,.66,.54])ring('#ffffff1f',R,0,R*k,1.5);
circle(lab,R,0,R*.46);set(no,R,1,R*.6,R*.62,'Heavy',light(lab)?blackInk:news,'center');
c.save();c.translate(sx,0);body(sleeve,slip(W-sx,H));c.globalAlpha=.16;fill(ink1,0,-H/2,7,H);c.restore();
const two=long(main,sub,W-sx-H*.4,H,'Heavy');
if(!two)set(['STEREO · 33 OT.','LP · STRANA A','DELUXE EDICE','PRVNÍ LIS','2 LP'][v],sx+H*.2,-H*.3,W-sx-H*.4,H*.13,'Code',ink1,'left',.09);
words(main,sub,sx+H*.2,two?0:H*.09,W-sx-H*.4,H*(two?1:.88),ink1,'Heavy')
}
function dial(v,main,sub,no,H,max){
const glass=[P.cream,'#cfe3d2','#f2cf7a',P.brown,'#f4d9dd'][v],ink1=v===3?P.cream:P.brown,rz=H*.92;
const W=wide(main,sub,rz+H*.5,max,H,'Heavy');
body(glass,()=>c.roundRect(0,-H/2,W,H,H*.09));
c.fillStyle=ink1;c.beginPath();c.roundRect(H*.11,-H*.38,rz-H*.16,H*.76,H*.08);c.fill();
set(['VKV','SV','DV','KV','FM'][v],rz/2+H*.03,-H*.21,rz*.6,H*.13,'Code',glass,'center',.1);set(no,rz/2+H*.03,H*.1,rz*.6,H*.42,'Heavy',glass,'center');
words(main,sub,rz+H*.12,-H*.12,W-rz-H*.3,H*.8,ink1,'Heavy',1);
let k=0;for(let x=rz+H*.14;x<W-H*.16;x+=H*.09){const z=k++%5?H*.07:H*.14;fill(ink1,x,H*.4-z,2,z)}
const nx=rz+H*.3+(code(main||'x')%997)/997*(W-rz-H*.7);fill(P.red,nx-2,H*.14,4,H*.3);circle(P.red,nx,H*.14,H*.035)
}
items.forEach((raw,i)=>{
const y=head+(i+.5)*step,v=order[i],H=step*.86,x0=50+[0,30,10,40,18][(i+shift)%5],max=1036-x0,no=rank?String(i+1):'★';
low=max*[.8,.92,.74,.97,.86][(i+shift+2)%5];
let main=raw.trim(),sub='';const parts=main.split(' · ');
if(parts.length===2&&[1,2,19,22].includes(data.n))[main,sub]=parts;
layer(x0,y,[.02,-.027,.013,-.019,.024][(i+shift)%5],()=>{
const hit=typeof matchCover==='function'?matchCover(data,i):null;
if(kind==='stream')stream(v,raw.trim(),no,H,max,hit);
else if(cases[kind])spine(cases[kind],v,main,sub,no,H,max);
else if(kind==='deska')disc(v,main,sub,no,H,max);
else if(kind==='radio')dial(v,main,sub,no,H,max);
else{
const o={...sets[kind]()[v]};
if(kind==='kino'&&hit?.date&&o.cap)o.cap+=' · '+hit.info.split(' · ')[0];
piece(o,main,sub,no,H,max)
}
})
});
if(bonus)layer(94,foot-bx/2+2,.018,()=>{const t='Čestné uznání: '+bonus,w=Math.min(760,measure(t,'Book',32,-.01)+40);fill('#00000026',3,-20,w,46);fill(news,0,-23,w,46);fill('#ffffff99',w-34,-31,48,16);c.save();c.globalAlpha=.8;set(t,20,0,w-40,32,'Book',blackInk,'left',-.01);c.restore()});
layer(69,foot+50,-.07,()=>{set('★ ★ ★ ★ ★',0,0,335,44,'Heavy',fg2);line(fg2,0,39,324,8)});
layer(989,foot+40,-.042,()=>set(author||'Moje pětka',0,0,561,61,'Note',fg2,'right'));
grainIt(1)
}
if(style===4){
const head=square?230:278,foot=h-(square?109:136),step=(foot-head-bx)/5;
fill(dark?'#151519':'#fffdf7',0,-220,1080,H+440);
fill(palette[color],0,-220,1080,head+217);
badge(54+mark(54,58,44,'Code',black,-.03)+88,60,48,-.06);
set(title,50,(head+80)/2,974,square?103:128,'Heavy',black,'left',-.055,2);
items.forEach((v,i)=>{
let y=head+step*i,s=step-16,auto=coverArt(data,i),photo=pictures.get(data.photos?.[i])||auto;
let x=54,iw=Math.round(s*([0,5,2].includes(data.n)?.79:1.04));
c.save();c.translate(x,y+8);c.beginPath();c.rect(0,0,iw,s);c.clip();
if(photo?.naturalWidth){
let scale=(auto?Math.min:Math.max)(iw/photo.width,s/photo.height);
c.drawImage(photo,(iw-photo.width*scale)/2,(s-photo.height*scale)/2,photo.width*scale,photo.height*scale)
}else{
c.scale(iw/200,s/160);const a=palette[(color+i+1)%5],b=palette[(color+i+3)%5];fill(a,0,0,200,160);
if(i===0){circle(ink,100,80,72);circle(b,100,80,25);circle(ink,100,80,6);for(let k=0;k<6;k++){c.strokeStyle='#fff5';c.lineWidth=1;c.beginPath();c.arc(100,80,37+k*5,3.8,5.3);c.stroke()}}
if(i===1){circle(b,145,48,31);for(let k=0;k<6;k++){c.beginPath();c.moveTo(-2,170);c.lineTo(-2,45+k*15);c.bezierCurveTo(45,0+k*19,113,144+k*10,207,67+k*15);c.lineTo(207,170);c.fillStyle=k%2?b:ink;c.fill()}}
if(i===2){for(let k=0;k<10;k++)layer(100,80,k*.628,()=>{c.fillStyle=b;c.beginPath();c.ellipse(0,45,19,40,0,0,Math.PI*2);c.fill()});circle(ink,100,80,26)}
if(i===3){for(let j=0;j<4;j++)for(let k=0;k<5;k++)if((j+k)%2)fill(ink,k*40,j*40,40,40);circle(b,100,80,43)}
if(i===4){for(let j=0;j<6;j++){circle(j%2?b:ink,100,154,120-j*19)}}
}
c.restore();
let tx=x+iw+32;
if(rank)set(rankAt(i),1019,y+step/2,80,43,'Code',dark?paper:accent,'right');
const parts=v.split(' · ');
if(parts.length===2&&[1,2,19,22].includes(data.n)){
const width=(rank?919:1026)-tx;
set(parts[0],tx,y+step*.375,width,Math.min(58,step*.32),'Heavy',black,'left',-.024,2);
set(parts[1],tx,y+step*.77,width,Math.min(39,step*.225),'Regular',black,'left',-.015)
}else if(v.trim())set(v.trim(),tx,y+step*.5,(rank?919:1026)-tx,Math.min(67,step*.445),'Heavy',black,'left',-.024,2);
else blank(tx,y+step*.5,381-i%2*85,black);
line(black,tx,y+step,1026,1.8)
});
if(bonus){c.save();c.globalAlpha=.72;set('Čestné uznání: '+bonus,54,foot-bx/2,970,square?30:34,'Book',black,'left',-.01);c.restore()}
set(author||'Moje galerie',1024,(foot+h)/2,720,51,'Heavy',black,'right');
for(let i=0;i<5;i++)fill(palette[(i+color)%6],54+38*i,(foot+h)/2-15,32,32)
}
}
