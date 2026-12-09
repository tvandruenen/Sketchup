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
    dutchSummary: 'Lijnen of vlakken aanwijzen.',
    shortAction: 'Aanwijzen en kiezen',
    shortcut: 'Spatie',
    category: 'bewerken',
  },
  {
    id: 'eraser',
    englishName: 'Eraser',
    dutchSummary: 'Losse lijnen of hulplijnen weggummen.',
    shortAction: 'Lijnen weggummen',
    shortcut: 'E',
    category: 'bewerken',
  },
  {
    id: 'line',
    englishName: 'Line',
    dutchSummary: 'Rechte lijnen tekenen, bijvoorbeeld voor een driehoek.',
    shortAction: 'Rechte lijn tekenen',
    shortcut: 'L',
    category: 'tekenen',
  },
  {
    id: 'rectangle',
    englishName: 'Rectangle',
    dutchSummary: 'Snel een vierkant of rechthoek tekenen.',
    shortAction: 'Vierkant of rechthoek',
    shortcut: 'R',
    category: 'tekenen',
  },
  {
    id: 'circle',
    englishName: 'Circle',
    dutchSummary: 'Een cirkel tekenen vanuit het midden (typ de straal in).',
    shortAction: 'Cirkel tekenen',
    shortcut: 'C',
    category: 'tekenen',
  },
  {
    id: 'push_pull',
    englishName: 'Push/Pull',
    dutchSummary: 'Een vlak omhoog trekken of naar binnen duwen (3D).',
    shortAction: 'Vlak 3D maken',
    shortcut: 'P',
    category: 'bewerken',
  },
  {
    id: 'tape_measure',
    englishName: 'Tape Measure',
    dutchSummary: 'Meten en gestippelde hulplijnen trekken vanaf een rand.',
    shortAction: 'Meten en hulplijnen',
    shortcut: 'T',
    category: 'tekenen',
  },
  {
    id: 'orbit',
    englishName: 'Orbit',
    dutchSummary: 'Rondom je 3D-tekening draaien.',
    shortAction: 'Rondom draaien',
    shortcut: 'O / scrollwiel',
    category: 'bekijken',
  },
  {
    id: 'pan',
    englishName: 'Pan',
    dutchSummary: 'Het beeld opzij schuiven zonder te draaien.',
    shortAction: 'Beeld verschuiven',
    shortcut: 'H / Shift+wiel',
    category: 'bekijken',
  },
  {
    id: 'zoom',
    englishName: 'Zoom',
    dutchSummary: 'Dichterbij halen of verder uitzoomen.',
    shortAction: 'In- en uitzoomen',
    shortcut: 'Z / scrollen',
    category: 'bekijken',
  },
];

export const LEVELS: LevelDefinition[] = [
  {
    id: 1,
    title: 'SketchUp opstarten',
    subtitle: 'Template Architectural Millimeters',
    shortIntro:
      'Als je SketchUp opent kies je eerst een template (startbestand). Kies Architectural Millimeters, want dan teken je meteen in millimeters (mm).',
    learningGoals: [
      'SketchUp openen op Windows.',
      'Architectural Millimeters kiezen.',
      'Zien dat je tekening in mm werkt.',
    ],
    glossary: [
      { term: 'Template', explanation: 'Een startbestand met de juiste maateenheid.' },
      { term: 'Millimeter (mm)', explanation: '10 mm is 1 cm. Een dobbelsteen is 30 mm.' },
    ],
    practicalTitle: 'Doe dit nu in SketchUp',
    practicalSteps: [
      'Open SketchUp 2026 op je laptop.',
      'Kies de template "Architectural Millimeters".',
      '(Geen startscherm? Klik op File → New from Template...)',
    ],
    practicalCheckNote:
      'Zelf afvinken: deze website kan niet in jouw SketchUp kijken. Laat je docent zo nodig meekijken.',
    learnedSummary: [
      'Je start altijd met Architectural Millimeters.',
      'Rechtsonder zie je aan "mm" dat de maat klopt.',
    ],
    nextStepHint: 'Hierna zet je de werkbalken aan.',
    badge: {
      id: 'badge-start',
      title: 'Goede Start',
      description: 'Millimeter-template gekozen',
      levelId: 1,
    },
    maxAutoPoints: 20,
  },
  {
    id: 2,
    title: 'Werkbalken aanzetten',
    subtitle: 'Large Tool Set en Views',
    shortIntro:
      'Zet de werkbalk Large Tool Set aan zodat alle tekenknoppen links staan. Zet ook Views aan als die in jouw versie beschikbaar is.',
    learningGoals: [
      'Naar View → Toolbars gaan.',
      'Large Tool Set en Views aanzetten.',
    ],
    glossary: [
      { term: 'Toolbar', explanation: 'Een balk met knoppen op je scherm.' },
    ],
    practicalTitle: 'Doe dit nu in SketchUp',
    practicalSteps: [
      'Klik bovenin op View → Toolbars...',
      'Vink "Large Tool Set" aan.',
      'Vink ook "Views" aan (als die er staat; soms zitten aanzichten onder Camera → Standard Views).',
      'Klik op Close.',
    ],
    practicalCheckNote:
      'Menu’s kunnen per SketchUp-versie iets verschillen. Vink af als de knoppen zichtbaar zijn.',
    learnedSummary: [
      'Werkbalken vind je onder View → Toolbars.',
      'Met Large Tool Set heb je alle knoppen bij de hand.',
    ],
    nextStepHint: 'Hierna leer je wat de 10 belangrijkste knoppen doen.',
    badge: {
      id: 'badge-toolbars',
      title: 'Werkplaats Klaar',
      description: 'Werkbalken ingesteld',
      levelId: 2,
    },
    maxAutoPoints: 20,
  },
  {
    id: 3,
    title: 'Gereedschap verkennen',
    subtitle: 'De 10 basisgereedschappen',
    shortIntro:
      'In SketchUp hebben de knoppen Engelse namen. Koppel in de oefening de naam aan wat je ermee doet.',
    learningGoals: [
      'Alle 10 basisgereedschappen herkennen (Select t/m Zoom).',
    ],
    glossary: [
      { term: 'Sneltoets', explanation: 'Een letter op je toetsenbord voor een knop, zoals L voor Line.' },
    ],
    practicalTitle: 'Doe dit nu in SketchUp',
    practicalSteps: [
      'Houd je muis even stil op een knop in Large Tool Set: de Engelse naam verschijnt.',
      'Zoek Line, Rectangle, Circle, Push/Pull, Tape Measure en Orbit op.',
    ],
    practicalCheckNote: 'Zelf afvinken als je de knoppen hebt gevonden in SketchUp.',
    learnedSummary: [
      'Je herkent de Engelse namen van de 10 basisgereedschappen.',
    ],
    nextStepHint: 'Hierna ga je platte figuren op maat tekenen.',
    badge: {
      id: 'badge-tools',
      title: 'Gereedschapskenner',
      description: 'Alle 10 knoppen gekoppeld',
      levelId: 3,
    },
    maxAutoPoints: 30,
  },
  {
    id: 4,
    title: 'Vlakke figuren tekenen',
    subtitle: 'Vierkant, rechthoek, driehoek, cirkel',
    shortIntro:
      'Elke 3D-vorm begint plat: een vierkant, rechthoek, driehoek of cirkel. Sluit een vorm helemaal, anders ontstaat er geen vlak en werkt Push/Pull niet!',
    learningGoals: [
      'Figuren tekenen en maten typen (bijv. 30;30 en 40;20).',
      'Weten dat een vlak gesloten moet zijn.',
    ],
    glossary: [
      { term: 'Gesloten vlak', explanation: 'Een vorm zonder kieren, gevuld met kleur.' },
      { term: 'Measurements', explanation: 'Maatvak rechtsonder: niet klikken, gewoon typen + Enter.' },
    ],
    practicalTitle: 'Doe dit nu in SketchUp',
    practicalSteps: [
      'Kies Rectangle (R), klik 1 keer, beweeg weg, typ "30;30" (of "30,30") + Enter voor een vierkant.',
      'Teken ernaast een rechthoek van 40 × 20 mm ("40;20" + Enter).',
      'Teken met Line (L) 3 lijnen aan elkaar tot een gesloten driehoek.',
    ],
    practicalCheckNote:
      'Zelf afvinken: controleer of je figuren echt een gevuld vlak hebben.',
    learnedSummary: [
      'Je typt maten direct na het tekenen en drukt op Enter.',
      'Alleen een gesloten vlak kun je 3D maken.',
    ],
    nextStepHint: 'Hierna maak je van vlakken 3D-vormen.',
    badge: {
      id: 'badge-2d',
      title: 'Maatwerk Tekenaar',
      description: 'Vlakke figuren op maat',
      levelId: 4,
    },
    maxAutoPoints: 30,
  },
  {
    id: 5,
    title: 'Ruimtelijke figuren',
    subtitle: 'Kubus, balk en cilinder (Push/Pull)',
    shortIntro:
      'Met Push/Pull (P) trek je een plat vlak omhoog tot een kubus, balk of cilinder. Let op: bij Circle typ je de straal (halve diameter) in!',
    learningGoals: [
      'Kubus, balk en cilinder maken met Push/Pull.',
      'Verschil tussen straal en diameter toepassen.',
    ],
    glossary: [
      { term: 'Diameter', explanation: 'De hele breedte van een cirkel.' },
      { term: 'Straal', explanation: 'Van het midden naar de rand (de helft van de diameter).' },
    ],
    practicalTitle: 'Doe dit nu in SketchUp',
    practicalSteps: [
      'Trek je vierkant (30 × 30 mm) met Push/Pull "30" mm omhoog → kubus.',
      'Trek je rechthoek (40 × 20 mm) "15" mm omhoog → balk.',
      'Teken een cirkel met straal "10" (diameter 20 mm) en trek die "30" mm omhoog → cilinder.',
    ],
    practicalCheckNote: 'Zelf afvinken en eventueel laten controleren door je docent.',
    learnedSummary: [
      'Push/Pull maakt van elk vlak een 3D-vorm.',
      'Bij Circle typ je altijd de straal (halve diameter).',
    ],
    nextStepHint: 'Hierna leer je draaien, aanzichten en meten.',
    badge: {
      id: 'badge-3d',
      title: '3D Bouwer',
      description: 'Kubus, balk en cilinder klaar',
      levelId: 5,
    },
    maxAutoPoints: 30,
  },
  {
    id: 6,
    title: 'Bekijken en meten',
    subtitle: 'Orbit, Pan, Zoom en Tape Measure',
    shortIntro:
      'Draai rond je model met Orbit, schuif met Pan en zoom met je scrollwiel. Met Tape Measure maak je vanaf een rand gestippelde hulplijnen.',
    learningGoals: [
      'Rondkijken en aanzichten (Top, Front, Side) bekijken.',
      'Hulplijnen trekken met Tape Measure.',
    ],
    glossary: [
      { term: 'Hulplijn', explanation: 'Een stippellijn die helpt om precies op de juiste plek te tekenen.' },
    ],
    practicalTitle: 'Doe dit nu in SketchUp',
    practicalSteps: [
      'Draai met Orbit (scrollwiel ingedrukt), schuif met Pan (Shift + scrollwiel).',
      'Bekijk je model via Views of Camera → Standard Views vanaf boven, voor en opzij.',
      'Sleep met Tape Measure (T) vanaf een rand naar binnen, typ "7,5" (of "7.5") + Enter.',
    ],
    practicalCheckNote: 'Zelf afvinken als je alle kanten hebt bekeken en een hulplijn hebt gezet.',
    learnedSummary: [
      'Orbit draait, Pan schuift en Zoom haalt dichterbij.',
      'Hulplijnen begin je op een rechte rand, niet op een hoek.',
    ],
    nextStepHint: 'Nu ben je klaar voor Level 7: je eigen dobbelsteen!',
    badge: {
      id: 'badge-view',
      title: 'Scherp Oog',
      description: 'Bekijken en meten geoefend',
      levelId: 6,
    },
    maxAutoPoints: 20,
  },
  {
    id: 7,
    title: 'Bouw je eigen dobbelsteen',
    subtitle: 'Eindopdracht in 9 stappen',
    shortIntro:
      'Nu bouw je een echte dobbelsteen op maat! Gebruik het raster van hulplijnen zodat alle stippen netjes staan. Foutje? Druk meteen Ctrl + Z (Undo).',
    learningGoals: [
      'Kubus tekenen en hulplijnen-raster uitzetten.',
      'Stippen tekenen (straal!) en 1 mm naar binnen drukken.',
      'Controleren dat tegenoverliggende zijden samen 7 zijn.',
    ],
    glossary: [
      { term: 'Undo (Ctrl + Z)', explanation: 'Maakt je laatste foutje direct ongedaan.' },
      { term: 'Hulplijnen wissen', explanation: 'Na afloop opruimen via Edit → Delete Guides of Eraser.' },
    ],
    practicalTitle: 'Bouw stap voor stap in SketchUp',
    practicalSteps: [
      'Werk de 9 stappen onder het tabblad "In SketchUp" één voor één af.',
    ],
    practicalCheckNote:
      'Zelf afgevinkt: laat je dobbelsteen aan het einde controleren door je docent.',
    learnedSummary: [
      'Je hebt zelf een dobbelsteen op maat gemaakt met hulplijnen.',
      'Tegenoverliggende zijden vormen samen 7.',
    ],
    nextStepHint: 'In Level 8 sla je jouw dobbelsteen veilig op.',
    badge: {
      id: 'badge-dice',
      title: 'Dobbelsteen Ontwerper',
      description: 'Dobbelsteen-opdracht doorlopen',
      levelId: 7,
    },
    maxAutoPoints: 20,
  },
  {
    id: 8,
    title: 'Opslaan en afronden',
    subtitle: 'Bewaren als .skp en terugvinden',
    shortIntro:
      'Sla je tekening veilig op via File → Save As... als Dobbelsteen_voornaam.skp en onthoud in welke map je hem zet.',
    learningGoals: [
      'Opslaan met duidelijke naam (.skp).',
      'Bestand terugvinden en opnieuw openen.',
    ],
    glossary: [
      { term: '.skp', explanation: 'Het bestandstype van een SketchUp-tekening.' },
    ],
    practicalTitle: 'Doe dit nu in SketchUp',
    practicalSteps: [
      'Klik op File → Save As... en kies een duidelijke map (bijv. Documenten).',
      'Noem je bestand "Dobbelsteen_voornaam" en klik Opslaan.',
      'Test via File → Open... of je het bestand weer terug kunt vinden.',
    ],
    practicalCheckNote:
      'Zelf afvinken als je het .skp-bestand echt hebt opgeslagen en teruggevonden.',
    learnedSummary: [
      'Je weet hoe je een SketchUp-project opslaat en weer opent.',
    ],
    nextStepHint: 'Vul nu de Eindcontrole in!',
    badge: {
      id: 'badge-save',
      title: 'Veilig Bewaard',
      description: 'Project veilig opgeslagen',
      levelId: 8,
    },
    maxAutoPoints: 20,
  },
];

export const DEFAULT_CHECKLIST: ChecklistItem[] = [
  { id: 'c1', label: 'Ik heb de template Architectural Millimeters gekozen.' },
  { id: 'c2', label: 'Ik heb de werkbalken ingesteld.' },
  { id: 'c3', label: 'Ik kan vlakke figuren tekenen.' },
  { id: 'c4', label: 'Ik kan met Push/Pull een ruimtelijke figuur maken.' },
  {
    id: 'c5',
    label: 'Mijn dobbelsteen is 30 × 30 × 30 mm (of de maat van de docent).',
    isDiceSizeItem: true,
  },
  { id: 'c6', label: 'Ik heb hulplijnen gebruikt.' },
  { id: 'c7', label: 'Mijn tegenoverliggende zijden vormen samen 7.' },
  { id: 'c8', label: 'Ik heb mijn bestand opgeslagen en weet waar het staat.' },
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
