# 🌉 Bruggenbouw – het spel

## ▶ [Speel het spel](https://kbollaer.github.io/Bruggenbouw-item-2026-27/)

**Studenten:** klik op de link hierboven of scan de QR-code met de camera van je gsm. Je hoeft niets te installeren.
Wil je het als app? Tik in het spel op **📲 Zet op je gsm als app**.

<img src="img/app/qr-spel.png" alt="QR-code naar het spel" width="220">

> Open `index.html` niet hier op GitHub: dan zie je enkel de code. Het spel zelf speel je via de link hierboven.

---

# Bruggenbouw – het spel

Leerspel voor het vak Bruggenbouw (UGent), in de stijl van *Dumb Ways to Die*: korte minigames en flashcards na elkaar, steeds sneller, 3 levens.

## Snel starten

1. Download of clone deze map.
2. Dubbelklik `index.html`. Het spel opent in je browser, zonder installatie of server.
3. Iets aangepast? Ververs de pagina (F5).

## Hoe het spel werkt

| Regel | Waarde (aanpasbaar in `js/config.js`) |
|---|---|
| Levens | 3, doorspelen tot ze op zijn; na 4 juiste antwoorden na elkaar krijg je een verloren leven terug (`levenTerugNaReeks`) |
| Volgorde | eerst een minigame, dan een flashcard, daarna willekeurig |
| Tijd | 40 s + 1 s per woord op het scherm; spelletjes met een eigen `tijd`: 90 s + 1 s per woord (nooit minder dan die eigen tijd); geen versnelling; `geenTimer: true` = geen aftelklok |
| Score | 100 punten per geslaagd spel + tot 50 tijdbonus + reeksbonus (10 per juist antwoord na elkaar, max. 100) |
| Na een fout | feedbackscherm (timer staat stil): juiste antwoord, uitleg, bron; **Verder** meteen klikbaar, na 20 s automatisch verder |
| Hoofdstukken | op het startscherm aan te vinken (onthouden op het toestel); hoofdstuk = veld `hoofdstuk`, anders afgeleid uit de id of de bron |
| Zo werkt het | kader onder de instructie met de bediening van de spelvorm; eigen tekst met het veld `bediening` |
| Einde | score + vergelijking met een brug + lijst van onderwerpen om te herhalen |
| Highscore | lokaal bewaard op het toestel |
| Verloop (lay-out) | na elke ronde een tussenscherm met de score en de bouwploeg (3 figuurtjes = 3 levens), dan vliegt de instructie in beeld; bij een fout valt een stalen ligger op een figuurtje, daarna volgt het feedbackscherm (`tussenDuur`, `overgangDuur`, `pletDuur`) |
| Muziek | eigen chiptune-deuntje dat sneller gaat bij een reeks juiste antwoorden; tikken in de laatste 5 s |
| Aantal levens | de speler kiest 1 tot 6 levens op het startscherm (onthouden op het toestel); de levens zijn willekeurige figuurtjes uit de bouwploeg van zes |
| Startscherm | elke keer een ander brugtype uit de cursus op de achtergrond (tuibrug, hangbrug, boogbrug, boogbrug met hangend dek, vakwerkbrug, balkbrug, kokerliggerbrug, ophaalbrug) |
| Leven kwijt | een object uit de bruggenbouw valt op een figuurtje (stalen I-ligger, betonnen voorgespannen ligger, stalen kokerligger of prefab brugmoot) |
| Bouwploeg op een brug | elke game staat de bouwploeg op een willekeurig brugtype uit de cursus (tussenscherm); op het einde stort precies die brug in met de figuurtjes erop (eigen animatie per brugtype; tik om over te slaan), daarna score, jouw brug en wat je nog eens moet herhalen |
| Rekenmachine | spelletjes waarvan de id in `rekenmachine` in `js/config.js` staat (of met `rekenmachine: true`) krijgen onder het speelveld een rekenmachine (+ − × ÷, eerst × en ÷). Bij elke tik draait ze, verschuift ze of verschaalt ze tussen 0,67 en 1,5 keer, altijd binnen haar eigen vak (`js/rekenmachine.js`) |
| Spel verlaten | kleine ✕-knop rechtsboven tijdens een spel; vraagt eerst bevestiging (de tijd loopt intussen door) en gaat dan terug naar het menu |
| Hoofdstukken | verwijzingen in `onderwerp` en `bron` worden altijd getoond als H + Romeins cijfer ("H 20" → "H XX") |
| Bronnen | verwijzingen naar de cursus beginnen altijd met "Syllabus" en het hoofdstuk ("p. 225" → "Syllabus H XXI, p. 225"; "Cursus p. 128" → "Syllabus H XI, p. 128") |
| Stressmuziek | met nog één leven speelt een gejaagde variant van het muziekje (sneller, mineur, alarmpiepje) |
| Alles op één scherm | is een speelveld, feedback of eindscherm te hoog, dan zoomt het automatisch kleiner (tot 50 %) in plaats van te scrollen; gesleepte stukken en verbindingslijnen blijven kloppen |

## Mappenstructuur

```
index.html              startpagina, laadt alles
js/config.js            spelinstellingen (levens, tijden, score, brugvergelijking)
js/engine.js            spelmotor            → niet aanpassen
js/types/*.js           kant-en-klare minigametypes → niet aanpassen
inhoud/eline.js         inhoud van Eline  → enkel je EIGEN bestand aanpassen
inhoud/tibe.js          inhoud van Tibe (verwijzing)
inhoud/tibe-h*.js       inhoud van Tibe per hoofdstuk (H VIII – H XIII)
inhoud/kidd.js          inhoud van Kidd
inhoud/mountassir.js    inhoud van Mountassir
img/                    figuren (SVG, PNG, JPG), met naamvoorvoegsels per groepslid
css/basis.css           indeling             → niet aanpassen
css/thema.css           kleuren en lettertypes → wordt op het einde herwerkt
css/interactief.css     opmaak van de interactieve spelvormen van Tibe
css/thema-dwtd.css      lay-out in Dumb Ways to Die-stijl: vlakke kleuren, effen kleur per ronde, poppende letters, zwarte aftelbalk, animaties
js/decor.js             eigen tekenwerk: bouwploeg (I-profiel, moer, pyloon, kegel, betonblok, kabelhaspel), vlakke tuibrug, vallende ligger, instortende brug
js/muziek.js            chiptune-muziek en geluidseffecten (Web Audio, geen geluidsbestanden); knop 🔊 bovenaan
img/bruggen/            foto's van de echte bruggen voor het eindscherm (uit de syllabus, H II)
```

**Gouden regel:** iedereen werkt enkel in zijn eigen `inhoud/<jouw naam>.js` en zet zijn figuren in `img/`. Zo kan er bij het samenvoegen niets botsen.

## Een spel toevoegen

Elk spel is een blok tussen `{ }` in je inhoudsbestand. Deze velden zijn **altijd verplicht**:

```js
{
  id: 'tibe-remkracht-grens',   // uniek, begin met je naam
  auteur: 'Tibe',
  soort: 'flashcard',           // 'minigame' of 'flashcard'
  type: 'flashcard',            // zie de types hieronder
  onderwerp: 'Rem- en versnellingskrachten wegbruggen',  // verschijnt in "Nog eens herhalen"
  instructie: 'Kies!',          // KORT: 1 à 4 woorden, groot bovenaan
  uitleg: '...',                // optioneel; getoond na een fout. Laat weg als ze enkel het juiste antwoord herhaalt
                                // woorden tussen **dubbele sterretjes** worden vet
  bron: 'Syllabus H III §1.3',  // optioneel, maar sterk aangeraden
  // + de velden van het type
}
```

Optioneel: `vraag` (langere vraagtekst boven het speelveld), `illustratie` (figuur boven het speelveld om naar te kijken), `uitlegAfbeelding` (figuur in het feedbackscherm, bv. de oplossing; `uitleg` is optioneel: zonder uitleg toont het feedbackscherm enkel het juiste antwoord), `tijd` (eigen basistijd in s) en `minimumtijd` (eigen ondergrens in s, voor spelletjes met veel stappen).

### De vijf types

**`flashcard`**: kies het juiste antwoord.
```js
vraag: 'Welk brugtype is in Vlaanderen het meest courant?',
opties: ['Meervoudige balk-plaatbrug', 'Plaatbrug', 'Kokerliggerbrug'],
juist: 0,                // index van het juiste antwoord, tellen vanaf 0
                         // meerdere juiste antwoorden: juist: [0, 2] → speler tikt ze allemaal aan
schudden: false          // optioneel, bv. voor 'Waar' / 'Niet waar'
// antwoorden als afbeelding: opties: [{ afbeelding: 'img/a.png', tekst: 'korte beschrijving' }, ...]
```

**`aanduiden`**: tik het juiste onderdeel aan op een figuur.
```js
afbeelding: 'img/brug-voorbeeld.svg',
zones: [
  { label: 'Landhoofd', x: 5,  y: 40, b: 10, h: 35, juist: true },
  { label: 'Pijler',    x: 46, y: 40, b: 8,  h: 35 }
]
// x, y = linkerbovenhoek, b, h = breedte en hoogte, alles in % van de figuur.
// Teken ook de FOUTE onderdelen als zone: een tik naast elke zone telt niet.
// restFout: true  -> elke tik buiten de zones telt als fout (teken dan enkel de juiste zones)
```

**`slepen`**: sleep elk stuk naar het juiste doel (één fout = fout).
```js
doelen:  [ { id: 'lm1', label: 'LM1' }, { id: 'lm2', label: 'LM2' } ],
stukken: [ { label: 'Tandem + verdeelde last', doel: 'lm1' },
           { label: 'Eén aslast van 400 kN',   doel: 'lm2' } ]
// Op een figuur: voeg afbeelding toe en geef elk doel x, y, b, h (in %).
// Stukken en doelen staan bij elk spel in een andere volgorde (schudden: false = doelen vast).
// Twee stukken met hetzelfde label (bv. twee keer 'T1') zijn uitwisselbaar.
```

**`volgorde`**: tik de stappen in de juiste volgorde aan.
```js
stappen: ['Uitgraven', 'Vloerplaat', 'Wanden', 'Dakplaat']   // in de JUISTE volgorde invullen
```

**`schuifregelaar`**: stel een waarde in (voor berekeningen en schattingen).
```js
min: 0.2, max: 2.0, stap: 0.02,
juist: 0.88, tolerantie: 0.08,   // aanvaard: 0,80 tot 0,96
eenheid: 'm',
startwaarde: 0.4                 // optioneel
```

**`tekenen`**: trek een lijn tussen twee knooppunten van een raster (bv. een verband in een bovenaanzicht). Eén juiste lijn volstaat.
```js
raster: { kolommen: 4, rijen: 3 },          // aantal vakken (4 vakken breed, 3 hoog)
juisteLijnen: [ [[0,0],[1,1]], [[4,0],[3,1]] ]   // knooppunten [kolom, rij], links boven = [0,0]
// Volledige tekening (bv. wapening): alleLijnen: true -> alle juiste lijnen tekenen; lange lijnen mogen in stukken
// omtrek: [[k,r], ...] (grijs betonvlak), dekking: [[k,r], ...] (stippellijn), rasterLijnen: false (enkel knooppunten)
// vasteLijnen: [[[k,r],[k,r]], ...] (al getekend, grijs), knoopMarge: 0.6 (ruimte rond de knooppunten voor de omtrek)
// labels: [{ k, r, tekst }] (tekst op de tekening), steunpunten: [[k,r], ...] (driehoekje onder een knooppunt)
// Vorm tekenen zonder vaste waarden (bv. invloedslijnen): vrijeSchaal: true, as: <rij van de as>
//   -> knoppen 'Wis laatste lijn' en 'Klaar'; juist als nulpunten, teken (boven/onder) en rechte stukken kloppen
```

**`verbinden`**: verbind elke term met de juiste definitie door twee bolletjes aan te tikken.
```js
paren: [ { term: 'Bovenbouw', definitie: 'Alle onderdelen boven de oplegpunten.' }, ... ],
aantal: 4        // optioneel: per spel maar 4 willekeurige paren (korter en afwisselend)
uitlegPerSpel: true   // optioneel: de uitleg toont enkel de paren van dat spel
// Een foto bij een term kan ook: { term: 'Wegbrug', afbeelding: 'img/...', definitie: '...' }
rechtsOpVolgorde: true   // optioneel: rechterkolom in de volgorde van de lijst (bv. nummers 1, 2, 3 …), links blijft geschud
alleenAfbeelding: true   // optioneel: links enkel de foto, zonder de term eronder (voor 'verbind de foto met de naam')
```

**`invullen`**: één of meer antwoordvakken; alles juist = geslaagd. Een `teller` heeft − en + knoppen, in een `getal` typt de speler zelf (komma of punt).
```js
velden: [
  { label: 'Aantal rijstroken n_l', soort: 'teller', juist: 3, min: 1, max: 6 },
  { label: 'Breedte w_l', soort: 'getal', juist: 3, tolerantie: 0.01, eenheid: 'm' }
]
// Een negatief antwoord kan ook (bv. juist: -8); het veld toont dan een toetsenbord met min-teken.
```

**`lastschema`**: een lastmodel opbouwen in twee stappen: eerst de bouwstenen (q = verdeelde last, Q = puntlast) in volgorde, dan de waarden en maten slepen.
```js
elementen: ['q','Q','Q','Q','Q','q'],  extraBouwstenen: ['q','Q'],
waarden: [ { bij: 0, tekst: 'q_vk = 80 kN/m' }, { bij: 1, tekst: 'Q_vk = 250 kN' } ],
maten: ['onbegrensd','0,8 m','1,6 m','1,6 m','1,6 m','0,8 m','onbegrensd'],  extraLabels: ['1,2 m']
```

**`rijstroken`**: dwarsdoorsnede van een wegbrug. De speler bepaalt w, het aantal theoretische rijstroken, de breedte van een theoretische rijstrook en de resterende breedte, en schuift daarna de rijstroken op de ongunstigste plaats (tikken = nummer wijzigen) voor de reactie in een steunpunt. De invloedslijn wordt pas bij de oplossing getoond; het spel berekent zelf de ongunstigste plaatsing (LM1, stappen van 0,5 m).
```js
onderdelen: [{ naam: 'Voetpad', b: 1.5 }, { naam: 'Rijweg', b: 5.5, rijweg: true }, { naam: 'Voetpad', b: 1.5 }],  // rijweg: true = telt mee in w
steunpunten: [{ naam: 'A', x: 1.0 }, { naam: 'B', x: 7.5 }],   // x in m vanaf de linkerrand
reactie: 'A'
// Meer steunpunten, scharnier of inklemming: geef de invloedslijn zelf mee (wordt pas bij de oplossing getoond)
invloedslijn: [[0, -0.2], [1, 0], [6, 1], [8.5, 1.5], [11, 0], [12, -0.6]],   // [x, waarde]; twee keer dezelfde x = sprong
grootheid: 'de reactie in B',   richting: -1 (optioneel: grootheid zo negatief mogelijk maken),
steunpunten: [{ naam: 'A', x: 1 }, ...]  (soort: 'inklemming' kan ook),  scharnieren: [{ naam: 'S', x: 8.5 }],  punten: [{ naam: 'C', x: 5 }]
// Tikken op een strook: 1 → 2 → … → n → – (niet belast). Stroken met een gunstige invloed mag je onbelast laten.
```

**`custom`**: volledig eigen minigame (voor wie meer wil). Geef een functie `start(item, veld, klaar)`: teken je spel in `veld` (een HTML-element) en roep **één keer** `klaar(true)` of `klaar(false)` aan. De timer, levens en score regelt de motor. Geef `antwoord: '...'` mee voor het feedbackscherm. Geeft `start` een functie terug, dan wordt die opgeroepen bij het opruimen (bv. om een `setInterval` te stoppen).

## Inhoud per groepslid

| Groepslid | Hoofdstukken | Spelletjes | Bestand(en) |
|---|---|---|---|
| Eline | H I – H VII (+ invloedslijnen, rijstroken) | 172 | `inhoud/eline.js` |
| Tibe | H VIII – H XIII | 171 | `inhoud/tibe-hviii.js` … `tibe-hxiii.js` |
| Kidd | H XIV – H XIX (+ 4 voorbeelden over H IV) | 144 | `inhoud/kidd.js` |
| Mountassir | H XX – H XXV | 136 | `inhoud/mountassir.js` |
| **Totaal** | | **623** | |

### Spelvormen van Tibe

Tibe gebruikt vier eigen, uitgebreide spelvormen (`js/types/doe.js`, `interactief.js`, `kerflookup.js`, `cycli.js`). Ze werken in dezelfde motor en krijgen een breder speelveld.

- `doe`: keuzevragen, koppelen, sorteren, ramingen met schuifregelaar en live tekening, getallen invullen, foto's aantikken, momentenlijnen kiezen, enz. (veld `kind`).
- `interactief`: Guyon-Massonnet-aflezingen (13 varianten op dezelfde bemate doorsnede, r = 2,08 m), voorspanning, lassen.
- `kerflookup`: kerfklasse opzoeken in de cursustabellen p. 126–132 (lokaal als `img/tibe-kerfklasse-p126.png` t.e.m. `img/tibe-kerfklasse-p132.png`). Zonder timer en zonder tijdsbonus; **Sla vraag over** kost geen leven en geeft geen punten.
- `cycli`: cycli tellen met de waterdruppelmethode (5 curven) en de methode van Frýba (8 curven).

Extra velden die de motor hiervoor ondersteunt:

| Veld | Werking |
|---|---|
| `geenTimer: true` | geen aftelbalk, geen tijdsbonus (kerfklasse-opzoekvragen) |
| `showCorrect: true` | ook bij een juist antwoord de oplossing en uitleg tonen; de speler tikt zelf op **Verder** |
| `feedbackAfbeelding` | figuur met de oplossing in het feedbackscherm (feedbackscherm dan minstens 25 s) |
| `hoofdstuk` | hoofdstuknummer (enkel informatief) |

Tijden: de oefeningen van Tibe hebben elk een eigen `tijd` en `minimumtijd` (ongeveer 30–55 s voor kennisvragen, 45–85 s voor berekeningen, 90–110 s voor Guyon-Massonnet, minstens 100 s voor de druppelmethode). Ze worden dus niet korter naarmate het spel vordert.

Spelmarges bij ramingen zijn didactische keuzes, geen normgrenzen:

| Raming | Cursusreferentie | Spelmarge |
|---|---|---|
| H VIII, maximale overspanning balk-plaatbrug | ca. 45 m | 40–50 m |
| H VIII, dekplaatdikte | 160–250 mm | 150–260 mm |
| H VIII, minimale opleglengte breedplaat | 30–40 mm | 27–43 mm |
| H VIII, liggerhoogte bij L = 30 m | L/30–L/20 = 1,00–1,50 m | 0,95–1,55 m |
| H IX, economische overgang | ca. 25–30 m | 22–33 m |
| H IX, lengte schuifmoot | 10–30 m | 9–31 m |
| H IX, veldhoogte bij 90 m (veranderlijke hoogte) | L/50–L/30 = 1,8–3,0 m | 1,7–3,1 m |
| H X, E en ν van staal | 210 000 N/mm² en 0,30 | 190 000–230 000 en 0,25–0,35 |
| H XII, liggerhoogte / langsverstijver / dwarsverstijverafstand / dekplaatdikte | zie uitleg per vraag | 1,90–3,10 m / 0,40–0,63 m / 1,9–6,1 m / 19–26 cm |

De foto van het viaduct van Millau komt uit Wikimedia Commons (MOSSOT, 6 november 2003, CC BY-SA 3.0); de bronvermelding staat bij de vraag. `Vragenlijst.txt` en `Wijzigingen.txt` van Tibe (lijst van alle oefeningen en revisies) staan in zijn oorspronkelijke map.

## Testen

Typ achter `index.html` in de adresbalk:

| Adres | Wat |
|---|---|
| `index.html?auteur=Tibe` | enkel de spelletjes van Tibe |
| `index.html?id=eline-lm71-opbouwen` | enkel dat ene spel |
| `index.html?zones=1` | maakt klikzones op figuren zichtbaar (handig bij het tekenen) |

Klopt er iets niet in je inhoud (ontbrekend veld, dubbele id, verkeerde verwijzing), dan verschijnt een **rode foutmelding op het startscherm** met de id en de oorzaak. Dat spel wordt dan overgeslagen; de rest blijft werken.

## Werken met Claude

Geef Claude deze README en je eigen inhoudsbestand, en vraag bijvoorbeeld:

> Schrijf 3 nieuwe spelletjes voor `inhoud/tibe.js` volgens de README, over de verticale belastingen bij spoorbruggen (LM71, dynamische factor Φ₂/Φ₃). Gebruik enkel de bestaande types, houd de instructie op max. 4 woorden en geef bij elk spel een uitleg en een bron.

**Controleer elk getal en elke uitleg zelf aan de syllabus of de norm.** Laat niets ongezien in het spel. Hou ook bij waar je AI gebruikt hebt: de opdracht vraagt een declaratie.

## Inhoud: vuistregels

- Een minigame moet ook nog speelbaar zijn als de tijd na veel rondes zakt tot 5 s; een flashcard tot 3 s. Maak geen leesoefeningen.
- Geen getallen laten typen: gebruik een keuze uit 3–4 waarden of een schuifregelaar.
- Foute antwoordopties zijn het leukst als ze een echte denkfout weerspiegelen (bv. een waarde van spoorbruggen bij een vraag over wegbruggen).
- Geen kleuren of lettertypes in de inhoudsbestanden: de stijl komt op het einde in `css/thema.css`.

## Online zetten (GitHub Pages)

1. Zet deze map in een GitHub-repository (alle groepsleden als *collaborator* toevoegen).
2. Repository → **Settings** → **Pages** → bij *Source*: **Deploy from a branch**, branch `main`, map `/ (root)` → **Save**.
3. Na een minuut staat het spel op `https://<gebruikersnaam>.github.io/<repository>/`. Die link werkt op elke gsm.

## Brugvergelijking op het eindscherm

In `js/config.js` (`brugSchaal`). Alle bruggen en overspanningen komen uit H II van de syllabus. Vul gerust aan, maar controleer elk getal.
