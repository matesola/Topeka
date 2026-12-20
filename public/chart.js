const charts={
  0:['Filmy','Podle návštěvnosti českých kin. U každého filmu najdeš datum české premiéry.', ['Kinomaniak','https://kinomaniak.cz/nejuspesnejsi-filmy/cesko/2026']],
  5:['Seriály','Prvních 20 podle popularity na IMDb včetně nových řad. Pak 30 nejlépe hodnocených novinek podle Filmtora bez opakování.', ['IMDb','https://m.media-amazon.com/images/G/01/IMDb/pr/pdf/IMDb_BestOf2026_PressRelease_FINAL.pdf'],['Filmtoro','https://filmtoro.cz/filmy/nejlepsi-serialy-2026']],
  22:['Alba','Souhrn 90 výročních žebříčků hudebních redakcí. Jen desky vydané v roce 2026.', ['Album of the Year','https://www.albumoftheyear.org/list/summary/2026/']],
  2:['Knihy','Nejprodávanější knihy na Kosmasu v roce 2026. Jen novinky: první vydání z letoška.', ['Kosmas','https://www.kosmas.cz/bestsellery/2026/1x10/?articleTypeIds=3563%2C3564%2C3565']],
  19:['Audioknihy','Nejprodávanější audioknihy roku 2026 na Audiolibrix a bestsellery Audioteky, střídavě. Jen česká vydání z letoška.', ['Audiolibrix','https://www.audiolibrix.com/cs/Directory/Books/1967/nejprodavanejsi-audioknihy-roku-2026']],
  7:['Podcasty','Podle počtu hlasů v anketě Podcast roku 2026 mezi soukromými podcasty.', ['Podcast roku','https://www.podcastroku.cz/']],
  6:['Hry','Hry vydané v roce 2026 podle počtu hodnocení na Databázi her. Bez her jen pro PC.', ['Databáze her','https://www.databaze-her.cz/hry/?rozsah=1&rok=2026-2026']]
};
const platforms={"Banda":"Prime Video","Carrie":"Prime Video","Reacher":"Prime Video","Neporazitelný":"Prime Video","Na vejšce":"Prime Video","Neagleyová":"Prime Video","Spider-Noir":"Prime Video","Jízda o život":"Prime Video","Mladý Sherlock":"Prime Video","Fallout":"Prime Video","Scarpettová":"Prime Video","Hra o trůny: Rytíř sedmi království":"HBO Max","Urgent":"HBO Max","Lanterns":"HBO Max","Rod draka":"HBO Max","Cesta ven":"HBO Max","Euforie":"HBO Max","Jedna ze sester Bennetových":"HBO Max","Poloviční chlap":"HBO Max","Crystal Lake":"HBO Max","Kohout":"HBO Max","Proud":"HBO Max","Milá Anglie":"HBO Max","Sektor":"HBO Max","Stranger Things":"Netflix","Najdu si tě":"Netflix","Gentlemani":"Netflix","Na východ od ráje":"Netflix","One Piece":"Netflix","Operace Safed Sagar: Indická mise v oblacích":"Netflix","My vás naučíme":"Netflix","Utajené legendy":"Netflix","Monstrum: Příběh Lizzie Borden":"Netflix","SUPERpaka":"Netflix","Radiační poplach":"Netflix","Jo Nesbo's Harry Hole":"Netflix","Karameláska":"Netflix","Cunk on Cinema":"Netflix","Brazílie 70: Třetí hvězda":"Netflix","Umrtvení":"Netflix","Tělo":"Netflix","Východní palác":"Netflix","The Boroughs":"Netflix","Ve při":"Netflix","Bridgertonovi":"Netflix","Pýcha a předsudek":"Netflix","Olověné děti":"Netflix","Silo":"Apple TV","Widow's Bay":"Apple TV","V temnotách":"Apple TV","Malí jasnovidci":"Apple TV","Hvězdné městečko":"Apple TV","Slow Horses":"Apple TV","Ted Lasso":"Apple TV","Star Wars: Maul - Pán stínů":"Disney+","Svědectví":"Disney+","Scrubs: Doktůrci":"Disney+","Posedlost":"Disney+","VisionQuest":"Disney+","Wonder Man":"Disney+","Medvěd":"Disney+","Daredevil: Znovuzrození":"Disney+","Země gangů":"SkyShowtime","Ranč Duttonových":"SkyShowtime","Avatar: Sedm útočišť":"SkyShowtime","The Madison":"SkyShowtime","Monyová":"Oneplay","Buldok z Poděbrad":"Oneplay","Hriech":"Oneplay","My nejsme sekta":"Prima+"};
const chartKey=n=>n;
const coverIndex={},coverCache=new Map(),artUrl=id=>'covers/'+id+'.webp';
function setupCharts(){
  for(const [key,data] of Object.entries(chartRows)){
    const n=+key, index=coverIndex[n]=new Map();
    const rows=data.map(([title,info,id,alt,date],i)=>{
      const by=[2,19,22].includes(n)?info:'',full=title+(by?' · '+by:'');
      const value=full.length<=64?full:title;
      const row={title,info,id,date,key:normalize(title),other:normalize(info+' '+alt),value,pos:i+1};
      for(const label of [title,value,alt,by&&by+' '+title,full]){
        const token=normalize(label);
        if(token&&!index.has(token))index.set(token,row);
      }
      return row
    });
    const extra=n===22?listIndex[1].filter(r=>r.info.includes('album')):listIndex[n]||[];
    listIndex[n]=rows.concat(extra.filter(r=>!index.has(r.key)));
  }
  // Písně: only songs, the albums have their own topic
  listIndex[1]=(listIndex[1]||[]).filter(r=>!r.info.includes('album'));
}
function matchCover(d,i){return coverIndex[chartKey(d.n)]?.get(normalize(d.items[i]))}
function coverFor(d,i){return d.photos?.[i]?null:matchCover(d,i)}
function coverArt(d,i){return coverCache.get(coverFor(d,i)?.id)?.image}
function preloadCovers(d){
  if(d.style!==4)return Promise.resolve(true);
  return Promise.all(d.items.map((_,i)=>{
    const row=coverFor(d,i);
    if(!row)return true;
    if(coverCache.has(row.id))return coverCache.get(row.id).promise;
    const image=new Image(),rec={image};
    rec.promise=new Promise(resolve=>{
      image.onload=()=>resolve(true);
      image.onerror=()=>{coverCache.delete(row.id);resolve(false)};
      image.src=artUrl(row.id)
    });
    coverCache.set(row.id,rec);
    return rec.promise
  })).then(results=>results.every(Boolean))
}
function paintGallery(canvas,d){
  const stamp=canvas._card={};
  paint(canvas,d);
  if(d.style!==4)return;
  if(d.items.some((_,i)=>coverFor(d,i)&&!coverArt(d,i)?.naturalWidth)){
    preloadCovers(d).then(()=>{if(canvas._card===stamp&&d.style===4)paint(canvas,d)})
  }
}
function thumb(row){
  const img=make('img');img.alt='';img.loading='lazy';img.src=artUrl(row.id);return img
}
function chartButton(n){
  const b=$('#top50'),key=chartKey(n);
  b.hidden=!charts[key];if(b.hidden)return;
  const fan=make('span','fan');
  listIndex[key].slice(0,3).forEach(r=>fan.append(thumb(r)));
  b.replaceChildren(fan,make('span','',n===1?'Vybrat z TOP 50 alb':'Vybrat z TOP 50'),make('small','','2026'));
  b.insertAdjacentHTML('beforeend',icon('next'));
  b.onclick=showChart;
}
function showChart(){
  const n=chartKey(active.n),[name,description,...sources]=charts[n],rows=listIndex[n].slice(0,50);
  const c=modal(name+' · TOP 50',true);
  const caption=make('p','method',description+' Stav k 20. 12. 2026. ');
  for(const [label,url] of sources){
    const link=make('a','',label);link.href=url;link.target='_blank';link.rel='noreferrer';caption.append(link,' ')
  }
  const filters=make('div','filters'),search=make('input'),list=make('div','ranking'),foot=make('div','chartFoot'),meter=make('span');
  let byDate=false;
  search.type='search';search.placeholder=n===22?'Název nebo interpret…':n===2||n===19?'Název nebo autor…':'Hledat v padesátce…';
  search.setAttribute('aria-label',search.placeholder);search.setAttribute('enterkeyhint','search');search.setAttribute('autocorrect','off');search.autocapitalize='off';search.autocomplete='off';search.spellcheck=false;search.onkeydown=e=>{if(e.key==='Enter')search.blur()};
  filters.append(search);
  if(n===0){
    const sort=btn('Podle premiéry','sort',()=>{byDate=!byDate;sort.setAttribute('aria-pressed',byDate);sort.textContent=byDate?'Podle pořadí':'Podle premiéry';filter()});
    filters.append(sort)
  }
  meter.setAttribute('role','status');
  const done=btn('Hotovo','primary',()=>{closeModal();if(mobile.matches&&active.items.every(x=>x.trim()))$('#see').click()});
  foot.append(meter,done);
  c.append(caption,filters,list,foot);
  const entries=rows.map(r=>{
    const button=btn('','entry',()=>{
      const sel=active.items.findIndex((_,i)=>matchCover(active,i)===r);
      if(sel>=0){
        fields[sel].value='';
      }else{
        const slot=active.items.findIndex(v=>!v.trim());
        if(slot<0){meter.textContent='Máš pět. Nejdřív jednu odeber.';return}
        fields[slot].value=r.value;
      }
      sync();update();
    });
    const desc=make('span','entryText'),sign=make('span','sign','+');
    desc.append(make('strong','',r.title),make('small','',r.info+(n===5&&platforms[r.title]?' · '+platforms[r.title]:'')));
    button.append(make('span','place',String(r.pos).padStart(2,'0')),thumb(r),desc,sign);
    return {r,button,sign}
  });
  function update(){
    const chosen=active.items.map((_,i)=>matchCover(active,i)),count=active.items.filter(v=>v.trim()).length;
    for(const {r,button,sign} of entries){
      const i=chosen.indexOf(r);
      button.setAttribute('aria-pressed',i>=0);
      button.setAttribute('aria-label',(i>=0?'Odebrat ':'Přidat ')+r.title+' · '+r.info);
      sign.textContent=i<0?'+':'✓'
    }
    meter.textContent=count+' / 5 vybráno';
    done.textContent=count===5?'Moje pětka':'Hotovo'
  }
  function filter(){
    const words=normalize(search.value).split(' ');
    const matches=entries.filter(({r})=>words.every(w=>(r.key+' '+r.other).includes(w)));
    if(byDate)matches.sort((a,b)=>a.r.date.localeCompare(b.r.date));
    list.replaceChildren(...matches.map(x=>x.button));list.scrollTop=0;
    if(!matches.length)list.append(make('p','blank','V TOP 50 nic takového není. Do pětky můžeš napsat i vlastní tip.'))
  }
  search.oninput=filter;filter();update()
}
