import React from 'react';
import {
  Award,
  Box,
  CheckCircle2,
  ChevronRight,
  Compass,
  FolderCheck,
  Gamepad2,
  Lock,
  Play,
  Ruler,
  Shapes,
  SlidersHorizontal,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { LEVELS } from '../data/levels';
import { MiniGameStats, StudentProgress, TeacherSettings } from '../types/game';

interface RoadmapViewProps {
  progress: StudentProgress;
  settings: TeacherSettings;
  onSelectLevel: (levelId: number) => void;
  onOpenGames: () => void;
}

const LEVEL_EMBLEM: Record<number, React.ReactNode> = {
  1: <Ruler className="w-4 h-4 text-sky-700" />,
  2: <SlidersHorizontal className="w-4 h-4 text-sky-700" />,
  3: <Wrench className="w-4 h-4 text-sky-700" />,
  4: <Shapes className="w-4 h-4 text-sky-700" />,
  5: <Box className="w-4 h-4 text-sky-700" />,
  6: <Compass className="w-4 h-4 text-sky-700" />,
  7: <Sparkles className="w-4 h-4 text-amber-600" />,
  8: <FolderCheck className="w-4 h-4 text-emerald-700" />,
};

function getBuilderRank(points: number, blocksSolved: number): string {
  const total = points + blocksSolved * 10;
  if (total >= 180) return 'Dobbelsteen-Meester';
  if (total >= 110) return '3D Ontwerper';
  if (total >= 50) return 'Maatwerk-Bouwer';
  return 'Startende Ontdekker';
}

export const RoadmapView: React.FC<RoadmapViewProps> = ({
  progress,
  settings,
  onSelectLevel,
  onOpenGames,
}) => {
  const enabledLevels = LEVELS.filter((l) => settings.enabledLevels[l.id] !== false);
  const completedLevelsCount = enabledLevels.filter((l) => {
    const lp = progress.levels[l.id];
    return lp && lp.earnedPoints > 0 && lp.practicalSelfChecked;
  }).length;

  const totalAutoPoints = Object.values(progress.levels).reduce(
    (sum, lp) => sum + lp.earnedPoints,
    0
  );
  const maxPossibleAutoPoints = enabledLevels.reduce((sum, l) => sum + l.maxAutoPoints, 0);

  const earnedBadges = enabledLevels.filter((l) => {
    const lp = progress.levels[l.id];
    return lp && lp.earnedPoints >= l.maxAutoPoints;
  });

  const miniStats: MiniGameStats = progress.miniGames ?? {
    blocksSolved: [],
    sprintBestScore: 0,
    sprintBestStreak: 0,
    soundEnabled: true,
  };

  const progressPct =
    enabledLevels.length > 0
      ? Math.round((completedLevelsCount / enabledLevels.length) * 100)
      : 0;

  const rankTitle = getBuilderRank(totalAutoPoints, miniStats.blocksSolved.length);

  const renderLevelCard = (level: (typeof LEVELS)[number]) => {
    const isEnabled = settings.enabledLevels[level.id] !== false;
    const lp = progress.levels[level.id];
    const autoDone = lp && lp.earnedPoints >= level.maxAutoPoints;
    const practicalDone = lp?.practicalSelfChecked ?? false;
    const fullDone = autoDone && practicalDone;

    return (
      <button
        key={level.id}
        type="button"
        disabled={!isEnabled}
        onClick={() => onSelectLevel(level.id)}
        className={`w-full text-left rounded-xl border p-4 transition-colors flex items-center justify-between gap-3 ${
          !isEnabled
            ? 'bg-slate-100 border-slate-200 opacity-65 cursor-not-allowed'
            : fullDone
            ? 'bg-emerald-50/50 border-emerald-300 hover:border-emerald-400'
            : level.id === 7
            ? 'bg-amber-50/30 border-amber-300 hover:border-amber-500'
            : 'bg-white border-slate-200 hover:border-sky-400'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${
              level.id === 7 ? 'bg-amber-50 border-amber-200' : 'bg-sky-50 border-sky-200'
            }`}
          >
            {LEVEL_EMBLEM[level.id]}
          </div>

          <div className="min-w-0">
            <div className="text-xs font-mono text-slate-500 tabular-nums">
              Level {level.id} · {lp?.earnedPoints ?? 0}/{level.maxAutoPoints} pt
            </div>
            <div className="text-sm font-bold text-slate-900 truncate">{level.title}</div>
            <div className="text-xs text-slate-600 truncate">{level.subtitle}</div>
          </div>
        </div>

        <div className="shrink-0 flex items-center gap-1.5 text-xs font-semibold">
          {!isEnabled ? (
            <Lock className="w-4 h-4 text-slate-400" />
          ) : fullDone ? (
            <span className="inline-flex items-center gap-1 text-emerald-700">
              <CheckCircle2 className="w-4 h-4" />
              Klaar
            </span>
          ) : (
            <ChevronRight className="w-4 h-4 text-slate-400" />
          )}
        </div>
      </button>
    );
  };

  return (
    <div className="space-y-6">
      {/* Compact Hero + Progress */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-xl font-bold text-slate-900">
              Van start tot dobbelsteen
            </h1>
            <p className="text-sm text-slate-600">
              Zet dit venster naast SketchUp en werk de 8 levels stap voor stap af.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectLevel(progress.lastVisitedLevelId || 1)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700 shrink-0"
          >
            <Play className="w-4 h-4" />
            Start Level {progress.lastVisitedLevelId || 1}
          </button>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-100">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 tabular-nums">
            <span>
              Voortgang: <strong className="text-slate-900">{progressPct}%</strong> ·{' '}
              <strong className="text-slate-900">{totalAutoPoints}</strong>/{maxPossibleAutoPoints} pt
            </span>
            <span>
              Rang: <strong className="text-sky-800">{rankTitle}</strong> ·{' '}
              <strong className="text-slate-900">{earnedBadges.length}</strong>/{enabledLevels.length} badges
            </span>
          </div>
          <div
            className="h-2 w-full rounded-full bg-slate-200 overflow-hidden"
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full bg-sky-600 transition-all duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </section>

      {/* Levels 1-4 */}
      <section aria-label="Levels 1 tot en met 4" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {LEVELS.slice(0, 4).map(renderLevelCard)}
      </section>

      {/* Compact Mini-Game Break */}
      <section className="rounded-xl border border-sky-200 bg-sky-50/70 p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-white border border-sky-200 flex items-center justify-center shrink-0">
            <Gamepad2 className="w-5 h-5 text-sky-600" />
          </div>
          <div>
            <div className="text-sm font-bold text-slate-900">
              Speelhoek: 3D-puzzels &amp; knoppensprint
            </div>
            <div className="text-xs text-slate-600 tabular-nums">
              {miniStats.blocksSolved.length}/5 puzzels · Beste sprint: {miniStats.sprintBestScore} pt
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenGames}
          className="rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-sky-700 whitespace-nowrap"
        >
          Speel tussendoor
        </button>
      </section>

      {/* Levels 5-8 */}
      <section aria-label="Levels 5 tot en met 8" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {LEVELS.slice(4, 8).map(renderLevelCard)}
      </section>

      {/* Compact Badges & Privacy */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-bold text-slate-900">Verdiende badges</h2>
          <span className="text-xs text-slate-500 tabular-nums">
            {earnedBadges.length}/{LEVELS.length}
          </span>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
          {LEVELS.map((l) => {
            const unlocked = (progress.levels[l.id]?.earnedPoints ?? 0) >= l.maxAutoPoints;
            return (
              <div
                key={l.badge.id}
                title={`${l.badge.title}: ${l.badge.description}`}
                className={`rounded-lg border p-2 text-center ${
                  unlocked
                    ? 'bg-sky-50 border-sky-300 text-slate-900'
                    : 'bg-slate-50 border-slate-200 text-slate-400'
                }`}
              >
                <Award
                  className={`w-4 h-4 mx-auto ${
                    unlocked ? 'text-sky-600' : 'text-slate-300'
                  }`}
                />
                <div className="text-[10px] font-mono mt-1">L{l.id}</div>
              </div>
            );
          })}
        </div>

        <details className="text-xs text-slate-600 border-t border-slate-100 pt-3">
          <summary className="cursor-pointer font-medium text-slate-700 hover:text-slate-900">
            Privacy &amp; wat wel/niet automatisch wordt gecontroleerd
          </summary>
          <div className="mt-2 space-y-1.5">
            <p>
              Geen account nodig: voortgang blijft alleen op dit apparaat bewaard (verdwijnt als browsergegevens worden gewist of op een andere laptop).
            </p>
            <p>
              <strong>Automatisch:</strong> quizzen, oefenmenu, knoppen koppelen, maten/straal, tegenover-7 en opslaan-volgorde.{' '}
              <strong>Zelf afgevinkt:</strong> alles wat je echt in SketchUp Desktop tekent.
            </p>
          </div>
        </details>
      </section>
    </div>
  );
};
