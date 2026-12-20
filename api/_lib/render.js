// Server side copy of the browser card renderer: runs public/art.js, styles.js, tops.js and chart.js unchanged
const fs=require('fs'),path=require('path'),vm=require('vm');
const {createCanvas,loadImage,Image,GlobalFonts}=require('@napi-rs/canvas');
const PUB=path.join(__dirname,'..','..','public');
let ctx,ready;
function boot(){
  if(ready)return ready;
  GlobalFonts.registerFromPath(path.join(PUB,'fonts','AlloVariable.woff2'),'Allo');
  const document={createElement:()=>createCanvas(1,1)};
  ctx=vm.createContext({document,Image,console,Math,Map,Set,Promise,encodeURIComponent,setTimeout});
  vm.runInContext("const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();const listIndex={1:[]};",ctx);
  for(const f of ['art.js','styles.js','tops.js','chart.js'])vm.runInContext(fs.readFileSync(path.join(PUB,f),'utf8'),ctx,{filename:f});
  const site=fs.readFileSync(path.join(PUB,'site.js'),'utf8');
  vm.runInContext(site.slice(site.indexOf('const topics=['),site.indexOf('const last=')),ctx,{filename:'site.js'});
  vm.runInContext('setupCharts();this.__api={paint,loadArt,coverFor,coverCache,artUrl,topics,palette}',ctx);
  ready=ctx.__api.loadArt();
  return ready;
}
async function render(d,{scale=1}={}){
  await boot();
  const api=ctx.__api;
  d={...d,art:api.topics[d.n][1]};
  for(let i=0;i<5;i++){
    const hit=api.coverFor(d,i);
    if(hit&&!api.coverCache.has(hit.id)){
      try{api.coverCache.set(hit.id,{image:await loadImage(path.join(PUB,api.artUrl(hit.id)))})}catch{api.coverCache.set(hit.id,{image:null})}
    }
  }
  const canvas=createCanvas(1,1);
  api.paint(canvas,d);
  if(scale===1)return canvas;
  const out=createCanvas(Math.round(canvas.width*scale),Math.round(canvas.height*scale));
  out.getContext('2d').drawImage(canvas,0,0,out.width,out.height);
  return out;
}
const info=async()=>{await boot();return ctx.__api};
module.exports={render,info};
