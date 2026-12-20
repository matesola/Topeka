function posterFont(size,role){
const weights={Heavy:'770',Book:'425',Note:'italic 700',Italic:'italic 400',Narrow:'900',Code:'520'};
return (weights[role]||'520')+' '+size+'px Allo,sans-serif'
}
const ink='#181714', paper='#fffdf3';
// Index 5 is the dark one; new pastels go after it so old links keep their colour
const palette=['#ffda42','#b9acff','#ff694c','#a8e7bf','#ffb8d5','#19191b','#a6d8ff','#ffc79e','#d6ef8e','#93e4dc','#f0e3c4'];
const colornames=['Slunce','Šeřík','Rajče','Máta','Žvýkačka','Noc','Obloha','Meruňka','Pistácie','Laguna','Písek'];
const hand=`<g transform="rotate(12 85 80)" stroke="#181714" stroke-linecap="round" stroke-linejoin="round">
<path fill="#ff5435" stroke-width="4.3" d="M56 133Q39 126 32 107L13 81C1 65 14 53 27 62L45 77 25 36C18 20 35 13 44 26L64 58 54 17C51 1 70 -1 76 14L87 52 88 17C88 1 108 1 110 18L109 60 124 35C133 21 148 31 142 47L125 91Q122 125 97 136Q83 147 56 133Z"/>
<g fill="#181714" stroke="none"><ellipse cx="70" cy="85" rx="5" ry="10"/><ellipse cx="92" cy="85" rx="5" ry="10"/></g>
<path d="M57 102Q79 130 104 99M54 105L60 99M101 96L107 101" stroke-width="4" fill="none"/>
<g fill="none" stroke-width="4"><path d="M9 34L2 30M19 19L13 10M149 11L155 3M153 23L164 19M141 94L153 91M140 107L152 112"/></g></g>`;
const paths={
stack:'M12 3 2 8l10 5 10-5z M2 12l10 5 10-5M2 16l10 5 10-5',
pen:'m4 15 12-12q1-1 2 0l3 3q1 1 0 2L9 20l-7 2zM13 6l5 5M4 15l5 5',
prev:'m15 6-6 6 6 6',next:'m9 6 6 6-6 6',up:'m6 15 6-6 6 6',down:'m6 9 6 6 6-6',
film:'M3 9h18v10q0 2-2 2H5q-2 0-2-2ZM3 9 2 5l17-3 1 4zM7 4l3 3M14 3l3 3',
music:'M9 17V5l12-2v12M9 17a3.5 3 0 1 1-7 0 3.5 3 0 0 1 7 0Zm12-2a3.5 3 0 1 1-7 0 3.5 3 0 0 1 7 0ZM9 9l12-2',
books:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
food:'M7 2v7M3 2v6q0 4 4 4t4-4V2M7 12v10M20 22V2q-5 3-5 12h5',
heart:'M12 21 3.8 13C-2 6 7 0 12 7c5-7 14-1 8.2 6Z',
add:'M12 4v16M4 12h16',close:'M5 5l14 14M5 19 19 5',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
home:'M3 11 12 3l9 8v10h-6v-8H9v8H3z',
share:'M12 15V2m-5 5 5-5 5 5M6 10H3v11h18V10h-3',
download:'M12 3v12m-5-5 5 5 5-5M3 16v5h18v-5',
copy:'M8 8h13v13H8zM15 5V3H3v12h2',
type:'M3 7V4h12v3M9 4v16M5 20h8M14 11h7M17.5 11v9M15 20h5',
eye:'M2 12q10-16 20 0-10 16-20 0Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
grip:'M5 9h14M5 15h14',
game:'M6.5 8h11a4.5 4.5 0 0 1 4.5 4.5v1.2a3.3 3.3 0 0 1-6 1.9L14.6 14H9.4L8 15.6a3.3 3.3 0 0 1-6-1.9v-1.2A4.5 4.5 0 0 1 6.5 8ZM7.5 10.2v4M5.5 12.2h4M15.5 11.5h.01M17.8 13.2h.01',
trash:'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7'
};
function icon(key){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[key]+'"/></svg>'}
const mascots={
film:`<g transform="rotate(11 100 100)">
<path d="M45 87C19 83 21 56 37 52Q28 26 57 29Q69 3 91 19Q112 -3 127 23Q157 15 155 43Q181 43 171 64Q192 86 158 93Z"/>
<path d="M49 55q1-14 16-10m23-9q14-14 22 1m21 19q8-11 17-2M70 69q4-14 15-10m21 10q8-18 17-7" fill="none" stroke-width="4"/>
<path d="M38 81H165L148 180Q97 188 55 180Z"/>
<path fill="INK" d="M47 86h12l11 95-13-2zM79 88h13l2 95H84zM113 88h13l-6 94-11 1zM147 88h15l-16 91-11 2z" stroke="none"/>
<rect x="34" y="76" width="136" height="13" rx="5"/>
<path d="M42 102H92l8 6 9-6h49l-6 26q-1 9-13 9h-18q-10 0-12-10l-3-10H95l-3 10q-2 10-12 10H62q-10-1-13-10Z" fill="INK"/>
<path stroke="PAPER" stroke-width="3.6" d="m60 121 8-11m0 16 11-16m42 11 8-11m0 16 11-16"/>
<path fill="PAPER" stroke-width="3.5" d="M82 149q17 8 37-3-9 31-37 3Z"/>
</g>
<path d="M14 88v22M4 99h20m150 21v23m-11-11h23M16 40l-6-7m16-3-3-10M173 16l5-8M181 27l11-3" stroke-width="5"/>`,
music:`<g transform="rotate(-12 100 100)"><circle cx="97" cy="104" r="77" fill="INK"/><g stroke="PAPER" fill="none" stroke-width="3"><path d="M33 95q6-43 50-54M42 96q8-38 41-45m76 63q-5 44-50 54m41-54q-6 37-41 45"/></g><circle cx="97" cy="104" r="40"/><path d="M85 91v10m23-10v10M78 112q19 28 38 0" fill="none"/></g><path d="M155 50V17l30-6v24" fill="none"/><ellipse cx="147" cy="51" rx="9" ry="7" fill="INK"/><ellipse cx="177" cy="37" rx="9" ry="7" fill="INK"/><path d="M12 22v23M2 34h21m153 110v24m-12-12h24"/>`,
books:`<g transform="rotate(9 100 100)"><path d="M15 66h169v106q-43-13-84 6-43-20-85-7Z" fill="INK"/><path d="M100 67q-35-24-77-16v109q36-8 77 10 31-19 76-10V51q-47-10-76 16v103Z"/><path d="M34 40q35-4 60 16m70-16q-38-2-56 16M66 90v13m65-13v13M76 117q23 29 47 0" fill="none"/></g><path d="M38 16v18M29 25h18M163 24V4m-10 10h20M12 147l-8 6"/>`,
food:`<g transform="rotate(-9 100 100)"><path d="M28 144q-9-53 53-76t91 41q15 43-6 51-65 26-138-16Z"/><path d="M36 116q-9-36 29-52 10-34 45-24 34-10 42 21 32 15 14 52-31 34-66 16-37 15-64-13Z"/><path d="M17 131q89 24 166 0l-7 20q-66 43-146 1Z" fill="INK"/><path d="M79 84v12m42-12v12m-34 7q13 19 26 0M97 40q-6-24 14-33m-8 15q18-17 33 0-14 11-33 0Z" fill="none"/></g><path d="M16 50v20M6 60h20m147-34v22m-10-11h20"/>`,
heart:`<g transform="rotate(10 100 100)"><path d="M100 180Q7 118 18 67 34 4 100 57 165 0 182 66q10 53-82 114Z"/><path d="M79 84v15m42-15v15m-48 12q29 44 55-1M35 74q0-20 18-22" fill="none"/></g><path d="M14 19v21M4 30h20m139 97v24m-12-12h24M104 21l-2-13m14 16 8-12"/>`,
star:`<g transform="rotate(-9 100 100)"><path d="M100 9 127 65 189 73 143 118 154 181 100 151 44 181 55 118 10 73 73 65Z"/><path d="M80 86v12m38-12v12m-39 14q21 27 40 0" fill="none"/></g><path d="M18 28v21M8 38h20m145 82v24m-12-12h24"/>`
};
const sprites={};
function loadArt(){return Promise.all(Object.entries(mascots).map(([k,v])=>new Promise(resolve=>{
let img=new Image();sprites[k]=img;img.onload=resolve;img.onerror=resolve;
img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="720" height="720" viewBox="0 0 200 200" stroke="INK" stroke-width="5.6" fill="PAPER" stroke-linecap="round" stroke-linejoin="round">'.concat(v,'</svg>').replaceAll('INK',ink).replaceAll('PAPER',paper));
})))}
const grain=document.createElement('canvas');grain.width=grain.height=260;
const gx=grain.getContext('2d'),noise=gx.createImageData(260,260);
for(let i=0;i<noise.data.length;i+=4){let n=Math.random()*255;noise.data.set([n,n,n,Math.random()*21],i)}
gx.putImageData(noise,0,0);
function basic(canvas,data){
const {items,title,author,color,style,format,rank,art}=data,bonus=(data.bonus||'').trim();
const H=[1350,1920,1080][format], width=1080, dark=color===5, fg=dark?paper:ink, bg=palette[color];
canvas.width=width;canvas.height=H;
const c=canvas.getContext('2d');c.fillStyle=bg;c.fillRect(0,0,width,H);
c.strokeStyle=fg;c.fillStyle=fg;c.lineCap='round';c.lineJoin='round';
function line(x,y,end,weight=3){c.lineWidth=weight;c.beginPath();c.moveTo(x,y);c.lineTo(end,y);c.stroke()}
function txt(s,x,y,size,face='Heavy',max=960,tracking=-.05,bold=0,align='left'){
c.save();c.textAlign=align;c.textBaseline='alphabetic';
c.font=posterFont(size,face);c.letterSpacing=(size*tracking)+'px';
let actual=Math.min(size, size*max/Math.max(1,c.measureText(s).width));
c.font=posterFont(actual,face);c.letterSpacing=(actual*tracking)+'px';
if(bold){c.lineWidth=actual*bold;c.strokeText(s,x,y,max)}
c.fillText(s,x,y,max);c.restore();
}
function star(x,y,r){c.beginPath();for(let i=0;i<10;i++){let a=Math.PI*i/5-1.57,rad=i%2?r*.48:r;c.lineTo(x+Math.cos(a)*rad,y+Math.sin(a)*rad)}c.closePath();c.fill()}
const square=format===2,story=format===1,book=style===1, offset=story?213:0;
c.translate(0,offset);
const top=square?75:99, start=square?295:393, step0=square?129:story?178:156, bottom=start+step0*5, step=bonus?step0-(square?11:12):step0;

// Wordmark with a faint extra p: to + p + pětka reads top + pětka
{let cx=59;const sz=square?53:64;for(const [t,a,k] of [['to',1,1],['p',.24,.62],['pětka',1,1]]){c.save();c.globalAlpha=a;txt(t,cx,top,sz,'Heavy',999,-.025,0);c.font=posterFont(sz,'Heavy');c.letterSpacing=(sz*-.025)+'px';cx+=c.measureText(t).width*k;c.restore()}}
// The year as the site brand shows it: a tilted red tile (black on the red Rajče card)
c.save();c.translate(905,top-20);c.rotate(-.07);c.fillStyle=color===2?ink:'#ff5435';c.beginPath();c.roundRect(-112,-49,224,98,24);c.fill();c.fillStyle='#fff';txt('2026',0,21,62,'Heavy',190,-.02,0,'center');c.restore();
const titleFont=book?'Book':'Heavy',name=title||'Moje pětka',sz=square?154:198;
const sp=square?171:236,available=952-sp;
const split=(str,len)=>{
let words=str.split(' '),at=0,d=Infinity;
for(let i=1;i<words.length;i++){let left=words.slice(0,i).join(' '),score=Math.abs(left.length-len);if(score<d){at=i;d=score}}
return at?[words.slice(0,at).join(' '),words.slice(at).join(' ')]:[str];
};
let lines=name.length>11?split(name,name.length/2):[name];
if(lines.length===2){
let h=square?81:103;
lines.forEach((s,i)=>txt(s,54,start-(square?35:45)-(1-i)*h,h*.96,titleFont,available,-.028,0))
}else txt(name,50,start-(square?55:76),sz,titleFont,available,-.025,0);
if(!book){let sprite=sprites[art]||sprites.star;if(sprite?.naturalWidth)c.drawImage(sprite,1026-sp,start-sp-(square?10:14),sp,sp)}
else{c.save();c.translate(1033-sp/2,start-sp/2-20);c.rotate(.19);star(0,0,sp*.39);c.restore()}
line(63,start,1017,5);
items.forEach((label,i)=>{
let mid=start+(i+.5)*step;
if(rank){
if(book)txt('0'+(i+1),65,mid+16,46,'Code',90);
else{c.save();c.translate(109,mid);c.rotate([-.14,.09,-.09,.07,-.12][i]);c.lineWidth=4;c.beginPath();c.ellipse(0,0,42,40,0,0,Math.PI*2);c.stroke();txt(String(i+1),-2,19,53,'Note',68,0,0,'center');c.restore()}
}else star(109,mid,32);
let face=book?'Book':'Heavy',s=label.trim();if(s){
let fs=square?63:72;
c.font=posterFont(fs,face);c.letterSpacing='-2px';
let parts=c.measureText(s).width>1150?split(s,s.length/2):[s];
if(parts.length===1&&c.measureText(s).width>1890){let a=Array.from(s);parts=[a.slice(0,Math.ceil(a.length/2)).join(''),a.slice(Math.ceil(a.length/2)).join('')]}
if(parts.length===1)txt(s,195,mid+fs*.32,fs,face,817,-.018,0);
else parts.forEach((t,j)=>txt(t,195,mid+fs*(j*.74-.14),fs*.71,face,817,-.035))
}else{c.save();c.globalAlpha=.22;line(198,mid,525+(i%3)*93,6);c.restore()}
line(63,start+(i+1)*step,1017,i===4?5:2.5);
});
if(bonus){c.save();c.globalAlpha=.78;txt('Čestné uznání: '+bonus,66,bottom-(square?13:15),square?31:36,'Book',950,-.01,0);c.restore()}
const foot=bottom+(square?77:92);
for(let k=0;k<5;k++)star(88+k*60,foot,27);
c.translate(1012,foot+14);c.rotate(-.046);txt(author||'Moje pětka',0,0,square?55:60,'Note',600,-.02,0,'right');
c.resetTransform();c.fillStyle=c.createPattern(grain,'repeat');c.fillRect(0,0,width,H);
}
