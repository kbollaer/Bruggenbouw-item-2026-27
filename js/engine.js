/*
 * Spelmotor: levens, timer, score, hoofdstukkeuze, tussenschermen en eindscherm.
 * Groepsleden hoeven dit bestand normaal niet aan te passen.
 *
 * Testmodus via de adresbalk:
 *   index.html?auteur=Eline    enkel de spelletjes van Eline
 *   index.html?id=eline-landhoofd-aanduiden  enkel dat ene spel (herhaalt zich)
 *   index.html?zones=1          toont de klikzones op figuren (handig bij het maken)
 * (combineerbaar: index.html?id=eline-landhoofd-aanduiden&zones=1)
 */
(function () {
  'use strict';

  var C = window.SPEL_CONFIG;
  var Spel = window.Spel = { items: [], types: {}, fouten: [] };

  var VERPLICHT = ['id', 'auteur', 'soort', 'type', 'onderwerp', 'instructie'];
  var SOORTEN = ['minigame', 'flashcard'];

  /* ---------- Hulpfuncties (ook bruikbaar in de types en in eigen minigames) ---------- */

  // el('div', {class: 'x', text: 'hallo', onclick: fn}, kind1, kind2, ...)
  Spel.el = function (tag, props) {
    var e = document.createElement(tag);
    if (props) {
      Object.keys(props).forEach(function (k) {
        var v = props[k];
        if (v === undefined || v === null || v === false) return;
        if (k === 'class') e.className = v;
        else if (k === 'text') e.textContent = v;
        else if (k.indexOf('on') === 0 && typeof v === 'function') e.addEventListener(k.slice(2), v);
        else e.setAttribute(k, v);
      });
    }
    for (var i = 2; i < arguments.length; i++) voegToe(e, arguments[i]);
    return e;
  };
  function voegToe(e, kind) {
    if (kind === undefined || kind === null || kind === false) return;
    if (Array.isArray(kind)) { kind.forEach(function (k) { voegToe(e, k); }); return; }
    e.appendChild(typeof kind === 'string' ? document.createTextNode(kind) : kind);
  }
  var el = Spel.el;

  Spel.schud = function (arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  };

  // Getal in Belgische notatie (komma als decimaalteken)
  // Punten: altijd een geheel getal met duizendtallen (1.250 pt)
  Spel.punten = function (x) { return Math.round(Number(x) || 0).toLocaleString('nl-BE', { maximumFractionDigits: 0 }); };
  Spel.getal = function (x, decimalen) {
    var d = decimalen === undefined ? 1 : decimalen;
    return Number(x).toLocaleString('nl-BE', { minimumFractionDigits: d, maximumFractionDigits: d });
  };

  // Tekst met **vet** omzetten naar een element (veilig: geen HTML uit de inhoud)
  Spel.opmaak = function (tag, klasse, tekst) {
    var e = el(tag, { class: klasse });
    String(tekst).split('**').forEach(function (stuk, i) {
      if (!stuk) return;
      e.appendChild(i % 2 ? el('strong', { text: stuk }) : document.createTextNode(stuk));
    });
    return e;
  };

  // Zet een element op een positie in % binnen een figuur: {x, y, b, h}
  Spel.pos = function (e, z) {
    e.style.left = z.x + '%'; e.style.top = z.y + '%';
    e.style.width = z.b + '%'; e.style.height = z.h + '%';
  };

  // Een hoge figuur mag niet onder de rand van het scherm verdwijnen: maximaal 60 % van de schermhoogte.
  // De figuur wordt dan smaller (zelfde verhouding), zodat de zones in % blijven kloppen.
  Spel.begrensFiguur = function (fig) {
    var img = fig.querySelector('img');
    if (!img) return;
    function zet() {
      if (!img.naturalWidth) return;
      fig.style.maxWidth = Math.round(img.naturalWidth / img.naturalHeight * window.innerHeight * 0.6) + 'px';
      fig.style.marginLeft = fig.style.marginRight = 'auto';
    }
    if (img.complete) zet(); else img.addEventListener('load', zet);
  };

  // Optionele vraagtekst boven het speelveld
  // en optionele illustratie (enkel om naar te kijken, niet om op te klikken)
  Spel.vraagEl = function (item) {
    if (!item.vraag && !item.illustratie) return null;
    return el('div', { class: 'vraag-blok' },
      item.vraag ? el('p', { class: 'vraag', text: item.vraag }) : null,
      item.illustratie ? el('img', { class: 'illustratie', src: item.illustratie, alt: '' }) : null);
  };

  /* ---------- Registratie en controle van de inhoud ---------- */

  var ids = {};
  Spel.registreer = function (lijst) {
    (Array.isArray(lijst) ? lijst : [lijst]).forEach(function (item) {
      var fout = controleer(item);
      if (fout) {
        Spel.fouten.push('[' + (item && item.id || '?') + '] ' + fout);
        console.warn('Spel niet geladen:', item && item.id, fout);
        return;
      }
      ids[item.id] = true;
      romeinseHoofdstukken(item);
      syllabusBron(item);
      Spel.items.push(item);
    });
  };

  // Verwijzingen naar hoofdstukken altijd als H + Romeins cijfer tonen: "H 20 – ..." en "H20" worden "H XX – ...".
  // Enkel in het onderwerp en de bron, zodat formules met een grootheid H (bv. "H = 3000 kN") nooit veranderen.
  function romeinseHoofdstukken(item) {
    ['onderwerp', 'bron'].forEach(function (k) {
      if (typeof item[k] === 'string') item[k] = item[k].replace(/\bH\s?(\d{1,2})\b/g, function (m, n) { return 'H ' + naarRomeins(+n); });
    });
  }

  // Elke verwijzing naar de cursus begint met "Syllabus" en het hoofdstuk: "p. 225, §2.3" → "Syllabus H XXI, p. 225, §2.3",
  // "Cursus p. 128" → "Syllabus H XI, p. 128", "Syllabus Bruggenbouw, H III" → "Syllabus H III". Andere bronnen blijven ongewijzigd.
  function syllabusBron(item) {
    var b = item.bron;
    if (typeof b !== 'string' || !b) return;
    var h = Spel.hoofdstukVan(item), hst = h ? 'H ' + naarRomeins(h) : '';
    b = b.replace(/\b[Ss]yllabus\s+Bruggenbouw\s*,?\s*/g, 'Syllabus ').replace(/;\s*syllabus\s+/g, '; Syllabus ');
    if (/^\s*(Cursus|Syllabus)\b/.test(b)) {
      b = b.replace(/^\s*(Cursus|Syllabus)\s*,?\s*/, '');
      b = 'Syllabus ' + (/^H\s+[IVXL]+\b/.test(b) || !hst ? b : hst + ', ' + b);
    } else if (/^\s*pp?\.\s*\d/.test(b)) {
      b = 'Syllabus ' + (hst ? hst + ', ' : '') + b.trim();
    }
    item.bron = b;
  }

  function controleer(item) {
    if (!item || typeof item !== 'object') return 'geen geldig object';
    for (var i = 0; i < VERPLICHT.length; i++) {
      if (item[VERPLICHT[i]] === undefined || item[VERPLICHT[i]] === '') return 'veld "' + VERPLICHT[i] + '" ontbreekt';
    }
    // uitleg is optioneel: zonder uitleg toont het feedbackscherm enkel het juiste antwoord
    if (ids[item.id]) return 'id bestaat al (kies een unieke id)';
    if (SOORTEN.indexOf(item.soort) < 0) return 'soort moet "minigame" of "flashcard" zijn';
    if (item.type === 'custom') {
      if (typeof item.start !== 'function') return 'type "custom" heeft een functie start(item, veld, klaar) nodig';
      return null;
    }
    var type = Spel.types[item.type];
    if (!type) return 'onbekend type "' + item.type + '"';
    var extra = type.verplicht || [];
    for (var j = 0; j < extra.length; j++) {
      if (item[extra[j]] === undefined) return 'type "' + item.type + '" vraagt het veld "' + extra[j] + '"';
    }
    if (type.controleer) return type.controleer(item);
    return null;
  }

  function juistTekst(item) {
    if (item.antwoord) return item.antwoord;
    var type = Spel.types[item.type];
    return type && type.juistTekst ? type.juistTekst(item) : '';
  }

  /* ---------- Toestand ---------- */

  var app, testmodus = false, testOmschrijving = '', toonZones = false;
  var st = { pool: [] };
  var BREED = ['interactief', 'doe', 'kerflookup', 'cycli'];   // spelvormen van Tibe met een breder speelveld

  function nieuwSpel() {
    if (Spel.muziek) { Spel.muziek.inSpel = true; Spel.muziek.start(); }
    st.max = leesLevens();
    st.levens = st.max;
    stressMuziek();
    // de levens zijn willekeurige figuurtjes uit de bouwploeg van zes
    st.ploeg = Spel.decor ? Spel.schud(Spel.decor.cast).slice(0, st.max) : [];
    while (Spel.decor && st.ploeg.length < st.max) st.ploeg.push(Spel.decor.cast[st.ploeg.length % 6]);
    // de bouwploeg staat deze game op een willekeurig brugtype uit de cursus; op het einde stort die brug in
    st.brugType = Spel.decor ? kies(Object.keys(Spel.decor.brugtypes)) : null;
    st.score = 0;
    st.gespeeld = 0;
    st.geslaagd = 0;
    st.reeks = 0;     // juiste antwoorden na elkaar
    st.fouten = [];
    st.gebruikt = {};
    st.laatste = null;
    volgendeRonde();
  }

  function kiesItem() {
    var pool = st.pool;
    var gewenst = C.startVolgorde[st.gespeeld];
    if (gewenst) {
      var p = pool.filter(function (i) { return i.soort === gewenst; });
      if (p.length) pool = p;
    }
    var kand = pool.filter(function (i) { return !st.gebruikt[i.id] && i.id !== st.laatste; });
    if (!kand.length) {
      st.gebruikt = {};                       // alles gespeeld: opnieuw beginnen
      kand = pool.filter(function (i) { return i.id !== st.laatste; });
    }
    if (!kand.length) kand = pool;            // pool met één spel (testmodus)
    var item = kand[Math.floor(Math.random() * kand.length)];
    st.gebruikt[item.id] = true;
    st.laatste = item.id;
    return item;
  }

  // Tijd = basistijd + tijdPerWoord x aantal woorden op het scherm (geen versnelling).
  // Spelletjes met een eigen 'tijd' (extra tijd gevraagd): basistijdExtra, en nooit minder dan die eigen tijd.
  function telWoorden(tekst) {
    return String(tekst || '').split(/\s+/).filter(function (w) { return /[0-9A-Za-zÀ-ÿΑ-ωΔΦΨγδφψσ]/.test(w); }).length;
  }
  function tijdslimiet(item, woorden) {
    var extra = item.tijd != null;
    var t = (extra ? C.basistijdExtra : C.basistijd) + C.tijdPerWoord * woorden;
    return extra ? Math.max(t, item.tijd) : t;
  }

  /* ---------- Hoofdstukken ---------- */

  var ROM = { I: 1, V: 5, X: 10, L: 50 };
  function romeins(s) {
    s = String(s).toUpperCase(); var t = 0;
    for (var i = 0; i < s.length; i++) { var v = ROM[s[i]], n = ROM[s[i + 1]] || 0; t += v < n ? -v : v; }
    return t;
  }
  function naarRomeins(n) {
    var r = '', w = [[50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
    w.forEach(function (p) { while (n >= p[0]) { r += p[1]; n -= p[0]; } });
    return r;
  }
  // Hoofdstuk van een spel: het veld 'hoofdstuk' (getal of Romeins), anders afgeleid uit id of bron.
  Spel.hoofdstukVan = function (i) {
    if (i.hoofdstuk != null) { var h = String(i.hoofdstuk).trim(); return /^\d+$/.test(h) ? +h : romeins(h); }
    var m;
    if ((m = /^kidd-(x[ivx]+|[ivx]+)-/i.exec(i.id))) return romeins(m[1]);
    if ((m = /^mountassir-ht(\d+)-/i.exec(i.id))) return +m[1];
    if ((m = /^eline-h(\d+)-/i.exec(i.id))) return +m[1];
    var bronnen = [i.bron, i.onderwerp];
    for (var k = 0; k < bronnen.length; k++) {
      if (bronnen[k] && (m = /\bH\s*([IVXL]+)\b/.exec(bronnen[k]))) return romeins(m[1]);
    }
    if (/^eline-(il|rijstroken)-/.test(i.id)) return 3;   // invloedslijnen en rijstroken: H III
    return 0;   // onbekend
  };
  var KEUZE_SLEUTEL = 'bruggenbouw-hoofdstukken';
  function leesKeuze() {
    try { var v = JSON.parse(localStorage.getItem(KEUZE_SLEUTEL)); return Array.isArray(v) ? v : null; } catch (e) { return null; }
  }
  function bewaarKeuze(lijst) { try { localStorage.setItem(KEUZE_SLEUTEL, JSON.stringify(lijst)); } catch (e) { /* geen opslag */ } }

  /* ---------- Bedieningsuitleg per spelvorm ---------- */

  // Korte uitleg onder de instructie: wat moet de speler doen? Een spel kan dit overschrijven met 'bediening'.
  function bediening(item) {
    if (item.bediening) return item.bediening;
    switch (item.type) {
      case 'flashcard':
        return Array.isArray(item.juist) && item.juist.length > 1 ? 'Tik alle juiste antwoorden aan.' : null;
      case 'slepen':
        return (item.afbeelding ? 'Sleep elk kaartje naar de juiste plaats op de figuur.' : 'Sleep elk kaartje naar het juiste vak.') +
          ' Laat je een kaartje naast een vak los, dan gaat het gewoon terug.';
      case 'aanduiden':
        return 'Tik op de juiste plaats op de figuur.' + (item.restFout ? ' Een tik ernaast telt als fout.' : '');
      case 'verbinden':
        return 'Tik links een item aan en daarna rechts het item dat erbij hoort (of omgekeerd). Een juiste verbinding wordt groen; één foute verbinding is fout.';
      case 'tekenen':
        if (item.vrijeSchaal) return 'Tekenen: tik op een knooppunt en daarna op een tweede knooppunt; ertussen verschijnt een lijnstuk. Teken zo de volledige vorm, stuk voor stuk, en tik op Klaar. Verkeerd lijnstuk? Tik op Wis laatste lijn. De hoogte maakt niet uit, enkel de vorm.';
        if (item.alleLijnen) return 'Tekenen: tik op een knooppunt en daarna op een tweede knooppunt; ertussen verschijnt een lijn. Teken zo alle lijnen (een lange lijn mag in stukken). Tik twee keer op hetzelfde punt om een keuze ongedaan te maken. Eén foute lijn is fout.';
        return 'Tekenen: tik op een knooppunt en daarna op een tweede knooppunt; ertussen verschijnt een lijn. Eén lijn volstaat. Tik twee keer op hetzelfde punt om een keuze ongedaan te maken.';
      case 'volgorde':
        return 'Tik de stappen aan in de juiste volgorde, van de eerste naar de laatste.';
      case 'schuifregelaar':
        return 'Schuif naar de juiste waarde en tik op Bevestig.';
      case 'invullen':
        return 'Vul elk vak in (met − en + of door te typen; komma of punt mag) en tik op Bevestig.';
      case 'lastschema':
        return 'Stap 1: sleep de bouwstenen (q en Q) in de juiste volgorde op de ligger. Stap 2: sleep de waarden en maten naar hun plaats in de figuur.';
      case 'rijstroken':
        return 'Stap 1: vul de vakken in en tik op Controleer. Stap 2: sleep de rijstroken op hun plaats en tik op een strook om het nummer te wijzigen.';
      default:
        return null;   // de spelvormen van Tibe tonen hun eigen uitleg in het speelveld
    }
  }

  /* ---------- Schermen ---------- */

  function scherm(klasse) {
    app.innerHTML = '';
    app.classList.remove('interactief-breed');
    var s = el('section', { class: 'scherm scherm-' + klasse });
    for (var i = 1; i < arguments.length; i++) voegToe(s, arguments[i]);
    app.appendChild(s);
    return s;
  }

  function statusbalk() {
    var max = st.max || C.levens, vol = Math.max(0, st.levens), leeg = Math.max(0, max - vol);
    // Levens als werkmannetjes (decor.js); zonder decor.js gewone hartjes
    var levens = Spel.decor
      ? el('span', { class: 'levens', 'aria-label': vol + ' levens' },
          Array.from({ length: max }, function (_, i) { return Spel.decor.werkman(i < vol, i, st.ploeg && st.ploeg[i]); }))
      : el('span', { class: 'levens', 'aria-label': vol + ' levens' }, '♥'.repeat(vol) + '♡'.repeat(leeg));
    return el('div', { class: 'statusbalk' },
      levens,
      el('span', { class: 'score', text: Spel.punten(st.score) + ' pt' }));
  }

  /* ---------- Tijd van de dag (klok van het toestel) ----------
   * Spel.nu(): de huidige datum en tijd. Om te testen: ?tijd=2026-12-31T23:30 in de adresbalk.
   * dagdeel(): 'ochtend' (zonsopgang), 'dag', 'avond' (zonsondergang) of 'nacht', volgens de zonsopgang en -ondergang in België per maand. */
  Spel.nu = function () {
    try {
      var t = new URLSearchParams(location.search).get('tijd');
      if (t) { var d = new Date(t.length <= 5 ? new Date().toISOString().slice(0, 11) + t : t); if (!isNaN(d)) return d; }
    } catch (e) { /* gewone klok */ }
    return new Date();
  };
  // zonsopgang en zonsondergang in Brussel (lokale tijd, zomeruur inbegrepen) rond het midden van elke maand
  var ZON = [[8.67, 17.0], [8.0, 17.83], [7.0, 18.67], [7.0, 20.5], [6.08, 21.25], [5.5, 21.97], [5.83, 21.83], [6.58, 21.0], [7.42, 19.83], [8.25, 18.75], [8.08, 17.0], [8.67, 16.67]];
  function dagdeel(nu) {
    var z = ZON[nu.getMonth()], u = nu.getHours() + nu.getMinutes() / 60;
    if (u < z[0] - 0.75 || u > z[1] + 1) return 'nacht';
    if (u < z[0] + 1) return 'ochtend';
    if (u >= z[1] - 1) return 'avond';
    return 'dag';
  }
  function speciaal(nu) {
    var m = nu.getMonth() + 1, d = nu.getDate();
    return { sneeuw: m === 12, feest: (m === 12 && d === 31) || (m === 1 && d === 1), nieuwjaar: m === 1 && d === 1, oudejaar: m === 12 && d === 31 };
  }
  function begroetingTekst(nu, sp) {
    var u = nu.getHours(), r = [];
    if (sp.nieuwjaar) r.push('Gelukkig nieuwjaar! 🎉');
    else if (sp.oudejaar) r.push(u >= 18 ? 'Fijne oudejaarsavond! 🎉' : 'Laatste dag van het jaar! 🎉');
    else if (u < 5) r.push(kies(['Al ' + u + 'u \'s nachts… nog aan het blokken? 🦉', 'Het is ' + u + 'u \'s nachts! Nog één spelletje dan? 🌙', u + 'u \'s nachts? Respect voor de inzet! 🦉']));
    else if (u < 12) r.push(kies(['Goeiemorgen! ☀️', 'Goeiemorgen! Koffie al op? ☕', 'Goeiemorgen, bruggenbouwer!']));
    else if (u < 18) r.push(kies(['Goeiemiddag!', 'Goeiemiddag, bruggenbouwer!', 'Goeiemiddag! Klaar om te bouwen?']));
    else r.push(kies(['Goeienavond! 🌙', 'Goeienavond, bruggenbouwer!', 'Goeienavond! Nog even oefenen?']));
    // aftelling naar het examen (enkel als C.examenDatum ingevuld is)
    if (C.examenDatum) {
      var ex = new Date(C.examenDatum + 'T00:00:00'), vandaag = new Date(nu.getFullYear(), nu.getMonth(), nu.getDate());
      var dagen = Math.round((ex - vandaag) / 86400000);
      if (dagen === 0) r.push('Vandaag examen: veel succes! 🍀');
      else if (dagen === 1) r.push('Morgen examen! Nog één keer oefenen?');
      else if (dagen > 1 && dagen <= (C.examenAftellen || 60)) r.push('Nog ' + dagen + ' dagen tot het examen');
    }
    return r;
  }
  // Hemel achter alles (sterren en maan 's nachts, een lage zon bij zonsopgang en -ondergang), sneeuwvlokken en confetti
  function tijdVanDeDag(sch, achter, lucht) {
    var nu = Spel.nu(), deel = dagdeel(nu), sp = speciaal(nu);
    sch.classList.add('tijd-' + deel);
    if (sp.sneeuw) sch.classList.add('seizoen-sneeuw');
    if (sp.feest) sch.classList.add('feest');
    var hemel = el('div', { class: 'start-hemel', 'aria-hidden': 'true' });
    if (deel === 'nacht') {
      for (var i = 0; i < 46; i++) hemel.appendChild(el('i', { class: 'ster', style: 'left:' + (Math.random() * 100).toFixed(1) + '%;top:' + (Math.random() * 62).toFixed(1) + '%;--g:' + (1 + Math.random() * 2).toFixed(1) + 'px;--w:' + (-Math.random() * 3).toFixed(2) + 's' }));
      hemel.appendChild(el('i', { class: 'maan' }));
    } else if (deel === 'ochtend' || deel === 'avond') {
      hemel.appendChild(el('i', { class: 'zon zon-' + deel }));
    }
    sch.insertBefore(hemel, sch.firstChild);
    if (sp.sneeuw || sp.feest) {
      var vlokken = el('div', { class: 'start-vlokken', 'aria-hidden': 'true' });
      var n = sp.feest ? 40 : 36, kleuren = ['#ff4f7b', '#ffd23f', '#3fbf5a', '#2f80ed', '#a259ff', '#ff7a1a'];
      for (var j = 0; j < n; j++) {
        var conf = sp.feest && j % 2 === 0;
        vlokken.appendChild(el('i', { class: conf ? 'confetti' : 'vlok', style: 'left:' + (Math.random() * 100).toFixed(1) + '%;--g:' + (conf ? 6 : 3 + Math.random() * 4).toFixed(1) + 'px;--d:' + (6 + Math.random() * 8).toFixed(1) + 's;--w:' + (-Math.random() * 14).toFixed(1) + 's;--x:' + ((Math.random() - 0.5) * 60).toFixed(0) + 'px' + (conf ? ';background:' + kleuren[j % kleuren.length] : '') }));
      }
      sch.insertBefore(vlokken, lucht.nextSibling);
    }
    return { nu: nu, deel: deel, sp: sp };
  }
  // Begroeting: tekstballon boven een figuurtje, verschijnt even en verdwijnt dan weer
  function begroet(ploeg, nu, sp) {
    if (!ploeg || C.begroeting === false) return;
    var regels = begroetingTekst(nu, sp);
    var figs = ploeg.querySelectorAll(".fig"), i = Math.min(figs.length - 1, Math.floor(figs.length / 2) - 1 + Math.floor(Math.random() * 2));
    var b = el('div', { class: 'begroeting', role: 'status' }, regels.map(function (r) { return el('span', { text: r }); }));
    b.style.setProperty('--pos', ((i + 0.5) / figs.length * 100).toFixed(1) + '%');
    ploeg.appendChild(b);
    setTimeout(function () { b.classList.add('weg'); setTimeout(function () { b.remove(); }, 600); }, (C.begroetingDuur || 7) * 1000);
  }

  // Startscherm: tik op een figuurtje en het toont een willekeurige emotie, met een uitdrukking, iets visueels en een geluidje
  function emotieFiguur(n, i, emotie) {
    var f = Spel.decor.figuur(n, emotie || (i === 2 ? 'juich' : 'blij'), { klasse: emotie ? 'fig-emotie' : '' });
    if (speciaal(Spel.nu()).feest && Spel.decor.feesthoed) (f.querySelector('.fig-hupje') || f).insertAdjacentHTML('beforeend', Spel.decor.feesthoed(n));
    f.style.setProperty('--i', i);
    f.setAttribute('role', 'button'); f.setAttribute('tabindex', '0');
    f.setAttribute('aria-label', 'Tik op ' + n);
    var doe = function (e) {
      if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      var lijst = Spel.decor.emoties.filter(function (x) { return x !== f.dataset.emotie; });
      var nieuw = kies(lijst);
      var g = emotieFiguur(n, i, nieuw);
      g.dataset.emotie = nieuw;
      f.replaceWith(g);
      if (Spel.geluid) Spel.geluid(nieuw === 'juich' ? 'juich' : nieuw);
      clearTimeout(f._terug);
      g._terug = setTimeout(function () { if (g.isConnected) g.replaceWith(emotieFiguur(n, i)); }, 2600);
    };
    f.addEventListener('click', doe);
    f.addEventListener('keydown', doe);
    return f;
  }

  // Startscherm: om de C.vliegtuigInterval seconden (standaard 10) een kans C.vliegtuigKans dat er een klein vliegtuigje overvliegt,
  // achter de tekst maar voor de brug, met een witte rookpluim die vervaagt
  function vliegtuigen(sch, achter) {
    var lucht = el('div', { class: 'start-lucht', 'aria-hidden': 'true' });
    sch.insertBefore(lucht, achter.nextSibling);
    var iv = setInterval(function () {
      if (!lucht.isConnected) { clearInterval(iv); return; }
      if (Math.random() < (C.vliegtuigKans || 0)) vlieg(lucht);
    }, (C.vliegtuigInterval || 20) * 1000);
    return lucht;
  }
  function vlieg(lucht) {
    var soort = kies(Spel.decor.vliegtuigen);
    var maten = { propeller: 38, lijnvliegtuig: 54, zakenjet: 42, dubbeldekker: 36 };
    var w = maten[soort] || 40, B = lucht.clientWidth, H = lucht.clientHeight;
    var naarRechts = Math.random() < 0.5;
    var hoogte = H * (0.06 + Math.random() * 0.4);
    var stijg = (Math.random() - 0.5) * H * 0.12;       // vliegt licht schuin
    var duur = (soort === 'lijnvliegtuig' || soort === 'zakenjet' ? 9 : 13) + Math.random() * 4;
    var v = el('div', { class: 'vlieger vlieger-' + soort });
    v.appendChild(Spel.decor.vliegtuig(soort));
    v.appendChild(el('i', { class: 'navlicht' }));
    v.style.width = w + 'px';
    lucht.appendChild(v);
    var t0 = performance.now(), laatstePluim = 0;
    (function stap(nu) {
      if (!lucht.isConnected) return;
      var f = (nu - t0) / (duur * 1000);
      if (f >= 1) { v.remove(); return; }
      var x = naarRechts ? -w - 10 + f * (B + 2 * w + 20) : B + 10 - f * (B + 2 * w + 20);
      var y = hoogte + stijg * f + Math.sin(f * 9) * 2;
      v.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)' + (naarRechts ? '' : ' scaleX(-1)');
      if (nu - laatstePluim > 70) {
        laatstePluim = nu;
        var staart = naarRechts ? x + 2 : x + w - 2;
        var p = el('i', { class: 'rookpluim' });
        var r = 3 + Math.random() * 2;
        p.style.cssText = 'left:' + (staart - r).toFixed(1) + 'px;top:' + (y + w * 0.2 - r).toFixed(1) + 'px;width:' + 2 * r + 'px;height:' + 2 * r + 'px';
        lucht.insertBefore(p, lucht.firstChild);
        setTimeout(function () { p.remove(); }, 3200);
      }
      requestAnimationFrame(stap);
    })(t0);
  }

  function startscherm() {
    var hs = leesHighscore();
    // Hoofdstukken met spelletjes, met het aantal per hoofdstuk
    var telling = {};
    st.alle.forEach(function (i) { var h = Spel.hoofdstukVan(i); telling[h] = (telling[h] || 0) + 1; });
    var nrs = Object.keys(telling).map(Number).sort(function (a, b) { return a - b; });
    // In de testmodus (?auteur= of ?id=) de bewaarde keuze niet gebruiken en niet overschrijven
    var bewaard = testmodus ? null : leesKeuze();
    if (bewaard && !nrs.some(function (h) { return bewaard.indexOf(h) >= 0; })) bewaard = null;
    var gekozen = {};
    nrs.forEach(function (h) { gekozen[h] = !bewaard || bewaard.indexOf(h) >= 0; });
    var startKnop = el('button', { class: 'knop knop-groot', type: 'button', text: 'Start' });
    var info = el('p', { class: 'info' });
    var vakjes = [];
    function bijwerken() {
      var lijst = nrs.filter(function (h) { return gekozen[h]; });
      st.pool = st.alle.filter(function (i) { return gekozen[Spel.hoofdstukVan(i)]; });
      if (!testmodus) bewaarKeuze(lijst);
      startKnop.disabled = !st.pool.length;
      info.textContent = st.pool.length + ' van ' + st.alle.length + ' spelletjes gekozen' + (hs ? ' · highscore ' + Spel.punten(hs) + ' pt' : '');
      vakjes.forEach(function (v) { v.input.checked = !!gekozen[v.h]; });
    }
    var lijstEl = el('div', { class: 'hst-lijst' });
    nrs.forEach(function (h) {
      var input = el('input', { type: 'checkbox' });
      input.addEventListener('change', function () { gekozen[h] = input.checked; bijwerken(); });
      vakjes.push({ h: h, input: input });
      lijstEl.appendChild(el('label', { class: 'hst-item' }, input,
        el('span', { class: 'hst-nr', text: h ? 'H ' + naarRomeins(h) : '–' }),
        el('span', { class: 'hst-titel', text: h ? (C.hoofdstukken[h - 1] || '') : 'Overige' }),
        el('span', { class: 'hst-aantal', text: telling[h] })));
    });
    function alles(waarde) { nrs.forEach(function (h) { gekozen[h] = waarde; }); bijwerken(); }
    var keuze = el('details', { class: 'hst-keuze' },
      el('summary', { text: 'Kies de hoofdstukken' }),
      el('div', { class: 'knoppen-rij hst-knoppen' },
        el('button', { class: 'knop knop-tweede', type: 'button', text: 'Alles', onclick: function () { alles(true); } }),
        el('button', { class: 'knop knop-tweede', type: 'button', text: 'Niets', onclick: function () { alles(false); } })),
      lijstEl);
    startKnop.addEventListener('click', function () { if (st.pool.length) { if (Spel.geluid) Spel.geluid('start'); nieuwSpel(); } });
    // Titel: elke letter wipt apart (cartoonstijl)
    var titel = el('h1', { class: 'titel', 'aria-label': C.titel });
    C.titel.split(' – ')[0].split('').forEach(function (c, i) {
      titel.appendChild(el('span', { class: 'titel-letter', style: '--i:' + i, text: c }));
    });
    var ploeg = Spel.decor ? el('div', { class: 'ploeg-start' }, Spel.decor.cast.map(function (n, i) {
      return emotieFiguur(n, i);
    })) : null;
    // Aantal levens kiezen (1 tot 6)
    var levensKeuze = el('div', { class: 'levens-keuze', role: 'group', 'aria-label': 'Aantal levens' }, el('span', { class: 'levens-label', text: 'Levens' }));
    var huidigLevens = leesLevens();
    for (var n = 1; n <= 6; n++) (function (n) {
      var k = el('button', { type: 'button', class: 'levens-optie' + (n === huidigLevens ? ' gekozen' : ''), text: String(n), 'aria-pressed': n === huidigLevens ? 'true' : 'false' });
      k.addEventListener('click', function () {
        bewaarLevens(n); huidigLevens = n;
        levensKeuze.querySelectorAll('.levens-optie').forEach(function (b) { var g = b.textContent === String(n); b.classList.toggle('gekozen', g); b.setAttribute('aria-pressed', g); });
        if (Spel.geluid) Spel.geluid('pop');
      });
      levensKeuze.appendChild(k);
    })(n);
    scherm('start',
      testmodus ? el('div', { class: 'testbanner', text: 'TESTMODUS – ' + testOmschrijving }) : null,
      titel,
      ploeg,
      el('p', { class: 'ondertitel', text: C.ondertitel }),
      startKnop,
      levensKeuze,
      info,
      nrs.length > 1 ? keuze : null,
      Spel.fouten.length ? el('div', { class: 'foutmeldingen' },
        el('strong', { text: 'Niet geladen door fouten in de inhoud:' }),
        el('ul', null, Spel.fouten.map(function (f) { return el('li', { text: f }); }))) : null);
    if (Spel.muziek) { Spel.muziek.inSpel = false; Spel.muziek.stop(); }
    if (Spel.decor) {
      // elk bezoek aan het menu een ander brugtype uit de cursus, als achtergrond achter het menu
      var types = Object.keys(Spel.decor.brugtypes).filter(function (t) { return t !== st.vorigeBrug; });
      var type = types[Math.floor(Math.random() * types.length)];
      st.vorigeBrug = type;
      var achter = el('div', { class: 'start-achtergrond' }, Spel.decor.brug(type, { autos: true, sneeuw: speciaal(Spel.nu()).sneeuw }),
        el('span', { class: 'brugtype-label', text: Spel.decor.brugtypes[type] }));
      var sch = app.querySelector('.scherm-start');
      sch.insertBefore(achter, sch.firstChild);
      var lucht = vliegtuigen(sch, achter);
      var tijd = tijdVanDeDag(sch, achter, lucht);
      setTimeout(function () { if (ploeg && ploeg.isConnected) begroet(ploeg, tijd.nu, tijd.sp); }, 700);
      // wolken drijven traag door de lucht, achter het menu (bovenaan en boven de brug, niet achter de knoppen)
      var wolken = el('div', { class: 'start-wolken' });
      sch.insertBefore(wolken, sch.firstChild);
      // de wolken komen enkel boven de titel en tussen het menu en de brug, nooit achter tekst of knoppen
      requestAnimationFrame(function () {
        var o = sch.getBoundingClientRect(), titelTop = titel.getBoundingClientRect().top - o.top;
        var laatste = sch.querySelector('.hst-keuze') || info, onder = laatste.getBoundingClientRect().bottom - o.top + 8;
        var tot = Math.max(onder + 30, o.height * 0.78);
        [[0, 46, -8, .32], [0, 64, -38, .25], [1, 52, -20, .6], [1, 70, -52, .45], [1, 44, -4, .5]].forEach(function (w, i) {
          var e = Spel.decor.wolk();
          var h = (9 * w[3] + 3) * 16 * 50 / 120;   // hoogte van de wolk in px
          var top = w[0] === 0 ? Math.max(0, (titelTop - h) / 2 + (i ? 6 : -4)) : onder + (tot - onder - h) * (i - 2) / 2;
          if (w[0] === 0 && titelTop < h) { e.style.display = 'none'; }
          e.style.cssText += 'top:' + Math.round(top) + 'px;--duur:' + w[1] + 's;--wacht:' + w[2] + 's;--grootte:' + w[3];
          wolken.appendChild(e);
        });
      });
    }
    bijwerken();
  }

  // Een lange instructie (een volledige vraag) niet in hoofdletters en kleiner tonen
  function lang(item) { return String(item.instructie).length > 60; }

  // Grappige zinnetjes op het tussenscherm (zoals in Dumb Ways to Die, maar over bruggen)
  var SPREUK_JUIST = ['Stevig gebouwd!', 'Geen scheurtje te zien', 'De keuring is tevreden', 'Mooi weer vandaag',
    'Dat houdt wel 100 jaar', 'Je verdient een koffiepauze', 'Vermoeiing? Nooit van gehoord', 'Strak gelast!',
    'Zelfs de pyloon is onder de indruk', 'Rekenwerk klopt', 'Doorbuiging binnen de grenzen'];
  var SPREUK_FOUT = ['Oei, dat kraakte', 'Terug naar de tekentafel', 'Wie heeft dit berekend?', 'Pech!',
    'Even de syllabus erbij nemen?', 'Dat was geen goede las', 'Zelfs de kegel schrikt', 'Daar gaat een ligger'];
  function kies(lijst) { return lijst[Math.floor(Math.random() * lijst.length)]; }
  // Het zinnetje komt telkens ergens anders: schuin of recht, links, rechts of in het midden, soms boven de score
  var SPREUK_PLAATS = [
    { kant: 'flex-start', rot: -7, dx: '.4rem' }, { kant: 'flex-end', rot: 6, dx: '-.4rem' }, { kant: 'center', rot: 0, dx: '0' },
    { kant: 'flex-start', rot: 0, dx: '.8rem' }, { kant: 'flex-end', rot: 0, dx: '-.8rem' }, { kant: 'center', rot: -10, dx: '0' },
    { kant: 'center', rot: 8, dx: '0' }, { kant: 'flex-start', rot: 4, dx: '0' }, { kant: 'flex-end', rot: -5, dx: '0' }];
  var vorigePlaats = -1;
  function spreukEl(tekst) {
    var i; do { i = Math.floor(Math.random() * SPREUK_PLAATS.length); } while (i === vorigePlaats);
    vorigePlaats = i;
    var p = SPREUK_PLAATS[i], e = el('p', { class: 'tussen-spreuk', text: tekst });
    e.style.alignSelf = p.kant;
    e.style.setProperty('--rot', p.rot + 'deg');
    e.style.setProperty('--dx', p.dx);
    if (Math.random() < 0.3) e.style.order = '-1';   // af en toe boven de score
    return e;
  }

  // Tussenscherm: eerst de score en de levens (bouwploeg op een ligger), dan vliegt de instructie in beeld.
  // extra: { vorige, punten, leven, fout } – na een ronde; zonder extra (eerste ronde) meteen de instructie.
  function volgendeRonde(extra) {
    var item = kiesItem();
    app.dataset.kleur = st.gespeeld % 6;   // elke ronde een andere achtergrondkleur (thema)
    var tussen = !!extra && !!Spel.decor;
    var scoreEl = el('p', { class: 'tussen-score', text: Spel.punten(tussen && extra.vorige != null ? extra.vorige : st.score) });
    var podium = null;
    if (Spel.decor) {
      var rij = el('div', { class: 'ploeg-rij' }, st.ploeg.map(function (n, i) {
        var leeft = i < st.levens;
        var stemming = !leeft ? 'kapot' : (tussen && !extra.fout ? 'juich' : (tussen ? 'bang' : 'blij'));
        var f = Spel.decor.figuur(n, stemming, { klasse: (tussen && extra.fout && i === st.levens) ? 'fig-net-kapot' : '' });
        f.style.setProperty('--i', i);
        return f;
      }));
      podium = el('div', { class: 'ploeg-podium', style: '--n:' + st.ploeg.length }, Spel.decor.brug(st.brugType || 'balk', { passend: 'xMidYMax meet', uitsnede: '60 0 680 300' }), rij);
    }
    var scoreBlok = el('div', { class: 'tussen-blok' },
      el('p', { class: 'tussen-label', text: 'score' }),
      scoreEl,
      tussen && extra.punten ? el('p', { class: 'tussen-plus', text: '+' + Spel.punten(extra.punten) }) : null,
      tussen && extra.reeksBonus ? el('p', { class: 'tussen-reeks', text: 'Reeks ×' + extra.reeks + '  +' + Spel.punten(extra.reeksBonus) }) : null,
      tussen ? spreukEl(kies(extra.fout ? SPREUK_FOUT : SPREUK_JUIST)) : null,
      tussen && extra.leven ? extra.leven : null);
    var instrBlok = el('div', { class: 'instructie-blok' },
      el('p', { class: 'soort-label soort-' + item.soort, text: item.soort === 'flashcard' ? 'Flashcard' : 'Minigame' }),
      el('h2', { class: 'overgang-instructie' + (lang(item) ? ' instructie-lang' : ''), text: item.instructie }),
      item.geenTimer ? el('p', { class: 'overgang-tijd', text: 'Geen tijdslimiet' }) : null);
    var s = scherm('overgang', el('div', { class: 'tussen-midden' }, scoreBlok, instrBlok), podium);
    if (podium) opDek(podium, podium.querySelector('.ploeg-rij'));
    var timers = [];
    function fase2() {
      s.classList.add('fase-instructie');
      if (Spel.geluid) Spel.geluid('woesj');
      timers.push(setTimeout(function () { speel(item); }, C.overgangDuur * 1000));
    }
    if (tussen) {
      s.classList.add('fase-score');
      // score telt op naar de nieuwe waarde
      var van = extra.vorige != null ? extra.vorige : st.score, naar = st.score, t0 = performance.now(), D = 600, laatsteTel = 0;
      (function tel(nu) {
        var f = Math.min(1, ((nu || t0) - t0) / D);
        scoreEl.textContent = Spel.punten(van + (naar - van) * f);
        if (naar > van && Spel.geluid && nu - laatsteTel > 70 && f < 1) { Spel.geluid('tel'); laatsteTel = nu; }
        if (f < 1) requestAnimationFrame(tel);
      })();
      timers.push(setTimeout(fase2, (C.tussenDuur || 1.4) * 1000));
    } else fase2();
  }

  function speel(item) {
    Spel.huidig = item;   // handig bij debuggen in de console
    var vulling = el('div', { class: 'timer-vulling' });
    var veld = el('div', { class: 'veld veld-' + item.type });
    var uitlegBediening = bediening(item);
    var instrEl = el('p', { class: 'instructie' + (lang(item) ? ' instructie-lang' : ''), text: item.instructie });
    var bedEl = uitlegBediening ? el('p', { class: 'bediening', text: uitlegBediening }) : null;
    var tijdEl = item.geenTimer ? null : el('p', { class: 'tijd-label' });
    // Kleine stopknop bovenaan: spel verlaten (met waarschuwing; de tijd loopt intussen door)
    var balk = statusbalk();
    var stopKnop = el('button', { class: 'stop-knop', type: 'button', 'aria-label': 'Spel verlaten', title: 'Spel verlaten', text: '✕' });
    balk.appendChild(stopKnop);
    scherm('spel',
      item.geenTimer ? null : el('div', { class: 'timer' }, vulling),
      balk,
      instrEl,
      bedEl,
      tijdEl,
      veld);
    var laatsteSec = null;
    var limiet = 0;
    // Brede spelvormen (Tibe) krijgen een breder speelveld
    if (BREED.indexOf(item.type) >= 0) app.classList.add('interactief-breed');

    var t0 = performance.now(), gemeld = false, opruim = null, raf = null, rm = null;

    function klaar(ok, info) {
      if (gemeld) return;
      gemeld = true;
      cancelAnimationFrame(raf);
      var rest = Math.max(0, limiet - (performance.now() - t0) / 1000);
      veld.classList.add('vergrendeld');
      if (typeof opruim === 'function') { try { opruim(); } catch (e) { console.error(e); } }
      if (rm) rm.opruim();
      var wacht = (info && info.toonOplossing) ? (C.oplossingDuur || 4) : C.naAntwoordDuur;   // langer als het spel de oplossing toont
      // info.skip: de speler slaat het spel over (zonder punten, zonder levensverlies)
      setTimeout(function () { if (info && info.skip) { volgendeRonde(); return; } afhandelen(item, !!ok, rest, limiet, info || {}); }, wacht * 1000);
    }

    function afbreken() {   // spel verlaten: alles van dit spel stopzetten zonder afhandeling
      gemeld = true;
      cancelAnimationFrame(raf);
      if (typeof opruim === 'function') { try { opruim(); } catch (e) { console.error(e); } }
      if (rm) rm.opruim();
    }
    stopKnop.addEventListener('click', function () {
      if (gemeld || app.querySelector('.stop-venster')) return;
      if (Spel.geluid) Spel.geluid('pop');
      var nee = el('button', { class: 'knop knop-tweede', type: 'button', text: 'Verder spelen' });
      var ja = el('button', { class: 'knop stop-ja', type: 'button', text: 'Ja, stoppen' });
      var venster = el('div', { class: 'stop-venster', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Spel verlaten?' },
        el('div', { class: 'stop-kaart' },
          Spel.decor ? Spel.decor.figuur((st.ploeg && st.ploeg[0]) || 'kegel', 'bang', { klasse: 'stop-fig' }) : null,
          el('h2', { text: 'Spel verlaten?' }),
          el('p', { text: 'Je score van ' + Spel.punten(st.score) + ' pt gaat verloren.' }),
          el('p', { class: 'stop-let-op', text: 'Let op: de tijd loopt intussen gewoon door!' }),
          el('div', { class: 'knoppenrij' }, nee, ja)));
      nee.addEventListener('click', function () { venster.remove(); });
      ja.addEventListener('click', function () { afbreken(); startscherm(); });
      app.appendChild(venster);
      nee.focus();
    });

    function tik() {
      var verstreken = (performance.now() - t0) / 1000;
      var frac = Math.max(0, 1 - verstreken / limiet);
      vulling.style.width = (frac * 100) + '%';
      if (frac < 0.25) vulling.classList.add('bijna-op');
      var rest = Math.ceil(limiet - verstreken);
      if (rest <= 5 && rest !== laatsteSec && rest > 0) { laatsteSec = rest; if (Spel.geluid) Spel.geluid('tik'); }
      if (verstreken >= limiet) { klaar(false, { reden: 'tijd' }); return; }
      raf = requestAnimationFrame(tik);
    }

    try {
      var fn = item.type === 'custom' ? item.start : Spel.types[item.type];
      opruim = fn(item, veld, klaar, { toonZones: toonZones });
    } catch (e) {
      console.error(e);
      veld.appendChild(el('p', { class: 'foutmelding', text: 'Fout in spel "' + item.id + '": ' + e.message }));
    }
    // Tijd bepalen uit het aantal woorden dat nu op het scherm staat (instructie, uitleg, speelveld)
    var woorden = telWoorden(instrEl.innerText) + (bedEl ? telWoorden(bedEl.innerText) : 0) + telWoorden(veld.innerText);
    limiet = tijdslimiet(item, woorden);
    Spel.huidigeTijd = { woorden: woorden, limiet: limiet };
    if (tijdEl) tijdEl.textContent = Math.round(limiet) + ' s';
    // Rekenmachine (na het tellen van de woorden, zodat de toetsen geen extra tijd opleveren)
    if (!gemeld && Spel.rekenmachine && (item.rekenmachine === true || (C.rekenmachine || []).indexOf(item.id) >= 0)) {
      rm = Spel.rekenmachine(); veld.appendChild(rm.el);
    }
    t0 = performance.now();
    if (!gemeld && !item.geenTimer) raf = requestAnimationFrame(tik);
    houdPassend(app.querySelector('.scherm-spel'), veld, 0.5);
  }

  function afhandelen(item, ok, rest, limiet, info) {
    st.gespeeld++;
    var vorige = st.score;
    if (ok) {
      st.juistNa = (st.juistNa || 0) + 1;
      var reeksBonus = Math.min(Math.max(0, st.juistNa - 1) * (C.reeksBonus || 0), C.maxReeksBonus || 0);
      var punten = Math.round(C.puntPerSpel + (item.geenTimer ? C.maxBonus / 2 : C.maxBonus * rest / limiet)) + reeksBonus;
      st.score += punten;
      st.geslaagd++;
      // Reeks: na levenTerugNaReeks juiste antwoorden na elkaar een verloren leven terug
      var leven = null, nodig = C.levenTerugNaReeks || 0;
      if (nodig && st.levens < st.max) {
        st.reeks++;
        if (st.reeks >= nodig) { st.levens++; st.reeks = 0; stressMuziek(); if (Spel.geluid) Spel.geluid('leven'); leven = el('p', { class: 'leven-terug', text: nodig + ' keer juist na elkaar: je krijgt een leven terug! ♥' }); }
        else { var nog = nodig - st.reeks; leven = el('p', { class: 'reeks-info', text: 'Nog ' + nog + ' keer juist na elkaar voor een extra leven' }); }
      } else st.reeks = 0;
      if (Spel.muziek && Spel.muziek.tempo) Spel.muziek.tempo(1 + Math.min(st.juistNa, 10) * 0.03);   // muziek versnelt bij een reeks
      if (Spel.geluid && !(leven && leven.className === 'leven-terug')) Spel.geluid('juich');
      // showCorrect: ook bij een juist antwoord de oplossing en uitleg tonen (de speler tikt zelf op Verder)
      var toon = !!item.showCorrect;
      var verder = function () { volgendeRonde({ vorige: vorige, punten: punten, leven: leven, reeksBonus: reeksBonus, reeks: st.juistNa }); };
      if (!toon) { verder(); return; }
      var jsch = scherm('juist',
        statusbalk(),
        Spel.decor ? Spel.decor.figuur(kies(Spel.decor.cast), 'juich', { klasse: 'fig-groot' }) : null,
        el('h2', { class: 'juist-titel', text: 'Juist!' }),
        el('p', { class: 'juist-punten', text: '+' + Spel.punten(punten) + ' pt' }),
        leven,
        toon ? el('div', { class: 'blok' },
          el('p', { class: 'meerregelig', text: info.juist || juistTekst(item) || '' }),
          item.uitleg ? Spel.opmaak('p', 'meerregelig', item.uitleg) : null,
          info.bericht ? el('p', { class: 'meerregelig', text: info.bericht }) : null) : null,
        toon && item.feedbackAfbeelding ? el('img', { class: 'interactief-oplossing', src: item.feedbackAfbeelding, alt: '' }) : null,
        el('button', { class: 'knop', type: 'button', text: 'Verder', onclick: verder }));
      var jinh = el('div', { class: 'juist-inhoud' });
      Array.prototype.slice.call(jsch.children, 1, jsch.children.length - 1).forEach(function (c) { jinh.appendChild(c); });
      jsch.insertBefore(jinh, jsch.lastChild);
      houdPassend(jsch, jinh, 0.5);
      if (BREED.indexOf(item.type) >= 0) app.classList.add('interactief-breed');
      return;
    }
    st.levens--;
    st.reeks = 0;
    stressMuziek();
    st.juistNa = 0;
    if (Spel.muziek && Spel.muziek.tempo) Spel.muziek.tempo(1);
    st.fouten.push(item);
    plet(item, info, Math.random() < (C.engelKans || 0));
  }

  // Een leven kwijt: een stalen ligger valt op een figuurtje van de bouwploeg (cartoon), daarna de feedback
  function plet(item, info, engel) {
    if (!Spel.decor) { feedback(item, info); return; }
    var naam = st.ploeg[Math.max(0, st.levens)] || Spel.decor.ploeg[0];
    var fig = Spel.decor.figuur(naam, 'bang', { klasse: 'fig-groot' });
    var soort = kies(Spel.decor.vallers);
    var object = Spel.decor.vallend(soort);
    var s = scherm('plet',
      el('h2', { class: 'plet-titel', text: info.reden === 'tijd' ? 'Tijd op!' : 'Fout!' }),
      el('div', { class: 'plet-podium' }, el('div', { class: 'plet-schaduw' }), el('div', { class: 'plet-valler' }, object), fig,
        el('div', { class: 'plet-stof' }, el('i'), el('i'), el('i'), el('i'))),
      el('p', { class: 'plet-naam', text: 'Pas op: een ' + object.dataset.naam + '!' }));
    // eerst kijkt het figuurtje bang omhoog en groeit de schaduw, dan valt het object
    setTimeout(function () { if (Spel.geluid) Spel.geluid('plet'); s.classList.add('valt'); }, 350);
    setTimeout(function () {
      var kapot = Spel.decor.figuur(naam, 'kapot', { klasse: 'fig-groot fig-geplet' });
      fig.replaceWith(kapot); s.classList.add('geplet');
    }, 350 + 800);
    if (engel && Spel.decor.engel) { redEngel(s, naam, item, info); return; }
    setTimeout(function () { feedback(item, info, true); }, (C.pletDuur || 1.6) * 1000);
  }

  // Zeldzaam (kans C.engelKans): een reddende engel daalt uit de hemel en wekt het geplette figuurtje weer tot leven met haar harp
  function redEngel(s, naam, item, info) {
    var podium = s.querySelector('.plet-podium');
    var hemel = el('div', { class: 'engel-licht' });
    var engel = el('div', { class: 'engel-wrap' }, Spel.decor.engel());
    setTimeout(function () {
      s.classList.add('engel-komt');
      podium.appendChild(hemel); podium.appendChild(engel);
      var naamEl = s.querySelector('.plet-naam'); if (naamEl) naamEl.textContent = 'Wacht… wat hoor ik daar?';
    }, 2000);
    setTimeout(function () { if (Spel.geluid) Spel.geluid('harp'); engel.classList.add('speelt'); }, 3300);
    setTimeout(function () {
      // het leven komt terug
      st.levens = Math.min(st.max, st.levens + 1);
      stressMuziek();
      var oud = s.querySelector('.fig-geplet');
      var levend = Spel.decor.figuur(naam, 'juich', { klasse: 'fig-groot fig-herrezen' });
      if (oud) oud.replaceWith(levend);
      podium.appendChild(el('div', { class: 'engel-glitter' }, [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return el('i', { style: '--i:' + i }); })));
      s.classList.add('gered');
      var t = s.querySelector('.plet-titel'); if (t) t.textContent = 'Gered!';
      var naamEl = s.querySelector('.plet-naam'); if (naamEl) naamEl.textContent = 'Een reddende engel geeft je je leven terug!';
      if (Spel.geluid) Spel.geluid('leven');
    }, 4600);
    setTimeout(function () { engel.classList.add('vertrekt'); }, 6000);
    setTimeout(function () { feedback(item, Object.assign({}, info, { gered: true }), true); }, 7000);
  }

  function feedback(item, info, stil) {
    if (Spel.geluid && !stil) Spel.geluid('fout');
    var juist = info.juist || juistTekst(item);
    var vulling = el('div', { class: 'timer-vulling' });
    var knop = el('button', { class: 'knop', type: 'button', disabled: C.feedbackMinDuur > 0 ? 'disabled' : null, text: 'Verder' });
    var inhoud = el('div', { class: 'feedback-inhoud' });
    var fbScherm = scherm('feedback',
      statusbalk(),
      inhoud,
      el('div', { class: 'feedback-kop' },
        Spel.decor ? (info.gered ? Spel.decor.figuur(st.ploeg[Math.max(0, st.levens - 1)] || 'balk', 'blij', { klasse: 'fig-feedback' })
          : Spel.decor.figuur(st.ploeg[Math.max(0, st.levens)] || 'balk', 'kapot', { klasse: 'fig-feedback' })) : null,
        el('h2', { class: 'feedback-titel', text: info.reden === 'tijd' ? 'Tijd op!' : 'Fout!' })),
      info.gered ? el('p', { class: 'engel-melding', text: 'De engel heeft je leven gered – maar het antwoord was wel fout:' }) : null,
      juist ? el('div', { class: 'blok' }, el('h3', { text: 'Juiste antwoord' }), el('p', { class: 'meerregelig', text: juist })) : null,
      info.bericht ? el('p', { class: 'meerregelig', text: info.bericht }) : null,
      item.feedbackAfbeelding ? el('img', { class: 'interactief-oplossing', src: item.feedbackAfbeelding, alt: '' }) : null,
      (info.uitleg || item.uitleg || item.uitlegAfbeelding) ? el('div', { class: 'blok' }, el('h3', { text: 'Uitleg' }), (info.uitleg || item.uitleg) ? Spel.opmaak('p', 'meerregelig', info.uitleg || item.uitleg) : null,
        item.uitlegAfbeelding ? el('img', { class: 'uitleg-afbeelding', src: item.uitlegAfbeelding, alt: '' }) : null) : null,
      item.bron ? el('p', { class: 'bron', text: 'Bron: ' + item.bron }) : null,
      el('div', { class: 'timer' }, vulling),
      knop);
    // alle uitleg in één blok steken dat mag krimpen, zodat timer en knop altijd zichtbaar blijven
    Array.prototype.slice.call(fbScherm.children, 2, fbScherm.children.length - 2).forEach(function (c) { inhoud.appendChild(c); });
    houdPassend(fbScherm, inhoud, 0.5);
    if (BREED.indexOf(item.type) >= 0) app.classList.add('interactief-breed');
    var duur = item.feedbackAfbeelding ? Math.max(C.feedbackDuur, 25) : C.feedbackDuur;

    var t0 = performance.now(), weg = false, raf;
    function verder() {
      if (weg) return;
      weg = true;
      cancelAnimationFrame(raf);
      if (st.levens > 0) volgendeRonde({ vorige: st.score, punten: 0, fout: true }); else einde();
    }
    knop.addEventListener('click', verder);
    (function tik() {
      var v = (performance.now() - t0) / 1000;
      vulling.style.width = Math.max(0, 1 - v / duur) * 100 + '%';
      if (v >= C.feedbackMinDuur) knop.disabled = false;
      if (v >= duur) { verder(); return; }
      raf = requestAnimationFrame(tik);
    })();
  }

  function brugVoorScore(score) {
    var schaal = C.brugSchaal.slice().sort(function (a, b) { return a.vanaf - b.vanaf; });
    var gekozen = schaal[0];
    schaal.forEach(function (b) { if (score >= b.vanaf) gekozen = b; });
    return gekozen;
  }

  function einde() {
    var score = Math.round(st.score);
    var hs = leesHighscore();
    var nieuw = !testmodus && score > hs;
    if (nieuw) bewaarHighscore(score);
    var brug = brugVoorScore(score);
    if (Spel.muziek) { Spel.muziek.inSpel = false; Spel.muziek.stop(); }
    if (Spel.geluid) Spel.geluid('einde');

    // Fase 1: jouw brug (het brugtype dat bij je score hoort) stort in. Tik om over te slaan.
    var type = st.brugType || 'balk';
    var fase1 = Spel.decor ? scherm('einde-anim',
      el('h2', { class: 'einde-titel', text: 'Bezweken!' }),
      el('div', { class: 'einde-decor' }, Spel.decor.instorting(type),
        el('div', { class: 'ploeg-einde' }, (st.ploeg || []).map(function (n, i) { var f = Spel.decor.figuur(n, 'kapot'); f.style.setProperty('--i', i); return f; }))),
      el('p', { class: 'einde-brugtype', text: 'De ' + Spel.decor.brugtypes[type].toLowerCase() + ' van je bouwploeg bezwijkt' }),
      el('p', { class: 'einde-overslaan', text: 'Tik om verder te gaan' })) : null;
    var weg = false, t;
    function resultaat() {
      if (weg) return; weg = true; clearTimeout(t);
      toonResultaat(score, hs, nieuw, brug);
    }
    if (fase1) {
      opDek(fase1.querySelector('.einde-decor'), fase1.querySelector('.ploeg-einde'));
      fase1.addEventListener('click', resultaat);
      t = setTimeout(resultaat, (C.instortDuur || 4) * 1000);
    } else resultaat();
  }

  // Fase 2: score, jouw brug en wat je nog eens moet herhalen
  function toonResultaat(score, hs, nieuw, brug) {
    var telling = {}, volgorde = [];
    st.fouten.forEach(function (i) {
      if (!telling[i.onderwerp]) { telling[i.onderwerp] = { n: 0, bron: i.bron }; volgorde.push(i.onderwerp); }
      telling[i.onderwerp].n++;
    });
    var MAX = 6, extra = volgorde.length - MAX;
    var inhoud = el('div', { class: 'einde-inhoud' },
      el('p', { class: 'eindscore', text: Spel.punten(score) + ' pt' }),
      el('p', { class: 'info', text: st.geslaagd + ' van ' + st.gespeeld + ' spelletjes geslaagd' }),
      nieuw ? el('p', { class: 'highscore-nieuw', text: 'Nieuwe highscore!' })
            : (hs ? el('p', { class: 'info', text: 'Highscore: ' + Spel.punten(hs) + ' pt' }) : null),
      el('div', { class: 'blok brug-vergelijking' },
        el('h3', { text: 'Jouw brug' }),
        el('p', { class: 'brug-naam', text: brug.naam }),
        brug.foto ? el('figure', { class: 'brug-foto' },
          el('img', { src: brug.foto, alt: brug.naam }),
          brug.fotoBron ? el('figcaption', { text: brug.fotoBron }) : null) : null,
        el('p', { text: brug.tekst })),
      volgorde.length ? el('div', { class: 'blok herhalen' },
        el('h3', { text: 'Nog eens herhalen' }),
        el('ul', null, volgorde.slice(0, MAX).map(function (o) {
          var t = telling[o];
          return el('li', null, el('strong', { text: o + (t.n > 1 ? ' (' + t.n + '×)' : '') }), t.bron ? el('span', { class: 'bron', text: ' – ' + t.bron }) : null);
        }), extra > 0 ? el('li', { class: 'nog-meer', text: 'en nog ' + extra + ' andere onderwerpen' }) : null)) : null);
    var sch = scherm('einde',
      inhoud,
      el('div', { class: 'knoppenrij' },
        el('button', { class: 'knop knop-groot', type: 'button', onclick: nieuwSpel, text: 'Opnieuw' }),
        el('button', { class: 'knop knop-tweede', type: 'button', onclick: startscherm, text: 'Menu' })));
    houdPassend(sch, inhoud, 0.5);
  }

  // Nog maar één leven over: het muziekje wordt een gejaagde, gespannen variant
  function stressMuziek() { if (Spel.muziek && Spel.muziek.stress) Spel.muziek.stress(st.levens === 1); }

  /* ---------- Figuurtjes op het dek van een getekende brug zetten ---------- */
  function opDek(houder, rij) {
    function zet() {
      var m = houder.querySelector('.b-dekmarker');
      if (!m || !houder.isConnected) return;
      var r = m.getBoundingClientRect(), h = houder.getBoundingClientRect();
      rij.style.bottom = Math.round(h.bottom - r.top - 2) + 'px';
    }
    requestAnimationFrame(zet);
    window.addEventListener('resize', zet);
  }

  /* ---------- Aantal levens (keuze op het startscherm, lokaal bewaard) ---------- */
  var LEVENS_SLEUTEL = 'bruggenbouw-levens';
  function leesLevens() {
    var n = C.levens;
    try { var v = parseInt(localStorage.getItem(LEVENS_SLEUTEL), 10); if (v >= 1 && v <= 6) n = v; } catch (e) { /* geen opslag */ }
    return n;
  }
  function bewaarLevens(n) { try { localStorage.setItem(LEVENS_SLEUTEL, String(n)); } catch (e) { /* geen opslag */ } }

  /* ---------- Alles op één scherm: te hoge inhoud wordt kleiner gezoomd i.p.v. te scrollen ---------- */
  // sch = scrollend scherm, doel = element dat mag krimpen (tot min). Zoekt de grootste zoom zonder scrollbalk.
  function pasIn(sch, doel, min) {
    if (!sch || !doel || !doel.isConnected) return;
    var nu = parseFloat(doel.style.zoom) || 1;
    if (sch.scrollHeight <= sch.clientHeight + 1) return;
    var lo = min || 0.5, hi = nu, best = lo;
    for (var i = 0; i < 8; i++) {
      var m = (lo + hi) / 2; doel.style.zoom = m;
      if (sch.scrollHeight <= sch.clientHeight + 1) { best = m; lo = m; } else hi = m;
    }
    doel.style.zoom = best;
    doel.style.setProperty('--veld-zoom', best);
    doel.classList.add('geschaald');
  }
  // Blijft passend maken zolang het scherm open is (afbeeldingen die laden, inhoud die bijkomt, venster dat wijzigt)
  function houdPassend(sch, doel, min) {
    function f() { pasIn(sch, doel, min); }
    requestAnimationFrame(f);
    doel.addEventListener('load', f, true);
    var iv = setInterval(function () { if (!doel.isConnected) { clearInterval(iv); window.removeEventListener('resize', rs); return; } f(); }, 500);
    function rs() { doel.style.zoom = ''; f(); }
    window.addEventListener('resize', rs);
  }

  /* ---------- Highscore (lokaal per toestel) ---------- */

  var HS_SLEUTEL = 'bruggenbouw-spel-highscore-v2';   // v2: nieuwe puntentelling (100 pt per spel)
  function leesHighscore() {
    try { return parseFloat(localStorage.getItem(HS_SLEUTEL)) || 0; } catch (e) { return 0; }
  }
  function bewaarHighscore(s) {
    try { localStorage.setItem(HS_SLEUTEL, String(s)); } catch (e) { /* opslag niet beschikbaar */ }
  }

  /* ---------- Opstarten ---------- */

  Spel.start = function () {
    app = document.getElementById('app');
    var p = new URLSearchParams(location.search);
    toonZones = p.has('zones');
    var pool = Spel.items;
    var omschr = [];
    if (p.get('auteur')) {
      var a = p.get('auteur').toLowerCase();
      pool = pool.filter(function (i) { return String(i.auteur).toLowerCase() === a; });
      omschr.push('auteur ' + p.get('auteur'));
    }
    if (p.get('id')) {
      pool = pool.filter(function (i) { return i.id === p.get('id'); });
      omschr.push('id ' + p.get('id'));
    }
    testmodus = omschr.length > 0;
    testOmschrijving = omschr.join(', ');
    st.alle = pool;
    st.pool = pool;
    startscherm();
  };

  document.addEventListener('DOMContentLoaded', Spel.start);
})();
