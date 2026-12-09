// Herziene vragen; oorspronkelijke IDs behouden waar mogelijk.
Spel.registreer([
  {
    "id": "hx-v1",
    "auteur": "Tibe",
    "hoofdstuk": "X",
    "soort": "minigame",
    "type": "doe",
    "kind": "choice",
    "onderwerp": "Betekenis van S355",
    "instructie": "Welke materiaaleigenschap wordt aangeduid door het getal in de staalsoort S355?",
    "antwoord": "Nominale vloeigrens (N/mm²)",
    "uitleg": "S355 is constructiestaal met een nominale vloeigrens van 355 N/mm² voor de referentiedikte. De toepasselijke vloeigrens kan bij grotere plaatdiktes lager zijn.",
    "tijd": 35,
    "minimumtijd": 35,
    "bron": "Herlezen vragenbundel H X, vraag 1",
    "options": [
      "Nominale treksterkte (N/mm²)",
      "Nominale vloeigrens (N/mm²)",
      "Elasticiteitsmodulus (N/mm²)",
      "Kerfslagenergie (J)"
    ],
    "key": 1
  },
  {
    "id": "hx-v3",
    "auteur": "Tibe",
    "hoofdstuk": "X",
    "soort": "minigame",
    "type": "doe",
    "kind": "material",
    "onderwerp": "Schat E en ν van constructiestaal.",
    "instructie": "Schat E en ν van constructiestaal.",
    "antwoord": "E = 210.000 N/mm²; ν = 0,30. Aanvaard E 190.000–230.000 en ν 0,25–0,35.",
    "uitleg": "Voor constructiestaal gebruik je als rekenwaarden E = 210.000 N/mm² voor de elasticiteitsmodulus en ν = 0,30 voor de dwarscontractiecoëfficiënt. De ruimere marge geldt alleen voor deze schattingsopdracht.",
    "tijd": 65,
    "minimumtijd": 65,
    "bron": "Herlezen vragenbundel H X, vraag 3",
    "tip": "De E-modulus is van de orde van honderdduizenden N/mm²; ν is dimensieloos.",
    "showCorrect": true
  },
  {
    "id": "hx-v5",
    "auteur": "Tibe",
    "hoofdstuk": "X",
    "soort": "minigame",
    "type": "doe",
    "kind": "choice",
    "onderwerp": "Juist of fout? Bij dezelfde geometrie en belasting geeft S690 in plaats van S355 automatisch minder elastische doorbuiging.",
    "instructie": "Juist of fout? Bij dezelfde geometrie en belasting geeft S690 in plaats van S355 automatisch minder elastische doorbuiging.",
    "antwoord": "Fout",
    "uitleg": "De elasticiteitsmodulus blijft ongeveer gelijk. Hogere vloeigrens betekent niet automatisch een stijvere brug.",
    "tijd": 35,
    "minimumtijd": 35,
    "bron": "Herlezen vragenbundel H X, vraag 5",
    "options": [
      "Juist",
      "Fout"
    ],
    "key": 1
  },
  {
    "id": "hx-v6",
    "auteur": "Tibe",
    "hoofdstuk": "X",
    "soort": "minigame",
    "type": "doe",
    "kind": "scale",
    "onderwerp": "Vergelijk de aangegeven volumes staal en normaal beton. Tik op de zwaarste schaal.",
    "instructie": "Vergelijk de aangegeven volumes staal en normaal beton. Tik op de zwaarste schaal.",
    "antwoord": "Staal is ongeveer 3,1 keer zo zwaar per m³ als normaal beton.",
    "uitleg": "Bij gelijke volumes is de massaverhouding 7.850/2.500 ≈ 3,14. Staal is dus ongeveer 3,1 keer zo zwaar als normaal beton per volume-eenheid.",
    "tijd": 45,
    "minimumtijd": 45,
    "bron": "Herlezen vragenbundel H X, vraag 6",
    "tip": "Staal is per volume ongeveer drie keer zo zwaar als beton.",
    "showCorrect": true
  },
  {
    "id": "hx-v9",
    "auteur": "Tibe",
    "hoofdstuk": "X",
    "soort": "minigame",
    "type": "doe",
    "kind": "choice",
    "onderwerp": "Wat beperkt de optimalisatie van een gewalst staalprofiel voor een brug?",
    "instructie": "Wat beperkt de optimalisatie van een gewalst staalprofiel voor een brug?",
    "antwoord": "Constante doorsnede en catalogusmaten",
    "uitleg": "Een gewalst profiel heeft over zijn lengte een vaste doorsnede uit een beperkt aanbod standaardmaten. Met samengestelde gelaste liggers kun je hoogte en plaatdiktes beter afstemmen op de krachtswerking.",
    "tijd": 35,
    "minimumtijd": 35,
    "bron": "Herlezen vragenbundel H X, vraag 9",
    "options": [
      "Constante doorsnede en catalogusmaten",
      "Lagere E-modulus",
      "Altijd lagere vloeigrens",
      "Geen buigmomenten zonder verstijvers"
    ],
    "key": 0
  },
  {
    "id": "hx-v10",
    "auteur": "Tibe",
    "hoofdstuk": "X",
    "soort": "minigame",
    "type": "doe",
    "kind": "choice",
    "onderwerp": "Voor welke onderdelen van stalen bruggen worden gewalste profielen vaak gebruikt?",
    "instructie": "Voor welke onderdelen van stalen bruggen worden gewalste profielen vaak gebruikt?",
    "antwoord": "Weinig zichtbare onderdelen met kleine tot matige stijfheid",
    "uitleg": "Gewalste profielen zijn economisch bij standaardafmetingen en beperkte stijfheidsbehoefte.",
    "tijd": 35,
    "minimumtijd": 35,
    "bron": "Herlezen vragenbundel H X, vraag 10",
    "options": [
      "Hoofdliggers met sterk variërende hoogte",
      "Onderdelen met volledig vrije vorm",
      "Weinig zichtbare onderdelen met kleine tot matige stijfheid",
      "Doorsnede die continu het moment volgt"
    ],
    "key": 2
  },
  {
    "id": "hx-v18",
    "auteur": "Tibe",
    "hoofdstuk": "X",
    "soort": "minigame",
    "type": "doe",
    "kind": "choice",
    "onderwerp": "Waarom is een op stuik belaste bout minder geschikt bij wisselende belastingen?",
    "instructie": "Waarom is een op stuik belaste bout minder geschikt bij wisselende belastingen?",
    "antwoord": "Gatspeling kan relatieve verplaatsingen veroorzaken",
    "uitleg": "Bij wisselende belastingsrichting kan de bout opnieuw tegen de tegenoverliggende gatwand komen te liggen. Door de gatspeling kunnen de verbonden platen daarbij relatief verschuiven.",
    "tijd": 35,
    "minimumtijd": 35,
    "bron": "Herlezen vragenbundel H X, vraag 18",
    "options": [
      "Alleen geschikt voor trek",
      "Gatspeling kan relatieve verplaatsingen veroorzaken",
      "Bout neemt geen afschuiving op",
      "Platen moeten eerst plastisch vloeien"
    ],
    "key": 1
  },
  {
    "id": "hx-v21",
    "auteur": "Tibe",
    "hoofdstuk": "X",
    "soort": "minigame",
    "type": "doe",
    "kind": "choice",
    "onderwerp": "Waarom worden klinknagels nauwelijks nog gebruikt bij nieuwe bruggen?",
    "instructie": "Waarom worden klinknagels nauwelijks nog gebruikt bij nieuwe bruggen?",
    "antwoord": "Het aanbrengen is zeer arbeidsintensief",
    "uitleg": "Elke klinknagel moet worden verhit, geplaatst en vervormd.",
    "tijd": 35,
    "minimumtijd": 35,
    "bron": "Herlezen vragenbundel H X, vraag 21",
    "options": [
      "Geen wisselende belastingen mogelijk",
      "Kunnen geen staal verbinden",
      "Geen klemkracht mogelijk",
      "Het aanbrengen is zeer arbeidsintensief"
    ],
    "key": 3,
    "image": "img/tibe-klinknagel.jpg"
  },
  {
    "id": "hx-v23",
    "auteur": "Tibe",
    "hoofdstuk": "X",
    "soort": "minigame",
    "type": "doe",
    "kind": "multi",
    "onderwerp": "Selecteer alle factoren die scheurinitiatie bij een las bevorderen.",
    "instructie": "Selecteer alle factoren die scheurinitiatie bij een las bevorderen.",
    "antwoord": "Lasfouten, krimpspanningen en geometrische discontinuïteiten.",
    "uitleg": "Deze factoren kunnen lokale spanningsconcentraties of scheurinitiatie bevorderen.",
    "tijd": 45,
    "minimumtijd": 45,
    "bron": "Herlezen vragenbundel H X, vraag 23",
    "options": [
      "Lasfouten",
      "Krimpspanningen",
      "Geometrische discontinuïteiten",
      "Ongestoord plaatoppervlak"
    ],
    "keys": [
      0,
      1,
      2
    ]
  },
  {
    "id": "hx-v23b",
    "auteur": "Tibe",
    "hoofdstuk": "X",
    "soort": "minigame",
    "type": "doe",
    "kind": "sort",
    "onderwerp": "Sorteer de voor- en nadelen van lassen tegenover bout- en klinknagelverbindingen.",
    "instructie": "Sorteer de voor- en nadelen van lassen tegenover bout- en klinknagelverbindingen.",
    "antwoord": "Voordeel: Minder voorbewerking, Lichtere verbindingen, Rechtstreekse krachtoverdracht, Intrinsiek stijvere verbinding; Nadeel: Niet demonteerbaar, Grotere kans op scheurvorming",
    "uitleg": "Lassen maakt een rechtstreekse krachtoverdracht mogelijk zonder boutgaten of bijkomende verbindingsplaten. De verbinding kan daardoor lichter en stijver zijn, maar is niet eenvoudig demonteerbaar. Lasfouten, eigenspanningen en geometrische overgangen kunnen scheurvorming bevorderen.",
    "tijd": 70,
    "minimumtijd": 70,
    "bron": "Herlezen vragenbundel H X, vraag 23b",
    "cards": [
      "Minder voorbewerking",
      "Niet demonteerbaar",
      "Lichtere verbindingen",
      "Grotere kans op scheurvorming",
      "Rechtstreekse krachtoverdracht",
      "Intrinsiek stijvere verbinding"
    ],
    "categories": [
      "Voordeel",
      "Nadeel"
    ],
    "keys": [
      0,
      1,
      0,
      1,
      0,
      0
    ]
  },
  {
    "id": "hx-v27",
    "auteur": "Tibe",
    "hoofdstuk": "X",
    "soort": "minigame",
    "type": "doe",
    "kind": "choice",
    "onderwerp": "Waarom kan lassen onder poederdek een diepere inbranding geven dan elektrisch booglassen met beklede elektrode?",
    "instructie": "Waarom kan lassen onder poederdek een diepere inbranding geven dan elektrisch booglassen met beklede elektrode?",
    "antwoord": "Er kunnen grotere lasstromen worden gebruikt.",
    "uitleg": "Lassen onder poederdek kan gebeuren met veel grotere stroomsterkte dan booglassen met beklede elektrode, waardoor een diepere inbranding mogelijk is.",
    "tijd": 35,
    "minimumtijd": 35,
    "bron": "Cursus p. 106",
    "options": [
      "Bij dit procédé kunnen veel grotere lasstromen worden gebruikt.",
      "De grotere laagdikte van de slak maakt de laswortel automatisch breder.",
      "De las wordt uitsluitend door de warmte van het poeder gevormd.",
      "De elektrode geeft geen toevoegmateriaal af, waardoor alle warmte naar de plaat gaat."
    ],
    "key": 0,
    "image": "img/tibe-poederdek.jpg"
  },
  {
    "id": "hx-v28",
    "auteur": "Tibe",
    "hoofdstuk": "X",
    "soort": "minigame",
    "type": "doe",
    "kind": "choice",
    "onderwerp": "Een lange lasnaad moet in de werkplaats automatisch en horizontaal gelast worden met een grote inbranding. Welk procédé is hiervoor het meest geschikt?",
    "instructie": "Een lange lasnaad moet in de werkplaats automatisch en horizontaal gelast worden met een grote inbranding. Welk procédé is hiervoor het meest geschikt?",
    "antwoord": "Lassen onder poederdek.",
    "uitleg": "Lassen onder poederdek is volautomatisch, laat grotere stroomsterktes toe en is hoofdzakelijk geschikt voor horizontale lassen. Voor moeilijk bereikbare posities is het weinig flexibel.",
    "tijd": 35,
    "minimumtijd": 35,
    "bron": "Cursus p. 106",
    "options": [
      "Elektrisch booglassen met beklede elektrode (handmatig)",
      "Lassen onder poederdek",
      "Stiftlassen met condensatorontlading"
    ],
    "key": 1
  },
  {
    "id": "hx-v29",
    "auteur": "Tibe",
    "hoofdstuk": "X",
    "soort": "minigame",
    "type": "doe",
    "kind": "choice",
    "onderwerp": "Welk stiftlasprocédé geeft een diepere las bij dikke brugplaten?",
    "instructie": "Welk stiftlasprocédé geeft een diepere las bij dikke brugplaten?",
    "antwoord": "Vlambooglassen",
    "uitleg": "Vlambooglassen geeft een diepere las en is geschikt voor grotere plaatdiktes.",
    "tijd": 35,
    "minimumtijd": 35,
    "bron": "Herlezen vragenbundel H X, vraag 29",
    "options": [
      "Condensatorlassen",
      "Vlambooglassen"
    ],
    "key": 1,
    "image": "img/tibe-stiftlassen-cursus-10-12.jpg"
  },
  {
    "id": "hx-v32",
    "auteur": "Tibe",
    "hoofdstuk": "X",
    "soort": "minigame",
    "type": "doe",
    "kind": "choice",
    "onderwerp": "Waarom bereid je de plaatranden bij een stompe las voor?",
    "instructie": "Waarom bereid je de plaatranden bij een stompe las voor?",
    "antwoord": "Juiste naadgeometrie en voldoende penetratie",
    "uitleg": "Bij een stompe las wordt de randgeometrie afgestemd op de plaatdikte en het lasprocédé. Zo kan het lasmetaal voldoende diep in de naad doordringen, tot de vereiste inbranding is bereikt.",
    "tijd": 35,
    "minimumtijd": 35,
    "bron": "Herlezen vragenbundel H X, vraag 32",
    "options": [
      "Vloeigrens lokaal verhogen",
      "Juiste naadgeometrie en voldoende penetratie",
      "Alle warmte-inbreng vermijden",
      "Kracht via wrijving overdragen"
    ],
    "key": 1
  },
  {
    "id": "practicum-x-verbinden",
    "auteur": "Tibe",
    "hoofdstuk": "X",
    "soort": "minigame",
    "type": "doe",
    "onderwerp": "Verbind de twee onderdelen van een beklede laselektrode met hun functie.",
    "instructie": "Verbind de twee onderdelen van een beklede laselektrode met hun functie.",
    "uitleg": "De metalen kerndraad geleidt de stroom en smelt als toevoegmateriaal in de las. De bekleding helpt de boog stabiel te houden en vormt beschermende gassen en slak, die het lasbad afschermen.",
    "antwoord": "Kerndraad: stroom geleiden en toevoegmateriaal; bekleding: gassen voor boog en bescherming, en slak.",
    "tijd": 55,
    "minimumtijd": 55,
    "bron": "Cursus p. 105–106",
    "kind": "match",
    "left": [
      "Metalen kerndraad",
      "Bekleding elektrode"
    ],
    "right": [
      "Geleidt stroom en dient als toevoegmateriaal",
      "Vormt gassen die de boog onderhouden en het vloeibare materiaal beschermen, en een slak die de las bedekt"
    ]
  },
  {
    "id": "hx-staalbewerkingen-koppelen",
    "auteur": "Tibe",
    "hoofdstuk": "X",
    "soort": "minigame",
    "type": "doe",
    "onderwerp": "Verbind de staalbewerkingen met hun functie.",
    "instructie": "Verbind de staalbewerkingen met hun functie.",
    "uitleg": "Gritstralen is een oppervlaktebewerking. Rolbuigen geeft het product een gekromde vorm.",
    "antwoord": "Gritstralen: walshuid verwijderen. Rolbuigen: een gebogen vorm geven.",
    "tijd": 45,
    "minimumtijd": 45,
    "bron": "Cursus p. 101–102",
    "kind": "match",
    "left": [
      "Gritstralen",
      "Rolbuigen"
    ],
    "right": [
      "Walshuid verwijderen",
      "Een staalproduct een gebogen vorm geven"
    ]
  },
  {
    "id": "practicum-x-keeldikte",
    "auteur": "Tibe",
    "hoofdstuk": "X",
    "soort": "minigame",
    "type": "doe",
    "onderwerp": "Duid de effectieve keeldikte van deze gelijkbenige hoeknaad aan.",
    "instructie": "Duid de effectieve keeldikte van deze gelijkbenige hoeknaad aan.",
    "uitleg": "De effectieve keeldikte is bij deze ideale gelijkbenige hoeknaad de kortste afstand van de laswortel tot de vlakke laszijde.",
    "antwoord": "B — de afstand loodrecht op de laszijde, gemeten vanaf de laswortel.",
    "tijd": 45,
    "minimumtijd": 45,
    "bron": "Cursus p. 108–109",
    "kind": "choice",
    "image": "img/tibe-keeldikte-keuze.svg",
    "options": [
      "A",
      "B",
      "C"
    ],
    "key": 1,
    "showCorrect": true
  }
]);
