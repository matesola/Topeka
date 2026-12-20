const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const SITE='https://www.topetka.cz';
module.exports=async(req,res)=>{
  const code=String(req.query.code||'');
  const home=()=>{res.statusCode=302;res.setHeader('Location','/');res.end()};
  if(!code||code.length>3800||!/^[-_a-zA-Z0-9]+$/.test(code))return home();
  let d;
  try{d=JSON.parse(Buffer.from(code.replace(/_/g,'/').replace(/-/g,'+'),'base64').toString('utf8'))}catch{return home()}
  const [n,title,items,author,,,,rank,bonus]=Array.isArray(d)?d:[];
  const ok=s=>typeof s==='string'&&s.length<=64;/* title up to 56 */
  if(!Number.isInteger(n)||n<0||n>22||!ok(title)||!title.trim()||!Array.isArray(items)||items.length!==5||!items.every(ok)||(author&&!ok(author)))return home();
  let html;
  try{const r=await fetch(SITE+'/index.html');if(!r.ok)throw 0;html=await r.text()}catch{return home()}
  const who=author&&author.trim()?author.trim():'Moje pětka';
  const head=esc(who+': '+title.trim()+' 2026');
  const list=esc(items.map((v,i)=>(rank?(i+1)+'. ':'')+v.trim()).join(rank?' · ':' · ')+(typeof bonus==='string'&&bonus.trim()?'. Čestné uznání: '+bonus.trim().slice(0,64):'')+'. A jaká je tvoje pětka?');
  const img=SITE+'/i/'+code;
  const url=SITE+'/p/'+code;
  const swap=(re,val)=>{html=html.replace(re,val)};
  swap(/<title>[^<]*<\/title>/,'<title>'+head+' · topětka</title>');
  swap(/<link rel="canonical"[^>]*>/,'<base href="/">\n<meta name="robots" content="noindex">\n<link rel="canonical" href="'+SITE+'/">');
  swap(/(<meta property="og:url" content=")[^"]*/,'$1'+esc(url));
  swap(/(<meta property="og:title" content=")[^"]*/,'$1'+head);
  swap(/(<meta name="twitter:title" content=")[^"]*/,'$1'+head);
  swap(/(<meta property="og:description" content=")[^"]*/,'$1'+list);
  swap(/(<meta name="twitter:description" content=")[^"]*/,'$1'+list);
  swap(/(<meta property="og:image" content=")[^"]*/,'$1'+esc(img));
  swap(/(<meta name="twitter:image" content=")[^"]*/,'$1'+esc(img));
  swap(/(<meta (?:property="og:image:alt"|name="twitter:image:alt") content=")[^"]*/g,'$1'+esc('Karta s pětkou '+title.trim()+(author&&author.trim()?' od '+author.trim():'')+' a odkaz na topetka.cz'));
  res.setHeader('Content-Type','text/html; charset=utf-8');
  res.setHeader('Cache-Control','public, max-age=0, s-maxage=86400');
  res.end(html);
};
