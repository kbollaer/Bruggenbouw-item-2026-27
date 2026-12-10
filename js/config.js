/*
 * Spelinstellingen. Alle getallen die het spelverloop bepalen staan hier,
 * zodat je ze kunt bijstellen zonder in de motor (engine.js) te moeten zoeken.
 */
window.SPEL_CONFIG = {
  titel: 'Bruggenbouw – het spel',
  ondertitel: 'Hoe ver geraakt jouw brug?',

  levens: 3,              // standaard; de speler kiest 1 tot 6 levens op het startscherm
  // Na zoveel juiste antwoorden na elkaar krijg je een verloren leven terug (enkel als er een leven kwijt is)
  levenTerugNaReeks: 4,

  // Hoofdstukken voor het keuzemenu op het startscherm (titels uit de inhoudstafel van de syllabus)
  hoofdstukken: ['Definities en begrippen', 'Brugtypes', 'Ontwerpbelastingen', 'Het ontwerp', 'De onderbouw',
    'Betonnen balkbruggen', 'Betonnen kokerbruggen', 'Meervoudige balk-plaatbruggen', 'Betonnen kokerliggerbruggen',
    'Stalen bruggen: inleiding', 'Vermoeiing van stalen bruggen', 'De vollewandliggerbrug', 'De stalen kokerliggerbrug',
    'De stalen vakwerkbrug', 'De stalen boogbrug', 'De stalen hangbrug', 'Brugdekken', 'Beweegbare bruggen',
    'Staal-betonbruggen: inleiding', 'Staal-betonbruggen met (quasi-)volledig omhulde liggers',
    'Staal-betonbruggen met niet-omhulde liggers', 'Tuibruggen', 'Verbindingen in staal-betonbruggen',
    'Brugopleggingen', 'Brugdekvoegen'],

  // Volgorde bij de start: eerst een minigame, dan een flashcard, daarna willekeurig.
  startVolgorde: ['minigame', 'flashcard'],

  // Tijd per spel: een vaste basistijd + een tijd per woord dat op het scherm staat (instructie,
  // vraag, antwoordopties, labels ...). Geen versnelling: de tijd hangt enkel af van de tekst.
  // Spelletjes met een eigen 'tijd' in het inhoudsbestand (extra tijd gevraagd) krijgen basistijdExtra,
  // en nooit minder dan die eigen tijd. Spelletjes met geenTimer: true blijven zonder aftelklok.
  basistijd: 40,
  basistijdExtra: 90,
  tijdPerWoord: 1,

  // Spelletjes met een rekenmachine die tegenwerkt (js/rekenmachine.js). Het spel zet ze zelf onder het speelveld;
  // in de inhoudsbestanden hoeft niets te veranderen. Een spel kan ook zelf `rekenmachine: true` hebben.
  rekenmachine: [
    // Tibe
    'hviii-v32', 'hviii-v41', 'hviii-v44', 'hxi-v22', 'hxi-v23', 'hxi-v24', 'hxi-doc28', 'hxi-doc29',
    // Eline
    'eline-rijstroken-1', 'eline-rijstroken-2', 'eline-rijstroken-3', 'eline-rijstroken-4', 'eline-rijstroken-5', 'eline-rijstroken-6', 'eline-rijstroken-7',
    // Kidd (kidd-doorbuiging-wegbrug heeft de rekenmachine al in het spel zelf)
    'kidd-xv-044-parabolische-boog-heeft-spatkracht', 'kidd-xvii-093-betonnen-dek-30-cm', 'kidd-xiv-011-wegvakwerkbrug-heeft-overspanning-l',
    'kidd-xvi-078-hangbrug-heeft-centrale-overspanning', 'kidd-xv-052-boog-verstijvingsligger-eiboog-3eidek',
    // Mountassir
    'mountassir-ht24-v24', 'mountassir-ht24-v30'
  ],

  // Score: 100 punten per geslaagd spel + tijdbonus tot maxBonus (evenredig met de resterende tijd)
  // + reeksbonus: per juist antwoord na elkaar reeksBonus extra, tot maxReeksBonus.
  puntPerSpel: 100,
  maxBonus: 50,
  reeksBonus: 10,
  maxReeksBonus: 100,
  // Kans dat bij een fout antwoord een reddende engel het leven terug geeft
  engelKans: 1 / 40,
  // Startscherm: elke vliegtuigInterval seconden een kans vliegtuigKans dat er een vliegtuigje overvliegt
  vliegtuigKans: 1 / 5,
  vliegtuigInterval: 10,
  // Startscherm volgens de klok van het toestel: dag/nacht, begroeting en speciale dagen (sneeuw in december, feest op 31/12 en 1/1)
  begroeting: true,
  begroetingDuur: 7,            // seconden dat de tekstballon zichtbaar blijft
  // Datum van het examen ('JJJJ-MM-DD'), voor de aftelling in de begroeting; null = geen aftelling
  examenDatum: null,
  examenAftellen: 60,           // vanaf hoeveel dagen voor het examen de aftelling verschijnt

  // Duur van de tussenschermen (s)
  overgangDuur: 1.5,     // scherm met de instructie vóór elk spel
  tussenDuur: 1.4,       // tussenscherm met de score en de bouwploeg (na elke ronde)
  pletDuur: 2.4,         // animatie wanneer je een leven verliest (een ligger valt op een figuurtje)
  instortDuur: 4,        // eindscherm: zo lang stort de brug van de bouwploeg in voor de resultaten verschijnen (tik = overslaan)
  naAntwoordDuur: 0.7,   // even tonen of het antwoord juist/fout was
  oplossingDuur: 4,      // na een fout: zo lang de juiste lijnen tonen (verbinden, tekenen)
  juistDuur: 1.0,        // "Juist!"-scherm
  feedbackDuur: 20,      // feedbackscherm na een fout (timer staat stil)
  feedbackMinDuur: 0,    // "Verder" meteen klikbaar

  /*
   * Brugvergelijking op het eindscherm: de hoogste drempel die de score haalt, wordt getoond.
   * Alle bruggen en overspanningen komen uit de syllabus (H II). Vul gerust aan,
   * maar controleer elk getal aan een bron.
   */
  brugSchaal: [
    { vanaf: 0,  naam: 'Kokerbrug', foto: 'img/bruggen/kokerbrug.jpg', fotoBron: 'Kokerbrug – syllabus fig. 2.5',                    tekst: 'Overspanning 10–20 m. Solide, maar je raakt nog niet over de autosnelweg.' },
    { vanaf: 300, naam: 'Iron Bridge (1779)', foto: 'img/bruggen/iron-bridge.jpg', fotoBron: 'Ironbridge, Engeland – syllabus fig. 2.2',            tekst: 'De eerste gietijzeren brug, centrale overspanning 30 m. Het begin van de industriële revolutie in de bruggenbouw.' },
    { vanaf: 600, naam: 'Meervoudige balk-plaatbrug', foto: 'img/bruggen/balk-plaatbrug.jpg', fotoBron: 'Plaatbrug – syllabus fig. 2.6',    tekst: 'Prefab voorgespannen liggers tot 45 m: het werkpaard van Vlaanderen.' },
    { vanaf: 1000, naam: 'Sunshine Skyway Bridge (1987)', foto: 'img/bruggen/sunshine-skyway.jpg', fotoBron: 'Sunshine Skyway Bridge, VS – syllabus fig. 2.17', tekst: 'Tuibrug met een centrale overspanning van 366 m.' },
    { vanaf: 1500, naam: 'Sydney Harbour Bridge (1932)', foto: 'img/bruggen/sydney-harbour.jpg', fotoBron: 'Sydney Harbour Bridge, Australië – syllabus fig. 2.13',  tekst: 'Stalen boogbrug met een overspanning van 503 m.' },
    { vanaf: 2000, naam: 'Stonecutters Bridge (2009)', foto: 'img/bruggen/stonecutters.jpg', fotoBron: 'Stonecutters Bridge, Hong Kong – syllabus fig. 2.3',    tekst: 'Tuibrug in Hong Kong met een centrale overspanning van 1018 m.' },
    { vanaf: 3000, naam: '1915 Çanakkale Bridge (2022)', foto: 'img/bruggen/canakkale.jpg', fotoBron: '1915 Çanakkale Bridge, Turkije – syllabus fig. 2.14',  tekst: 'Hangbrug met een centrale overspanning van 2023 m: wereldtop!' }
  ]
};
