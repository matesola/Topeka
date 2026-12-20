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
- Sdílený odkaz má tvar `/p/<kód>`. Funkce `api/p.js` vrátí stránku s vlastním titulkem (autor a téma), popisem s pěti položkami a obrázkem tématu z `public/og/<číslo tématu>.jpg`, pak ji web přepne na `/#p=<kód>`. Staré odkazy s `#p=` fungují dál. Sdílené pětky mají `noindex`.
- Pravidla pro mobil a pohyb: každé `:hover` patří pod `@media(hover:hover) and (pointer:fine)` a má dvojče `:active`. Výšky se počítají v `svh` a `dvh`, nikdy ve `vh`. Pole mají písmo aspoň 16 px. Animuje se jen `transform` a `opacity`, ovládací prvky do 300 ms.

Písmo Allo je přiložené s licencí SIL Open Font License v `public/fonts/Allo-OFL.txt`. Práva k obálkám a plakátům patří jejich držitelům.
