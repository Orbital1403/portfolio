# Profil projekta: Portfolio

Odredište: `.claude/PROFIL.md` na grani `main` repozitorija `Orbital1403/portfolio`

## Vrsta
softver

## Što je projekt
Osobni portfolio na `gordangrgic.com`: Astro, engleski i hrvatski. Hrvatske stranice nastaju iz engleskih preko `scripts/hr.json`. Objavljuje ga Cloudflare Pages iz grane `main`; svaka grana dobiva pregled na `*.portfolio-6or.pages.dev`.

## Uređaji i okruženja
- Cloudflare Pages (produkcija i pregledi po grani). Objava = spajanje u `main`.
- `public/demos/my-garden/` i `public/demos/praonica/` su gotovi buildovi iz drugih repozitorija (grgaGrow, Praonica); izvor im nije ovdje. Veza builda i izvora je `demo-source.json` u mapi demoa (`source_commit`, `source_dirty`, SHA-256 svake datoteke); testovi `tests/*-demo-source.test.mjs` i `scripts/build-site.mjs` zaustavljaju objavu ako sadržaj ne odgovara zapisu. Kasni li demo za izvornim `main`: `npm run check:grgagrow-demo -- ../grgagrow`, `npm run check:praonica-demo -- ../praonica`. Tvrdnja „demo je verzija X” navodi `source_commit` iz zapisa na objavljenom commitu portfolija, ne poruku commita.

## Kako se testira
Node prema `.node-version`, `npm ci`. Provjere: `npm run build:cloudflare` i `npm test`. Build pada ako nedostaje hrvatski tekst u `hr.json`. Lokalni build ne dokazuje prikaz na domeni: stranicu nakon objave provjeri u pregledniku na `gordangrgic.com`, na mobilnoj širini i u oba jezika.

## Što je opasno
- Spajanje u `main` (objava na domenu): samo uz izričito odobrenje.
- Zamjena buildova u `public/demos/`: gradi se iz imenovanog commita izvornog repozitorija, nikad iz necommitane radne mape.
- Privatni podaci (pozivnice, stvarna očitanja koja nisu javna, osobni podaci) ne idu na stranicu ni u snimke.

## Faza
Vidi `docs/current-status.md`.

## Osjetljive točke
- Simulirani i stvarni rezultati moraju biti jasno označeni.
- Engleski tekst se mijenja zajedno s ključem u `hr.json`.
- Traka za analitiku prikazuje se samo na hostu `gordangrgic.com`, pa se na pregledima ne vidi.
- Cloudflare build ponekad zapne; ponovno pokretanje radi korisnik u Cloudflareu.

## Za hook
```json
{
  "hardver": false,
  "uredjajne_naredbe": [
    "wrangler(?:@\\S+)?\\s+(?:pages\\s+deploy|deploy)"
  ],
  "zabranjeno": [],
  "zamrzavanje": {"datoteka": "docs/current-status.md", "oznaka": "ZAMRZNUTO OPAŽANJE"}
}
```
- `wrangler pages deploy` zaobilazi Git i objavljuje izravno; zato uvijek traži potvrdu. Spajanje u `main` hvata opće Git pravilo hooka.
