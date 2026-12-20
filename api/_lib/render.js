// Server side copy of the browser card renderer: runs public/art.js, styles.js, tops.js and chart.js unchanged
const fs=require('fs'),path=require('path'),vm=require('vm');
const {createCanvas,loadImage,Image,GlobalFonts}=require('@napi-rs/canvas');
const PUB=path.join(__dirname,'..','..','public');
let ctx,ready;
const pending=new Map();
function boot(){
  if(ready)return ready;
  GlobalFonts.registerFromPath(path.join(PUB,'fonts','AlloVariable.woff2'),'Allo');
  // The two italic cuts get their own names: registered as 'Allo' they take over the normal weights.
  GlobalFonts.registerFromPath(path.join(PUB,'fonts','Allo-Oblique.woff2'),'Allo Oblique');
  GlobalFonts.registerFromPath(path.join(PUB,'fonts','Allo-BoldOblique.woff2'),'Allo Bold Oblique');
  const proto=Object.getPrototypeOf(createCanvas(1,1).getContext('2d')),font=Object.getOwnPropertyDescriptor(proto,'font');
  Object.defineProperty(proto,'font',{...font,set(v){font.set.call(this,String(v).replace(/^italic\s+(\d+)\s+([\d.]+px)\s+Allo\b/,(m,w,px)=>(+w>=550?'700 '+px+' "Allo Bold Oblique"':'400 '+px+' "Allo Oblique"')))}});
  const document={createElement:()=>createCanvas(1,1)};
  ctx=vm.createContext({document,Image,console,Math,Map,Set,Promise,encodeURIComponent,setTimeout});
  vm.runInContext("const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();const listIndex={1:[]};",ctx);
  for(const f of ['art.js','styles.js','tops.js','chart.js'])vm.runInContext(fs.readFileSync(path.join(PUB,f),'utf8'),ctx,{filename:f});
  const site=fs.readFileSync(path.join(PUB,'site.js'),'utf8'),a=site.indexOf('const topics=['),b=site.indexOf('const last=');
  if(a<0||b<a)throw Error('render.js: site.js must keep "const topics=[" before "const last="');
  vm.runInContext(site.slice(a,b),ctx,{filename:'site.js'});
  vm.runInContext('setupCharts();this.__api={paint,loadArt,coverFor,coverCache,artUrl,topics,palette}',ctx);
  ready=ctx.__api.loadArt();
  return ready;
}
async function render(d,{scale=1}={}){
  await boot();
  const api=ctx.__api;
  d={...d,art:api.topics[d.n][1]};
  // Only the Galerie style draws covers, same rule as the browser. A failed load is not cached, so the next request retries.
  if(d.style===4)await Promise.all([0,1,2,3,4].map(i=>api.coverFor(d,i)).filter(Boolean).map(hit=>{
    if(api.coverCache.has(hit.id))return;
    if(!pending.has(hit.id))pending.set(hit.id,loadImage(path.join(PUB,api.artUrl(hit.id))).then(image=>{api.coverCache.set(hit.id,{image})},()=>{}).finally(()=>pending.delete(hit.id)));
    return pending.get(hit.id);
  }));
  const canvas=createCanvas(1,1);
  api.paint(canvas,d);
  if(scale===1)return canvas;
  const out=createCanvas(Math.round(canvas.width*scale),Math.round(canvas.height*scale));
  out.getContext('2d').drawImage(canvas,0,0,out.width,out.height);
  return out;
}
const info=async()=>{await boot();return ctx.__api};
module.exports={render,info};
