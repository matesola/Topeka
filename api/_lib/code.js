// Decodes and validates a share code, same rules as decodeLink() in public/site.js
const str=(v,l)=>typeof v==='string'&&v.length<=l&&!/[\x00-\x1F]/.test(v);
function decode(code){
  code=String(code||'');
  if(!code||code.length>3800||!/^[-_a-zA-Z0-9]+$/.test(code))return null;
  let a;try{a=JSON.parse(Buffer.from(code.replace(/_/g,'/').replace(/-/g,'+'),'base64').toString('utf8'))}catch{return null}
  if(!Array.isArray(a))return null;
  const [n,title,items,author,color,style,format,rank,bonus='']=a;
  if(![n,color,style,format,rank].every((v,i)=>Number.isInteger(v)&&v>=0&&v<=[22,10,4,2,1][i]))return null;
  if(!str(bonus,64)||!str(title,56)||!title.trim()||!str(author||'',26)||!Array.isArray(items)||items.length!==5||!items.every(x=>str(x,64)&&x.trim()))return null;
  return {n,title,items,author:author||'',color,style,format,rank:!!rank,bonus,code};
}
module.exports={decode};
