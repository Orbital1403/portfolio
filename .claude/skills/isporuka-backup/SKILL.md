---
name: isporuka-backup
description: Pripremi ili provedi odobrenu Git isporuku verzije, šifrirani backup već objavljene verzije s provjerom povrata, ili oboje. Koristi kad korisnik traži commit/push/izdanje ili backup.
---

# Isporuka i provjereni backup

| | |
|---|---|
| **Svrha** | odobrena isporuka ili backup s dokazom na stvarnom odredištu |
| **Okidač** | commit, push, izdanje, produkcijska objava, šifrirani backup ili dokaz povrata |
| **Ulaz** | vrsta (tablica niže), odobrenje za tu radnju, točan sadržaj, odredište, ključ, povrat |
| **Postupak** | priprema → Git → snimka/šifriranje/prijenos/povrat → cloud korak → prekid |
| **Završetak** | uvjet iz stupca „Gotovo je kad” za svaku obuhvaćenu vrstu |
| **Ograničenja** | prijenos nepoznatog ishoda se ne ponavlja; lokalni Git nije backup; nova kopija nije dokaz povrata dok se ne obnovi iz ponovno preuzete kopije |
| **Rezultat** | završni izvještaj: verzija, dokazi po fazama, hashovi, otvorena ograničenja |

Iz naloga utvrdi koja je od pet vrsta, jer svaka ima svoje provjere i odobrenje:

| Vrsta | Odobrenje | Gotovo je kad |
|---|---|---|
| Redovni push na radnu granu | jezgra (vlastita `claude/*` bez pitanja); stroži projektni `AGENTS.md` ima prednost (npr. MILA) | udaljeni vrh = lokalni commit |
| Izdanje verzije (tag, spajanje u `main`, release) | izričito za tu radnju | udaljeni vrh, CI na tom commitu |
| Produkcijska objava (Worker, Edge, migracija, Pages, OTA) | izričito, jedno „da” za opisani paket (§13) | stanje cilja prije, stvarni poziv ponašanja poslije (§11) |
| Šifrirani backup | izričito; Codex pregleda plan (backup/povrat je rizičan) | kopija i njezin hash zabilježeni |
| Dokazani povrat | izričito | obnova iz **ponovno preuzete** kopije uspoređena s manifestom |

Više vrsta u jednom nalogu ide redom: isporuka, objava, backup, povrat. Rizična cjelina (§2 priručnika): plan ide Codexu prije prvog rizičnog koraka (`paket-za-recenziju`).

## Priprema (samo čitanje)
- Repozitorij, grana, HEAD, indeks, nepovezane izmjene. Točan sadržaj isporuke i očekivani sadržaj kopije, uključujući ignorirane datoteke koje korisnik želi sačuvati.
- Neovisan popis obveznih i zabranjenih stavki; selektor sadržaja se uspoređuje s njim. Provjeri obrasce tajni bez ispisa vrijednosti.
- Odredište, privatnost, ključ dostupan neovisno o izvoru, čuvanje prethodnih kopija, povrat po fazama.
- Procijenjena veličina naspram provjerenih granica kanala prijenosa i preuzimanja.
- Ako projekt ima održavani alat (`~/Desktop/Biblija/tools/release_backup`), koristi njega s eksplicitnom konfiguracijom i zasebnom mapom za svaki pokušaj, umjesto novih skripti. Za kopiju same Biblije (alat ne odgovara današnjem rasporedu) vrijedi zaseban recenzirani paket `output/reviews/backup-nova-kopija-*`; njegov `nova_kopija.py` se ne ugrađuje u održavani alat dok povrat s Drivea nije dokazan i završno pregledan.

## Git
- Prije commita: točan indeks, tajne, privatni podaci, granice repozitorija. SHA očitaj nakon stvaranja; provjeri roditelje i stablo.
- Nakon odobrenog pusha pročitaj stvarni udaljeni vrh i provjeri sadržaj iz zasebnog klona. CI rezultat veži uz taj commit.
- Redovni push (tablica gore) nije rizičan korak: nakon njega je dovoljno očitati udaljeni vrh. Upit automatske zaštite na Macu je dijalog alata koji potvrđuje Gordan; zbog njega se u razgovoru ne traži novo „da”, a Claude ga ne potvrđuje umjesto Gordana. Stroži projektni `AGENTS.md` (MILA) ima prednost.
- Za backup: samostalni bundle; probni klon u praznoj mapi bez mreže, globalne konfiguracije, hookova i alternata; `fsck`.

## Snimka, šifriranje, prijenos, povrat
- Manifest: inventar, vrste, modovi, veličine, hashovi, ciljevi poveznica; vanjski hash manifesta.
- Šifriraj, zabilježi veličinu i hash. Privatnost odredišta provjeri neposredno prije prijenosa.
- Stvarno ponovno preuzmi u zasebnu putanju, usporedi hash. Otključavanje mora dokazati pristup ključu odvojeno od izvora.
- Obnovi u praznu privatnu mapu; odbij nesigurne putanje. Usporedi s manifestom, ponovi izolirani klon iz obnovljenog bundlea.

## Cloud korak (migracija, serverska funkcija, objava)
Priručnik §11. Prije koraka: samo čitanjem potvrdi da je stanje cilja jednako recenziranoj osnovi; spremi trenutno stanje (definicije, verziju) i pripremi povrat koji se može izvesti bez novih odluka. Nakon koraka: provjera strukture **i** jedan stvarni poziv ponašanja kroz aplikaciju (npr. čitanje preko API-ja), tek onda „gotovo”. Kvar: odmah povrat iz pripremljenog, provjera da je stanje jednako prethodnom, izvještaj s trajanjem i obuhvatom ispada.

## Prekid
Prije ponavljanja utvrdi što je već stvoreno (commit, udaljeni vrh, preneseni objekt). Novi prijenos tek kad provjera potvrdi da objekt ne postoji. Forsirani push i brisanje udaljenih objekata samo uz izričito odobrenje. Ako se tijekom rizične izvedbe promijene kriteriji prihvata, zaustavi zahvaćeni dio i traži ciljani pregled.

## Završni izvještaj
Točna verzija, dokazi po fazama, potvrđeni objekti i hashovi, granica snimke, okruženje povrata, otvorena ograničenja. Lokalni Git nije backup.
