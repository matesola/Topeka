// Link preview image for a shared pětka: the real card plus a call to make your own
const {createCanvas}=require('@napi-rs/canvas');
const {render,info}=require('./_lib/render.js');
const {decode}=require('./_lib/code.js');
function fit(x,text,font,size,max){let s=size;do{x.font=font.replace('S',s);s-=2}while(x.measureText(text).width>max&&s>20);return x.font}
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
    x.fillStyle=ink;x.font='840 46px Allo';x.fillText('topětka',60,92);
    const bw=x.measureText('topětka').width;
    x.lineWidth=2.5;x.strokeStyle=ink;x.beginPath();x.ellipse(60+bw+52,78,40,20,-0.17,0,Math.PI*2);x.stroke();
    x.font='650 22px Allo';x.textAlign='center';x.fillText('2026',60+bw+52,86);x.textAlign='left';
    x.font='460 36px Allo';x.fillStyle='#56544d';x.fillText(d.author.trim()?d.author.trim()+' · top 5':'Moje top 5',62,218);
    x.fillStyle=ink;fit(x,d.title.trim(),'790 Spx Allo',120,560);x.fillText(d.title.trim(),56,330);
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
