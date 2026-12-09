import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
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
  const level = LEVELS.find((l) => l.id === levelId) ?? LEVELS[0];
  const introText = settings.customIntros[level.id]?.trim() || level.shortIntro;
  const practicalNote =
    settings.customPracticalNotes[level.id]?.trim() || level.practicalCheckNote;

  const nextEnabledLevel = LEVELS.find(
    (l) => l.id > level.id && settings.enabledLevels[l.id] !== false
  );
  const prevEnabledLevel = [...LEVELS]
    .reverse()
    .find((l) => l.id < level.id && settings.enabledLevels[l.id] !== false);

  const badgeEarned = levelProgress.earnedPoints >= level.maxAutoPoints;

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
          />
        );
      case 8:
        return <Level8Exercise {...commonProps} />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Breadcrumb & Level Navigation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToRoadmap}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-sky-700"
        >
          <ArrowLeft className="w-4 h-4" />
          Terug naar routekaart
        </button>

        <div className="flex items-center gap-3 text-xs text-slate-600">
          <span className="font-mono font-semibold text-slate-900 tabular-nums">
            Score dit level: {levelProgress.earnedPoints} / {level.maxAutoPoints} punten
          </span>
          {badgeEarned && (
            <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
              <Award className="w-4 h-4" />
              Badge verdiend: {level.badge.title}
            </span>
          )}
        </div>
      </div>

      {/* Main 2-Zone Learning Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Zone: Explanation, Goals, Glossary */}
        <aside className="lg:col-span-5 space-y-5">
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <div>
              <div className="text-xs font-mono font-semibold text-sky-700">
                Level {level.id} van {LEVELS.length}
              </div>
              <h1 className="mt-1 text-2xl font-bold text-slate-900">{level.title}</h1>
              <p className="text-sm text-slate-600">{level.subtitle}</p>
            </div>

            <p className="text-sm text-slate-800 leading-relaxed">{introText}</p>

            <div className="border-t border-slate-200 pt-4">
              <h2 className="text-xs font-semibold text-slate-900 mb-2">
                Dit leer je in dit level:
              </h2>
              <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-5">
                {level.learningGoals.map((goal, idx) => (
                  <li key={idx}>{goal}</li>
                ))}
              </ul>
            </div>

            {level.glossary.length > 0 && (
              <div className="border-t border-slate-200 pt-4">
                <h2 className="flex items-center gap-1.5 text-xs font-semibold text-slate-900 mb-2">
                  <BookOpen className="w-3.5 h-3.5 text-sky-700" />
                  Korte uitleg van woorden
                </h2>
                <dl className="space-y-2">
                  {level.glossary.map((item) => (
                    <div key={item.term} className="text-xs text-slate-700">
                      <dt className="font-semibold text-slate-900 inline">{item.term}: </dt>
                      <dd className="inline">{item.explanation}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>

          {/* Extra Reference Card for Level 3 Tools */}
          {level.id === 3 && (
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
              <h2 className="text-sm font-semibold text-slate-900">
                Overzicht van de 10 gereedschappen
              </h2>
              <p className="text-xs text-slate-600">
                Zelfgemaakte spiekbrief (geen officiële SketchUp-iconen).
              </p>
              <div className="grid grid-cols-2 gap-2">
                {SKETCHUP_TOOLS.map((tool) => (
                  <div
                    key={tool.id}
                    className="flex items-center gap-2 rounded-md border border-slate-200 bg-slate-50 p-2"
                  >
                    <CustomToolIllustration toolId={tool.id} className="w-8 h-8 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-900 truncate">
                        {tool.englishName}
                      </div>
                      <div className="text-[11px] text-slate-600 truncate">
                        {tool.shortcut}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Practical Task in Real SketchUp Desktop */}
          <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-6 space-y-3">
            <div className="flex items-center gap-2 text-amber-900">
              <Monitor className="w-5 h-5 shrink-0" />
              <h2 className="text-base font-bold">{level.practicalTitle}</h2>
            </div>

            <ol className="space-y-2 text-sm text-slate-800 list-decimal pl-5">
              {level.practicalSteps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>

            <p className="text-xs text-amber-950 bg-amber-100/70 rounded-md px-3 py-2">
              {practicalNote}
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onTogglePractical(level.id)}
                className={`w-full flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors ${
                  levelProgress.practicalSelfChecked
                    ? 'bg-emerald-600 border-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-white border-amber-400 text-amber-950 hover:bg-amber-100'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {levelProgress.practicalSelfChecked
                  ? 'Zelf afgevinkt (klik om aan te passen)'
                  : 'Ik heb dit in SketchUp gedaan (zelf afvinken)'}
              </button>
            </div>
          </div>
        </aside>

        {/* Right Zone: Interactive Exercises */}
        <main className="lg:col-span-7 space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            {renderExercise()}
          </div>

          {/* Learned Summary & Next Step */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Wat heb je geleerd in Level {level.id}?
              </h2>
              <ul className="mt-2 space-y-1 text-sm text-slate-700 list-disc pl-5">
                {level.learnedSummary.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="border-t border-slate-200 pt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-slate-600">{level.nextStepHint}</p>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={onOpenGames}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2 text-sm font-semibold text-amber-950 hover:bg-amber-100"
                >
                  <Gamepad2 className="w-4 h-4 text-amber-700" />
                  Tussendoor-spelletje
                </button>

                {prevEnabledLevel && (
                  <button
                    type="button"
                    onClick={() => onNavigateLevel(prevEnabledLevel.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Vorig level
                  </button>
                )}

                {nextEnabledLevel ? (
                  <button
                    type="button"
                    onClick={() => onNavigateLevel(nextEnabledLevel.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
                  >
                    Naar Level {nextEnabledLevel.id}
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
        </main>
      </div>
    </div>
  );
};
