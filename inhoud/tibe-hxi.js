// Gebaseerd op het door de gebruiker herlezen Word-bestand. Originele nummers behouden.
Spel.registreer([
  {
    "id": "hxi-v01",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "doe",
    "onderwerp": "XI-01 · Meerkeuze",
    "tijd": 45,
    "minimumtijd": 45,
    "showCorrect": true,
    "instructie": "Wat wordt verstaan onder vermoeiing van staal?",
    "antwoord": "Cumulatieve schade door herhaalde belastingscycli die eenmalig geen schade veroorzaken.",
    "uitleg": "Door herhaalde lokale plastische vervorming kan schade zich opstapelen.",
    "bron": "p. 113; behouden: oud XI-01",
    "kind": "choice",
    "options": [
      "Cumulatieve schade door herhaalde belastingscycli die eenmalig geen schade veroorzaken.",
      "Schade door één belasting boven de uiterste sterkte.",
      "Plastische vervorming door een langdurige constante belasting.",
      "Verlies van doorsnede door corrosie."
    ],
    "key": 0
  },
  {
    "id": "hxi-v02",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "doe",
    "onderwerp": "XI-02 · Sorteeropdracht",
    "tijd": 55,
    "minimumtijd": 55,
    "showCorrect": true,
    "instructie": "Zet de fasen van vermoeiingsschade in de juiste volgorde.",
    "antwoord": "Herhaald lokaal vloeien → scheurinitiatie → scheurpropagatie → vermoeiingsbreuk",
    "uitleg": "De resterende doorsnede bezwijkt snel wanneer de uiterste sterkte wordt bereikt.",
    "bron": "p. 113; behouden: oud XI-03",
    "tip": "Denk aan het ontstaan en daarna groeien van de scheur.",
    "kind": "sequence",
    "steps": [
      "Herhaald lokaal vloeien",
      "Scheurinitiatie",
      "Scheurpropagatie",
      "Vermoeiingsbreuk"
    ]
  },
  {
    "id": "hxi-v03",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "doe",
    "onderwerp": "XI-03 · Vergelijk twee grafieken",
    "tijd": 60,
    "minimumtijd": 60,
    "showCorrect": true,
    "instructie": "Twee identieke details ondergaan de afgebeelde spanningscycli. Welk detail kan bij deze constante amplitude doorgaans minder cycli doorlopen?",
    "antwoord": "Detail B.",
    "uitleg": "De gemiddelde spanning is gelijk (70 MPa), maar Δσ is bij B 120 MPa en bij A 40 MPa. Een grotere spanningscyclus geeft doorgaans een kortere vermoeiingslevensduur.",
    "bron": "p. 113–114; herwerking oud XI-04",
    "image": "img/xi/xi03-0.jpg",
    "kind": "choice",
    "options": [
      "Detail A.",
      "Detail B.",
      "Beide evenveel."
    ],
    "key": 1
  },
  {
    "id": "hxi-v04",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "doe",
    "onderwerp": "XI-04 · Verbind",
    "tijd": 65,
    "minimumtijd": 65,
    "showCorrect": true,
    "instructie": "Koppel elke situatie aan het specifieke spanningsniveau waarop ze betrekking heeft.",
    "antwoord": "Spanning berekend over de globale liggerdoorsnede → Nominale spanning uit de globale structurele analyse\nSpanningspiek aan de rand van een boutgat → Spanningsconcentratie door de geometrie van het constructiedetail\nSpanningspiek aan een porie in een las → Spanningsconcentratie door een plaatselijk materiaal- of lasdefect",
    "uitleg": "Van globale structurele analyse naar structureel detail naar lokale defecten.",
    "bron": "p. 114–115; herwerking oud XI-05",
    "kind": "match",
    "left": [
      "Spanning berekend over de globale liggerdoorsnede",
      "Spanningspiek aan de rand van een boutgat",
      "Spanningspiek aan een porie in een las"
    ],
    "right": [
      "Nominale spanning uit de globale structurele analyse",
      "Spanningsconcentratie door de geometrie van het constructiedetail",
      "Spanningsconcentratie door een plaatselijk materiaal- of lasdefect"
    ]
  },
  {
    "id": "hxi-v05",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "doe",
    "onderwerp": "XI-05 · Inzicht",
    "tijd": 65,
    "minimumtijd": 65,
    "showCorrect": true,
    "instructie": "Waarom kan een kleine kerf of lasimperfectie vermoeiingsschade veroorzaken, ook wanneer de nominale spanning onder de vloeigrens blijft?",
    "antwoord": "De spanning wordt plaatselijk geconcentreerd en kan herhaaldelijk de vloeigrens overschrijden.",
    "uitleg": "Plaatselijk vloeien hoeft bij één belasting niet tot breuk te leiden: ductiel staal kan plastisch vervormen. Herhaalde lokale plastische vervorming kan echter tot scheurinitiatie en -propagatie leiden. Een voldoende grote scheur verzwakt de resterende doorsnede tot breuk.",
    "bron": "p. 113–115",
    "kind": "choice",
    "options": [
      "De spanning wordt plaatselijk geconcentreerd en kan herhaaldelijk de vloeigrens overschrijden.",
      "Het volledige onderdeel verliest onmiddellijk zijn elastische stijfheid.",
      "De nominale spanning wordt overal gelijk aan de treksterkte.",
      "De kerf vermindert uitsluitend de gemiddelde spanning."
    ],
    "key": 0
  },
  {
    "id": "hxi-v06",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "doe",
    "onderwerp": "XI-06 · Ontwerpkeuze",
    "tijd": 55,
    "minimumtijd": 55,
    "showCorrect": true,
    "instructie": "Een gelast detail wordt gemiddeld op druk belast. Waarom kan het toch gevoelig zijn voor scheurvorming door vermoeiing?",
    "antwoord": "Residuële trekspanningen door het lassen kunnen het gunstige effect van druk tenietdoen.",
    "uitleg": "De eigenspanningen van een gelast detail kunnen de vloeigrens benaderen. De werkelijke gemiddelde spanning is daardoor moeilijk in te schatten.",
    "bron": "p. 114, 118–119; herwerking oud XI-08",
    "kind": "choice",
    "options": [
      "De drukspanning verlaagt de elasticiteitsmodulus.",
      "Residuële trekspanningen door het lassen kunnen het gunstige effect van druk tenietdoen.",
      "De drukcomponent telt altijd dubbel mee.",
      "De kerfklasse wordt gelijk aan de vloeigrens."
    ],
    "key": 1
  },
  {
    "id": "hxi-v07",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "doe",
    "onderwerp": "XI-07 · Koppel begrippen",
    "tijd": 45,
    "minimumtijd": 45,
    "showCorrect": true,
    "instructie": "Verbind de twee begrippen met hun betekenis.",
    "antwoord": "Kerfklasse → Referentiespanningsverschil bij 2 miljoen cycli (MPa)\nKerfslagwaarde → Bij een kerfslagproef opgenomen energie (J)",
    "uitleg": "Het zijn verschillende grootheden en verschillende bezwijkfenomenen.",
    "bron": "p. 98, 115–116; lesnotitie bij tabel 11.2 op p. 126",
    "kind": "match",
    "left": [
      "Kerfklasse",
      "Kerfslagwaarde"
    ],
    "right": [
      "Referentiespanningsverschil bij 2 miljoen cycli (MPa)",
      "Bij een kerfslagproef opgenomen energie (J)"
    ]
  },
  {
    "id": "hxi-v08",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "doe",
    "onderwerp": "XI-08 · Herkenning",
    "tijd": 35,
    "minimumtijd": 35,
    "showCorrect": true,
    "instructie": "Wat is de laagste kerfklasse op de Eurocode-vermoeiingscurven voor normaalspanningen in de cursus?",
    "antwoord": "36 MPa",
    "uitleg": "Categorie 36 heeft bij eenzelfde aantal cycli de laagste vermoeiingssterkte van de afgebeelde categorieën.",
    "bron": "p. 116, fig. 11.4",
    "kind": "numeric",
    "value": 36,
    "tol": 0,
    "unit": "MPa"
  },
  {
    "id": "hxi-v09",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "doe",
    "onderwerp": "XI-09 · Herkenning",
    "tijd": 35,
    "minimumtijd": 35,
    "showCorrect": true,
    "instructie": "Wat is de hoogste kerfklasse op de Eurocode-vermoeiingscurven voor normaalspanningen in de cursus?",
    "antwoord": "160 MPa",
    "uitleg": "Categorie 160 is de hoogste curve in figuur 11.4; tabel 11.2 noemt onder meer gewalste platen en profielen.",
    "bron": "p. 116, 125–126",
    "kind": "numeric",
    "value": 160,
    "tol": 0,
    "unit": "MPa"
  },
  {
    "id": "hxi-v10",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "doe",
    "onderwerp": "XI-10 · Meerkeuze",
    "tijd": 45,
    "minimumtijd": 45,
    "showCorrect": true,
    "instructie": "Wat betekent kerfklasse 80 voor een constructiedetail bij normaalspanningen?",
    "antwoord": "Referentiewaarde ΔσC = 80 MPa bij 2 miljoen cycli.",
    "uitleg": "De kerfklasse karakteriseert de vermoeiingssterkte bij 2 miljoen cycli.",
    "bron": "p. 115–116; behouden: oud XI-09",
    "kind": "choice",
    "options": [
      "Vloeigrens 80 MPa.",
      "Vermoeiingsgrens bij 100 miljoen cycli is 80 MPa.",
      "Referentiewaarde ΔσC = 80 MPa bij 2 miljoen cycli.",
      "Maximale spanning in elke cyclus is 80 MPa."
    ],
    "key": 2
  },
  {
    "id": "hxi-v11",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "doe",
    "onderwerp": "XI-11 · Ontwerpkeuze",
    "tijd": 55,
    "minimumtijd": 55,
    "showCorrect": true,
    "instructie": "Een gelast detail in S355 wordt uitgevoerd in S460, met hetzelfde detail, dezelfde uitvoering en dezelfde spanningscycli. Moet je volgens de Eurocode-vermoeiingscurven automatisch een hogere curve kiezen?",
    "antwoord": "Nee, de keuze van de curve is gebaseerd op de kerfklasse van het detail .",
    "uitleg": "Binnen het toepassingsgebied van de beschreven Eurocode-curven is de staalsoort niet de parameter waarmee de curve wordt gekozen. De geometrie en uitvoering van het kerfdetail bepalen de categorie.",
    "bron": "p. 114–116, 118–119",
    "kind": "choice",
    "options": [
      "Ja, want de vloeigrens is hoger.",
      "Nee, de keuze van de curve is gebaseerd op de kerfklasse van het detail .",
      "Ja, want de elasticiteitsmodulus stijgt.",
      "Nee, want alle details hebben dezelfde kerfklasse."
    ],
    "key": 1
  },
  {
    "id": "hxi-v12",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "doe",
    "onderwerp": "XI-12 · Grafiekinzicht",
    "tijd": 40,
    "minimumtijd": 40,
    "showCorrect": true,
    "instructie": "Welke grootheid onderscheidt de verschillende curves in dit normaalspanningsdiagram?",
    "antwoord": "De kerfklasse.",
    "uitleg": "De waarden op de curves zijn kerfklassen ΔσC. De figuur is een vereenvoudigde reconstructie van de variabele-amplitudecurven.",
    "bron": "p. 115–116, fig. 11.4",
    "image": "img/xi/xi12-0.jpg",
    "kind": "choice",
    "options": [
      "De vloeigrens van het staal.",
      "De kerfslagwaarde.",
      "De kerfklasse.",
      "De gemiddelde spanning."
    ],
    "key": 2
  },
  {
    "id": "hxi-v13",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "doe",
    "onderwerp": "XI-13 · Koppelopdracht",
    "tijd": 65,
    "minimumtijd": 65,
    "showCorrect": true,
    "instructie": "Koppel de drie punten van de normaalspanningscurve aan hun functie.",
    "antwoord": "2 miljoen cycli → Kerfklasse\n5 miljoen cycli → Vermoeiingsgrens bij constante amplitude\n100 miljoen cycli → Cut-off limit bij variabele amplitude",
    "uitleg": "De drie karakteristieke waarden staan in figuur 11.4.",
    "bron": "p. 115–116; behouden: oud XI-12",
    "tip": "Bekijk in gedachten waar de dalende takken beginnen en eindigen.",
    "kind": "match",
    "left": [
      "2 miljoen cycli",
      "5 miljoen cycli",
      "100 miljoen cycli"
    ],
    "right": [
      "Kerfklasse",
      "Vermoeiingsgrens bij constante amplitude",
      "Cut-off limit bij variabele amplitude"
    ]
  },
  {
    "id": "hxi-v14",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "doe",
    "onderwerp": "XI-14 · Inzicht",
    "tijd": 40,
    "minimumtijd": 40,
    "showCorrect": true,
    "instructie": "Op welke schaal zijn beide assen van het Eurocode-diagram voor normaalspanningen uitgezet?",
    "antwoord": "Beide logaritmisch.",
    "uitleg": "Het is een log-logdiagram (log N en log Δσ). De machtswet Δσ = C · N^(−1/m) wordt daardoor op elke dalende tak een rechte.",
    "bron": "p. 116–117, fig. 11.4",
    "kind": "choice",
    "options": [
      "Beide lineair.",
      "Alleen de horizontale as logaritmisch.",
      "Alleen de verticale as logaritmisch.",
      "Beide logaritmisch."
    ],
    "key": 3
  },
  {
    "id": "hxi-v15",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "doe",
    "onderwerp": "XI-15 · Kies het diagram",
    "tijd": 70,
    "minimumtijd": 70,
    "showCorrect": true,
    "instructie": "Twee identieke staalplaten worden op vermoeiing belast. Op één plaat is een verstijver gelast. Welke grafiek geeft de verwachte vermoeiingscurven volgens de Eurocode correct weer?",
    "antwoord": "Lagere vermoeiingscurve met dezelfde hellingen.",
    "uitleg": "De opgelaste verstijver veroorzaakt lokale spanningsconcentraties. Een lagere kerfklasse wordt verwacht; de Eurocode gebruikt dezelfde normhellingen −1/3 en −1/5 voor normaalspanningen.",
    "bron": "Cursus p. 114–116",
    "image": "img/xi/plates.svg",
    "kind": "diagramChoice",
    "key": 1,
    "choices": [
      "img/xi/curve-0.svg",
      "img/xi/curve-1.svg",
      "img/xi/curve-2.svg",
      "img/xi/curve-3.svg"
    ],
    "feedbackAfbeelding": "img/xi/curve-1.svg"
  },
  {
    "id": "hxi-v16",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "doe",
    "onderwerp": "XI-16 · Koppelopdracht",
    "tijd": 50,
    "minimumtijd": 50,
    "showCorrect": true,
    "instructie": "Koppel de spanningssoorten aan hun cut-off limit bij variabele amplitude, uitgedrukt als percentage van de kerfklassewaarde.",
    "antwoord": "Normaalspanningen → Circa 40%\nSchuifspanningen → Circa 46%",
    "uitleg": "Normaalspanningen: ΔσL ≈ 0,405 ΔσC (circa 40%). Schuifspanningen: ΔτL = 0,457 ΔτC (circa 46%). Niet verwarren met de vermoeiingsgrens bij constante normaalspanningsamplitude (73,68%).",
    "bron": "p. 118–120, fig. 11.4 en 11.6.",
    "tip": "De twee spanningssoorten hebben verschillende normcurven en hellingen.",
    "kind": "match",
    "left": [
      "Normaalspanningen",
      "Schuifspanningen"
    ],
    "right": [
      "Circa 40%",
      "Circa 46%"
    ]
  },
  {
    "id": "hxi-v18",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "doe",
    "onderwerp": "XI-18 · Rekeninzicht",
    "tijd": 50,
    "minimumtijd": 50,
    "showCorrect": true,
    "instructie": "Een waterdruppel levert een halve cyclus tussen −30 en +50 MPa. Hoe verwerk je die cyclus in de schadeberekening?",
    "antwoord": "n = 0,5 en Δσ = 80 MPa.",
    "uitleg": "Het aantal wordt gehalveerd, niet het spanningsverschil. In de cursus staat amplitude voor het volledige verschil tussen de extrema.",
    "bron": "p. 121–122",
    "kind": "choice",
    "options": [
      "n = 0,5 en Δσ = 80 MPa.",
      "n = 1 en Δσ = 40 MPa.",
      "n = 0,5 en Δσ = 40 MPa.",
      "n = 1 en Δσ = 80 MPa."
    ],
    "key": 0
  },
  {
    "id": "hxi-v19",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "doe",
    "onderwerp": "XI-19 · Rekeninzicht",
    "tijd": 55,
    "minimumtijd": 55,
    "showCorrect": true,
    "instructie": "Een spanningscyclus ligt onder de cut-off limit bij variabele amplitude. Bereken de schade D₁ van die ene cyclus.",
    "antwoord": "0",
    "uitleg": "N = ∞, dus D₁ = 1/N = 1/∞ = 0 (in de limiet).",
    "bron": "p. 123",
    "tip": "D₁ = 1/N. Wat gebeurt er met N beneden de cut-off limit?",
    "kind": "numeric",
    "value": 0,
    "tol": 0,
    "unit": "dimensieloos"
  },
  {
    "id": "hxi-v20",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "doe",
    "onderwerp": "XI-20 · Rekenkluis",
    "tijd": 65,
    "minimumtijd": 65,
    "showCorrect": true,
    "instructie": "Een detail heeft bij een bepaald spanningsverschil een levensduur van N = 2 miljoen cycli. Bereken de schade van één volledige cyclus.",
    "antwoord": "5 × 10⁻⁷ (0,0000005).",
    "uitleg": "D₁ = 1/2.000.000. Aanvaard een afrondingsmarge van ±5%.",
    "bron": "p. 123",
    "tip": "D₁ = 1/N.",
    "kind": "numeric",
    "value": 5e-07,
    "tol": 2.5e-08,
    "unit": "dimensieloos; wetenschappelijke notatie mag"
  },
  {
    "id": "hxi-v21",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "doe",
    "onderwerp": "XI-21 · Grens herkennen",
    "tijd": 35,
    "minimumtijd": 35,
    "showCorrect": true,
    "instructie": "Bij welke totale vermoeiingsschade is volgens de regel van Palmgren en Miner de vermoeiingsweerstand uitgeput?",
    "antwoord": "D = 1",
    "uitleg": "Volgens het lineaire rekenmodel is de vermoeiingsweerstand uitgeput bij D = 1. De controlevoorwaarde is D ≤ 1; dit is een modelgrens, geen exacte voorspelling van het werkelijke breukmoment.",
    "bron": "p. 124",
    "kind": "choice",
    "options": [
      "D = 0",
      "D = 0,5",
      "D = 1",
      "D = 100"
    ],
    "key": 2
  },
  {
    "id": "hxi-v22",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "doe",
    "onderwerp": "XI-22 · Rekenkluis",
    "tijd": 65,
    "minimumtijd": 65,
    "showCorrect": true,
    "instructie": "Een detail kan bij een bepaald spanningsniveau 2 miljoen cycli doorlopen. Het ondergaat 500.000 cycli. Bereken de schade D.",
    "antwoord": "D = 0,25 (± 0,01).",
    "uitleg": "D = n/N = 500.000/2.000.000.",
    "bron": "p. 123–124",
    "tip": "D = n/N.",
    "kind": "numeric",
    "value": 0.25,
    "tol": 0.01,
    "unit": "dimensieloos"
  },
  {
    "id": "hxi-v23",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "doe",
    "onderwerp": "XI-23 · Rekenuitdaging",
    "tijd": 110,
    "minimumtijd": 110,
    "showCorrect": true,
    "instructie": "Een detail heeft kerfklasse 100 voor normaalspanningen. Bereken het aantal cycli N bij een spanningsverschil Δσ = 80 MPa op de eerste tak van de vermoeiingscurve.",
    "antwoord": "3,906 miljoen; aanvaard 3,85–3,96 miljoen.",
    "uitleg": "N = 2 × 10⁶(100/80)³ = 3.906.250. De grens bij 5 miljoen cycli is 73,68 MPa, dus 80 MPa ligt in tak 1.",
    "bron": "p. 117–118",
    "tip": "N = 2 × 10⁶(ΔσC/Δσ)³. Controleer of N ≤ 5 miljoen.",
    "kind": "numeric",
    "value": 3.905,
    "tol": 0.055,
    "unit": "miljoen cycli"
  },
  {
    "id": "hxi-v24",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "doe",
    "onderwerp": "XI-24 · Rekenuitdaging",
    "tijd": 120,
    "minimumtijd": 120,
    "showCorrect": true,
    "instructie": "Een detail heeft kerfklasse 100 voor normaalspanningen. Het ondergaat variabele spanningscycli met Δσ = 60 MPa. Bereken het toegelaten aantal cycli N.",
    "antwoord": "≈ 13,96 miljoen; aanvaard 13,6–14,3 miljoen.",
    "uitleg": "ΔσD = 73,68 MPa; ΔσL ≈ 40,5 MPa. 60 MPa ligt in tak 2. N = 5 × 10⁶(73,68/60)⁵ ≈ 13,96 miljoen.",
    "bron": "p. 118",
    "tip": "ΔσD = 0,7368 ΔσC; N = 5 × 10⁶(ΔσD/Δσ)⁵.",
    "kind": "numeric",
    "value": 13.95,
    "tol": 0.35,
    "unit": "miljoen cycli"
  },
  {
    "id": "hxi-v25",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "doe",
    "onderwerp": "XI-25 · Vergelijk schade",
    "tijd": 70,
    "minimumtijd": 70,
    "showCorrect": true,
    "instructie": "Twee groepen cycli belasten hetzelfde detail. Welke groep veroorzaakt de grootste schade?",
    "antwoord": "n = 20.000; N = 100.000.",
    "uitleg": "D_A = 0,20; D_B = 0,10. Een kleiner aantal zwaardere cycli kan meer schade veroorzaken.",
    "bron": "p. 123–125",
    "tip": "Vergelijk n/N, niet alleen het aantal cycli.",
    "kind": "choice",
    "options": [
      "n = 20.000; N = 100.000.",
      "n = 200.000; N = 2.000.000.",
      "Beide evenveel."
    ],
    "key": 0
  },
  {
    "id": "hxi-v28",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "doe",
    "onderwerp": "XI-28 · Materiaalinzicht",
    "tijd": 45,
    "minimumtijd": 45,
    "showCorrect": true,
    "instructie": "Kan ongewapend beton dat herhaaldelijk op druk wordt belast, ook bezwijken door vermoeiing?",
    "antwoord": "Ja, omdat herhaalde drukbelasting ook in beton cumulatieve schade en microscheurvorming kan veroorzaken.",
    "uitleg": "Ook ongewapend beton kan bij herhaalde drukbelasting vermoeiingsschade oplopen. Het schademechanisme en de berekeningsregels verschillen van die van staal.",
    "bron": "aanvullende materiaalinzichtsvraag; geen rechtstreeks voorschrift uit hoofdstuk XI.",
    "kind": "choice",
    "options": [
      "Nee, omdat beton geen vloeigrens heeft zoals constructiestaal.",
      "Ja, omdat herhaalde drukbelasting ook in beton cumulatieve schade en microscheurvorming kan veroorzaken.",
      "Nee, zolang de drukspanning kleiner blijft dan de statische druksterkte.",
      "Ja, maar alleen als de drukbelasting afwisselt met trekbelasting."
    ],
    "key": 1
  },
  {
    "id": "hxi-v29",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "doe",
    "onderwerp": "XI-29 · Detail verbeteren",
    "tijd": 45,
    "minimumtijd": 45,
    "showCorrect": true,
    "instructie": "Waarom kan een afgeschuinde beëindiging met een zorgvuldig vlakgeslepen eindlas van een opgelaste flensversterkingsplaat gunstig zijn voor vermoeiing?",
    "antwoord": "Ze beperkt lokale spanningsconcentraties aan het uiteinde van de versterkingsplaat.",
    "uitleg": "Een gunstige overgang en aangepaste eindlasafwerking kunnen de vermoeiingsweerstand verbeteren. De V-vorm in bovenaanzicht alleen garandeert geen hogere kerfklasse. Zie ook XI-33.",
    "bron": "p. 131, tabel 11.9, details 6–7.",
    "kind": "choice",
    "options": [
      "Ze verhoogt de vloeigrens van het staal.",
      "Ze beperkt lokale spanningsconcentraties aan het uiteinde van de versterkingsplaat.",
      "Ze laat de kracht uitsluitend via wrijving overdragen.",
      "Ze verwijdert alle eigenspanningen ten gevolge van het lassen."
    ],
    "key": 1
  },
  {
    "id": "hxi-v30",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "kerflookup",
    "onderwerp": "XI-30 · Gelaste ronde buis (K01)",
    "tijd": 60,
    "minimumtijd": 60,
    "showCorrect": true,
    "instructie": "Deze ronde buis is uit een staalplaat gevormd. De automatische langslas bevat start- en stopplaatsen; de buis is vrij van defecten buiten de geldende toleranties. Zoek de kerfklasse voor de langse normaalspanning.",
    "antwoord": "90 MPa",
    "uitleg": "Bij een automatische langslas in een hol profiel met start-/stopplaatsen hoort categorie 90.",
    "bron": "Cursus p. 128 · tabel 11.6 · detail 11.",
    "geenTimer": true,
    "opzoek": true,
    "images": [
      "img/xi/xi30-0.jpg"
    ],
    "links": [],
    "captions": [
      "Praktijkfoto aangeleverd door jou; langslas ter illustratie. De lasprocedure is niet uit de foto af te leiden."
    ],
    "fields": [
      {
        "label": "Kerfklasse (MPa)",
        "value": 90
      }
    ]
  },
  {
    "id": "hxi-v31",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "kerflookup",
    "onderwerp": "XI-31 · Dubbelzijdige boutverbinding (K02)",
    "tijd": 60,
    "minimumtijd": 60,
    "showCorrect": true,
    "instructie": "Twee hoofdplaten worden symmetrisch verbonden door één dekplaat aan elke zijde. De hoogsterktebouten zijn voorgespannen; rand- en steekafstanden voldoen. Zoek de kerfklasse voor de normaalspanning in de hoofdplaat, berekend op de bruto doorsnede.",
    "antwoord": "112 MPa",
    "uitleg": "De spanningswisseling wordt bepaald op de bruto doorsnede. De voorspanning en symmetrie zijn essentieel voor deze tabelrij.",
    "bron": "Cursus p. 126 · tabel 11.3 · detail 8.",
    "geenTimer": true,
    "opzoek": true,
    "images": [
      "img/xi/xi31-0.jpg"
    ],
    "links": [
      {
        "label": "Open praktijkfoto: geboute liggerverbinding / splice (Engineering.com)",
        "url": "https://res.cloudinary.com/engineering-com/image/upload/v1624002037/tips/beam_splice_xmjcld.jpg"
      }
    ],
    "captions": [
      "Eigen detailschets: in de langsdoorsnede is te zien dat de hoofdplaten met twee dekplaten worden verbonden. De foto is een illustratie van een geboute liggerverbinding."
    ],
    "fields": [
      {
        "label": "Kerfklasse (MPa)",
        "value": 112
      }
    ]
  },
  {
    "id": "hxi-v32",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "kerflookup",
    "onderwerp": "XI-32 · Opgelaste stiftdeuvels (K03)",
    "tijd": 60,
    "minimumtijd": 60,
    "showCorrect": true,
    "instructie": "De stiftdeuvels zijn gelast op een stalen plaat. Zoek de kerfklasse voor de normaalspanning in de plaat ter hoogte van de stiftdeuvels, niet voor de spanning in de stift zelf.",
    "antwoord": "80 MPa",
    "uitleg": "De stiftlassen beïnvloeden de vermoeiingsweerstand van het basismateriaal.",
    "bron": "Cursus p. 130 · tabel 11.8 · detail 9.",
    "geenTimer": true,
    "opzoek": true,
    "images": [
      "img/xi/xi32-0.jpg"
    ],
    "links": [],
    "captions": [
      "Cursusfoto: stiftlassen, figuur 10.12, p. 107."
    ],
    "fields": [
      {
        "label": "Kerfklasse (MPa)",
        "value": 80
      }
    ]
  },
  {
    "id": "hxi-v33",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "kerflookup",
    "onderwerp": "XI-33 · Opgelaste flensversterkingsplaat (K04)",
    "tijd": 60,
    "minimumtijd": 60,
    "showCorrect": true,
    "instructie": "Versterkingsplaat (smaller dan de flens, ≥ 300 mm lang, 25 mm dik) op een flens van 40 mm. A: rechte beëindiging, dwarse eindlas niet vlakgeslepen. B: versterkte eindlas vlakgeslepen, afschuining 1:5, laslengte ≥ 125 mm. Zoek de kerfklasse (normaalspanning) van A en B en kies de gunstigste.",
    "antwoord": "A = 45 MPa · B = 56 MPa",
    "uitleg": "A: tc < t en 30 < t ≤ 50 mm. B voldoet aan detail 7: versterkte dwarslas vlakgeslepen, lengte minstens 5tc en bij tc > 20 mm een dikteafschuining flauwer dan 1:4. De gunstigste uitvoering is B. De versmalling in bovenaanzicht alleen is niet voldoende voor categorie 56.",
    "bron": "Cursus p. 131 · tabel 11.9 · details 6 en 7.",
    "geenTimer": true,
    "opzoek": true,
    "images": [
      "img/xi/xi33-0.jpg"
    ],
    "links": [],
    "captions": [
      "Eigen boven- en zijaanzichten naar jouw cover-platefiguur. Voor de zichtbaarheid is de plaat boven op de flens getekend; onder de onderflens is het principe analoog. Oranje = las."
    ],
    "fields": [
      {
        "label": "Kerfklasse A (MPa)",
        "value": 45
      },
      {
        "label": "Kerfklasse B (MPa)",
        "value": 56
      },
      {
        "label": "Gunstigste uitvoering",
        "choices": [
          "A",
          "B"
        ],
        "value": "B"
      }
    ]
  },
  {
    "id": "hxi-v34",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "kerflookup",
    "onderwerp": "XI-34 · Dwarsverstijver op een vollewandligger (K05)",
    "tijd": 60,
    "minimumtijd": 60,
    "showCorrect": true,
    "instructie": "Verticale dwarsverstijver over de volledige lijfhoogte, dikte ℓ = 20 mm, laseinden geslepen. Zoek de kerfklasse voor de langse normaalspanning in de ligger.",
    "antwoord": "80 MPa",
    "uitleg": "Dit is een transverse attachment: detail 7. Bij ℓ ≤ 50 mm is de kerfklasse 80. Bij een verstijver die eindigt in het lijf worden de hoofdspanningen gebruikt.",
    "bron": "Cursus p. 130 · tabel 11.8 · detail 7.",
    "geenTimer": true,
    "opzoek": true,
    "images": [
      "img/xi/xi34-0.jpg",
      "img/xi/xi34-1.jpg"
    ],
    "links": [
      {
        "label": "Aanvullende werkplaatsfoto: FHWA Steel Bridge Design Handbook, vol. 2, figuur 12 (p. 16)",
        "url": "https://rosap.ntl.bts.gov/view/dot/42901/dot_42901_DS1.pdf"
      }
    ],
    "captions": [
      "Cursusfoto: figuur 12.4, p. 141. De verticale verstijvers zijn zichtbaar boven de pijler. De precieze oefengeometrie staat in de onderstaande schets."
    ],
    "fields": [
      {
        "label": "Kerfklasse (MPa)",
        "value": 80
      }
    ]
  },
  {
    "id": "hxi-v35",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "kerflookup",
    "onderwerp": "XI-35 · Recht beëindigde langsverstijver (K06)",
    "tijd": 60,
    "minimumtijd": 60,
    "showCorrect": true,
    "instructie": "Bepaal de kerfklasse voor de normaalspanningen in de staalplaat, evenwijdig aan de opgelaste langsverstijver. Gebruik de afmetingen op de figuur.",
    "antwoord": "56 MPa",
    "uitleg": "Voor een recht beëindigde longitudinal attachment met L > 100 mm geldt categorie 56.",
    "bron": "Cursus p. 130 · tabel 11.8 · detail 1.",
    "geenTimer": true,
    "opzoek": true,
    "images": [
      "img/xi/xi35-0.jpg",
      "img/xi/langsverstijver.png"
    ],
    "links": [
      {
        "label": "Praktijkfoto van een beëindigde langsverstijver: AISC, figuur 5.19 (p. 44)",
        "url": "https://www.aisc.org/media/qbejz1c0/maintenance-actions-to-address-fatigue-cracking-in-steel-bridge-structures.pdf"
      }
    ],
    "captions": [
      "Cursusfoto: figuur 12.5, p. 142. Testpaneel met langs- en dwarsverstijvers na een plooiproef (labo, geen brug in gebruik). De onderstaande schets geeft het detail voor deze oefening."
    ],
    "fields": [
      {
        "label": "Kerfklasse (MPa)",
        "value": 56
      }
    ]
  },
  {
    "id": "hxi-v37",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "kerflookup",
    "onderwerp": "XI-37 · Langse las tussen lijfplaat en flens (K08)",
    "tijd": 60,
    "minimumtijd": 60,
    "showCorrect": true,
    "instructie": "Een opgebouwde I-ligger heeft doorlopende automatische langse hoeklassen tussen lijfplaat en flenzen, zonder start-/stopplaatsen of laspoortjes. Er zijn geen versterkingsplaten in de onderzochte zone. Zoek de kerfklasse voor de langse normaalspanning in de flens.",
    "antwoord": "125 MPa",
    "uitleg": "Automatische doorlopende hoeklassen zonder start-/stopplaatsen vallen in categorie 125. Dit is geen schuifspanningscontrole van de laskeel.",
    "bron": "Cursus p. 128 · tabel 11.6 · detail 2.",
    "geenTimer": true,
    "opzoek": true,
    "images": [
      "img/xi/xi37-0.jpg"
    ],
    "links": [],
    "captions": [
      "Cursusfoto: lassen onder poederdek, figuur 10.11, p. 107. Illustratie van het automatische lasproces."
    ],
    "fields": [
      {
        "label": "Kerfklasse (MPa)",
        "value": 125
      }
    ]
  },
  {
    "id": "hxi-v38",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "kerflookup",
    "onderwerp": "XI-38 · Dwars gerichte stompe las (K09)",
    "tijd": 60,
    "minimumtijd": 60,
    "showCorrect": true,
    "instructie": "Twee platen (zelfde breedte, t = 20 mm) met één dubbelzijdige stompe dwarslas zonder tegenlasstrip: beide zijden vlakgeslepen in spanningsrichting, NDT-gecontroleerd, aan- en uitloopstukken verwijderd. Zoek de kerfklasse voor normaalspanning.",
    "antwoord": "112 MPa",
    "uitleg": "Dubbelzijdige vlakgeslepen dwarslassen met NDT en de vereiste randafwerking. Bij 20 mm is er geen diktereductie voor t > 25 mm.",
    "bron": "Cursus p. 129 · tabel 11.7 · detail 1.",
    "geenTimer": true,
    "opzoek": true,
    "images": [
      "img/xi/xi38-0.jpg"
    ],
    "links": [
      {
        "label": "Open praktijkfoto: vlak afgewerkte stompe plaatlas (MIC SAS)",
        "url": "https://www.estructurasmetalicascolombia.com/images/montaje_estructuras/soldadura/ejemplo_de_soldadura_a_tope_revestida_con_un_acabado_al_ras_y_placas_de_escurrimiento_2.jpg"
      }
    ],
    "captions": [
      "Eigen bovenaanzicht. De las ligt loodrecht op de richting van de wisselende normaalspanning."
    ],
    "fields": [
      {
        "label": "Kerfklasse (MPa)",
        "value": 112
      }
    ]
  },
  {
    "id": "hxi-v39",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "kerflookup",
    "onderwerp": "XI-39 · Machinaal gesneden staalplaat (K10)",
    "tijd": 60,
    "minimumtijd": 60,
    "showCorrect": true,
    "instructie": "Staalplaat (niet weervast), machinaal autogeen gesneden. Randen nadien bewerkt, bramen en randdiscontinuïteiten verwijderd, slijpsporen evenwijdig aan de spanning, geen lasherstel. Zoek de kerfklasse voor normaalspanning.",
    "antwoord": "140 MPa",
    "uitleg": "Dit betreft machinaal gasgesneden materiaal met nabewerking, niet een gelast detail. De randvoorwaarden uit detail 4 zijn voldaan.",
    "bron": "Cursus p. 126 · tabel 11.2 · detail 4.",
    "geenTimer": true,
    "opzoek": true,
    "images": [
      "img/xi/xi39-0.jpg"
    ],
    "links": [],
    "captions": [
      "Cursusfoto: autogeen snijden, figuur 10.3, p. 101. De foto toont het snijproces, niet de latere eindafwerking."
    ],
    "fields": [
      {
        "label": "Kerfklasse (MPa)",
        "value": 140
      }
    ]
  }
]);

Spel.registreer([
  {
    "id": "hxi-fryba-1",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "cycli",
    "method": "fryba",
    "index": 0,
    "onderwerp": "Frýba · 1 · Eén bliksem (type a)",
    "instructie": "Zoek telkens de eerste geldige bliksem van vier opeenvolgende extrema. Tel daarna de resterende halve cycli.",
    "antwoord": "Volledige cycli: BC · Halve cycli: AD",
    "uitleg": "Schrap na elke geldige bliksem de twee middelste extrema en zoek opnieuw vanaf links. Elk overblijvend interval telt als halve cyclus.",
    "bron": "Cursus p. 121–123, fig. 11.8–11.12",
    "tijd": 110,
    "minimumtijd": 110,
    "showCorrect": true
  },
  {
    "id": "hxi-fryba-2",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "cycli",
    "method": "fryba",
    "index": 1,
    "onderwerp": "Frýba · 2 · Gespiegelde bliksem (type b)",
    "instructie": "Zoek telkens de eerste geldige bliksem van vier opeenvolgende extrema. Tel daarna de resterende halve cycli.",
    "antwoord": "Volledige cycli: BC · Halve cycli: AD",
    "uitleg": "Schrap na elke geldige bliksem de twee middelste extrema en zoek opnieuw vanaf links. Elk overblijvend interval telt als halve cyclus.",
    "bron": "Cursus p. 121–123, fig. 11.8–11.12",
    "tijd": 110,
    "minimumtijd": 110,
    "showCorrect": true
  },
  {
    "id": "hxi-fryba-3",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "cycli",
    "method": "fryba",
    "index": 2,
    "onderwerp": "Frýba · 3 · Meerdere bliksems",
    "instructie": "Zoek telkens de eerste geldige bliksem van vier opeenvolgende extrema. Tel daarna de resterende halve cycli.",
    "antwoord": "Volledige cycli: BC, DE · Halve cycli: AF, FG",
    "uitleg": "Schrap na elke geldige bliksem de twee middelste extrema en zoek opnieuw vanaf links. Elk overblijvend interval telt als halve cyclus.",
    "bron": "Cursus p. 121–123, fig. 11.8–11.12",
    "tijd": 170,
    "minimumtijd": 170,
    "showCorrect": true
  },
  {
    "id": "hxi-fryba-4",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "cycli",
    "method": "fryba",
    "index": 3,
    "onderwerp": "Frýba · 4 · Volledig cursusvoorbeeld A–M",
    "instructie": "Zoek telkens de eerste geldige bliksem van vier opeenvolgende extrema. Tel daarna de resterende halve cycli.",
    "antwoord": "Volledige cycli: DE, FG, IJ · Halve cycli: AB, BC, CH, HK, KL, LM",
    "uitleg": "Schrap na elke geldige bliksem de twee middelste extrema en zoek opnieuw vanaf links. Elk overblijvend interval telt als halve cyclus.",
    "bron": "Cursus p. 121–123, fig. 11.8–11.12",
    "tijd": 260,
    "minimumtijd": 260,
    "showCorrect": true
  },
  {
    "id": "hxi-fryba-5",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "cycli",
    "method": "fryba",
    "index": 4,
    "onderwerp": "Frýba · 5 · Groot voorbeeld · vooral type a",
    "instructie": "Zoek telkens de eerste geldige bliksem van vier opeenvolgende extrema. Tel daarna de resterende halve cycli.",
    "antwoord": "Volledige cycli: DE, IJ · Halve cycli: AB, BC, CF, FG, GH, HK, KL",
    "uitleg": "Schrap na elke geldige bliksem de twee middelste extrema en zoek opnieuw vanaf links. Elk overblijvend interval telt als halve cyclus.",
    "bron": "Cursus p. 121–123, fig. 11.8–11.12",
    "tijd": 220,
    "minimumtijd": 220,
    "showCorrect": true
  },
  {
    "id": "hxi-fryba-6",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "cycli",
    "method": "fryba",
    "index": 5,
    "onderwerp": "Frýba · 6 · Groot voorbeeld · vooral type b",
    "instructie": "Zoek telkens de eerste geldige bliksem van vier opeenvolgende extrema. Tel daarna de resterende halve cycli.",
    "antwoord": "Volledige cycli: BC, DE, HI · Halve cycli: AF, FG, GJ, JK, KL",
    "uitleg": "Schrap na elke geldige bliksem de twee middelste extrema en zoek opnieuw vanaf links. Elk overblijvend interval telt als halve cyclus.",
    "bron": "Cursus p. 121–123, fig. 11.8–11.12",
    "tijd": 250,
    "minimumtijd": 250,
    "showCorrect": true
  },
  {
    "id": "hxi-fryba-7",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "cycli",
    "method": "fryba",
    "index": 6,
    "onderwerp": "Frýba · 7 · Lange gemengde oefening",
    "instructie": "Zoek telkens de eerste geldige bliksem van vier opeenvolgende extrema. Tel daarna de resterende halve cycli.",
    "antwoord": "Volledige cycli: DE, HI · Halve cycli: AB, BC, CF, FG, GJ, JK, KL, LM, MN",
    "uitleg": "Schrap na elke geldige bliksem de twee middelste extrema en zoek opnieuw vanaf links. Elk overblijvend interval telt als halve cyclus.",
    "bron": "Cursus p. 121–123, fig. 11.8–11.12",
    "tijd": 240,
    "minimumtijd": 240,
    "showCorrect": true
  },
  {
    "id": "hxi-fryba-8",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "cycli",
    "method": "fryba",
    "index": 7,
    "onderwerp": "Frýba · 8 · Lange gemengde oefening II",
    "instructie": "Zoek telkens de eerste geldige bliksem van vier opeenvolgende extrema. Tel daarna de resterende halve cycli.",
    "antwoord": "Volledige cycli: DE, GH, IJ · Halve cycli: AB, BC, CF, FK, KL, LM, MN",
    "uitleg": "Schrap na elke geldige bliksem de twee middelste extrema en zoek opnieuw vanaf links. Elk overblijvend interval telt als halve cyclus.",
    "bron": "Cursus p. 121–123, fig. 11.8–11.12",
    "tijd": 270,
    "minimumtijd": 270,
    "showCorrect": true
  },
  {
    "id": "hxi-rain-1",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "cycli",
    "method": "rain",
    "geenTimer": true,
    "index": 0,
    "onderwerp": "Waterdruppelmethode · Een geneste cyclus",
    "instructie": "Teken alle druppeltrajecten, inclusief de eindvallen, en kies telkens de stopreden.",
    "antwoord": "Volledige cycli: BC · Halve cycli: AD",
    "uitleg": "Volg de curve naar beneden. Twee bij elkaar horende halve cycli vormen een volledige cyclus. Kleine tekenafwijkingen zijn toegelaten.",
    "bron": "Cursus p. 120–122, fig. 11.7",
    "tijd": 300,
    "minimumtijd": 300,
    "showCorrect": true
  },
  {
    "id": "hxi-rain-2",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "cycli",
    "method": "rain",
    "geenTimer": true,
    "index": 1,
    "onderwerp": "Waterdruppelmethode · Gespiegelde cyclus",
    "instructie": "Teken alle druppeltrajecten, inclusief de eindvallen, en kies telkens de stopreden.",
    "antwoord": "Volledige cycli: BC · Halve cycli: AD",
    "uitleg": "Volg de curve naar beneden. Twee bij elkaar horende halve cycli vormen een volledige cyclus. Kleine tekenafwijkingen zijn toegelaten.",
    "bron": "Cursus p. 120–122, fig. 11.7",
    "tijd": 300,
    "minimumtijd": 300,
    "showCorrect": true
  },
  {
    "id": "hxi-rain-3",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "cycli",
    "method": "rain",
    "geenTimer": true,
    "index": 2,
    "onderwerp": "Waterdruppelmethode · Volledig cursusvoorbeeld A–M",
    "instructie": "Teken alle druppeltrajecten, inclusief de eindvallen, en kies telkens de stopreden.",
    "antwoord": "Volledige cycli: DE, FG, IJ · Halve cycli: AB, BC, CH, HK, KL, LM",
    "uitleg": "Volg de curve naar beneden. Twee bij elkaar horende halve cycli vormen een volledige cyclus. Kleine tekenafwijkingen zijn toegelaten.",
    "bron": "Cursus p. 120–122, fig. 11.7",
    "tijd": 1200,
    "minimumtijd": 1200,
    "showCorrect": true
  },
  {
    "id": "hxi-rain-4",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "cycli",
    "method": "rain",
    "geenTimer": true,
    "index": 3,
    "onderwerp": "Waterdruppelmethode · Gespiegeld groot voorbeeld A–M",
    "instructie": "Teken alle druppeltrajecten, inclusief de eindvallen, en kies telkens de stopreden.",
    "antwoord": "Volledige cycli: DE, FG, IJ · Halve cycli: AB, BC, CH, HK, KL, LM",
    "uitleg": "Volg de curve naar beneden. Twee bij elkaar horende halve cycli vormen een volledige cyclus. Kleine tekenafwijkingen zijn toegelaten.",
    "bron": "Cursus p. 120–122, fig. 11.7",
    "tijd": 1200,
    "minimumtijd": 1200,
    "showCorrect": true
  },
  {
    "id": "hxi-rain-5",
    "auteur": "Tibe",
    "hoofdstuk": "XI",
    "soort": "minigame",
    "type": "cycli",
    "method": "rain",
    "geenTimer": true,
    "index": 4,
    "onderwerp": "Waterdruppelmethode · Grote variant met andere amplitudes A–M",
    "instructie": "Teken alle druppeltrajecten, inclusief de eindvallen, en kies telkens de stopreden.",
    "antwoord": "Volledige cycli: DE, FG, IJ · Halve cycli: AB, BC, CH, HK, KL, LM",
    "uitleg": "Volg de curve naar beneden. Twee bij elkaar horende halve cycli vormen een volledige cyclus. Kleine tekenafwijkingen zijn toegelaten.",
    "bron": "Cursus p. 120–122, fig. 11.7",
    "tijd": 1200,
    "minimumtijd": 1200,
    "showCorrect": true
  }
]);
