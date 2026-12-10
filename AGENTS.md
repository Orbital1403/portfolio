# Portfolio — upute projekta

Gordanov osobni portfolio (`gordangrgic.com`). S vlasnikom na hrvatskom; tekst stranice na engleskom, a hrvatske stranice nastaju iz `scripts/hr.json`.

- Prvo pročitaj [trenutno stanje](docs/current-status.md) i `.claude/PROFIL.md`.
- Claude Code izvodi odobreni rad; Codex je neovisni recenzent samo za rizične cjeline. Ove upute same ne odobravaju nijednu radnju: spajanje u `main` je objava i traži izričito odobrenje vlasnika.
- Načela su u priručniku `claude-sustav/PRIRUCNIK.md` repozitorija `Orbital1403/biblija-protokol`.

<!-- biblija:obvezni-koraci početak -->
## Obvezni koraci: samoprovjera, analiza i krugovi recenzije

Ovo je izričit nalog i za podagente; vrijedi na Macu i u cloud nitima projekta. Ovaj blok je jedino mjesto tih pravila. Izvor je `claude-sustav/repozitorij/obvezni-koraci.md` u repozitoriju `Orbital1403/biblija-protokol`; mijenja se samo tamo i kopira ovamo bez izmjena, zajedno s `.claude/agents/` i `.claude/PROFIL.md` (izvor profila je `claude-sustav/profili/`).

1. **Samoprovjera.** Nakon svake funkcionalne promjene, prije slanja Codexu i prije predaje pozovi podagent `samoprovjera` (`.claude/agents/samoprovjera.md`) nad kandidatom od dogovorenog osnovnog commita. Popravi što nađe. Ako tog tipa podagenta nema, pokreni opći podagent s uputom iz te datoteke i istim ograničenjem (samo čita, ništa ne mijenja) i to navedi.
2. **Analiza.** Pozovi podagent `analiza` (`.claude/agents/analiza.md`) prije cjeline koja uvodi novi alat, novi postupak na uređaju ili traje dulje od jednog dana; i čim se vrati ista vrsta nalaza (iz recenzije, testa ili fizičke probe) u istom području, prije sljedeće dorade.
3. **Kada Codex.** Codex recenzira samo rizične cjeline (ovlasti, privatni podaci, migracije, backup/povrat, instalacija, firmware, nova integracija) ili kad korisnik to zatraži. Paket mora imati polje „Samoprovjera”: što je našla i što je popravljeno; bez njega nije spreman.
4. **Krugovi recenzije.** Jedna Codexova recenzija po paketu; ponovni krug samo za P1 i P2, i samo za zahvaćeni dio. P3 ne blokira: popravlja se uz regresijski test i samoprovjeru, bilježi u predaji i ide u sljedeći redovni paket. Dva kruga na isto pitanje znače stop: nema treće zakrpe. Pokreni `analiza`, pa korisniku predloži jedno zaključano pravilo (što vrijedi i koji se rizici svjesno prihvaćaju). Nakon korisnikova „da” prihvaćeni rizici više nisu nalazi. Vidljivu promjenu objavi čim P1 i P2 prođu.
<!-- biblija:obvezni-koraci kraj -->
