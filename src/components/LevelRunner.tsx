import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Gamepad2,
  Monitor,
} from 'lucide-react';
import { LEVELS, SKETCHUP_TOOLS } from '../data/levels';
import { LevelProgress, TeacherSettings } from '../types/game';
import {
  Level1Exercise,
  Level2Exercise,
  Level3Exercise,
  Level4Exercise,
} from './exercises/ExercisesPart1';
import {
  Level5Exercise,
  Level6Exercise,
  Level7Exercise,
  Level8Exercise,
} from './exercises/ExercisesPart2';
import { LevelActionAnimation } from './illustrations/ActionAnimations';
import { CustomToolIllustration } from './illustrations/SketchUpIllustrations';

interface LevelRunnerProps {
  levelId: number;
  levelProgress: LevelProgress;
  settings: TeacherSettings;
  onCompleteAutoTask: (levelId: number, taskId: string, points: number) => void;
  onTogglePractical: (levelId: number) => void;
  onToggleDiceStep: (stepNumber: number) => void;
  onNavigateLevel: (levelId: number) => void;
  onBackToRoadmap: () => void;
  onOpenGames: () => void;
  onGoToChecklist: () => void;
}

type LevelStepTab = 'uitleg' | 'oefenen' | 'sketchup';

export const LevelRunner: React.FC<LevelRunnerProps> = ({
  levelId,
  levelProgress,
  settings,
  onCompleteAutoTask,
  onTogglePractical,
  onToggleDiceStep,
  onNavigateLevel,
  onBackToRoadmap,
  onOpenGames,
  onGoToChecklist,
}) => {
  const [tab, setTab] = useState<LevelStepTab>('uitleg');

  useEffect(() => {
    setTab('uitleg');
  }, [levelId]);

  const level = LEVELS.find((l) => l.id === levelId) ?? LEVELS[0];
  const introText = settings.customIntros[level.id]?.trim() || level.shortIntro;
  const practicalNote =
    settings.customPracticalNotes[level.id]?.trim() || level.practicalCheckNote;

  const nextEnabledLevel = LEVELS.find(
    (l) => l.id > level.id && settings.enabledLevels[l.id] !== false
  );

  const autoDone = levelProgress.earnedPoints >= level.maxAutoPoints;
  const practicalDone = levelProgress.practicalSelfChecked;

  const renderExercise = () => {
    const commonProps = {
      completedTaskIds: levelProgress.autoCompletedTasks,
      onCompleteTask: (taskId: string, pts: number) =>
        onCompleteAutoTask(level.id, taskId, pts),
    };

    switch (level.id) {
      case 1:
        return <Level1Exercise {...commonProps} />;
      case 2:
        return <Level2Exercise {...commonProps} />;
      case 3:
        return <Level3Exercise {...commonProps} />;
      case 4:
        return <Level4Exercise {...commonProps} />;
      case 5:
        return <Level5Exercise {...commonProps} />;
      case 6:
        return <Level6Exercise {...commonProps} />;
      case 7:
        return (
          <Level7Exercise
            {...commonProps}
            dice={settings.dice}
            checkedDiceSteps={levelProgress.diceStepsChecked}
            onToggleDiceStep={onToggleDiceStep}
            section="quiz"
          />
        );
      case 8:
        return <Level8Exercise {...commonProps} />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-4">
      {/* Compact Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBackToRoadmap}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-sky-700"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Routekaart
        </button>

        <div className="flex items-center gap-3 text-xs text-slate-600 tabular-nums">
          <span>
            Level {level.id}/{LEVELS.length} ·{' '}
            <strong className="text-slate-900">
              {levelProgress.earnedPoints}/{level.maxAutoPoints} pt
            </strong>
          </span>
          {autoDone && (
            <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
              <Award className="w-3.5 h-3.5" />
              {level.badge.title}
            </span>
          )}
        </div>
      </div>

      {/* Main Level Card */}
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        {/* Title + 3-Step Segmented Tabs */}
        <div className="p-5 border-b border-slate-200 space-y-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900">
              {level.id}. {level.title}
            </h1>
            <p className="text-xs text-slate-600 mt-0.5">{level.subtitle}</p>
          </div>

          <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setTab('uitleg')}
              className={`py-2 px-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                tab === 'uitleg'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              1. Uitleg
            </button>
            <button
              type="button"
              onClick={() => setTab('oefenen')}
              className={`py-2 px-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                tab === 'oefenen'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              2. Oefenen {autoDone ? '✓' : ''}
            </button>
            <button
              type="button"
              onClick={() => setTab('sketchup')}
              className={`py-2 px-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                tab === 'sketchup'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              3. In SketchUp {practicalDone ? '✓' : ''}
            </button>
          </div>
        </div>

        {/* TAB 1: UITLEG */}
        {tab === 'uitleg' && (
          <div className="p-5 space-y-5">
            <p className="text-sm text-slate-800 leading-relaxed">{introText}</p>

            {/* Bewegende uitleg van knoppen en handelingen */}
            <LevelActionAnimation levelId={level.id} dice={settings.dice} />

            <div className="rounded-lg bg-slate-50 border border-slate-200 p-4 space-y-2">
              <div className="text-xs font-semibold text-slate-900">Wat leer je?</div>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                {level.learningGoals.map((goal, idx) => (
                  <li key={idx}>{goal}</li>
                ))}
              </ul>
            </div>

            {level.glossary.length > 0 && (
              <div className="space-y-2 text-xs text-slate-700">
                <div className="font-semibold text-slate-900">Belangrijke woorden:</div>
                {level.glossary.map((item) => (
                  <p key={item.term}>
                    <strong>{item.term}:</strong> {item.explanation}
                  </p>
                ))}
              </div>
            )}

            {level.id === 3 && (
              <details className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                <summary className="cursor-pointer text-xs font-semibold text-slate-800">
                  Spiekbrief: alle 10 knoppen op een rij
                </summary>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {SKETCHUP_TOOLS.map((tool) => (
                    <div
                      key={tool.id}
                      className="flex items-center gap-2 rounded-md border border-slate-200 bg-white p-2"
                    >
                      <CustomToolIllustration toolId={tool.id} className="w-8 h-8 shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-slate-900 truncate">
                          {tool.englishName}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate">
                          {tool.shortcut}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </details>
            )}

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setTab('oefenen')}
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
              >
                Naar 2. Oefenen
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: OEFENEN */}
        {tab === 'oefenen' && (
          <div className="p-5 space-y-6">
            {renderExercise()}

            <div className="pt-4 border-t border-slate-200 flex justify-end">
              <button
                type="button"
                onClick={() => setTab('sketchup')}
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
              >
                Naar 3. In SketchUp
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* TAB 3: IN SKETCHUP */}
        {tab === 'sketchup' && (
          <div className="p-5 space-y-5">
            <div className="flex items-center gap-2 text-amber-900">
              <Monitor className="w-5 h-5 shrink-0" />
              <h2 className="text-base font-bold">{level.practicalTitle}</h2>
            </div>

            {level.id === 7 ? (
              <Level7Exercise
                completedTaskIds={levelProgress.autoCompletedTasks}
                onCompleteTask={(taskId, pts) => onCompleteAutoTask(level.id, taskId, pts)}
                dice={settings.dice}
                checkedDiceSteps={levelProgress.diceStepsChecked}
                onToggleDiceStep={onToggleDiceStep}
                section="steps"
              />
            ) : (
              <ol className="space-y-2.5">
                {level.practicalSteps.map((step, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900"
                  >
                    <span className="font-mono text-xs font-bold text-sky-700 mt-0.5 shrink-0">
                      {i + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            )}

            <p className="text-xs text-amber-950 bg-amber-50 border border-amber-200 rounded-lg px-3.5 py-2.5">
              {practicalNote}
            </p>

            {level.id !== 7 && (
              <button
                type="button"
                onClick={() => onTogglePractical(level.id)}
                className={`w-full flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors ${
                  practicalDone
                    ? 'bg-emerald-600 border-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-white border-amber-400 text-amber-950 hover:bg-amber-50'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {practicalDone
                  ? 'Zelf afgevinkt ✓ (klik om aan te passen)'
                  : 'Ik heb dit in SketchUp gedaan (zelf afvinken)'}
              </button>
            )}

            {/* Compact Learned + Next Step Footer */}
            <div className="border-t border-slate-200 pt-4 space-y-4">
              <div className="text-xs text-slate-600 space-y-1">
                <div className="font-semibold text-slate-900">Wat heb je geleerd?</div>
                {level.learnedSummary.map((item, idx) => (
                  <div key={idx}>• {item}</div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={onOpenGames}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 hover:text-amber-950 underline underline-offset-4"
                >
                  <Gamepad2 className="w-3.5 h-3.5" />
                  Korte pauze? Speel een spelletje
                </button>

                {nextEnabledLevel ? (
                  <button
                    type="button"
                    onClick={() => onNavigateLevel(nextEnabledLevel.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
                  >
                    Volgend level ({nextEnabledLevel.id})
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onGoToChecklist}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
                  >
                    <ClipboardCheck className="w-4 h-4" />
                    Naar eindcontrole
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
