import React from 'react';
import {
  Award,
  Box,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FolderCheck,
  Gamepad2,
  Lock,
  Play,
  Ruler,
  ShieldCheck,
  Shapes,
  SlidersHorizontal,
  Sparkles,
  Wrench,
  Zap,
} from 'lucide-react';
import { LEVELS } from '../data/levels';
import { MiniGameStats, StudentProgress, TeacherSettings } from '../types/game';

interface RoadmapViewProps {
  progress: StudentProgress;
  settings: TeacherSettings;
  onSelectLevel: (levelId: number) => void;
  onOpenGames: () => void;
  onOpenChecklist: () => void;
}

const LEVEL_EMBLEM: Record<number, React.ReactNode> = {
  1: <Ruler className="w-5 h-5 text-sky-700" />,
  2: <SlidersHorizontal className="w-5 h-5 text-sky-700" />,
  3: <Wrench className="w-5 h-5 text-sky-700" />,
  4: <Shapes className="w-5 h-5 text-sky-700" />,
  5: <Box className="w-5 h-5 text-sky-700" />,
  6: <Compass className="w-5 h-5 text-sky-700" />,
  7: <Sparkles className="w-5 h-5 text-amber-600" />,
  8: <FolderCheck className="w-5 h-5 text-emerald-700" />,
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
  onOpenChecklist,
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

  return (
    <div className="space-y-9">
      {/* Hero Banner */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="text-xs font-semibold text-sky-700">
              Oefenspel voor vmbo klas 1 · SketchUp 2026 Desktop (Windows)
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              SketchUp Avontuur: van start tot dobbelsteen
            </h1>
            <p className="text-base text-slate-700 max-w-2xl">
              Ga op missie van je eerste millimeter-tekening tot een echte 3D-dobbelsteen! Verdien badges met de opdrachten, speel tussendoor een 3D-spelletje en bouw de stappen echt na in SketchUp.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectLevel(progress.lastVisitedLevelId || 1)}
                className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 transition-colors"
              >
                <Play className="w-4 h-4" />
                Ga naar Level {progress.lastVisitedLevelId || 1}
              </button>
              <button
                type="button"
                onClick={onOpenGames}
                className="inline-flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-4 py-2.5 text-sm font-semibold text-amber-950 hover:bg-amber-100 transition-colors"
              >
                <Gamepad2 className="w-4 h-4 text-amber-700" />
                Speelhoek (2 spelletjes)
              </button>
              <button
                type="button"
                onClick={onOpenChecklist}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
              >
                <ClipboardCheck className="w-4 h-4 text-sky-700" />
                Eindcontrole
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 rounded-lg border border-slate-200 bg-slate-50 p-5 space-y-4">
            <div className="flex items-center justify-between text-xs border-b border-slate-200 pb-2.5">
              <span className="text-slate-600">Jouw bouwrang</span>
              <span className="font-bold text-sky-800">{rankTitle}</span>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1.5">
                <span>Voortgang routekaart</span>
                <span className="font-mono tabular-nums">{progressPct}%</span>
              </div>
              <div
                className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden"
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

            <div className="grid grid-cols-2 gap-3 pt-1 border-t border-slate-200">
              <div>
                <div className="text-xs text-slate-600">Automatische punten</div>
                <div className="text-lg font-bold font-mono text-slate-900 tabular-nums">
                  {totalAutoPoints} / {maxPossibleAutoPoints}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-600">Verdiende badges</div>
                <div className="text-lg font-bold font-mono text-slate-900 tabular-nums">
                  {earnedBadges.length} / {enabledLevels.length}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Level Roadmap Grid */}
      <section aria-labelledby="routekaart-titel" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="routekaart-titel" className="text-xl font-bold text-slate-900">
            Routekaart: 8 levels
          </h2>
          <p className="text-sm text-slate-600">
            Volg de route van Level 1 naar Level 8, of neem tussendoor een spel-pauze.
          </p>
        </div>

        {/* First Half: Levels 1-4 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {LEVELS.slice(0, 4).map((level) => {
            const isEnabled = settings.enabledLevels[level.id] !== false;
            const lp = progress.levels[level.id];
            const autoDone = lp && lp.earnedPoints >= level.maxAutoPoints;
            const practicalDone = lp?.practicalSelfChecked ?? false;
            const fullDone = autoDone && practicalDone;

            return (
              <div
                key={level.id}
                className={`flex flex-col justify-between rounded-xl border p-5 transition-transform duration-150 ${
                  !isEnabled
                    ? 'bg-slate-100 border-slate-200 opacity-70'
                    : fullDone
                    ? 'bg-emerald-50/40 border-emerald-300 hover:-translate-y-0.5'
                    : 'bg-white border-slate-200 hover:border-sky-400 hover:-translate-y-0.5'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-sky-50 border border-sky-200 flex items-center justify-center">
                      {LEVEL_EMBLEM[level.id]}
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-mono font-semibold text-sky-700 tabular-nums">
                        Level {level.id}
                      </div>
                      <div className="text-xs font-mono text-slate-500 tabular-nums">
                        {lp?.earnedPoints ?? 0}/{level.maxAutoPoints} pt
                      </div>
                    </div>
                  </div>

                  <h3 className="text-base font-semibold text-slate-900">{level.title}</h3>
                  <p className="mt-1 text-xs text-slate-600">{level.subtitle}</p>

                  {isEnabled ? (
                    <div className="mt-4 space-y-1 text-xs">
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <CheckCircle2
                          className={`w-3.5 h-3.5 shrink-0 ${
                            autoDone ? 'text-emerald-600' : 'text-slate-300'
                          }`}
                        />
                        <span>Oefening: {autoDone ? 'Gehaald' : 'Nog te doen'}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <CheckCircle2
                          className={`w-3.5 h-3.5 shrink-0 ${
                            practicalDone ? 'text-amber-600' : 'text-slate-300'
                          }`}
                        />
                        <span>
                          SketchUp-stap: {practicalDone ? 'Zelf afgevinkt' : 'Nog doen'}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-600">
                      <Lock className="w-3.5 h-3.5" />
                      <span>Uitgeschakeld door docent</span>
                    </div>
                  )}
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    disabled={!isEnabled}
                    onClick={() => onSelectLevel(level.id)}
                    className="w-full rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-sky-700 disabled:bg-slate-300 disabled:text-slate-600 transition-colors"
                  >
                    {!isEnabled
                      ? 'Niet beschikbaar'
                      : fullDone
                      ? 'Nog eens bekijken'
                      : 'Open level'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Playful Mid-Route Mini-Game Break Banner */}
        <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-lg bg-white border border-sky-200 flex items-center justify-center shrink-0">
              <Gamepad2 className="w-6 h-6 text-sky-600" />
            </div>
            <div>
              <div className="text-xs font-semibold text-sky-800">
                Tussendoor-uitdaging (na Level 4 of wanneer je zin hebt)
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Even bouwen of sprinten? Speel 3D Blokjes-Bouwer &amp; Gereedschap-Sprint
              </h3>
              <p className="text-xs text-slate-700 mt-0.5 tabular-nums">
                3D puzzels opgelost: <strong>{miniStats.blocksSolved.length}/5</strong> · Beste Sprint-score: <strong>{miniStats.sprintBestScore} pt</strong> (reeks {miniStats.sprintBestStreak}×)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenGames}
              className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-sky-700 whitespace-nowrap"
            >
              <Zap className="w-4 h-4" />
              Naar de Speelhoek
            </button>
          </div>
        </div>

        {/* Second Half: Levels 5-8 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {LEVELS.slice(4, 8).map((level) => {
            const isEnabled = settings.enabledLevels[level.id] !== false;
            const lp = progress.levels[level.id];
            const autoDone = lp && lp.earnedPoints >= level.maxAutoPoints;
            const practicalDone = lp?.practicalSelfChecked ?? false;
            const fullDone = autoDone && practicalDone;

            return (
              <div
                key={level.id}
                className={`flex flex-col justify-between rounded-xl border p-5 transition-transform duration-150 ${
                  !isEnabled
                    ? 'bg-slate-100 border-slate-200 opacity-70'
                    : fullDone
                    ? 'bg-emerald-50/40 border-emerald-300 hover:-translate-y-0.5'
                    : level.id === 7
                    ? 'bg-amber-50/30 border-amber-300 hover:border-amber-500 hover:-translate-y-0.5'
                    : 'bg-white border-slate-200 hover:border-sky-400 hover:-translate-y-0.5'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div
                      className={`w-10 h-10 rounded-lg border flex items-center justify-center ${
                        level.id === 7
                          ? 'bg-amber-50 border-amber-200'
                          : 'bg-sky-50 border-sky-200'
                      }`}
                    >
                      {LEVEL_EMBLEM[level.id]}
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-mono font-semibold text-sky-700 tabular-nums">
                        {level.id === 7 ? 'Eindopdracht · Lv 7' : `Level ${level.id}`}
                      </div>
                      <div className="text-xs font-mono text-slate-500 tabular-nums">
                        {lp?.earnedPoints ?? 0}/{level.maxAutoPoints} pt
                      </div>
                    </div>
                  </div>

                  <h3 className="text-base font-semibold text-slate-900">{level.title}</h3>
                  <p className="mt-1 text-xs text-slate-600">{level.subtitle}</p>

                  {isEnabled ? (
                    <div className="mt-4 space-y-1 text-xs">
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <CheckCircle2
                          className={`w-3.5 h-3.5 shrink-0 ${
                            autoDone ? 'text-emerald-600' : 'text-slate-300'
                          }`}
                        />
                        <span>Oefening: {autoDone ? 'Gehaald' : 'Nog te doen'}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <CheckCircle2
                          className={`w-3.5 h-3.5 shrink-0 ${
                            practicalDone ? 'text-amber-600' : 'text-slate-300'
                          }`}
                        />
                        <span>
                          SketchUp-stap: {practicalDone ? 'Zelf afgevinkt' : 'Nog doen'}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-600">
                      <Lock className="w-3.5 h-3.5" />
                      <span>Uitgeschakeld door docent</span>
                    </div>
                  )}
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    disabled={!isEnabled}
                    onClick={() => onSelectLevel(level.id)}
                    className="w-full rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-sky-700 disabled:bg-slate-300 disabled:text-slate-600 transition-colors"
                  >
                    {!isEnabled
                      ? 'Niet beschikbaar'
                      : fullDone
                      ? 'Nog eens bekijken'
                      : 'Open level'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Badges & Automatic vs Self Check Explanation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-1">Verdiende badges</h2>
          <p className="text-sm text-slate-600 mb-4">
            Je verdient een badge zodra je alle interactieve opdrachten van een level goed hebt gemaakt.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {LEVELS.map((l) => {
              const unlocked = (progress.levels[l.id]?.earnedPoints ?? 0) >= l.maxAutoPoints;
              return (
                <div
                  key={l.badge.id}
                  className={`rounded-lg border p-3 text-center ${
                    unlocked
                      ? 'bg-sky-50 border-sky-300 text-slate-900'
                      : 'bg-slate-50 border-slate-200 text-slate-400'
                  }`}
                >
                  <Award
                    className={`w-6 h-6 mx-auto mb-1.5 ${
                      unlocked ? 'text-sky-600' : 'text-slate-300'
                    }`}
                  />
                  <div className="text-xs font-semibold leading-tight">{l.badge.title}</div>
                  <div className="text-[11px] mt-0.5 leading-tight">Level {l.id}</div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Gegevens, privacy en controle
              </h2>
              <p className="mt-1 text-sm text-slate-700">
                Je hoeft geen account te maken of je naam in te vullen. Jouw voortgang wordt alleen op deze computer of laptop opgeslagen.
              </p>
              <p className="mt-2 text-xs text-slate-600">
                Let op: als je de browsergegevens verwijdert of de volgende les op een andere laptop werkt, start je voortgang weer opnieuw.
              </p>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-3 text-xs text-slate-700 space-y-1.5">
            <div>
              <strong>Wel automatisch gecontroleerd:</strong> quizvragen, template kiezen, oefenmenu, gereedschap koppelen, maten/straal invullen, opslaan-volgorde en de 3D-puzzels.
            </div>
            <div>
              <strong>Zelf afgevinkt (niet automatisch):</strong> alles wat je echt in SketchUp Desktop tekent. Laat je docent het resultaat controleren!
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
