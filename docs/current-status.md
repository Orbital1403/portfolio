# Portfolio — aktualno stanje

**10.12.2026.** Stranica `gordangrgic.com` (engleski i hrvatski) objavljuje se iz grane `main` preko Cloudflare Pagesa. CI na svakom PR-u pokreće typecheck, testove i lint (od PR-ova 61 i 63).

## Zadnje objave

| Datum       | Što                                                                                                                      |
| ----------- | ------------------------------------------------------------------------------------------------------------------------ |
| 10.12.2026. | Lint očišćen i uključen u CI (#63); hi-fi video prekodiran u H.264 (#62); osobni e-mail uklonjen iz `package.json` (#60) |
| 9.12.2026.  | grgaGrow: oborine ispod vlage tla u Owner povijesti (#59)                                                                |
| 6.12.2026.  | Our laundry: pojašnjeni kućni prototip, javni demo i planirani pilot                                                     |

Starija povijest je u Git povijesti i PR-ovima.

## Ugrađeni demoi

- `public/demos/praonica/` se ne uređuje ručno. Izvozi se iz repozitorija Praonica: `python3 export_praonica_demo.py <portfolio>/public/demos/praonica` iz čiste radne kopije; izvoznik odbija mapu sa zaostalim datotekama koje sam ne proizvodi. Izvoznik odbija izvoz ako se pregledna kopija protokola rezervacija razlikuje od `supabase/functions/_shared/reservation-core.js`.
- `demo-source.json` bilježi izvorni commit Praonice, hash zajedničkog protokola i hash svake datoteke. Test `tests/laundry-demo-source.test.mjs` u CI-ju pada na ručnu izmjenu ili djelomičan izvoz; CI portfolija ne vidi privatni repozitorij Praonice, pa kasniju promjenu protokola u Praonici otkriva tek `npm run check:praonica-demo -- ../praonica` (pokrenuti prije svakog novog izvoza ili objave portfolija).

## Otvoreno

- Gordanove odluke 10.12.2026.: bez CV-a i bez popisa jezika na stranici. Ostala pitanja o tekstu (praznine u vremenskoj crti, Siemens SCADA/PLC, „ti” ili „Vi”) vodi zasebna nit.
- Prikaz na mobitelu i u Safariju provjerava Gordan nakon objava koje ih mijenjaju.

## Sljedeći korak

Doraditi tekst prema Gordanovim odgovorima (zasebna nit).
