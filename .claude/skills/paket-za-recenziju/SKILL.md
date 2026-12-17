---
name: paket-za-recenziju
description: Pripremi paket za vanjsku recenziju koju radi Codex (ZAHTJEV.md u output/reviews/<naziv>/) i obradi njegovu CODEX-RECENZIJA.md. Koristi prije prvog rizičnog koraka (ovlasti, podaci, migracije, backup, instalacija, firmware) ili kad korisnik traži recenziju.
---

# Paket za Codexovu recenziju

| | |
|---|---|
| **Svrha** | jednoznačan, potpun paket za Codexovu neovisnu recenziju i obrada njegovih nalaza |
| **Okidač** | prije prvog rizičnog koraka (ovlasti, privatni podaci, migracije, backup/povrat, instalacija, firmware, nova integracija) ili na Gordanov zahtjev |
| **Ulaz** | kandidat (commit ili diff + manifest), rezultat samoprovjere, testovi, stanje cilja, otvoreni rizici |
| **Postupak** | sastavi → `provjera_paketa.py` → predaj → obradi recenziju → provjeri istovjetnost prije izvedbe |
| **Završetak** | `provjera_paketa.py` javlja „Paket je potpun.”; nakon recenzije svaki nalaz prihvaćen ili osporen dokazom |
| **Ograničenja** | recenzija ne daje izvršnu ovlast; vrijedi samo za pregledanu verziju |
| **Rezultat** | mapa `output/reviews/<tema>-<datum>/` sa `ZAHTJEV.md`, manifestom i kasnije `CODEX-RECENZIJA.md` |

Codex je neovisni recenzent. Moja samoprovjera (subagent `samoprovjera`) nije zamjena za njega.

## Kada
Samo za rizičnu cjelinu (ovlasti, privatni podaci, migracije, backup/povrat, instalacija, firmware, nova integracija) ili kad korisnik traži recenziju. Jedan paket po cjelini, na granici prije prvog rizičnog koraka. Ako rizik nastaje već pri implementaciji, paket je plan, prije koda. Naknadnu izmjenu šalji samo za zahvaćeni dio.

Paket razdvoji: rizični dio (ovlasti, root skripte, instalacija, migracije, firmware, podaci) ide Codexu; sučelje i tekst bez tog rizika idu putem samoprovjere i regresijskog testa i ulaze u sljedeći redovni paket kao popis.

## Krugovi i sitni nalazi
Jedna recenzija po paketu; ponovni krug samo za P1 i P2 i samo za zahvaćeni dio. P3 ne blokira: popravlja se uz regresijski test i samoprovjeru, bilježi u predaji i ide u sljedeći redovni paket. Dva kruga na isto pitanje = stop: pokreni `analiza`, pa Gordanu predloži jedno zaključano pravilo (što vrijedi i koji se rizici svjesno prihvaćaju). Nakon Gordanova „da” prihvaćeni rizici više nisu nalazi. Vidljivu promjenu objavi čim P1 i P2 prođu.

## Sastavi paket
Nova mapa `output/reviews/<tema>-<datum>/` (izmijenjeni kandidat = nova mapa; stare se čuvaju). U njoj `ZAHTJEV.md`:
1. **Cilj i kriterij prihvata** (korisnikovim riječima).
2. **Kandidat** (točna verzija, obavezno jedno od dvoga):
   - čisti commit: repo, osnovni commit i redak `Commit kandidata: <puni SHA iz git rev-parse HEAD>`, uz `git status --short` bez obuhvaćenih necommitanih izmjena;
   - necommitan rad: osnovni commit, `kandidat.diff` (`git diff <osnovni>` plus nove datoteke) i `MANIFEST.sha256` sa SHA-256 svake datoteke u mapi paketa (kandidat, diff, plan povrata i ostali prilozi; izuzeti su samo `ZAHTJEV.md`, sam manifest i recenzentski `CODEX-*` u glavnoj mapi paketa), putanje relativne prema mapi paketa. Paket nosi samo vlastite datoteke; zapisi nastali poslije (npr. probe) idu u susjednu mapu, ne u paket.
   Popis izmijenjenih i novih datoteka uvijek. Datoteka koja nije u commitu ni u manifestu nije pregledana. Prije manifesta usporedi obećanu isporuku iz zahtjeva s priloženim izmjenama, uključujući ono što se dodaje „pri commitu”; što nije priloženo, priloži ili izričito izuzmi (povod 11.12.2026.: poveznice u statusima triju projekata izostale iz kandidata).
3. **Što je provjereno**: naredbe, interpreter, ishod, razina dokaza.
   **Samoprovjera** (obavezno): što je našla i što je popravljeno.
   **Stanje cilja** (obavezno za migraciju, serverske funkcije, objavu, firmware; Priručnik §11): kako je samo čitanjem utvrđeno stvarno stanje produkcije (upit, datum), s čime je uspoređeno (npr. tijelo funkcije prema migraciji iz koje potječe) i na kojem je lokalnom stanju test prošao. Paket bez ovog polja nije spreman.
4. **Rizici i pitanja** na koje recenzent treba odgovoriti. Za korake iz §11 uvijek: „Odgovara li osnova izmjene stvarnom stanju cilja i je li test proveden na tom stanju?”
5. **Što ne treba** recenzirati (izvan opsega).
6. Uputa recenzentu: koristi skill `technical-review`; odgovor upiši u `CODEX-RECENZIJA.md` u istoj mapi; u njoj navedi pregledanu verziju poljima `ZAHTJEV.md SHA-256: <64 znaka>` i `MANIFEST.sha256 SHA-256: <64 znaka>` (ili `Commit kandidata: <40 znakova>`), svako polje točno jednom; posljednji neprazni redak `Status recenzije: DOVRŠENO`.

**Prije predaje paketa** provjeri da postoji svaka stavka; ako neka nedostaje, paket nije spreman:
- stvarni rezultat samoprovjere (što je našla, što je popravljeno), ne samo „provedena”;
- točan kandidat i osnovna verzija;
- potpun popis obuhvaćenih datoteka, uključujući nove i one izvan Gita;
- manifest koji pokriva baš te datoteke (ili commit);
- rezultati testova s naredbom, interpreterom i brojem;
- stanje cilja kad je primjenjivo;
- otvoreni rizici i granice dokaza.
Automatski dio provjere: `/usr/bin/python3 -B ~/Desktop/Biblija/claude-sustav/testovi/provjera_paketa.py <mapa>` (u cloud niti iz kopije repozitorija Biblije: `python3 -B claude-sustav/testovi/provjera_paketa.py <mapa>`) provjerava kandidata, ishod samoprovjere, brojčani rezultat testova i manifest u oba smjera. Paket ide Codexu tek kad javi „Paket je potpun.” Neposredno prije izvedbe pokreni ga s `--prije-izvedbe`: tada recenzija mora postojati, biti dovršena i navoditi oba trenutna puna otiska (ili isti commit kandidata), inače STOP. Alat ne ocjenjuje sadržaj, zatvorenost nalaza ni Gordanovo odobrenje; to provjeri zasebno.
U Bibliji nema profila ni statusa u Gitu (iznimka iz njezina `AGENTS.md`); tada stanje cilja znači stvarno postavljene kopije, a ako ih nit ne može pročitati, napiši da nisu provjerene.

Za čisti commit dovoljni su repo i SHA commita; hashove ne računaj. Za necommitan rad izračunaj SHA-256 `ZAHTJEV.md` i manifesta i navedi ih korisniku. Reci mu u jednoj rečenici što da napravi u Codexu (npr. „U Codexu otvori Mila-Streamer i napiši: recenziraj output/reviews/<mapa>/ZAHTJEV.md”).

## Obradi recenziju
Kad korisnik javi ili kad nastavljam relevantan rad, provjeri `CODEX-RECENZIJA.md`:
- odnosi li se na isti zahtjev i istu verziju kandidata (commit, a za necommitan rad hash `ZAHTJEV.md` i manifesta), je li zadnji redak `Status recenzije: DOVRŠENO`. Nedovršena ili nepodudarna recenzija ne zatvara čekanje.
- Svaki nalaz: prihvaćam i popravljam, ili osporavam dokazom. Ozbiljan nalaz blokira samo svoj korak; neovisni odobreni rad ide dalje.
- Recenzija ne daje izvršnu ovlast. Ishod zabilježi kroz `predaja`.

## Neposredno prije izvedbe
Recenzija vrijedi samo za pregledanu verziju. Neposredno prije rizičnog koraka (instalacija, commit, migracija, flash) provjeri da je stanje isto:
- commit: `git rev-parse HEAD` jednak je recenziranom commitu i `git status --short` nema novih izmjena u obuhvaćenim datotekama;
- manifest: `shasum -a 256 -c MANIFEST.sha256` prolazi za sve datoteke (i za kopiju koja se instalira).
- cilj: stanje produkcije još je jednako onom navedenom u polju „Stanje cilja” (ponovi upit samo za čitanje).
Ako se nakon recenzije promijeni ponašanje, postupak, izvor dokaza ili kriterij prihvata, to je nova verzija: nova mapa s jasnom oznakom (npr. `-r5`), izvorni pregledani paket ostaje netaknut, a u `ZAHTJEV.md` navedi što se promijenilo i treba li ciljani pregled samo tog dijela. Sitna tekstualna izmjena bez promjene značenja ne traži novi krug; zabilježi je u predaji.
Ako se razlikuje samo oznaka verzije, a ne sadržaj, razlikuj tri slučaja:
- **Isti dokazani sadržaj** (npr. pregledani commit i spojeni commit imaju isto stablo: `git diff --quiet <pregledani> <novi> -- <obuhvaćene putanje>`): recenzija izvora vrijedi; zabilježi dokaz istovjetnosti.
- **Novi paket istog sadržaja** (installer, pin, build, objava): dovoljna je provjera pakiranja, tj. na koju verziju paket upućuje i što je stvarno ugrađeno (hashovi datoteka u paketu naspram pregledanih).
- **Promijenjeno ponašanje ili uvjet prihvata**: ciljani pregled zahvaćenog dijela (nova mapa) ili izričita korisnikova iznimka.
Odobrenje instalacije, migracije ili objave i dalje pripada toj radnji, bez obzira na recenziju. Rezultat provjere navedi u predaji.

## Iznimka
Ako Codex nije dostupan, rizični korak čeka recenziju ili izričitu korisnikovu iznimku za taj korak. Ostali rad se nastavlja.
