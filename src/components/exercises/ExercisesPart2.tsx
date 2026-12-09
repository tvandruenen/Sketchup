import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  GripVertical,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { DiceDimensions } from '../../types/game';
import {
  DiceDotGridIllustration,
  RadiusVsDiameterIllustration,
  SaveFileIllustration,
  Shapes3DIllustration,
} from '../illustrations/SketchUpIllustrations';
import { ExerciseProps } from './ExercisesPart1';

const HintBox: React.FC<{ hint: string }> = ({ hint }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-2.5">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-800 hover:text-amber-900 underline underline-offset-4"
      >
        <HelpCircle className="w-4 h-4 shrink-0" />
        {open ? 'Verberg hint' : 'Toon hint'}
      </button>
      {open && (
        <p className="mt-2 rounded-lg bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-sm text-amber-950">
          {hint}
        </p>
      )}
    </div>
  );
};

const FeedbackBanner: React.FC<{
  status: 'correct' | 'wrong';
  message: string;
  onRetry?: () => void;
}> = ({ status, message, onRetry }) => (
  <div
    role="status"
    className={`mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border px-4 py-3 text-sm ${
      status === 'correct'
        ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
        : 'bg-rose-50 border-rose-200 text-rose-950'
    }`}
  >
    <div className="flex items-start gap-2.5">
      {status === 'correct' ? (
        <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
      ) : (
        <AlertCircle className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />
      )}
      <span>{message}</span>
    </div>
    {status === 'wrong' && onRetry && (
      <button
        type="button"
        onClick={onRetry}
        className="inline-flex items-center gap-1.5 rounded-md bg-white border border-rose-300 px-3 py-1.5 text-xs font-semibold text-rose-900 hover:bg-rose-100 whitespace-nowrap shrink-0"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        Opnieuw proberen
      </button>
    )}
  </div>
);

/* =========================================================
 * LEVEL 5: RUIMTELIJKE FIGUREN & STRAAL VS DIAMETER
 * ========================================================= */
export const Level5Exercise: React.FC<ExerciseProps> = ({
  completedTaskIds,
  onCompleteTask,
}) => {
  const [shapeChoices, setShapeChoices] = useState<{
    kubus: string;
    balk: string;
    cilinder: string;
  }>({ kubus: '', balk: '', cilinder: '' });
  const [shapeFb, setShapeFb] = useState<{ status: 'correct' | 'wrong'; msg: string } | null>(null);

  const [radiusInput, setRadiusInput] = useState('');
  const [heightInput, setHeightInput] = useState('');
  const [radiusFb, setRadiusFb] = useState<{ status: 'correct' | 'wrong'; msg: string } | null>(null);

  const handleCheckShapes = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      shapeChoices.kubus === 'vierkant' &&
      shapeChoices.balk === 'rechthoek' &&
      shapeChoices.cilinder === 'cirkel'
    ) {
      setShapeFb({
        status: 'correct',
        msg: 'Helemaal goed! Elk van deze drie vormen begint met een vlakke vorm en wordt 3D met Push/Pull. (+15 punten)',
      });
      onCompleteTask('l5-shapes', 15);
    } else {
      setShapeFb({
        status: 'wrong',
        msg: 'Nog niet helemaal: kijk goed naar de onderkant van elke vorm (vierkant, rechthoek of cirkel).',
      });
    }
  };

  const handleCheckCylinder = (e: React.FormEvent) => {
    e.preventDefault();
    const r = radiusInput.trim().replace(',', '.').replace('mm', '').trim();
    const h = heightInput.trim().replace(',', '.').replace('mm', '').trim();

    if (r === '10' && h === '30') {
      setRadiusFb({
        status: 'correct',
        msg: 'Top! Diameter 20 mm betekent dat de straal 10 mm is. Daarna trek je de cirkel 30 mm omhoog met Push/Pull. (+15 punten)',
      });
      onCompleteTask('l5-radius', 15);
    } else if (r === '20') {
      setRadiusFb({
        status: 'wrong',
        msg: 'Opgelet! 20 is de diameter (hele breedte). SketchUp vraagt bij Circle om de STRAAL: dat is de helft!',
      });
    } else {
      setRadiusFb({
        status: 'wrong',
        msg: 'Controleer beide getallen: de straal is de helft van 20 mm, en de hoogte van de cilinder is 30 mm.',
      });
    }
  };

  return (
    <div className="space-y-7">
      <Shapes3DIllustration />

      <section>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
          <h3 className="text-base font-semibold text-slate-900">
            Opdracht 1: Welk vlak heb je eerst nodig vóór Push/Pull?
          </h3>
          <span className="text-xs font-medium text-slate-600 tabular-nums">
            {completedTaskIds.includes('l5-shapes') ? 'Afgerond · 15/15 punten' : '15 punten'}
          </span>
        </div>

        <form onSubmit={handleCheckShapes} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { key: 'kubus' as const, label: 'Kubus (30 × 30 × 30 mm)' },
              { key: 'balk' as const, label: 'Balk (40 × 20 × 15 mm)' },
              { key: 'cilinder' as const, label: 'Cilinder (Ø 20 mm, h 30)' },
            ].map((item) => (
              <label key={item.key} className="block rounded-lg border border-slate-200 bg-white p-3">
                <span className="block text-xs font-semibold text-slate-800 mb-1.5">{item.label}</span>
                <select
                  value={shapeChoices[item.key]}
                  onChange={(e) =>
                    setShapeChoices((prev) => ({ ...prev, [item.key]: e.target.value }))
                  }
                  className="w-full rounded-md border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-sm"
                >
                  <option value="">Kies startvlak...</option>
                  <option value="vierkant">Vierkant (Rectangle)</option>
                  <option value="rechthoek">Rechthoek (Rectangle)</option>
                  <option value="cirkel">Cirkel (Circle)</option>
                </select>
              </label>
            ))}
          </div>
          <button
            type="submit"
            className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
          >
            Controleer startvlakken
          </button>
        </form>

        <HintBox hint="Een kubus heeft gelijke zijden (vierkant), een balk heeft een lange en korte zijde (rechthoek) en een cilinder is rond (cirkel)." />

        {shapeFb && (
          <FeedbackBanner
            status={shapeFb.status}
            message={shapeFb.msg}
            onRetry={() => setShapeFb(null)}
          />
        )}
      </section>

      <hr className="border-slate-200" />

      <section>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
          <h3 className="text-base font-semibold text-slate-900">
            Opdracht 2: Rekenen voor een cilinder (diameter 20 mm, hoogte 30 mm)
          </h3>
          <span className="text-xs font-medium text-slate-600 tabular-nums">
            {completedTaskIds.includes('l5-radius') ? 'Afgerond · 15/15 punten' : '15 punten'}
          </span>
        </div>

        <div className="mb-3">
          <RadiusVsDiameterIllustration diameterMm={20} />
        </div>

        <form onSubmit={handleCheckCylinder} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Welk getal typ je in bij Circle (straal in mm)?
              </span>
              <input
                type="text"
                inputMode="numeric"
                value={radiusInput}
                onChange={(e) => setRadiusInput(e.target.value)}
                placeholder="Typ alleen het getal"
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Hoeveel mm trek je hem omhoog met Push/Pull?
              </span>
              <input
                type="text"
                inputMode="numeric"
                value={heightInput}
                onChange={(e) => setHeightInput(e.target.value)}
                placeholder="Typ alleen het getal"
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono"
              />
            </label>
          </div>
          <button
            type="submit"
            className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
          >
            Controleer cilinder-maten
          </button>
        </form>

        <HintBox hint="Straal = Diameter : 2. Dus bij diameter 20 mm is de straal 20 : 2 = 10 mm." />

        {radiusFb && (
          <FeedbackBanner
            status={radiusFb.status}
            message={radiusFb.msg}
            onRetry={() => setRadiusFb(null)}
          />
        )}
      </section>
    </div>
  );
};

/* =========================================================
 * LEVEL 6: BEKIJKEN (AANZICHTEN) & METEN (TAPE MEASURE)
 * ========================================================= */
export const Level6Exercise: React.FC<ExerciseProps> = ({
  completedTaskIds,
  onCompleteTask,
}) => {
  const [activeView, setActiveView] = useState<'iso' | 'top' | 'front' | 'right'>('iso');
  const [viewAnswer, setViewAnswer] = useState<string | null>(null);
  const [viewFb, setViewFb] = useState<{ status: 'correct' | 'wrong'; msg: string } | null>(null);

  const [tapeAnswer, setTapeAnswer] = useState<string | null>(null);
  const [tapeFb, setTapeFb] = useState<{ status: 'correct' | 'wrong'; msg: string } | null>(null);

  const handleViewQuiz = (choice: string) => {
    setViewAnswer(choice);
    if (choice === 'top') {
      setViewFb({
        status: 'correct',
        msg: 'Klopt! Recht van boven (Top) kijk je loodrecht op het dak van je vorm. (+10 punten)',
      });
      onCompleteTask('l6-views', 10);
    } else {
      setViewFb({
        status: 'wrong',
        msg: 'Niet helemaal: klik hierboven op de knoppen Top, Front en Right om het verschil te zien!',
      });
    }
  };

  const handleTapeQuiz = (choice: string) => {
    setTapeAnswer(choice);
    if (choice === 'edge') {
      setTapeFb({
        status: 'correct',
        msg: 'Juist! Begin met Tape Measure op een rand (Edge) en sleep over het vlak heen voor een stippellijn. (+10 punten)',
      });
      onCompleteTask('l6-tape', 10);
    } else {
      setTapeFb({
        status: 'wrong',
        msg: 'Let op: vanaf een hoekpunt (Endpoint) meet je alleen een los puntje. Wil je een lange hulplijn? Sleep dan vanaf een rand!',
      });
    }
  };

  return (
    <div className="space-y-7">
      <section>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
          <h3 className="text-base font-semibold text-slate-900">
            Opdracht 1: Bekijk het trapblok vanuit verschillende aanzichten
          </h3>
          <span className="text-xs font-medium text-slate-600 tabular-nums">
            {completedTaskIds.includes('l6-views') ? 'Afgerond · 10/10 punten' : '10 punten'}
          </span>
        </div>
        <p className="text-xs text-slate-600 mb-3">
          Klik op de aanzicht-knoppen om te zien hoe hetzelfde 3D-blok eruitziet. (Hoe deze knoppen heten of staan kan per SketchUp-versie verschillen.)
        </p>

        {/* Interactive View Switcher */}
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div className="flex flex-wrap gap-2 mb-4">
            {[
              { id: 'iso' as const, label: 'Iso (Schuin 3D)' },
              { id: 'top' as const, label: 'Top (Bovenaanzicht)' },
              { id: 'front' as const, label: 'Front (Vooraanzicht)' },
              { id: 'right' as const, label: 'Right (Zijaanzicht)' },
            ].map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setActiveView(btn.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  activeView === btn.id
                    ? 'bg-sky-600 text-white'
                    : 'bg-white border border-slate-300 text-slate-800 hover:bg-slate-100'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-md border border-slate-200 p-4 flex flex-col sm:flex-row items-center gap-5">
            <svg viewBox="0 0 220 150" className="w-52 h-36 shrink-0" role="img" aria-label={`Aanzicht ${activeView}`}>
              {activeView === 'iso' && (
                <g>
                  {/* Stepped L-block isometric */}
                  <polygon points="45,80 95,60 135,76 85,96" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
                  <polygon points="85,96 135,76 135,44 85,64" fill="#0EA5E9" stroke="#0284C7" strokeWidth="2" />
                  <polygon points="85,64 135,44 170,58 120,78" fill="#7DD3FC" stroke="#0284C7" strokeWidth="2" />
                  <polygon points="45,80 85,96 85,126 45,110" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
                  <polygon points="85,96 120,78 120,108 85,126" fill="#FCD34D" stroke="#D97706" strokeWidth="2" />
                  <polygon points="120,78 170,58 170,88 120,108" fill="#FBBF24" stroke="#D97706" strokeWidth="2" />
                  <text x="110" y="142" textAnchor="middle" fontSize="11" fill="#475569">Iso: je ziet alles schuin in 3D</text>
                </g>
              )}
              {activeView === 'top' && (
                <g>
                  <rect x="55" y="30" width="55" height="75" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
                  <rect x="110" y="30" width="55" height="75" fill="#7DD3FC" stroke="#0284C7" strokeWidth="2.5" />
                  <text x="82" y="72" textAnchor="middle" fontSize="11" fill="#0F172A">Laag</text>
                  <text x="137" y="72" textAnchor="middle" fontSize="11" fill="#0F172A">Hoog</text>
                  <text x="110" y="132" textAnchor="middle" fontSize="11" fill="#475569">Top: recht van boven</text>
                </g>
              )}
              {activeView === 'front' && (
                <g>
                  <rect x="55" y="72" width="55" height="36" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
                  <rect x="110" y="36" width="55" height="72" fill="#FBBF24" stroke="#D97706" strokeWidth="2.5" />
                  <text x="110" y="132" textAnchor="middle" fontSize="11" fill="#475569">Front: recht van voren (je ziet het trapje)</text>
                </g>
              )}
              {activeView === 'right' && (
                <g>
                  <rect x="70" y="36" width="80" height="72" fill="#A7F3D0" stroke="#059669" strokeWidth="2.5" />
                  <line x1="70" y1="72" x2="150" y2="72" stroke="#059669" strokeWidth="2" strokeDasharray="4 3" />
                  <text x="110" y="132" textAnchor="middle" fontSize="11" fill="#475569">Right: vanaf de rechterzijkant</text>
                </g>
              )}
            </svg>

            <div className="text-sm text-slate-700 space-y-2">
              <p className="font-semibold text-slate-900">
                Vraag: Je wilt het raster voor een dobbelsteenzijde recht van boven bekijken. Welk aanzicht kies je?
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'top', label: 'Top (Bovenaanzicht)' },
                  { id: 'orbit', label: 'Zoom' },
                  { id: 'pan', label: 'Pan' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleViewQuiz(opt.id)}
                    className={`rounded-md border px-3 py-1.5 text-xs font-medium ${
                      completedTaskIds.includes('l6-views') && opt.id === 'top'
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                        : viewAnswer === opt.id
                        ? 'bg-sky-50 border-sky-500 text-slate-900'
                        : 'bg-white border-slate-300 hover:border-sky-400'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {viewFb && (
          <FeedbackBanner
            status={viewFb.status}
            message={viewFb.msg}
            onRetry={() => {
              setViewAnswer(null);
              setViewFb(null);
            }}
          />
        )}
      </section>

      <hr className="border-slate-200" />

      <section>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
          <h3 className="text-base font-semibold text-slate-900">
            Opdracht 2: Hulplijn maken met Tape Measure
          </h3>
          <span className="text-xs font-medium text-slate-600 tabular-nums">
            {completedTaskIds.includes('l6-tape') ? 'Afgerond · 10/10 punten' : '10 punten'}
          </span>
        </div>
        <p className="text-sm text-slate-700 mb-3">
          Waar klik je met <strong>Tape Measure</strong> als je een gestippelde hulplijn evenwijdig aan een zijde wilt tekenen?
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {[
            { id: 'corner', label: 'Op een hoekpunt (Endpoint) en daarna schuin weg slepen.' },
            { id: 'edge', label: 'Ergens midden op een rechte rand (Edge) en naar binnen slepen.' },
          ].map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => handleTapeQuiz(o.id)}
              className={`rounded-lg border px-3.5 py-2.5 text-sm text-left transition-colors ${
                completedTaskIds.includes('l6-tape') && o.id === 'edge'
                  ? 'bg-emerald-50 border-emerald-400 font-medium text-emerald-950'
                  : tapeAnswer === o.id
                  ? 'bg-sky-50 border-sky-500 text-slate-900'
                  : 'bg-white border-slate-200 hover:border-sky-400'
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
        <HintBox hint="Een hulplijn kopieert als het ware een rechte rand. Klik dus eerst op de rechte lijn (Edge) zelf." />
        {tapeFb && (
          <FeedbackBanner
            status={tapeFb.status}
            message={tapeFb.msg}
            onRetry={() => {
              setTapeAnswer(null);
              setTapeFb(null);
            }}
          />
        )}
      </section>
    </div>
  );
};

/* =========================================================
 * LEVEL 7: BOUW JE EIGEN DOBBELSTEEN (9 STAPPEN + RASTER + TEGENOVER 7)
 * ========================================================= */
interface Level7Props extends ExerciseProps {
  dice: DiceDimensions;
  checkedDiceSteps: number[];
  onToggleDiceStep: (stepNumber: number) => void;
  section?: 'quiz' | 'steps' | 'all';
}

export const Level7Exercise: React.FC<Level7Props> = ({
  completedTaskIds,
  onCompleteTask,
  dice,
  checkedDiceSteps,
  onToggleDiceStep,
  section = 'all',
}) => {
  const [previewFace, setPreviewFace] = useState<number>(5);
  const [openHintStep, setOpenHintStep] = useState<number | null>(null);

  const [opp1, setOpp1] = useState('');
  const [opp2, setOpp2] = useState('');
  const [opp3, setOpp3] = useState('');
  const [oppFb, setOppFb] = useState<{ status: 'correct' | 'wrong'; msg: string } | null>(null);

  const g1 = +(dice.sizeMm * 0.25).toFixed(1);
  const g2 = +(dice.sizeMm * 0.5).toFixed(1);
  const g3 = +(dice.sizeMm * 0.75).toFixed(1);
  const radiusMm = +(dice.dotDiameterMm / 2).toFixed(1);

  const fmt = (n: number) => String(n).replace('.', ',');

  const steps = [
    {
      num: 1,
      title: `Vierkant van ${dice.sizeMm} × ${dice.sizeMm} mm tekenen`,
      instruction: `Kies Rectangle (R), klik op het nulpunt, beweeg schuin weg, typ "${dice.sizeMm};${dice.sizeMm}" (of "${dice.sizeMm},${dice.sizeMm}") en druk op Enter.`,
      hint: `Klik NIET in het maatvak rechtsonder. Gewoon typen na je eerste muisklik en op Enter drukken. Foutje? Druk Ctrl + Z (Undo).`,
    },
    {
      num: 2,
      title: `Met Push/Pull een kubus van ${dice.sizeMm} mm hoog maken`,
      instruction: `Kies Push/Pull (P), klik op het vierkant, beweeg omhoog, typ "${dice.sizeMm}" en druk op Enter.`,
      hint: `Je krijgt nu een kubus van ${dice.sizeMm} × ${dice.sizeMm} × ${dice.sizeMm} mm. Controleer of je echt omhoog beweegt.`,
    },
    {
      num: 3,
      title: 'Het model draaien om verschillende vlakken te bekijken',
      instruction: 'Gebruik Orbit (houd je scrollwiel ingedrukt) om alle zes de zijden van je kubus te bekijken.',
      hint: 'Draai rustig rond. Zo weet je straks steeds op welk vlak je bezig bent.',
    },
    {
      num: 4,
      title: `Hulplijnen maken op ${fmt(g1)}, ${fmt(g2)} en ${fmt(g3)} mm`,
      instruction: `Kies Tape Measure (T). Sleep vanaf de linkerrand naar rechts en maak hulplijnen op ${fmt(g1)} mm, ${fmt(g2)} mm en ${fmt(g3)} mm. Doe daarna hetzelfde vanaf de onderrand naar boven.`,
      hint: `Je krijgt zo een boter-kaas-en-eieren-raster met 9 kruispunten. Werkt een komma niet bij jou (bijv. 7,5)? Probeer dan een punt (7.5).`,
    },
    {
      num: 5,
      title: `Cirkels tekenen met straal ${fmt(radiusMm)} mm (diameter ${dice.dotDiameterMm} mm)`,
      instruction: `Kies Circle (C). Klik precies op een kruispunt van de hulplijnen (er staat een rood kruisje/Intersection), beweeg iets naar buiten, typ "${fmt(radiusMm)}" en druk op Enter.`,
      hint: `Let op: diameter ${dice.dotDiameterMm} mm betekent straal ${fmt(radiusMm)} mm! Foutje? Gebruik meteen Undo (Ctrl + Z).`,
    },
    {
      num: 6,
      title: `De cirkels ongeveer ${dice.dotDepthMm} mm naar binnen drukken`,
      instruction: `Kies Push/Pull (P). Klik binnenin een klein cirkeltje, beweeg naar binnen in de kubus, typ "${dice.dotDepthMm}" en druk op Enter.`,
      hint: `Let op de richting! Duw de cirkel NAAR BINNEN (niet naar buiten als een bult). Bij andere stippen kun je dubbelklikken met Push/Pull om dezelfde diepte te herhalen.`,
    },
    {
      num: 7,
      title: 'De overige 5 zijden van stippen voorzien',
      instruction: 'Draai met Orbit naar de andere zijden, zet ook daar het hulplijnen-raster uit en maak de ogen 1 t/m 6 volgens het voorbeeld hieronder.',
      hint: 'Kijk bij de Ogen-viewer hieronder precies op welke kruispunten van het raster de stippen horen.',
    },
    {
      num: 8,
      title: 'Controleren of tegenoverliggende zijden samen 7 zijn',
      instruction: 'Draai rond je dobbelsteen en controleer: ligt 1 tegenover 6? Ligt 2 tegenover 5? En ligt 3 tegenover 4?',
      hint: 'Zet eerst bijvoorbeeld 1 bovenop en 6 onderop. Daarna 2 voor en 5 achter, en 3 links en 4 rechts.',
    },
    {
      num: 9,
      title: 'Eindresultaat bekijken, maten controleren en hulplijnen opruimen',
      instruction: 'Meet de dobbelsteen na met Tape Measure. Hulplijnen zijn alleen hulpmiddelen: als je klaar bent kun je ze weghalen via Edit -> Delete Guides (of met Eraser).',
      hint: 'Wees voorzichtig met Eraser zodat je geen randen van de kubus weggumt. Via Edit -> Delete Guides verdwijnen alleen de stippellijnen!',
    },
  ];

  const handleCheckOpposite = (e: React.FormEvent) => {
    e.preventDefault();
    if (opp1.trim() === '6' && opp2.trim() === '5' && opp3.trim() === '4') {
      setOppFb({
        status: 'correct',
        msg: 'Precies! 1 + 6 = 7, 2 + 5 = 7 en 3 + 4 = 7. Je weet precies welke zijden tegenover elkaar horen! (+20 punten)',
      });
      onCompleteTask('l7-opposite7', 20);
    } else {
      setOppFb({
        status: 'wrong',
        msg: 'Bijna! Tel steeds op tot 7. Bijvoorbeeld: 1 + ? = 7.',
      });
    }
  };

  return (
    <div className="space-y-6">
      {section !== 'steps' && (
        <>
          {/* Interactive Opposite-7 Checker (Auto-graded) */}
          <section className="rounded-lg border border-sky-200 bg-sky-50/60 p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
          <h3 className="text-base font-semibold text-slate-900">
            Snelle check vooraf: Tegenover elkaar is samen 7
          </h3>
          <span className="text-xs font-medium text-slate-700 tabular-nums">
            {completedTaskIds.includes('l7-opposite7') ? 'Afgerond · 20/20 punten' : 'Automatisch gecontroleerd · 20 punten'}
          </span>
        </div>
        <p className="text-sm text-slate-700 mb-3">
          Bij een echte dobbelsteen zijn twee tegenoverliggende kanten samen altijd <strong>7</strong>. Vul de missende getallen in:
        </p>

        <form onSubmit={handleCheckOpposite} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label className="block rounded-md bg-white border border-slate-200 p-3">
              <span className="text-xs font-semibold text-slate-700">Tegenover 1 ligt:</span>
              <input
                type="text"
                inputMode="numeric"
                value={opp1}
                onChange={(e) => setOpp1(e.target.value)}
                placeholder="?"
                className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 text-sm font-mono"
              />
            </label>
            <label className="block rounded-md bg-white border border-slate-200 p-3">
              <span className="text-xs font-semibold text-slate-700">Tegenover 2 ligt:</span>
              <input
                type="text"
                inputMode="numeric"
                value={opp2}
                onChange={(e) => setOpp2(e.target.value)}
                placeholder="?"
                className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 text-sm font-mono"
              />
            </label>
            <label className="block rounded-md bg-white border border-slate-200 p-3">
              <span className="text-xs font-semibold text-slate-700">Tegenover 3 ligt:</span>
              <input
                type="text"
                inputMode="numeric"
                value={opp3}
                onChange={(e) => setOpp3(e.target.value)}
                placeholder="?"
                className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 text-sm font-mono"
              />
            </label>
          </div>
          <button
            type="submit"
            className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
          >
            Controleer antwoorden
          </button>
        </form>

        {oppFb && (
          <FeedbackBanner
            status={oppFb.status}
            message={oppFb.msg}
            onRetry={() => setOppFb(null)}
          />
        )}
      </section>

      {/* Interactive Dice Face Dot Placement Guide */}
      <section className="rounded-lg border border-slate-200 bg-white p-4">
        <h3 className="text-base font-semibold text-slate-900 mb-1">
          Waar komen de stippen? (Ogen 1 t/m 6 op het hulplijnen-raster)
        </h3>
        <p className="text-sm text-slate-600 mb-4">
          Klik op een cijfer om te zien op welke kruispunten van de hulplijnen ({fmt(g1)}, {fmt(g2)} en {fmt(g3)} mm) de stippen horen.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="space-y-3 flex-1">
            <div className="flex flex-wrap gap-2">
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPreviewFace(num)}
                  className={`w-11 h-11 rounded-lg font-mono text-base font-semibold transition-colors ${
                    previewFace === num
                      ? 'bg-sky-600 text-white'
                      : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
            <div className="text-xs text-slate-600 space-y-1">
              <p>
                <strong>Dobbelsteen-maat:</strong> {dice.sizeMm} × {dice.sizeMm} × {dice.sizeMm} mm
              </p>
              <p>
                <strong>Stippen:</strong> diameter {dice.dotDiameterMm} mm (dus straal{' '}
                <span className="font-mono font-semibold text-slate-900">{fmt(radiusMm)} mm</span>), diepte{' '}
                {dice.dotDepthMm} mm
              </p>
              <p>
                <strong>Foutje gemaakt?</strong> Gebruik meteen <strong>Undo</strong> (<kbd className="bg-slate-100 border border-slate-300 px-1 rounded">Ctrl</kbd> + <kbd className="bg-slate-100 border border-slate-300 px-1 rounded">Z</kbd>).
              </p>
            </div>
          </div>

          <DiceDotGridIllustration faceValue={previewFace} diceSizeMm={dice.sizeMm} />
        </div>
      </section>
        </>
      )}

      {section !== 'quiz' && (
      <section aria-labelledby="dice-steps-title">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
          <h3 id="dice-steps-title" className="text-base font-semibold text-slate-900">
            Stappenplan in SketchUp (9 stappen — zelf afvinken)
          </h3>
          <span className="text-xs font-medium text-amber-800 tabular-nums">
            Zelf afgevinkt: {checkedDiceSteps.length}/9 stappen (geen automatische controle)
          </span>
        </div>

        <div className="space-y-3">
          {steps.map((step) => {
            const isChecked = checkedDiceSteps.includes(step.num);
            const hintOpen = openHintStep === step.num;
            return (
              <div
                key={step.num}
                className={`rounded-lg border p-4 transition-colors ${
                  isChecked ? 'bg-amber-50/40 border-amber-300' : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1 flex-1">
                    <div className="text-xs font-semibold text-slate-500 tabular-nums">
                      Stap {step.num} van 9
                    </div>
                    <h4 className="text-sm font-semibold text-slate-900">{step.title}</h4>
                    <p className="text-sm text-slate-700">{step.instruction}</p>
                  </div>

                  <label className="flex items-center gap-2 shrink-0 cursor-pointer rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => onToggleDiceStep(step.num)}
                      className="h-4 w-4 rounded border-slate-300 text-amber-600 focus:ring-amber-600"
                    />
                    <span>{isChecked ? 'Zelf afgevinkt' : 'Klaar'}</span>
                  </label>
                </div>

                <div className="mt-2.5 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setOpenHintStep(hintOpen ? null : step.num)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 hover:text-amber-950 underline underline-offset-4"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    {hintOpen ? 'Verberg hint' : 'Toon hint'}
                  </button>
                  <span className="text-xs text-slate-500">
                    Herstellen: Undo (Ctrl + Z)
                  </span>
                </div>

                {hintOpen && (
                  <p className="mt-2 rounded-md bg-amber-50 border border-amber-200 px-3 py-2 text-xs text-amber-950">
                    {step.hint}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
      )}
    </div>
  );
};

/* =========================================================
 * LEVEL 8: STAPPEN IN GOEDE VOLGORDE SLEPEN (OPSLAAN)
 * ========================================================= */
interface OrderStep {
  id: string;
  label: string;
}

const TARGET_SAVE_ORDER: OrderStep[] = [
  { id: 's1', label: 'Klik linksboven op File en kies Save As... (Opslaan als).' },
  { id: 's2', label: 'Kies een duidelijke map (bijv. Documenten of Techniek) en onthoud welke map dat is.' },
  { id: 's3', label: 'Geef het bestand de naam Dobbelsteen_voornaam.skp en klik op Opslaan.' },
  { id: 's4', label: 'Test via File -> Open... of je het bestand weer kunt terugvinden en openen.' },
];

export const Level8Exercise: React.FC<ExerciseProps> = ({
  completedTaskIds,
  onCompleteTask,
}) => {
  const isDone = completedTaskIds.includes('l8-save-order');
  const [items, setItems] = useState<OrderStep[]>(
    isDone
      ? TARGET_SAVE_ORDER
      : [
          TARGET_SAVE_ORDER[2],
          TARGET_SAVE_ORDER[0],
          TARGET_SAVE_ORDER[3],
          TARGET_SAVE_ORDER[1],
        ]
  );
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{ status: 'correct' | 'wrong'; msg: string } | null>(
    isDone
      ? {
          status: 'correct',
          msg: 'Goed gedaan! De stappen staan in de juiste volgorde. (+20 punten)',
        }
      : null
  );

  const moveItem = (from: number, to: number) => {
    if (to < 0 || to >= items.length) return;
    const copy = [...items];
    const [moved] = copy.splice(from, 1);
    copy.splice(to, 0, moved);
    setItems(copy);
    setFeedback(null);
  };

  const handleCheckOrder = () => {
    const correct = items.every((item, idx) => item.id === TARGET_SAVE_ORDER[idx].id);
    if (correct) {
      setFeedback({
        status: 'correct',
        msg: 'Helemaal goed! Eerst File -> Save As, dan een map kiezen, dan een duidelijke naam (.skp) en tot slot testen of je hem terugvindt. (+20 punten)',
      });
      onCompleteTask('l8-save-order', 20);
    } else {
      setFeedback({
        status: 'wrong',
        msg: 'Nog niet helemaal de juiste volgorde. Denk na: eerst open je het opslaan-menu, dan kies je de map, daarna typ je de naam, en als laatste test je het terugvinden.',
      });
    }
  };

  return (
    <div className="space-y-5">
      <SaveFileIllustration />

      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-base font-semibold text-slate-900">
          Opdracht: Zet de stappen voor opslaan in de goede volgorde
        </h3>
        <span className="text-xs font-medium text-slate-600 tabular-nums">
          {isDone ? 'Afgerond · 20/20 punten' : 'Automatisch gecontroleerd · 20 punten'}
        </span>
      </div>

      <p className="text-sm text-slate-700">
        Sleep de kaarten in de juiste volgorde van boven (stap 1) naar beneden (stap 4), of gebruik de pijltjesknoppen.
      </p>

      <div className="space-y-2.5">
        {items.map((item, idx) => (
          <div
            key={item.id}
            draggable
            onDragStart={() => setDragIndex(idx)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => {
              if (dragIndex !== null && dragIndex !== idx) {
                moveItem(dragIndex, idx);
              }
              setDragIndex(null);
            }}
            className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3.5 py-3 cursor-grab active:cursor-grabbing hover:border-sky-400"
          >
            <div className="flex items-center gap-3 min-w-0">
              <GripVertical className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold text-sky-700 shrink-0 tabular-nums">
                {idx + 1}.
              </span>
              <span className="text-sm text-slate-800">{item.label}</span>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                aria-label={`Verplaats stap ${idx + 1} omhoog`}
                disabled={idx === 0}
                onClick={() => moveItem(idx, idx - 1)}
                className="p-1.5 rounded border border-slate-200 text-slate-700 hover:bg-slate-100 disabled:opacity-35"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label={`Verplaats stap ${idx + 1} omlaag`}
                disabled={idx === items.length - 1}
                onClick={() => moveItem(idx, idx + 1)}
                className="p-1.5 rounded border border-slate-200 text-slate-700 hover:bg-slate-100 disabled:opacity-35"
              >
                <ArrowDown className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={handleCheckOrder}
        className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
      >
        Controleer volgorde
      </button>

      <HintBox hint="Je kunt pas een bestandsnaam geven nadat je op Save As... hebt geklikt, en je test pas of je het bestand terugvindt nadat je het hebt opgeslagen." />

      {feedback && (
        <FeedbackBanner
          status={feedback.status}
          message={feedback.msg}
          onRetry={() => setFeedback(null)}
        />
      )}
    </div>
  );
};
