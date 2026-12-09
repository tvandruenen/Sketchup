import {
  ChecklistItem,
  LevelDefinition,
  SketchUpToolInfo,
  StudentProgress,
  TeacherSettings,
} from '../types/game';

export const SKETCHUP_TOOLS: SketchUpToolInfo[] = [
  {
    id: 'select',
    englishName: 'Select',
    dutchSummary: 'Lijnen of vlakken aanwijzen en selecteren voordat je iets aanpast.',
    shortAction: 'Iets aanklikken of kiezen',
    shortcut: 'Spatiebalk',
    category: 'bewerken',
  },
  {
    id: 'eraser',
    englishName: 'Eraser',
    dutchSummary: 'Losse lijnen of hulplijnen weggummen. Klik op een lijn om hem te verwijderen.',
    shortAction: 'Lijnen of hulplijnen weggummen',
    shortcut: 'E',
    category: 'bewerken',
  },
  {
    id: 'line',
    englishName: 'Line',
    dutchSummary: 'Rechte lijnen tekenen van punt naar punt, bijvoorbeeld voor een driehoek.',
    shortAction: 'Rechte lijn tekenen',
    shortcut: 'L',
    category: 'tekenen',
  },
  {
    id: 'rectangle',
    englishName: 'Rectangle',
    dutchSummary: 'Snel een vierkant of rechthoek tekenen door twee tegenoverliggende hoeken te kiezen.',
    shortAction: 'Vierkant of rechthoek tekenen',
    shortcut: 'R',
    category: 'tekenen',
  },
  {
    id: 'circle',
    englishName: 'Circle',
    dutchSummary: 'Een cirkel tekenen vanuit het middelpunt. Let op: je typt de straal in.',
    shortAction: 'Ronde cirkel tekenen',
    shortcut: 'C',
    category: 'tekenen',
  },
  {
    id: 'push_pull',
    englishName: 'Push/Pull',
    dutchSummary: 'Een vlak omhoog trekken of naar binnen duwen zodat het een 3D-vorm wordt.',
    shortAction: 'Vlak omhoog trekken of indrukken',
    shortcut: 'P',
    category: 'bewerken',
  },
  {
    id: 'tape_measure',
    englishName: 'Tape Measure',
    dutchSummary: 'Afstanden opmeten en stippellijnen (hulplijnen) uitzetten vanaf een rand.',
    shortAction: 'Meten en hulplijnen maken',
    shortcut: 'T',
    category: 'tekenen',
  },
  {
    id: 'orbit',
    englishName: 'Orbit',
    dutchSummary: 'Rondom je tekening draaien zodat je alle kanten kunt bekijken.',
    shortAction: 'Rondom het model draaien',
    shortcut: 'O (of middelste muisknop)',
    category: 'bekijken',
  },
  {
    id: 'pan',
    englishName: 'Pan',
    dutchSummary: 'Het beeld naar links, rechts, boven of beneden schuiven zonder te draaien.',
    shortAction: 'Beeld opzij schuiven',
    shortcut: 'H (of Shift + middelste muisknop)',
    category: 'bekijken',
  },
  {
    id: 'zoom',
    englishName: 'Zoom',
    dutchSummary: 'Dichterbij halen of verder uitzoomen op je tekening.',
    shortAction: 'In- en uitzoomen',
    shortcut: 'Z (of scrollwiel)',
    category: 'bekijken',
  },
];

export const LEVELS: LevelDefinition[] = [
  {
    id: 1,
    title: 'SketchUp opstarten',
    subtitle: 'De goede start en werken in millimeters',
    shortIntro:
      'Als je SketchUp opent op Windows kies je eerst een template (een startsjabloon). Daarmee bepaal je of je in meters, inches of millimeters tekent. Voor kleine werkstukken zoals een dobbelsteen kies je altijd millimeters.',
    learningGoals: [
      'SketchUp Desktop openen op Windows.',
      'De template Architectural Millimeters kiezen.',
      'Herkennen dat je tekening in millimeters (mm) werkt.',
    ],
    glossary: [
      {
        term: 'Template',
        explanation: 'Een leeg startbestand met vaste instellingen, zoals de juiste maateenheid.',
      },
      {
        term: 'Millimeter (mm)',
        explanation: 'Kleine lengtemaat: 10 mm is 1 centimeter. Een dobbelsteen is ongeveer 30 mm (3 cm).',
      },
    ],
    practicalTitle: 'Doe dit nu in SketchUp Desktop',
    practicalSteps: [
      'Open SketchUp 2026 op je Windows-laptop of pc.',
      'Zoek in het startscherm naar de template "Architectural Millimeters".',
      'Klik erop om een nieuwe lege tekening te openen. (Zie je het startscherm niet? Klik linksboven op File -> New from Template...)',
    ],
    practicalCheckNote:
      'Deze app kan niet in jouw SketchUp kijken. Vink dit pas aan als je de template echt hebt gekozen en laat je docent zo nodig meekijken.',
    learnedSummary: [
      'Je weet wat een template is.',
      'Je kiest Architectural Millimeters zodat maten meteen in mm staan.',
      'Je bent klaar om je gereedschappen goed zichtbaar te zetten.',
    ],
    nextStepHint: 'In Level 2 zet je de belangrijkste werkbalken aan.',
    badge: {
      id: 'badge-start',
      title: 'Goede Start',
      description: 'De juiste millimeter-template gekozen',
      levelId: 1,
    },
    maxAutoPoints: 20,
  },
  {
    id: 2,
    title: 'Werkbalken aanzetten',
    subtitle: 'Large Tool Set en Views zichtbaar maken',
    shortIntro:
      'Standaard zie je in SketchUp maar een paar knoppen bovenin. Voor dit project zetten we de werkbalk Large Tool Set aan, en als die in jouw versie beschikbaar is ook Views. Dan heb je alle tekengereedschappen en aanzichten bij de hand.',
    learningGoals: [
      'Het menu View en daarna Toolbars openen.',
      'Large Tool Set aanzetten voor alle belangrijke knoppen.',
      'Views aanzetten als die werkbalk in jouw SketchUp-versie beschikbaar is.',
    ],
    glossary: [
      {
        term: 'Toolbar (werkbalk)',
        explanation: 'Een balk met knoppen op je scherm waarmee je gereedschappen kiest.',
      },
      {
        term: 'Large Tool Set',
        explanation: 'De uitgebreide werkbalk links op het scherm met bijna alle basisgereedschappen.',
      },
    ],
    practicalTitle: 'Doe dit nu in SketchUp Desktop',
    practicalSteps: [
      'Klik bovenaan in de menubalk op "View" en kies "Toolbars...".',
      'Zet een vinkje voor "Large Tool Set".',
      'Kijk of "Views" in de lijst staat en vink die ook aan. (Staat Views er niet of werk je in een nieuwere indeling? Soms zitten de aanzichten al onder het tabblad Camera -> Standard Views of in een zijpaneel.)',
      'Klik op Close. Sleep de werkbalk als dat nodig is naar de zijkant van je scherm.',
    ],
    practicalCheckNote:
      'Menu’s kunnen per SketchUp-versie of update iets verschillen. Vink deze stap zelf af als jouw werkbalken zichtbaar zijn.',
    learnedSummary: [
      'Je vindt werkbalken via View -> Toolbars.',
      'Met Large Tool Set heb je alle belangrijke knoppen bij elkaar.',
      'Je weet dat menu’s en knoppen per versie iets anders kunnen heten of staan.',
    ],
    nextStepHint: 'In Level 3 leer je wat elk gereedschap doet.',
    badge: {
      id: 'badge-toolbars',
      title: 'Werkplaats Klaar',
      description: 'De werkbalken slim ingesteld',
      levelId: 2,
    },
    maxAutoPoints: 20,
  },
  {
    id: 3,
    title: 'Gereedschap verkennen',
    subtitle: '10 onmisbare knoppen in SketchUp',
    shortIntro:
      'In SketchUp staan Engelse namen bij alle gereedschappen. In dit level leer je de 10 belangrijkste gereedschappen herkennen: wat ze doen én hoe ze er ongeveer uitzien.',
    learningGoals: [
      'De 10 basisgereedschappen (Select t/m Zoom) herkennen aan hun Engelse naam.',
      'Weten welk gereedschap je gebruikt om te tekenen, te bewerken of rond te kijken.',
    ],
    glossary: [
      {
        term: 'Sneltoets (Shortcut)',
        explanation: 'Een letter op je toetsenbord waarmee je een gereedschap kiest zonder te klikken, zoals L voor Line.',
      },
    ],
    practicalTitle: 'Doe dit nu in SketchUp Desktop',
    practicalSteps: [
      'Ga met je muis over de knoppen in de Large Tool Set zonder te klikken.',
      'Wacht 1 seconde: er verschijnt een klein tekstvakje met de Engelse naam van het gereedschap.',
      'Zoek in elk geval Line, Rectangle, Circle, Push/Pull, Tape Measure en Orbit op.',
    ],
    practicalCheckNote:
      'Zelf afgevinkt: controleer zelf in SketchUp of je de knoppen kunt terugvinden op jouw scherm.',
    learnedSummary: [
      'Je kent de Engelse namen van alle 10 basisgereedschappen.',
      'Je weet het verschil tussen tekengereedschap, bewerkgereedschap en kijk-gereedschap.',
    ],
    nextStepHint: 'In Level 4 ga je echte vlakke figuren op maat tekenen.',
    badge: {
      id: 'badge-tools',
      title: 'Gereedschapskenner',
      description: 'Alle 10 basisgereedschappen gekoppeld',
      levelId: 3,
    },
    maxAutoPoints: 30,
  },
  {
    id: 4,
    title: 'Vlakke figuren tekenen',
    subtitle: 'Vierkant, rechthoek, driehoek, cirkel en maten invoeren',
    shortIntro:
      'Elke 3D-tekening begint met een platte vorm (2D): een vierkant, rechthoek, driehoek of cirkel. Als je lijnen helemaal aansluiten, vult SketchUp de vorm automatisch met een grijs of blauwgrijs vlak. Alleen een gesloten vlak kun je later omhoog trekken!',
    learningGoals: [
      'Een vierkant, rechthoek, driehoek en cirkel tekenen met het juiste gereedschap.',
      'Exacte maten intypen in het vak rechtsonder (Measurements).',
      'Begrijpen dat een figuur een gesloten vlak moet zijn voordat Push/Pull werkt.',
    ],
    glossary: [
      {
        term: 'Gesloten vlak (Face)',
        explanation: 'Een plat oppervlak dat rondom helemaal dicht is. Zit er een klein gaatje in de rand, dan ontstaat er geen vlak.',
      },
      {
        term: 'Measurements (Maatvak)',
        explanation: 'Het vak rechtsonder in SketchUp. Klik daar NIET in: begin met tekenen, typ de maat en druk op Enter.',
      },
    ],
    practicalTitle: 'Doe dit nu in SketchUp Desktop',
    practicalSteps: [
      'Kies Rectangle (R). Klik één keer op het startpunt (Origin), beweeg je muis schuin weg en klik NIET voor het tweede punt.',
      'Typ meteen "30;30" (of "30,30" als een puntkomma niet werkt) en druk op Enter. Nu heb je een vierkant van 30 × 30 mm.',
      'Teken ernaast een rechthoek van 40 × 20 mm op dezelfde manier (typ "40;20" en Enter).',
      'Probeer ook met Line (L) drie lijnen aan elkaar te tekenen totdat het een gesloten driehoek met een vlak wordt.',
    ],
    practicalCheckNote:
      'Zelf afgevinkt: controleer in SketchUp of jouw vormen echt een gevuld vlak hebben en laat je docent bij twijfel meekijken.',
    learnedSummary: [
      'Je gebruikt Rectangle voor vierkanten en rechthoeken, Line voor driehoeken en Circle voor cirkels.',
      'Je typt maten in zonder in het maatvak te klikken, en sluit af met Enter.',
      'Zonder gesloten vlak kun je geen 3D-vorm maken.',
    ],
    nextStepHint: 'In Level 5 trek je vlakken omhoog tot kubus, balk en cilinder.',
    badge: {
      id: 'badge-2d',
      title: 'Maatwerk Tekenaar',
      description: 'Vlakke figuren en maten onder de knie',
      levelId: 4,
    },
    maxAutoPoints: 30,
  },
  {
    id: 5,
    title: 'Ruimtelijke figuren',
    subtitle: 'Kubus, balk en cilinder maken met Push/Pull',
    shortIntro:
      'Met Push/Pull (P) maak je van een plat 2D-vlak een echt 3D-object. Klik op het vlak, beweeg de muis omhoog, typ de hoogte en druk op Enter. Let goed op bij een cirkel: SketchUp vraagt om de straal, niet de diameter!',
    learningGoals: [
      'Met Push/Pull een kubus, balk en cilinder op maat maken.',
      'Het verschil tussen diameter (hele breedte) en straal (helft) toepassen.',
      'Bedenken welk vlak en welk gereedschap je per 3D-vorm nodig hebt.',
    ],
    glossary: [
      {
        term: 'Diameter',
        explanation: 'De hele breedte van een cirkel, dwars door het midden.',
      },
      {
        term: 'Straal (Radius)',
        explanation: 'De afstand van het midden van de cirkel naar de rand. De straal is altijd de helft van de diameter.',
      },
    ],
    practicalTitle: 'Doe dit nu in SketchUp Desktop',
    practicalSteps: [
      'Pak Push/Pull (P), klik op je vierkant van 30 × 30 mm, beweeg omhoog, typ "30" en druk op Enter. Je hebt nu een kubus van 30 × 30 × 30 mm.',
      'Trek je rechthoek van 40 × 20 mm met Push/Pull "15" mm omhoog voor een balk van 40 × 20 × 15 mm.',
      'Teken met Circle (C) een cirkel voor een cilinder met diameter 20 mm: typ voor de straal dus "10" en druk op Enter!',
      'Trek de cirkel met Push/Pull "30" mm omhoog tot een cilinder.',
    ],
    practicalCheckNote:
      'Zelf afgevinkt: meet eventueel na met Tape Measure of vraag je docent om te controleren.',
    learnedSummary: [
      'Push/Pull maakt van elk gesloten vlak een 3D-lichaam.',
      'Kubus = vierkant + Push/Pull, Balk = rechthoek + Push/Pull, Cilinder = cirkel + Push/Pull.',
      'Bij Circle typ je de straal (halve diameter) in.',
    ],
    nextStepHint: 'In Level 6 leer je handig om je model heen kijken en hulplijnen uitzetten.',
    badge: {
      id: 'badge-3d',
      title: '3D Bouwer',
      description: 'Kubus, balk en cilinder op maat gemaakt',
      levelId: 5,
    },
    maxAutoPoints: 30,
  },
  {
    id: 6,
    title: 'Bekijken en meten',
    subtitle: 'Orbit, Pan, Zoom, aanzichten en Tape Measure',
    shortIntro:
      'Als je 3D tekent moet je goed rondom je werkstuk kunnen kijken én nauwkeurig kunnen meten. Met Orbit, Pan en Zoom beweeg je de camera. Met Tape Measure meet je afstanden en maak je stippellijnen (hulplijnen) om precies te tekenen.',
    learningGoals: [
      'Ronddraaien (Orbit), schuiven (Pan) en in-/uitzoomen (Zoom).',
      'Een model bekijken vanuit bovenaanzicht (Top), vooraanzicht (Front) en zijaanzicht (Right/Left).',
      'Met Tape Measure afstanden controleren en een hulplijn maken vanaf een rand.',
    ],
    glossary: [
      {
        term: 'Hulplijn (Guide line)',
        explanation: 'Een tijdelijke stippellijn die je helpt om precies op de juiste plek te tekenen.',
      },
      {
        term: 'Aanzicht (View)',
        explanation: 'De kant van waaruit je kijkt: recht van boven (Top), van voren (Front) of van opzij.',
      },
    ],
    practicalTitle: 'Doe dit nu in SketchUp Desktop',
    practicalSteps: [
      'Draai om je kubus heen met Orbit (houd je middelste muisknop / scrollwiel ingedrukt en beweeg de muis).',
      'Verschuif het beeld met Pan (houd Shift + middelste muisknop ingedrukt) en zoom in/uit met het scrollwiel.',
      'Bekijk je vorm vanaf boven (Top), voor (Front) en opzij (Right/Left) via de werkbalk Views of via Camera -> Standard Views (afhankelijk van je SketchUp-versie).',
      'Kies Tape Measure (T): klik op een rand van je kubus (niet op een hoekpunt!), sleep over het vlak naar binnen, typ "7,5" of "7.5" (afhankelijk van je computer) en druk op Enter. Je ziet nu een gestippelde hulplijn.',
    ],
    practicalCheckNote:
      'Zelf afgevinkt: bekijk je model in SketchUp vanuit minstens drie verschillende kanten en probeer een hulplijn uit.',
    learnedSummary: [
      'Orbit draait, Pan schuift en Zoom haalt dichterbij of verder weg.',
      'Aanzichten helpen om recht op een vlak te kijken; de plek van die knoppen kan per versie verschillen.',
      'Tape Measure vanaf een rand (niet vanaf een hoek) trekt een rechte hulplijn.',
    ],
    nextStepHint: 'Nu ben je klaar voor de eindopdracht in Level 7: je eigen dobbelsteen!',
    badge: {
      id: 'badge-view',
      title: 'Scherp Oog',
      description: 'Aanzichten, Orbit en Tape Measure geoefend',
      levelId: 6,
    },
    maxAutoPoints: 20,
  },
  {
    id: 7,
    title: 'Bouw je eigen dobbelsteen',
    subtitle: 'De eindopdracht in 9 duidelijke stappen',
    shortIntro:
      'Tijd voor het echte werk! In dit level bouw je stap voor stap een echte dobbelsteen in SketchUp. Gebruik de hulplijnen zodat alle stippen (ogen) strak en netjes in het midden van elk vlak komen te liggen.',
    learningGoals: [
      'Een kubus op maat maken en alle 6 zijden nauwkeurig indelen met hulplijnen.',
      'Stippen (cirkels) op de juiste straal tekenen en naar binnen drukken met Push/Pull.',
      'Controleren of tegenoverliggende zijden samen 7 zijn (1↔6, 2↔5, 3↔4).',
    ],
    glossary: [
      {
        term: 'Undo (Ongedaan maken)',
        explanation: 'Foutje gemaakt? Druk meteen op Ctrl + Z (of klik Edit -> Undo) om één stap terug te gaan.',
      },
      {
        term: 'Hulplijnen opruimen',
        explanation: 'Hulplijnen horen niet bij het uiteindelijke model. Je kunt ze later weggummen met Eraser of in één keer via Edit -> Delete Guides.',
      },
    ],
    practicalTitle: 'Volg de 9 stappen hiernaast in SketchUp',
    practicalSteps: [
      'Werk rustig stap 1 tot en met 9 af in SketchUp.',
      'Vink elke stap pas af als hij echt gelukt is op jouw scherm.',
      'Gebruik bij twijfel de knop "Toon hint" onder de stap.',
    ],
    practicalCheckNote:
      'Let op: alle 9 stappen zijn zelf afgevinkt. Controleer je eindresultaat zelf en laat het ook zien aan je docent.',
    learnedSummary: [
      'Je hebt een nauwkeurig 3D-product ontworpen met een hulplijnen-raster.',
      'Je kunt cirkels op de juiste straal tekenen en met Push/Pull verdiepen.',
      'Je weet hoe je fouten herstelt met Undo (Ctrl + Z) en hulplijnen weer opruimt.',
    ],
    nextStepHint: 'In Level 8 sla je jouw dobbelsteen netjes op en leer je hem weer terug te vinden.',
    badge: {
      id: 'badge-dice',
      title: 'Dobbelsteen Ontwerper',
      description: 'Alle stappen van de dobbelsteen doorlopen',
      levelId: 7,
    },
    maxAutoPoints: 20,
  },
  {
    id: 8,
    title: 'Opslaan en afronden',
    subtitle: 'Je werk veilig bewaren en weer openen',
    shortIntro:
      'Je tekening is alleen veilig als je hem goed opslaat. In SketchUp eindigt een bestand altijd op .skp. Kies een duidelijke naam en onthoud goed in welke map je hem bewaart!',
    learningGoals: [
      'Het project opslaan via File -> Save As... of Save.',
      'Een duidelijke bestandsnaam geven, zoals Dobbelsteen_voornaam.skp.',
      'Het bestand terugvinden op de computer en weer openen in SketchUp.',
    ],
    glossary: [
      {
        term: '.skp-bestand',
        explanation: 'Het vaste bestandstype van SketchUp. Zet zelf geen vreemde tekens in de naam.',
      },
      {
        term: 'Save As...',
        explanation: 'Opslaan als: hiermee kies je zelf een naam en een map voor je bestand.',
      },
    ],
    practicalTitle: 'Doe dit nu in SketchUp Desktop',
    practicalSteps: [
      'Klik in SketchUp linksboven op "File" en kies "Save As..." (of "Save").',
      'Kies een map die je makkelijk terugvindt, bijvoorbeeld "Documenten" of de map voor Techniek.',
      'Geef het bestand een duidelijke naam, bijvoorbeeld "Dobbelsteen_voornaam" (SketchUp zet .skp er meestal zelf achter).',
      'Klik op Opslaan (Save). Sluit de tekening of open via File -> Open... nog een keer om te testen of je hem terug kunt vinden.',
    ],
    practicalCheckNote:
      'Zelf afgevinkt: controleer zelf (of samen met je docent) of je het opgeslagen .skp-bestand echt terug kunt vinden in de map.',
    learnedSummary: [
      'Je weet hoe je via File -> Save As... een bestand opslaat.',
      'Je geeft je werk een duidelijke naam (Dobbelsteen_voornaam.skp) en onthoudt de map.',
      'Je kunt je tekening later weer openen via File -> Open...',
    ],
    nextStepHint: 'Ga door naar de Eindcontrole om te kijken of je helemaal klaar bent!',
    badge: {
      id: 'badge-save',
      title: 'Veilig Bewaard',
      description: 'Opslaan en terugvinden helemaal begrepen',
      levelId: 8,
    },
    maxAutoPoints: 20,
  },
];

export const DEFAULT_CHECKLIST: ChecklistItem[] = [
  { id: 'c1', label: 'Ik heb de juiste template gekozen (Architectural Millimeters).' },
  { id: 'c2', label: 'Ik heb de werkbalken ingesteld (Large Tool Set en eventueel Views).' },
  { id: 'c3', label: 'Ik kan enkele vlakke figuren tekenen (vierkant, rechthoek, driehoek, cirkel).' },
  { id: 'c4', label: 'Ik kan met Push/Pull een ruimtelijke figuur maken.' },
  {
    id: 'c5',
    label: 'Mijn dobbelsteen is 30 × 30 × 30 mm, of heeft de maten die de docent heeft opgegeven.',
    isDiceSizeItem: true,
  },
  { id: 'c6', label: 'Ik heb hulplijnen gebruikt met Tape Measure.' },
  { id: 'c7', label: 'Mijn tegenoverliggende zijden vormen samen 7 (1↔6, 2↔5, 3↔4).' },
  { id: 'c8', label: 'Ik heb mijn bestand opgeslagen (.skp) en weet in welke map het staat.' },
];

export const DEFAULT_TEACHER_SETTINGS: TeacherSettings = {
  dice: {
    sizeMm: 30,
    dotDiameterMm: 4,
    dotDepthMm: 1,
  },
  enabledLevels: {
    1: true,
    2: true,
    3: true,
    4: true,
    5: true,
    6: true,
    7: true,
    8: true,
  },
  customIntros: {},
  customPracticalNotes: {},
};

export function createInitialProgress(): StudentProgress {
  const levels: StudentProgress['levels'] = {};
  for (const lvl of LEVELS) {
    levels[lvl.id] = {
      autoCompletedTasks: [],
      earnedPoints: 0,
      practicalSelfChecked: false,
      diceStepsChecked: [],
    };
  }
  return {
    levels,
    finalChecklist: {},
    lastVisitedLevelId: 1,
    miniGames: {
      blocksSolved: [],
      sprintBestScore: 0,
      sprintBestStreak: 0,
      soundEnabled: true,
    },
  };
}
