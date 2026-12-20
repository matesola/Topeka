const looks=['Plakát','Editorial','Účtenka','Koláž','Galerie'];
const pictures=new Map();
const tones=['#ac441b','#5840a2','#be2f1e','#196648','#a32058','#151417'];
const tints=['#f7edd1','#ebe6f6','#ffebe0','#e4eee6','#fae6e9','#191820'];
const mediaSizes=[1350,1920,1080];
function paint(canvas,data){
if(data.style===0){basic(canvas,data);return}
let {items,author,rank,color,style,format}=data;
let title=data.title.trim()||'Moje pětka',square=format===2,story=format===1,dark=color===5;
const H=mediaSizes[format],h=story?1490:H;
canvas.width=1080;canvas.height=H;
const c=canvas.getContext('2d'),accent=dark?'#ffcd56':tones[color],black=dark?paper:ink,stock=dark?'#222125':paper,base=tints[color];
const fill=(col,x,y,w,z)=>{c.fillStyle=col;c.fillRect(x,y,w,z)};
const rect=(col,x,y,w,z,r=3)=>{c.lineWidth=r;c.strokeStyle=col;c.strokeRect(x,y,w,z)};
function line(col,x,y,end,size=3,dash=[]){c.save();c.strokeStyle=col;c.setLineDash(dash);c.beginPath();c.moveTo(x,y);c.lineTo(end,y);c.lineWidth=size;c.stroke();c.restore()}
function circle(col,x,y,r){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=col;c.fill()}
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
let head=square?277:355,foot=h-(square?120:156),step=(foot-head)/5;
line(accent,60,44,1020,5);line(accent,60,54,1020,1.5);
set('TOPĚTKA',65,96,310,33,'Heavy',accent,'left',.17);
set('◆',540,97,46,26,'Book',accent,'center');
set('2026',1015,96,190,35,'Code',accent,'right',.08);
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
let head=square?280:341,foot=h-(square?300:348),step=(foot-head)/5;
set('topětka',150,top+62,340,65,'Heavy',ink,'left',-.03);set('ROK 2026',929,top+60,350,34,'Code',ink,'right');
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
set('CELKEM',151,foot+47,405,46,'Code',ink);
set(String(items.filter(x=>x.trim()).length)+' / 5',929,foot+47,235,46,'Code',ink,'right');
line(ink,151,foot+92,929,3);
set(author||'DÍKY, ROKU 2026!',540,foot+(square?132:144),760,39,'Code',ink,'center');
let seed=123;for(let ch of title+items.join(''))seed=(Math.imul(seed,31)+ch.charCodeAt(0))>>>0;
for(let i=238;i<842;){seed=(Math.imul(1664525,seed)+1013904223)>>>0;let bar=3+seed%9;fill(ink,i,foot+(square?169:202),bar,square?43:53);i+=bar+3+(seed>>10&7)}
grainIt(.85)
}
if(style===3){
const tint=dark?'#ffe152':palette[color],blackInk='#141414',news='#f8f6e9',head=square?286:358,foot=h-(square?135:185),step=(foot-head)/5;
fill(tint,0,-220,1080,H+440);
function ripped(x,y,w,z,col,seed){
c.save();c.beginPath();c.moveTo(x,y);for(let i=0;i<w;i+=7)c.lineTo(x+i,y+Math.sin(i*seed)*3);c.lineTo(x+w,y);c.lineTo(x+w,y+z);
for(let i=w;i>=0;i-=9)c.lineTo(x+i,y+z+Math.cos(i*seed)*4);c.closePath();c.fillStyle=col;c.fill();c.restore()
}
layer(65,67,-.05,()=>{ripped(0,-29,244,67,news,3);set('topětka',15,1,206,55,'Heavy',blackInk,'left',-.06)});
layer(888,square?56:69,.07,()=>{rect(blackInk,-114,-36,227,77,6);set('2026',0,1,185,55,'Code',blackInk,'center')});
layer(532,head*.66,-.045,()=>{ripped(-480,-head*.21,956,head*.428,blackInk,2);set(title.toLocaleUpperCase('cs'),-450,1,897,head*.27,'Narrow',news,'left',-.02,2)});
items.forEach((v,i)=>{
let y=head+(i+.5)*step;
layer(116,y,[.12,-.15,.06,.03,-.12][i],()=>{
circle(blackInk,0,0,step*.34);set(rank?String(i+1):'★',0,1,step*.56,step*.55,'Note',tint,'center')
});
let face=i%2?'Code':'Heavy',fs=step*.47,sz=Math.min(798,Math.max(380,measure(v||'..............',face,fs,-.045)+63));
layer(198,y,[.017,-.025,.012,-.018,.021][i],()=>{
ripped(0,-step*.38,sz,step*.76,i===2?blackInk:news,i+1);
if(v.trim())set(v.trim(),22,0,sz-44,fs,face,i===2?news:blackInk,'left',-.016,2);
else blank(30,0,sz-70,i===2?news:blackInk)
})
});
layer(69,foot+50,-.07,()=>{set('★ ★ ★ ★ ★',0,0,335,44,'Heavy',blackInk);line(blackInk,0,39,324,8)});
layer(989,foot+40,-.042,()=>set(author||'Moje pětka',0,0,561,61,'Note',blackInk,'right'));
grainIt(1)
}
if(style===4){
const head=square?230:278,foot=h-(square?109:136),step=(foot-head)/5;
fill(dark?'#151519':'#fffdf7',0,-220,1080,H+440);
fill(palette[color],0,-220,1080,head+217);
set('topětka   /   2026',54,54,760,38,'Code',black);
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
set(author||'Moje galerie',1024,(foot+h)/2,720,51,'Heavy',black,'right');
for(let i=0;i<5;i++)fill(palette[(i+color)%6],54+38*i,(foot+h)/2-15,32,32)
}
}
