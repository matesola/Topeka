# topětka · 2026

Český web pro výběr a sdílení pěti oblíbených věcí roku. Sedm žebříčků TOP 50, vlastní témata a export do PNG.

## Lokální spuštění

Stačí Python 3 a nástroj tar.

```sh
tar -xzf covers.tar.gz -C public
python3 -m http.server 8000 --directory public
```

Otevři http://localhost:8000. Web funguje bez účtu a bez databáze. Rozpracované pětky a vlastní fotky zůstávají v prohlížeči na dané doméně. Odkaz obsahuje text a nastavení karty.

## Údržba

- Žebříčky jsou v `public/tops.js`, zdroje a způsob řazení v `public/chart.js`. Data jsou z 20. prosince 2026.
- Výchozí styl je Koláž. Z každé položky dělá útržek podle tématu: vstupenky, videokazety, desky, katalogizační lístky, stupnici rádia, cartridge, cenovky a vzkazy. Sady a popisky jsou v `public/styles.js` v objektech `sets` a `cases`, přiřazení tématu k sadě v proměnné `kind`. Seriály jsou dlaždice se jménem platformy a obecným piktogramem obrazovky, bez log. Platformy pro TOP 50 seriálů jsou v `public/chart.js` v objektu `platforms` (k 20. 12. 2026, zdroje Filmtoro, Kinobox, JustWatch). Všechny názvy na útržcích jsou smyšlené.
- Náhledy obálek jsou v archivu `covers.tar.gz`. Po úpravě obrázků archiv obnov příkazem `tar -czf covers.tar.gz -C public covers`.
- Vercel sestaví statický web podle `vercel.json`. Produkční větev je `main`.
- Obrázek pro sdílení je `public/og.jpg` (1200 × 630). Web běží na https://www.topetka.cz. Adresa je v `public/index.html` v `canonical`, `og:url`, `og:image` a `twitter:image` a v `api/p.js` v `SITE`.
- Sdílený odkaz má tvar `/p/<kód>`. Funkce `api/p.js` vrátí stránku s vlastním titulkem (autor a téma), popisem s pěti položkami a náhledem `/i/<kód>?v=<verze>`, pak ji web přepne na `/#p=<kód>`. Staré odkazy s `#p=` fungují dál. Sdílené pětky mají `noindex`.
- Náhled odkazu je skutečná karta: `/i/<kód>` (funkce `api/og.js`) vykreslí 1200 × 630 s kartou, tématem a výzvou topetka.cz, `/c/<kód>` (funkce `api/card.js`) vrátí samotnou kartu jako PNG. Obě kreslí stejným kódem jako web (`public/art.js`, `styles.js`, `chart.js`) přes `@napi-rs/canvas`, viz `api/_lib/render.js`. Obrázky mají roční mezipaměť, proto je v adrese náhledu `?v=` (konstanta `V` v `api/p.js`): po změně vzhledu karet ji zvyš. Server registruje i obě kurzívy pod vlastními jmény (`Allo Oblique`, `Allo Bold Oblique`) a kreslí je stejně široké jako prohlížeč. Obálky načítá jen pro styl Galerie.
- Jeden validátor sdíleného kódu: `api/_lib/code.js` (používají ho `/p/`, `/i/` i `/c/`), v prohlížeči stejná pravidla v `decodeLink()`. Build spouští `node scripts/check.js`: hlídá obálky všech žebříčků a validaci se zvláštními znaky.
- Písmo: prohlížeč stahuje latinkové podmnožiny `fonts/*-latin.woff2` (vytvořené `pyftsubset` se všemi osami), plné soubory jen pro jiné znaky přes `unicode-range`. Server používá plné soubory.
- Žebříčky TOP 50 obsahují jen letošní tituly: filmy s českou premiérou 2026, seriály s řadou uvedenou 2026, alba vydaná 2026, knihy jen v 1. vydání 2026 (Kosmas, pole Rok vydání), audioknihy: nejprodávanější 2026 na Audiolibrix a bestsellery Audioteky střídavě, jen česká vydání 2026 (rok podle Audiolibrix, obálky `a<id>`), hry vydané 2026 podle počtu hodnocení na Databázi her, bez her jen pro PC (obálky `d<id>`). Obálky nových knih a audioknih mají id `k<id na Kosmasu>` a jsou v `covers.tar.gz`, archiv obsahuje jen obálky použité v `tops.js`.
- Našeptávač (`public/catalogue.js`) jde nad rámec TOP 50: alba 2026 z Wikipedie (seznamy alb leden až prosinec), písně 2026 z playlistů Deezeru (Top Czech Republic, Deník N Česká scéna a další, jen skladby z alb a singlů vydaných 2026), filmy s českou premiérou 2026 (Kinomaniak), knihy v 1. vydání 2026 a audioknihy 2026 (Kosmas), hry 2026 s platformami (Databáze her, doplněno o Steam).
- Vlastní téma může mít název až 56 znaků. Odkaz `/#t=<kód>` otevře editor s cizím vlastním tématem, ať ho vyplní i ostatní.
- Sdílení: X, Threads a Facebook jdou přes jejich sdílecí odkazy a náhled si vezmou z OG. Instagram z webu odkaz přijmout neumí, proto tlačítko Instagram vyrobí obrázek do Stories (karta a topetka.cz) a pošle ho přes systémové sdílení, na počítači ho stáhne.
- Pravidla pro mobil a pohyb: každé `:hover` patří pod `@media(hover:hover) and (pointer:fine)` a má dvojče `:active`. Výšky se počítají v `svh` a `dvh`, nikdy ve `vh`. Pole mají písmo aspoň 16 px. Animuje se jen `transform` a `opacity`, ovládací prvky do 300 ms.

Písmo Allo je přiložené s licencí SIL Open Font License v `public/fonts/Allo-OFL.txt`. Práva k obálkám a plakátům patří jejich držitelům.
- Tmavý vzhled: proměnné a výjimky v `public/style.css` pod `html[data-theme=dark]`. Výchozí podle systému, volba se pamatuje v `localStorage` (`topetka-theme`), přepínač `#theme` v hlavičce (kolečko s pětkou, den a noc se přelijí úhlopříčkou). Karty ke sdílení se nemění.

- Téma 1 se jmenuje Písně (dřív Hudba). Nemá vlastní TOP 50 a našeptává jen písně, alba mají téma Alba (22).
