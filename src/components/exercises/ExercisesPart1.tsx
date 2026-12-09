import React, { useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw, AlertCircle, Check } from 'lucide-react';
import { SKETCHUP_TOOLS } from '../../data/levels';
import { ToolId } from '../../types/game';
import {
  ClosedVsOpenFaceIllustration,
  CustomToolIllustration,
} from '../illustrations/SketchUpIllustrations';

export interface ExerciseProps {
  completedTaskIds: string[];
  onCompleteTask: (taskId: string, points: number) => void;
}

const HintBox: React.FC<{ hint: string }> = ({ hint }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-3">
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
 * LEVEL 1: TEMPLATE KIEZEN & MILLIMETERS HERKENNEN
 * ========================================================= */
export const Level1Exercise: React.FC<ExerciseProps> = ({
  completedTaskIds,
  onCompleteTask,
}) => {
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [templateFeedback, setTemplateFeedback] = useState<{
    status: 'correct' | 'wrong';
    msg: string;
  } | null>(null);

  const [selectedMmAnswer, setSelectedMmAnswer] = useState<string | null>(null);
  const [mmFeedback, setMmFeedback] = useState<{
    status: 'correct' | 'wrong';
    msg: string;
  } | null>(null);

  const templates = [
    {
      id: 'simple-inches',
      name: 'Simple - Inches',
      unit: 'Inches (duim)',
      note: 'Amerikaanse maat, niet handig voor ons werkstuk.',
    },
    {
      id: 'arch-meters',
      name: 'Architectural - Meters',
      unit: 'Meters (m)',
      note: 'Voor grote gebouwen en huizen, te grof voor een dobbelsteen.',
    },
    {
      id: 'arch-mm',
      name: 'Architectural - Millimeters',
      unit: 'Millimeters (mm)',
      note: 'Nauwkeurig werken op de millimeter, ideaal voor kleine 3D-vormen.',
    },
    {
      id: 'plan-feet',
      name: 'Plan View - Feet',
      unit: 'Feet (voet)',
      note: 'Plattegrond in Amerikaanse maten.',
    },
  ];

  const handleChooseTemplate = (id: string) => {
    setSelectedTemplate(id);
    if (id === 'arch-mm') {
      setTemplateFeedback({
        status: 'correct',
        msg: 'Goed gekozen! Met Architectural Millimeters werk je direct in millimeters (mm). (+10 punten)',
      });
      onCompleteTask('l1-template', 10);
    } else {
      const picked = templates.find((t) => t.id === id);
      setTemplateFeedback({
        status: 'wrong',
        msg: `Niet helemaal: "${picked?.name}" gebruikt ${picked?.unit}. Voor de dobbelsteen hebben we millimeters nodig.`,
      });
    }
  };

  const handleMmQuiz = (choice: string) => {
    setSelectedMmAnswer(choice);
    if (choice === 'b') {
      setMmFeedback({
        status: 'correct',
        msg: 'Precies! Als je rechtsonder in het maatvak "mm" ziet (zoals 30 mm), weet je zeker dat je in millimeters tekent. (+10 punten)',
      });
      onCompleteTask('l1-mm-check', 10);
    } else {
      setMmFeedback({
        status: 'wrong',
        msg: 'Nog niet goed. Kijk naar het maatvak rechtsonder: daar staat altijd de eenheid achter het getal, zoals mm.',
      });
    }
  };

  return (
    <div className="space-y-8">
      {/* Oefening 1A */}
      <section aria-labelledby="l1-opdracht-1">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
          <h3 id="l1-opdracht-1" className="text-base font-semibold text-slate-900">
            Opdracht 1: Kies de juiste template
          </h3>
          <span className="text-xs font-medium text-slate-600 tabular-nums">
            {completedTaskIds.includes('l1-template') ? 'Afgerond · 10/10 punten' : 'Automatisch gecontroleerd · 10 punten'}
          </span>
        </div>
        <p className="text-sm text-slate-700 mb-3">
          Hieronder zie je een vereenvoudigd startscherm (in SketchUp op Windows kan dit scherm er iets anders uitzien). Klik op de template die wij voor de dobbelsteen nodig hebben.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {templates.map((tpl) => {
            const isSelected = selectedTemplate === tpl.id;
            const isCorrect = completedTaskIds.includes('l1-template') && tpl.id === 'arch-mm';
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => handleChooseTemplate(tpl.id)}
                className={`text-left rounded-lg border p-3.5 transition-colors ${
                  isCorrect
                    ? 'bg-emerald-50 border-emerald-400'
                    : isSelected
                    ? 'bg-sky-50 border-sky-500'
                    : 'bg-white border-slate-200 hover:border-sky-400 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-sm text-slate-900">{tpl.name}</span>
                  {isCorrect && <Check className="w-4 h-4 text-emerald-700 shrink-0" />}
                </div>
                <div className="mt-1 text-xs font-mono text-sky-800">{tpl.unit}</div>
                <p className="mt-1.5 text-xs text-slate-600">{tpl.note}</p>
              </button>
            );
          })}
        </div>

        <HintBox hint="Zoek het Engelse woord voor millimeters. Architectural betekent bouwkundig, maar dat maakt voor onze maten niet uit — het gaat om Millimeters." />

        {templateFeedback && (
          <FeedbackBanner
            status={templateFeedback.status}
            message={templateFeedback.msg}
            onRetry={() => {
              setSelectedTemplate(null);
              setTemplateFeedback(null);
            }}
          />
        )}
      </section>

      <hr className="border-slate-200" />

      {/* Oefening 1B */}
      <section aria-labelledby="l1-opdracht-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
          <h3 id="l1-opdracht-2" className="text-base font-semibold text-slate-900">
            Opdracht 2: Hoe herken je dat SketchUp in millimeters werkt?
          </h3>
          <span className="text-xs font-medium text-slate-600 tabular-nums">
            {completedTaskIds.includes('l1-mm-check') ? 'Afgerond · 10/10 punten' : 'Automatisch gecontroleerd · 10 punten'}
          </span>
        </div>

        <div className="space-y-2">
          {[
            { id: 'a', text: 'De achtergrond van SketchUp wordt automatisch blauw.' },
            { id: 'b', text: 'Rechtsonder in het maatvak (Measurements) verschijnt "mm" achter getallen, zoals 30 mm.' },
            { id: 'c', text: 'Er staat een liniaal midden op het scherm die niet weg kan.' },
          ].map((opt) => {
            const picked = selectedMmAnswer === opt.id;
            const done = completedTaskIds.includes('l1-mm-check') && opt.id === 'b';
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleMmQuiz(opt.id)}
                className={`w-full text-left rounded-lg border px-4 py-3 text-sm transition-colors ${
                  done
                    ? 'bg-emerald-50 border-emerald-400 font-medium text-emerald-950'
                    : picked
                    ? 'bg-sky-50 border-sky-500 text-slate-900'
                    : 'bg-white border-slate-200 hover:border-sky-400 text-slate-800'
                }`}
              >
                {opt.text}
              </button>
            );
          })}
        </div>

        <HintBox hint="Als je in SketchUp een lijn tekent, staat er rechtsonder hoe lang de lijn is. Welke letters zie je achter het getal?" />

        {mmFeedback && (
          <FeedbackBanner
            status={mmFeedback.status}
            message={mmFeedback.msg}
            onRetry={() => {
              setSelectedMmAnswer(null);
              setMmFeedback(null);
            }}
          />
        )}
      </section>
    </div>
  );
};

/* =========================================================
 * LEVEL 2: VEREENVOUDIGD OEFENMENU (VIEW -> TOOLBARS)
 * ========================================================= */
export const Level2Exercise: React.FC<ExerciseProps> = ({
  completedTaskIds,
  onCompleteTask,
}) => {
  const isAlreadyDone = completedTaskIds.includes('l2-toolbar-menu');
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [checkedBars, setCheckedBars] = useState<Record<string, boolean>>({
    'Getting Started': true,
    'Large Tool Set': isAlreadyDone,
    Views: isAlreadyDone,
    Tags: false,
  });
  const [feedback, setFeedback] = useState<{ status: 'correct' | 'wrong'; msg: string } | null>(
    isAlreadyDone
      ? {
          status: 'correct',
          msg: 'Top! Je hebt via View -> Toolbars zowel Large Tool Set als Views aangezet. (+20 punten)',
        }
      : null
  );

  const handleMenuClick = (menu: string) => {
    setOpenMenu((prev) => (prev === menu ? null : menu));
    if (menu !== 'View') {
      setFeedback({
        status: 'wrong',
        msg: `Je klikte op "${menu}". Werkbalken staan onder het menu "View" (Beeld).`,
      });
    } else {
      setFeedback(null);
    }
  };

  const handleDropdownClick = (item: string) => {
    setOpenMenu(null);
    if (item === 'Toolbars...') {
      setDialogOpen(true);
      setFeedback(null);
    } else {
      setFeedback({
        status: 'wrong',
        msg: `"${item}" is een andere optie in het View-menu. Klik op "Toolbars...".`,
      });
    }
  };

  const handleCloseDialog = () => {
    if (checkedBars['Large Tool Set'] && checkedBars['Views']) {
      setDialogOpen(false);
      setFeedback({
        status: 'correct',
        msg: 'Gelukt! Je hebt Large Tool Set én Views aangevinkt via View -> Toolbars. (+20 punten)',
      });
      onCompleteTask('l2-toolbar-menu', 20);
    } else {
      setFeedback({
        status: 'wrong',
        msg: 'Vink zowel "Large Tool Set" als "Views" aan voordat je op Close klikt.',
      });
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-base font-semibold text-slate-900">
          Opdracht: Zet de werkbalken aan in dit oefenmenu
        </h3>
        <span className="text-xs font-medium text-slate-600 tabular-nums">
          {isAlreadyDone ? 'Afgerond · 20/20 punten' : 'Automatisch gecontroleerd · 20 punten'}
        </span>
      </div>

      <p className="text-sm text-slate-700">
        Klik in de bovenbalk op <strong>View</strong>, kies <strong>Toolbars...</strong> en vink <strong>Large Tool Set</strong> en <strong>Views</strong> aan. Klik daarna op <strong>Close</strong>.
      </p>

      <div className="rounded-lg bg-slate-100 border border-slate-200 px-3 py-2 text-xs text-slate-700">
        Let op: dit is een vereenvoudigde oefenafbeelding. In het echte SketchUp op Windows kan het menu er net iets anders uitzien (en soms heet of staat Views net iets anders).
      </div>

      {/* Simplified Practice Menu Window */}
      <div className="relative rounded-lg border border-slate-300 bg-white overflow-visible shadow-xs">
        <div className="flex items-center justify-between bg-slate-800 text-white px-3 py-2 rounded-t-lg text-xs">
          <span>SketchUp Pro (Oefenmenu)</span>
          <span className="font-mono text-slate-300">Architectural Millimeters</span>
        </div>

        {/* Menu bar */}
        <div className="relative flex flex-wrap items-center gap-1 border-b border-slate-200 bg-slate-50 px-2 py-1.5 text-sm">
          {['File', 'Edit', 'View', 'Camera', 'Draw'].map((menu) => (
            <div key={menu} className="relative">
              <button
                type="button"
                onClick={() => handleMenuClick(menu)}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  openMenu === menu
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-800 hover:bg-slate-200'
                }`}
              >
                {menu}
              </button>

              {openMenu === menu && menu === 'View' && (
                <div className="absolute left-0 top-full mt-1 z-20 w-48 rounded-md border border-slate-300 bg-white py-1 shadow-md">
                  {['Toolbars...', 'Axes', 'Guides', 'Shadows'].map((sub) => (
                    <button
                      key={sub}
                      type="button"
                      onClick={() => handleDropdownClick(sub)}
                      className="w-full text-left px-3 py-2 text-sm text-slate-800 hover:bg-sky-50 hover:text-sky-900"
                    >
                      {sub}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Canvas preview */}
        <div className="p-6 min-h-[220px] flex flex-col items-center justify-center bg-slate-50/70 rounded-b-lg">
          {!dialogOpen ? (
            <div className="text-center text-sm text-slate-600 space-y-2">
              <p>
                Zichtbare werkbalken nu:{' '}
                <strong className="text-slate-900">
                  {Object.entries(checkedBars)
                    .filter(([, v]) => v)
                    .map(([k]) => k)
                    .join(', ') || 'Geen'}
                </strong>
              </p>
              <p className="text-xs text-slate-500">
                Klik hierboven op <strong>View</strong> om te beginnen.
              </p>
            </div>
          ) : (
            <div className="w-full max-w-xs rounded-lg border border-slate-300 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-3">
                <span className="text-sm font-semibold text-slate-900">Toolbars</span>
                <span className="text-xs text-slate-500">Oefenvenster</span>
              </div>
              <div className="space-y-2">
                {Object.keys(checkedBars).map((barName) => (
                  <label
                    key={barName}
                    className="flex items-center gap-2.5 text-sm text-slate-800 cursor-pointer select-none py-1"
                  >
                    <input
                      type="checkbox"
                      checked={checkedBars[barName]}
                      onChange={(e) =>
                        setCheckedBars((prev) => ({
                          ...prev,
                          [barName]: e.target.checked,
                        }))
                      }
                      className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-600"
                    />
                    <span>{barName}</span>
                  </label>
                ))}
              </div>
              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={handleCloseDialog}
                  className="rounded-md bg-sky-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-sky-700"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <HintBox hint="Stap 1: Klik op View. Stap 2: Klik op Toolbars... Stap 3: Vink zowel Large Tool Set als Views aan en klik op Close." />

      {feedback && (
        <FeedbackBanner
          status={feedback.status}
          message={feedback.msg}
          onRetry={() => {
            setFeedback(null);
            setOpenMenu(null);
          }}
        />
      )}
    </div>
  );
};

/* =========================================================
 * LEVEL 3: 10 GEREEDSCHAPPEN VERKENNEN & KOPPELEN
 * ========================================================= */
export const Level3Exercise: React.FC<ExerciseProps> = ({
  completedTaskIds,
  onCompleteTask,
}) => {
  const [round, setRound] = useState<1 | 2>(1);
  const [selectedToolId, setSelectedToolId] = useState<ToolId | null>(null);
  const [matchedRound1, setMatchedRound1] = useState<ToolId[]>(
    completedTaskIds.includes('l3-round-1')
      ? ['select', 'eraser', 'line', 'rectangle', 'circle']
      : []
  );
  const [matchedRound2, setMatchedRound2] = useState<ToolId[]>(
    completedTaskIds.includes('l3-round-2')
      ? ['push_pull', 'tape_measure', 'orbit', 'pan', 'zoom']
      : []
  );
  const [feedback, setFeedback] = useState<{ status: 'correct' | 'wrong'; msg: string } | null>(
    null
  );

  const round1Ids: ToolId[] = ['select', 'eraser', 'line', 'rectangle', 'circle'];
  const round2Ids: ToolId[] = ['push_pull', 'tape_measure', 'orbit', 'pan', 'zoom'];
  // Deliberately shuffled order for right column
  const round1RightOrder: ToolId[] = ['rectangle', 'select', 'circle', 'eraser', 'line'];
  const round2RightOrder: ToolId[] = ['orbit', 'tape_measure', 'zoom', 'push_pull', 'pan'];

  const activeIds = round === 1 ? round1Ids : round2Ids;
  const rightOrder = round === 1 ? round1RightOrder : round2RightOrder;
  const matched = round === 1 ? matchedRound1 : matchedRound2;

  const handleMatchAttempt = (targetToolId: ToolId) => {
    if (!selectedToolId) {
      setFeedback({
        status: 'wrong',
        msg: 'Klik eerst links op een gereedschap (met de Engelse naam), en daarna rechts op de juiste omschrijving.',
      });
      return;
    }

    if (selectedToolId === targetToolId) {
      const tool = SKETCHUP_TOOLS.find((t) => t.id === targetToolId)!;
      const updated = [...matched, targetToolId];
      if (round === 1) {
        setMatchedRound1(updated);
        if (updated.length === round1Ids.length) {
          onCompleteTask('l3-round-1', 15);
          setFeedback({
            status: 'correct',
            msg: `Goed! Ronde 1 helemaal gekoppeld (+15 punten). Ga nu door naar Ronde 2 voor de overige 5 gereedschappen!`,
          });
        } else {
          setFeedback({
            status: 'correct',
            msg: `Klopt! ${tool.englishName}: ${tool.shortAction}.`,
          });
        }
      } else {
        setMatchedRound2(updated);
        if (updated.length === round2Ids.length) {
          onCompleteTask('l3-round-2', 15);
          setFeedback({
            status: 'correct',
            msg: `Super! Alle 10 gereedschappen uit SketchUp zijn gekoppeld (+15 punten).`,
          });
        } else {
          setFeedback({
            status: 'correct',
            msg: `Klopt! ${tool.englishName}: ${tool.shortAction}.`,
          });
        }
      }
      setSelectedToolId(null);
    } else {
      const picked = SKETCHUP_TOOLS.find((t) => t.id === selectedToolId)!;
      setFeedback({
        status: 'wrong',
        msg: `Dat hoort niet bij ${picked.englishName}. Lees de omschrijving nog eens rustig door en probeer opnieuw.`,
      });
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            Opdracht: Koppel het gereedschap aan zijn functie
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            De tekeningen zijn zelfgemaakte oefenillustraties (geen exacte SketchUp-iconen).
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
          <button
            type="button"
            onClick={() => {
              setRound(1);
              setSelectedToolId(null);
              setFeedback(null);
            }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
              round === 1 ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Ronde 1 (5 stuks) {completedTaskIds.includes('l3-round-1') ? '✓' : ''}
          </button>
          <button
            type="button"
            onClick={() => {
              setRound(2);
              setSelectedToolId(null);
              setFeedback(null);
            }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
              round === 2 ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Ronde 2 (5 stuks) {completedTaskIds.includes('l3-round-2') ? '✓' : ''}
          </button>
        </div>
      </div>

      <p className="text-sm text-slate-700">
        <strong>Stap 1:</strong> Klik links op een gereedschap. <strong>Stap 2:</strong> Klik rechts op wat je ermee doet.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Left: Tools */}
        <div className="space-y-2.5">
          <div className="text-xs font-semibold text-slate-500">1. Kies een gereedschap</div>
          {activeIds.map((id) => {
            const tool = SKETCHUP_TOOLS.find((t) => t.id === id)!;
            const isMatched = matched.includes(id);
            const isSelected = selectedToolId === id;
            return (
              <button
                key={id}
                type="button"
                disabled={isMatched}
                onClick={() => setSelectedToolId(id)}
                className={`w-full flex items-center gap-3 rounded-lg border p-2.5 text-left transition-colors ${
                  isMatched
                    ? 'bg-emerald-50 border-emerald-300 opacity-85'
                    : isSelected
                    ? 'bg-sky-50 border-sky-500 ring-1 ring-sky-500'
                    : 'bg-white border-slate-200 hover:border-sky-400'
                }`}
              >
                <CustomToolIllustration toolId={id} className="w-11 h-11 shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-sm text-slate-900">{tool.englishName}</div>
                  {tool.shortcut && (
                    <div className="text-xs text-slate-500 font-mono">Sneltoets: {tool.shortcut}</div>
                  )}
                </div>
                {isMatched && <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />}
              </button>
            );
          })}
        </div>

        {/* Right: Functions */}
        <div className="space-y-2.5">
          <div className="text-xs font-semibold text-slate-500">2. Klik op de juiste functie</div>
          {rightOrder.map((id) => {
            const tool = SKETCHUP_TOOLS.find((t) => t.id === id)!;
            const isMatched = matched.includes(id);
            return (
              <button
                key={id}
                type="button"
                disabled={isMatched}
                onClick={() => handleMatchAttempt(id)}
                className={`w-full min-h-[66px] flex items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors ${
                  isMatched
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    : selectedToolId
                    ? 'bg-white border-slate-300 hover:border-sky-500 hover:bg-sky-50/50 text-slate-800'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                <span>
                  <strong className="block text-slate-900">{tool.shortAction}</strong>
                  <span className="text-xs text-slate-600">{tool.dutchSummary}</span>
                </span>
                {isMatched && <Check className="w-4 h-4 text-emerald-700 shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      <HintBox hint="Kijk goed naar de kleine oefenillustratie naast de Engelse naam: zie je een vergrootglas (Zoom), een gum (Eraser), of een rolmaat (Tape Measure)?" />

      {feedback && (
        <FeedbackBanner
          status={feedback.status}
          message={feedback.msg}
          onRetry={
            feedback.status === 'wrong'
              ? () => {
                  setFeedback(null);
                }
              : undefined
          }
        />
      )}
    </div>
  );
};

/* =========================================================
 * LEVEL 4: VLAKKE FIGUREN & MATEN INVOEREN
 * ========================================================= */
export const Level4Exercise: React.FC<ExerciseProps> = ({
  completedTaskIds,
  onCompleteTask,
}) => {
  const [triangleAns, setTriangleAns] = useState<string | null>(null);
  const [triangleFb, setTriangleFb] = useState<{ status: 'correct' | 'wrong'; msg: string } | null>(
    null
  );

  const [squareInput, setSquareInput] = useState('');
  const [rectInput, setRectInput] = useState('');
  const [dimFb, setDimFb] = useState<{ status: 'correct' | 'wrong'; msg: string } | null>(null);

  const [closedAns, setClosedAns] = useState<string | null>(null);
  const [closedFb, setClosedFb] = useState<{ status: 'correct' | 'wrong'; msg: string } | null>(
    null
  );

  const handleTriangle = (opt: string) => {
    setTriangleAns(opt);
    if (opt === 'line') {
      setTriangleFb({
        status: 'correct',
        msg: 'Klopt! Voor een driehoek teken je 3 losse rechte lijnen met Line (L) totdat de laatste lijn op het beginpunt aansluit. (+10 punten)',
      });
      onCompleteTask('l4-triangle', 10);
    } else {
      setTriangleFb({
        status: 'wrong',
        msg: 'Helaas: Rectangle maakt altijd 4 hoeken en Circle maakt rondjes. Welke knop tekent één rechte lijn per keer?',
      });
    }
  };

  const normalizePair = (val: string) =>
    val
      .trim()
      .toLowerCase()
      .replace(/\s+/g, '')
      .replace('mm', '')
      .replace('x', ';')
      .replace(',', ';');

  const handleCheckDimensions = (e: React.FormEvent) => {
    e.preventDefault();
    const sq = normalizePair(squareInput);
    const rc = normalizePair(rectInput);
    const sqOk = sq === '30;30';
    const rcOk = rc === '40;20' || rc === '20;40';

    if (sqOk && rcOk) {
      setDimFb({
        status: 'correct',
        msg: 'Helemaal goed! In SketchUp typ je 30;30 (of 30,30) en 40;20 (of 40,20) gevolgd door Enter. (+10 punten)',
      });
      onCompleteTask('l4-dimensions', 10);
    } else {
      setDimFb({
        status: 'wrong',
        msg: `Controleer je antwoorden: voor een vierkant van 30 × 30 mm typ je "30;30" (of "30,30") en voor 40 × 20 mm typ je "40;20".`,
      });
    }
  };

  const handleClosedCheck = (choice: string) => {
    setClosedAns(choice);
    if (choice === 'closed') {
      setClosedFb({
        status: 'correct',
        msg: 'Juist! Alleen een helemaal gesloten vlak (gevuld met kleur) kun je met Push/Pull omhoog trekken. (+10 punten)',
      });
      onCompleteTask('l4-closed', 10);
    } else {
      setClosedFb({
        status: 'wrong',
        msg: 'Let op: bij een open figuur met een kiertje ontstaat er geen vlak, dus Push/Pull kan niets vastpakken.',
      });
    }
  };

  return (
    <div className="space-y-7">
      {/* 4A */}
      <section>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
          <h3 className="text-base font-semibold text-slate-900">
            Opdracht 1: Welk gereedschap maakt een driehoek?
          </h3>
          <span className="text-xs font-medium text-slate-600 tabular-nums">
            {completedTaskIds.includes('l4-triangle') ? 'Afgerond · 10/10 punten' : '10 punten'}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {[
            { id: 'rectangle', label: 'Rectangle (Rechthoek)' },
            { id: 'line', label: 'Line (Lijn)' },
            { id: 'circle', label: 'Circle (Cirkel)' },
          ].map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => handleTriangle(o.id)}
              className={`rounded-lg border px-3.5 py-2.5 text-sm font-medium text-left transition-colors ${
                completedTaskIds.includes('l4-triangle') && o.id === 'line'
                  ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                  : triangleAns === o.id
                  ? 'bg-sky-50 border-sky-500 text-slate-900'
                  : 'bg-white border-slate-200 hover:border-sky-400'
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
        <HintBox hint="Een driehoek bestaat uit 3 rechte lijnen die op elkaar aansluiten." />
        {triangleFb && (
          <FeedbackBanner
            status={triangleFb.status}
            message={triangleFb.msg}
            onRetry={() => {
              setTriangleAns(null);
              setTriangleFb(null);
            }}
          />
        )}
      </section>

      <hr className="border-slate-200" />

      {/* 4B */}
      <section>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
          <h3 className="text-base font-semibold text-slate-900">
            Opdracht 2: Typ de juiste maten voor Rectangle
          </h3>
          <span className="text-xs font-medium text-slate-600 tabular-nums">
            {completedTaskIds.includes('l4-dimensions') ? 'Afgerond · 10/10 punten' : '10 punten'}
          </span>
        </div>
        <p className="text-sm text-slate-700 mb-3">
          In SketchUp typ je bij Rectangle twee maten met een puntkomma <code className="bg-slate-100 px-1 rounded">;</code> (of komma <code className="bg-slate-100 px-1 rounded">,</code>) ertussen. Wat typ je voor:
        </p>

        <form onSubmit={handleCheckDimensions} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                1. Vierkant van 30 × 30 mm
              </span>
              <input
                type="text"
                value={squareInput}
                onChange={(e) => setSquareInput(e.target.value)}
                placeholder="bijv. 30;30"
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono focus:border-sky-500"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                2. Rechthoek van 40 × 20 mm
              </span>
              <input
                type="text"
                value={rectInput}
                onChange={(e) => setRectInput(e.target.value)}
                placeholder="bijv. 40;20"
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono focus:border-sky-500"
              />
            </label>
          </div>

          <button
            type="submit"
            className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
          >
            Controleer maten
          </button>
        </form>

        <HintBox hint="Zet de twee getallen naast elkaar met ; ertussen, zonder spaties of letters. Dus voor 30 bij 30 typ je 30;30." />

        {dimFb && (
          <FeedbackBanner
            status={dimFb.status}
            message={dimFb.msg}
            onRetry={() => setDimFb(null)}
          />
        )}
      </section>

      <hr className="border-slate-200" />

      {/* 4C */}
      <section>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
          <h3 className="text-base font-semibold text-slate-900">
            Opdracht 3: Wanneer kun je een figuur 3D maken met Push/Pull?
          </h3>
          <span className="text-xs font-medium text-slate-600 tabular-nums">
            {completedTaskIds.includes('l4-closed') ? 'Afgerond · 10/10 punten' : '10 punten'}
          </span>
        </div>
        <div className="mb-3">
          <ClosedVsOpenFaceIllustration />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {[
            { id: 'open', label: 'Alleen als er nog een klein kiertje tussen de lijnen zit.' },
            { id: 'closed', label: 'Alleen als alle lijnen aansluiten en er een gesloten vlak ontstaat.' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleClosedCheck(opt.id)}
              className={`rounded-lg border px-3.5 py-2.5 text-sm text-left transition-colors ${
                completedTaskIds.includes('l4-closed') && opt.id === 'closed'
                  ? 'bg-emerald-50 border-emerald-400 font-medium text-emerald-950'
                  : closedAns === opt.id
                  ? 'bg-sky-50 border-sky-500 text-slate-900'
                  : 'bg-white border-slate-200 hover:border-sky-400'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        {closedFb && (
          <FeedbackBanner
            status={closedFb.status}
            message={closedFb.msg}
            onRetry={() => {
              setClosedAns(null);
              setClosedFb(null);
            }}
          />
        )}
      </section>
    </div>
  );
};
