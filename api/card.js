// The shared card itself as PNG, for direct links and platforms that want an image
const {render}=require('./_lib/render.js');
const {decode}=require('./_lib/code.js');
module.exports=async(req,res)=>{
  const d=decode(req.query.code);
  if(!d){res.statusCode=404;return res.end()}
  try{
    const c=await render(d);const buf=await c.encode('png');
    res.setHeader('Content-Type','image/png');
    res.setHeader('Cache-Control','public, max-age=86400, s-maxage=31536000, immutable');
    res.end(buf)
  }catch(e){console.error(e);res.statusCode=500;res.end()}
};
