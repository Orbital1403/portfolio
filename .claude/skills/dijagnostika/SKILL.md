---
name: dijagnostika
description: Istraži kvar ili neočekivano ponašanje kad uzrok nije dokazan (pad testa, neobjašnjiva greška). Obavezno prije drugog pokušaja popravka iste stvari: drugi hotfix ili zakrpa za isti simptom, povrat popravka ili ista greška opet. Ne koristi za recenziju plana ni za prvi popravak uzroka koji je već dokazan.
---

# Dijagnostika

| | |
|---|---|
| **Svrha** | najmanje objašnjenje kvara koje dokazi podržavaju i provjera koja ga razrješava |
| **Okidač** | uzrok nije dokazan; obavezno prije drugog popravka istog simptoma (drugi hotfix, povrat popravka, ista greška opet) |
| **Ulaz** | očekivano i opaženo ponašanje, verzija i okruženje, raniji pokušaji s ishodom (zapisi primjene, mape, commitovi) |
| **Postupak** | odjeljci 0–3 niže |
| **Završetak** | uzrok potvrđen koliko dokaz pokriva, ili rangirane hipoteze i jedna sljedeća provjera |
| **Ograničenja** | ne daje ovlast za uređaj, podatke ni izmjene; ista proba bez nove informacije se ne ponavlja |
| **Rezultat** | činjenice, uzrok ili hipoteze, dokazi i granice, najmanji sljedeći korak i stanje njegova odobrenja |

Cilj je najmanje objašnjenje koje dokazi podržavaju i sljedeći korak koji ga može razriješiti. Dijagnostika ne daje ovlast za uređaje, stvarne podatke ni izmjene sustava.

Kad se ista vrsta nalaza vraća, uz dijagnostiku pozovi i podagent `analiza`: dijagnostika traži uzrok, analiza ocjenjuje vrti li se rad u krug. Povod okidača „drugi pokušaj”: 9.–10.12.2026. na Meleu (MILA) 21 hotfix mapa, od toga 17 u nizu r12b–r29f, bez ijednog pokretanja ovog skilla.

## 0. Prije drugog pokušaja istog simptoma
Ništa se ne ponavlja dok u predaji ili poruci ne stoje četiri retka:
- **Potvrđeno**: što dokazi pokazuju, s izvorom i verzijom.
- **Pretpostavka**: što još nije dokazano.
- **Već pokušano**: raniji popravci i probe s ishodom (mape, zapisi primjene, commitovi).
- **Nova informacija**: što se promijenilo i opravdava sljedeći pokušaj. Ako je nema, ista proba se ne ponavlja: biraj drugu hipotezu ili metodu.

## 1. Granica kvara
- Očekivano (iz korisnikova kriterija prihvata, ne samo iz koda ili testa) i opaženo ponašanje.
- Okidač, verzija, okruženje, zadnja potvrđena granica uspjeha.
- Prvo postojeći logovi, artefakti i kod; skupa reprodukcija tek ako to ne dostaje. Arhivirani dokaz vrijedi za onu izvedbu, ne za sadašnju instalaciju.
- Odvoji simptom, neposredni uzrok i dublje objašnjenje. Generička poruka greške nije uzrok.

## 2. Provjera koja razlikuje
- Zadrži samo hipoteze koje bi promijenile sljedeći korak. Za svaku: koje opažanje bi je podržalo ili oborilo.
- Biraj najmanju dopuštenu provjeru s različitim predviđanjima za te hipoteze. Ne skupljaj logove i ne pokreći cijele skupove bez navedene neizvjesnosti koju rješavaju.
- Na granicama komponenti: što je proizvođač dao, što je potrošač očekivao, koje verzije.
- Za put preko uređaja (npr. telefon, Pi): prikaz/kodiranje → dostupnost klijenta i preduvjeti → prijava/radnja → spremljeni ishod. Prikazani QR nije dokaz pristupa s telefona.
- Ponovi pokušaj samo s promijenjenim ulazom ili novim opažanjem (odjeljak 0).

## 3. Zaključak
- Uzrok proglasi potvrđenim samo koliko dokaz pokriva; inače rangiraj preostale hipoteze i navedi sljedeću provjeru.
- Predloži najmanji popravak; ne olabavljuj kriterij prihvata da bi test prošao. Sačuvaj dokaze neuspjeha.
- Nakon odobrenog popravka provjeri izvorni kvar i regresiju. Djelomičan prolaz dokazuje samo svoju granicu.
- Potvrđeno opažanje (npr. odspajanje USB-a pri buđenju) i korisnikov izbor ostaju u datiranom zapisu u projektu; trajnu uputu za sljedeću nit predloži za izvorni profil u Bibliji, s poveznicom na taj zapis (pravilo: `claude-sustav/profili/PREDLOZAK.md`, „Poznato ponašanje uređaja”).
- Kad puni test zapinje na poznatim padovima, usporedi popis s prethodnim, izdvoji novi pad i imenuj okruženje koje može dati nedostajući dokaz.

Izlaz: činjenice, uzrok ili hipoteze, dokazi i granice, najmanji sljedeći korak i njegovo stanje odobrenja. Odvoji predloženo, izvedeno i povijesno.
