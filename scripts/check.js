// Build check: every TOP 50 row has its cover, and the share validator still behaves. Run: node scripts/check.js
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.join(__dirname,'..'),pub=path.join(root,'public');
const ctx=vm.createContext({});vm.runInContext(fs.readFileSync(path.join(pub,'tops.js'),'utf8')+';this.rows=chartRows',ctx);
const ids=new Set(Object.values(ctx.rows).flatMap(r=>r.map(x=>x[2])));
const dir=path.join(pub,'covers');
if(fs.existsSync(dir)){
  const have=new Set(fs.readdirSync(dir).map(f=>f.replace(/\.webp$/,'')));
  const missing=[...ids].filter(i=>!have.has(i)),extra=[...have].filter(i=>!ids.has(i));
  if(extra.length)console.warn('Obálky navíc: '+extra.length);
  assert(!missing.length,'Chybí obálky: '+missing.join(', '));
}
const {decode}=require(path.join(root,'api/_lib/code.js')),{page}=require(path.join(root,'api/p.js'));
const enc=a=>Buffer.from(JSON.stringify(a)).toString('base64').replace(/\//g,'_').replace(/\+/g,'-').replace(/=+$/,'');
const ok=[0,'Filmy',['a','b','c','d','e'],'',0,3,0,1];
assert(decode(enc(ok)));
assert(decode(enc([...ok,'zmínka'])).bonus==='zmínka');
for(const bad of [[0,'W'.repeat(57),...ok.slice(2)],[0,'Filmy',['a','','c','d','e'],...ok.slice(3)],[0,'Filmy',ok[2],'',11,3,0,1],[0,'Filmy',ok[2],'x'.repeat(27),0,3,0,1],[23,...ok.slice(1)]])
  assert.strictEqual(decode(enc(bad)),null,'Projde neplatný kód: '+JSON.stringify(bad));
const html='<title>x</title><link rel="canonical" href="/"><meta property="og:title" content="x"><meta property="og:description" content="x">';
const out=page(html,decode(enc([0,'Pětka $& $1 <b>',['a$&','b','c','d','e'],'Já $\'',0,3,0,1,'"z"'])));
assert(out.includes('content="Já $&#39;: Pětka $&amp; $1 &lt;b&gt; 2026"'),'og:title rozbitý: '+out);
assert(out.includes('Čestné uznání: &quot;z&quot;'),'popis rozbitý');
console.log('check ok: '+ids.size+' obálek, sdílení v pořádku');
