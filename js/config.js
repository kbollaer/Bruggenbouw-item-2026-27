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

  // Score: 1 punt per geslaagd spel + bonus tot maxBonus, evenredig met de resterende tijd.
  puntPerSpel: 1,
  maxBonus: 0.5,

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
    { vanaf: 3,  naam: 'Iron Bridge (1779)', foto: 'img/bruggen/iron-bridge.jpg', fotoBron: 'Ironbridge, Engeland – syllabus fig. 2.2',            tekst: 'De eerste gietijzeren brug, centrale overspanning 30 m. Het begin van de industriële revolutie in de bruggenbouw.' },
    { vanaf: 6,  naam: 'Meervoudige balk-plaatbrug', foto: 'img/bruggen/balk-plaatbrug.jpg', fotoBron: 'Plaatbrug – syllabus fig. 2.6',    tekst: 'Prefab voorgespannen liggers tot 45 m: het werkpaard van Vlaanderen.' },
    { vanaf: 10, naam: 'Sunshine Skyway Bridge (1987)', foto: 'img/bruggen/sunshine-skyway.jpg', fotoBron: 'Sunshine Skyway Bridge, VS – syllabus fig. 2.17', tekst: 'Tuibrug met een centrale overspanning van 366 m.' },
    { vanaf: 15, naam: 'Sydney Harbour Bridge (1932)', foto: 'img/bruggen/sydney-harbour.jpg', fotoBron: 'Sydney Harbour Bridge, Australië – syllabus fig. 2.13',  tekst: 'Stalen boogbrug met een overspanning van 503 m.' },
    { vanaf: 20, naam: 'Stonecutters Bridge (2009)', foto: 'img/bruggen/stonecutters.jpg', fotoBron: 'Stonecutters Bridge, Hong Kong – syllabus fig. 2.3',    tekst: 'Tuibrug in Hong Kong met een centrale overspanning van 1018 m.' },
    { vanaf: 30, naam: '1915 Çanakkale Bridge (2022)', foto: 'img/bruggen/canakkale.jpg', fotoBron: '1915 Çanakkale Bridge, Turkije – syllabus fig. 2.14',  tekst: 'Hangbrug met een centrale overspanning van 2023 m: wereldtop!' }
  ]
};
