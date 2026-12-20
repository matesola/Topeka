// Share page: index.html with the pětka in title, description and preview tags. Validation is the same decode() as /i/ and /c/.
const {decode}=require('./_lib/code.js');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SITE='https://www.topetka.cz',V='7';
function page(html,d){
  const who=d.author.trim()||'Moje pětka',title=d.title.trim();
  const head=esc(who+': '+title+' 2026');
  const list=esc(d.items.map((v,i)=>(d.rank?(i+1)+'. ':'')+v.trim()).join(' · ')+(d.bonus.trim()?'. Čestné uznání: '+d.bonus.trim():'')+'. A jaká je tvoje pětka?');
  const img=esc(SITE+'/i/'+d.code+'?v='+V),url=esc(SITE+'/p/'+d.code);
  const alt=esc('Karta s pětkou '+title+(d.author.trim()?' od '+d.author.trim():'')+' a odkaz na topetka.cz');
  // Replacement through a function: user text with $& or $1 stays literal
  const swap=(re,val)=>{html=html.replace(re,(m,...g)=>(typeof g[0]==='string'?g[0]:'')+val)};
  swap(/<title>[^<]*<\/title>/,'<title>'+head+' · topětka</title>');
  swap(/<link rel="canonical"[^>]*>/,'<base href="/">\n<meta name="robots" content="noindex">\n<link rel="canonical" href="'+SITE+'/">');
  swap(/(<meta property="og:url" content=")[^"]*/,url);
  swap(/(<meta property="og:title" content=")[^"]*/,head);
  swap(/(<meta name="twitter:title" content=")[^"]*/,head);
  swap(/(<meta property="og:description" content=")[^"]*/,list);
  swap(/(<meta name="twitter:description" content=")[^"]*/,list);
  swap(/(<meta property="og:image" content=")[^"]*/,img);
  swap(/(<meta name="twitter:image" content=")[^"]*/,img);
  swap(/(<meta (?:property="og:image:alt"|name="twitter:image:alt") content=")[^"]*/g,alt);
  return html;
}
module.exports=async(req,res)=>{
  const home=()=>{res.statusCode=302;res.setHeader('Location','/');res.end()};
  const d=decode(req.query.code);
  if(!d)return home();
  let html;
  try{const r=await fetch(SITE+'/index.html');if(!r.ok)throw 0;html=await r.text()}catch{return home()}
  res.setHeader('Content-Type','text/html; charset=utf-8');
  res.setHeader('Cache-Control','public, max-age=0, s-maxage=86400');
  res.end(page(html,d));
};
module.exports.page=page;
