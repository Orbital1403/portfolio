---
name: predaja
description: Sastavi predaju ili završni izvještaj cjeline (pet polja), za sljedeću nit, koordinatora ili korisnika. Koristi na kraju zadatka ili kad se posao prekida. Preskoči za običan odgovor o napretku.
---

# Predaja

| | |
|---|---|
| **Svrha** | da sljedeća nit, koordinator ili Gordan nastavi bez čitanja cijelog razgovora |
| **Okidač** | kraj cjeline ili prekid rada |
| **Ulaz** | kriterij prihvata, polazište (repo, grana, commit), dokazi, otvoreni nalazi, postojeća odobrenja |
| **Postupak** | pet polja, status, zaostali procesi, praćenje (niže) |
| **Završetak** | status i predaja na isto pitanje daju isti odgovor; nova nit iz njih može nastaviti |
| **Ograničenja** | tvrdnja nije šira od dokaza; recenzirani paket se ne prepisuje; memorija nije drugi status |
| **Rezultat** | predaja s pet polja i usklađen status |

Predaja služi onome tko nastavlja bez mog konteksta. Duljina prema zadatku: mala predaja su tri rečenice.

## Pet polja
1. **Cilj i prihvat**: projekt, granica cjeline, po čemu korisnik prihvaća rezultat.
2. **Polazište**: repozitorij, grana, osnovni commit. Za necommitani rad točan popis izmijenjenih i novih datoteka (`git status --short`). Ako ima više radnih kopija, iz koje je dokaz.
3. **Rezultat i dokaz**: što je učinjeno i koji kriterij je time ispunjen. Uz svaki dokaz razina (kod / lokalni test / CI / instalirano / fizički potvrđeno), verzija, okruženje i poveznica na izvor. Tvrdnja ne smije biti šira od dokaza. Recenzirani paket ne prepisuj: daj poveznicu i opiši samo naknadne promjene.
4. **Stanje i otvoreno**: završeno, čeka dokaz, čeka odluku ili blokirano. Otvoreni nalazi recenzije s njihovim korakom koji čekaju.
5. **Sljedeći korak**: tko, što, i što je za to već odobreno (izvor i datum odobrenja). Za sve bez potvrđene ovlasti napiši koja odluka nedostaje.

## Kad korak ovisi o drugom
Navedi kriterij prihvata, potreban dokaz, tko ga provjerava i uvjet zaustavljanja. Ako novi krug ne može donijeti dokaz koji mijenja odluku, zapiši što se čeka umjesto da pokrećeš krug.

## Status
Ako predaja mijenja stanje projekta, ažuriraj samo zahvaćeni dio `docs/current-status.md` (cilj, faza, sljedeća prekretnica, otvoreno), osim ako status vodi netko drugi ili je zamrznut. Povijest ide u `docs/povijest/GGGG-MM.md`. Memoriju Claude projekta ne koristi kao drugi status: u nju ide najviše poveznica.
- Kad stigne noviji dokaz, uskladi i stariji sažetak na vrhu statusa: ukloni ili ispravi tvrdnju koju dokaz mijenja, da status sam sebi ne proturječi. Isto vrijedi za `AGENTS.md` i profil ako opisuju zastarjelo stanje (npr. firmware kao „pripravna slika” nakon postavljanja).
- Uz svaki dokaz u statusu navedi za koju verziju, medij i sesiju vrijedi te što još čeka. Dokaz s jednog medija ili kartice ne zatvara obvezu za drugi.
- Završno čitanje: može li sljedeća nit iz statusa dobiti dva različita odgovora na isto pitanje (npr. odluka donesena u jednom retku, otvorena u drugom)? To ima prednost pred brojem redaka.
- **Završna provjera prije „gotovo”.** Pročitaj cijeli status, ne samo dio koji si mijenjao. Provjeri: (1) odgovara li najnovijem dokazu (zapis primjene, Git, recenzija); (2) proturječe li si početak i kraj; (3) odgovaraju li navedene verzije i commitovi stvarnima; (4) piše li uz svaku tvrdnju čime je dokazana: kod, test, instalacija ili fizička potvrda; (5) može li nova nit iz njega sama nastaviti. Ako išta ne prolazi, ispravi prije predaje. (6) daju li status i ova predaja isti odgovor na „gdje smo i što je sljedeće”.
- Status ima najviše 40 kratkih redaka (provjeri: `wc -l docs/current-status.md`; redak od stotinu riječi skriva povijest i ne broji se kao jedan): cilj, faza, sljedeća prekretnica, otvoreno. Stariji zapisi idu u povijest s poveznicom.

## Zaostali procesi
Prije predaje provjeri je li ostao raditi neki proces koji sam pokrenuo (pomoćni poslužitelj, simulacija, praćenje), npr. `lsof -nP -iTCP -sTCP:LISTEN`. Taj popis sadrži sve poslužitelje na Macu, pa svoje prepoznaj po PID-u zapisanom pri pokretanju; proces bez takvog zapisa smatraj tuđim. Prije gašenja provjeri da pod tim PID-om još radi isti program (naredbeni redak i port kao pri pokretanju); ako se ne podudara, ne gasi ga nego prijavi. Ugasi ga ako mu je posao gotov; ako mora ostati, navedi u predaji port, PID i zašto. Tuđi proces ne gasi, samo ga prijavi.

## Posredovanje korisnika i praćenje
Ako je korisnik morao ispraviti opseg, dokaz ili nepotrebnu koordinaciju, zabilježi razlog i poznati broj takvih slučajeva. Obična potrebna odobrenja se ne broje.
Za funkcionalne zadatke od 17.12.2026. (prvih deset, Gordanov nalog) predaja završava jednim retkom **Praćenje**. Polja: samoprovjera provedena (da/ne), tehničke tvrdnje s dokazom (da/ne), status osvježen nakon promjene faze (da/ne/nije trebalo), dijagnostika ili analiza kod ponovljenog kvara (da/ne/nije bilo), nepotrebnih krugova recenzije (broj), nepotrebnih ponovnih traženja odobrenja (broj), Gordanovih ispravaka već poznatog ili dokazanog (broj).
Ocjenu daje nit Biblije čitanjem tih predaja, zahtjeva i dnevnika grešaka; poboljšanje se ne proglašava unaprijed.
