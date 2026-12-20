// Link preview image for a shared pětka: the real card plus a call to make your own
const {createCanvas}=require('@napi-rs/canvas');
const {render,info}=require('./_lib/render.js');
const {decode}=require('./_lib/code.js');
function fit(x,text,font,size,max){let s=size;do{x.font=font.replace('S',s);s-=2}while(x.measureText(text).width>max&&s>=24);while(text.length>1&&x.measureText(text).width>max)text=text.slice(0,-2)+'…';return text}
// Title in up to 3 lines of max px; a word wider than a line is broken inside, the last resort is an ellipsis
// Title in up to 3 lines that fit max px wide and maxH px tall. Whole words first: the size shrinks
// before any word is broken; breaking inside a word and the ellipsis are last resorts.
function wrap(x,text,max,rows,maxH){
  const fit=(size,split,any)=>{
    x.font='790 '+size+'px Allo';const lines=[''];
    for(const word of text.split(/\s+/)){
      let w=word;
      const t=(lines[lines.length-1]+' '+w).trim();
      if(x.measureText(t).width<=max){lines[lines.length-1]=t;continue}
      if(lines[lines.length-1])lines.push('');
      if(x.measureText(w).width>max){
        if(!split)return null;
        while(x.measureText(w).width>max){let k=w.length;while(k>1&&x.measureText(w.slice(0,k)+'-').width>max)k--;lines[lines.length-1]=w.slice(0,k)+'-';lines.push('');w=w.slice(k)}
      }
      lines[lines.length-1]=w;
    }
    return any||lines.length<=rows&&lines.length*size*1.02<=maxH?lines:null;
  };
  for(const split of [false,true])for(let size=120;size>=(split?32:44);size-=4){const lines=fit(size,split);if(lines)return {size,lines}}
  let lines=fit(32,true,true);
  if(lines.length>rows){lines=lines.slice(0,rows);let l=lines[rows-1].replace(/-$/,'');while(l&&x.measureText(l+'…').width>max)l=l.slice(0,-1);lines[rows-1]=l+'…'}
  return {size:32,lines};
}
module.exports=async(req,res)=>{
  const d=decode(req.query.code);
  if(!d){res.statusCode=302;res.setHeader('Location','/og.jpg?v=2');return res.end()}
  try{
    const api=await info();
    const card=await render({...d,format:0});
    const W=1200,H=630,c=createCanvas(W,H),x=c.getContext('2d');
    x.fillStyle='#faf9f4';x.fillRect(0,0,W,H);
    const accent=d.color===5?'#ffda42':api.palette[d.color],ink='#181714';
    x.fillStyle=accent;x.fillRect(0,H-16,W,16);
    x.fillStyle=ink;x.font='840 46px Allo';let bw=0;
    for(const [t,a,k] of [['to',1,1],['p',.24,.62],['pětka',1,1]]){x.globalAlpha=a;x.fillText(t,60+bw,92);bw+=x.measureText(t).width*k}x.globalAlpha=1;
    // Same mark as the site header: the year on a small tilted red tile
    x.save();x.translate(60+bw+40,76);x.rotate(-4*Math.PI/180);x.fillStyle='#ff5435';x.beginPath();x.roundRect(-38,-21,76,42,12);x.fill();
    x.fillStyle='#fff';x.font='720 25px Allo';x.textAlign='center';x.fillText('2026',0,9);x.restore();
    x.fillStyle='#56544d';x.fillText(fit(x,d.author.trim()?d.author.trim()+' · top 5':'Moje top 5','460 Spx Allo',36,560),62,192);
    x.fillStyle=ink;
    // Title block lives between the signature line (y 192) and "Jaká je tvoje?": centred on 330, never above 232
    const {size,lines}=wrap(x,d.title.trim(),560,3,180);
    const lh=size*1.02,top=Math.min(Math.max(232+size*.72,330-(lines.length-1)*lh/2+size*.36),418-(lines.length-1)*lh);lines.forEach((l,k)=>x.fillText(l,56,top+k*lh));
    x.font='460 30px Allo';x.fillStyle='#56544d';x.fillText('Jaká je tvoje?',62,470);
    x.font='780 44px Allo';x.fillStyle=ink;x.fillText('topetka.cz',62,526);
    const ch=574,cw=Math.round(card.width*ch/card.height);
    x.save();x.translate(W-cw/2-62,H/2-4);x.rotate(0.035);
    x.shadowColor='rgba(40,28,10,.28)';x.shadowBlur=34;x.shadowOffsetY=14;
    x.fillStyle='#000';x.fillRect(-cw/2,-ch/2,cw,ch);x.shadowColor='transparent';
    x.drawImage(card,-cw/2,-ch/2,cw,ch);x.restore();
    const buf=await c.encode('jpeg',88);
    res.setHeader('Content-Type','image/jpeg');
    res.setHeader('Cache-Control','public, max-age=86400, s-maxage=31536000, immutable');
    res.end(buf);
  }catch(e){console.error(e);res.statusCode=302;res.setHeader('Location','/og.jpg?v=2');res.end()}
};
