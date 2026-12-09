import { useEffect, useState } from 'react';
import {
  createInitialProgress,
  DEFAULT_TEACHER_SETTINGS,
  LEVELS,
} from './data/levels';
import { AppView, MiniGameStats, StudentProgress, TeacherSettings } from './types/game';
import { RoadmapView } from './components/RoadmapView';
import { LevelRunner } from './components/LevelRunner';
import { MiniGamesView } from './components/MiniGamesView';
import { FinalChecklistView } from './components/FinalChecklistView';
import { TeacherSettingsView } from './components/TeacherSettingsView';
import { playTone } from './utils/soundFx';

const PROGRESS_STORAGE_KEY = 'sketchup_avontuur_progress_v1';
const SETTINGS_STORAGE_KEY = 'sketchup_avontuur_teacher_v1';

const DEFAULT_MINI_STATS: MiniGameStats = {
  blocksSolved: [],
  sprintBestScore: 0,
  sprintBestStreak: 0,
  soundEnabled: true,
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [view, setView] = useState<AppView>('roadmap');
  const [activeLevelId, setActiveLevelId] = useState<number>(1);
  const [progress, setProgress] = useState<StudentProgress>(() =>
    loadFromStorage<StudentProgress>(PROGRESS_STORAGE_KEY, createInitialProgress())
  );
  const [settings, setSettings] = useState<TeacherSettings>(() =>
    loadFromStorage<TeacherSettings>(SETTINGS_STORAGE_KEY, DEFAULT_TEACHER_SETTINGS)
  );

  const miniStats: MiniGameStats = progress.miniGames ?? DEFAULT_MINI_STATS;

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [progress]);

  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [settings]);

  const openLevel = (levelId: number) => {
    const fallbackEnabled =
      LEVELS.find((l) => settings.enabledLevels[l.id] !== false)?.id ?? 1;
    const targetId = settings.enabledLevels[levelId] !== false ? levelId : fallbackEnabled;
    setActiveLevelId(targetId);
    setProgress((prev) => ({ ...prev, lastVisitedLevelId: targetId }));
    setView('level');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openGames = () => {
    setView('games');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteAutoTask = (levelId: number, taskId: string, points: number) => {
    setProgress((prev) => {
      const current = prev.levels[levelId] ?? {
        autoCompletedTasks: [],
        earnedPoints: 0,
        practicalSelfChecked: false,
        diceStepsChecked: [],
      };
      if (current.autoCompletedTasks.includes(taskId)) {
        return prev;
      }
      const levelMax = LEVELS.find((l) => l.id === levelId)?.maxAutoPoints ?? 100;
      const nextPoints = Math.min(levelMax, current.earnedPoints + points);
      playTone(nextPoints >= levelMax ? 'win' : 'correct', prev.miniGames?.soundEnabled ?? true);
      return {
        ...prev,
        levels: {
          ...prev.levels,
          [levelId]: {
            ...current,
            autoCompletedTasks: [...current.autoCompletedTasks, taskId],
            earnedPoints: nextPoints,
          },
        },
      };
    });
  };

  const handleTogglePractical = (levelId: number) => {
    setProgress((prev) => {
      const current = prev.levels[levelId] ?? {
        autoCompletedTasks: [],
        earnedPoints: 0,
        practicalSelfChecked: false,
        diceStepsChecked: [],
      };
      const nextChecked = !current.practicalSelfChecked;
      if (nextChecked) {
        playTone('click', prev.miniGames?.soundEnabled ?? true);
      }
      return {
        ...prev,
        levels: {
          ...prev.levels,
          [levelId]: {
            ...current,
            practicalSelfChecked: nextChecked,
          },
        },
      };
    });
  };

  const handleToggleDiceStep = (stepNumber: number) => {
    setProgress((prev) => {
      const current = prev.levels[7] ?? {
        autoCompletedTasks: [],
        earnedPoints: 0,
        practicalSelfChecked: false,
        diceStepsChecked: [],
      };
      const exists = current.diceStepsChecked.includes(stepNumber);
      const nextSteps = exists
        ? current.diceStepsChecked.filter((n) => n !== stepNumber)
        : [...current.diceStepsChecked, stepNumber].sort((a, b) => a - b);
      if (!exists) {
        playTone(nextSteps.length === 9 ? 'win' : 'click', prev.miniGames?.soundEnabled ?? true);
      }
      return {
        ...prev,
        levels: {
          ...prev.levels,
          7: {
            ...current,
            diceStepsChecked: nextSteps,
            practicalSelfChecked: nextSteps.length === 9 ? true : current.practicalSelfChecked,
          },
        },
      };
    });
  };

  const handleToggleSound = () => {
    setProgress((prev) => {
      const cur = prev.miniGames ?? DEFAULT_MINI_STATS;
      return {
        ...prev,
        miniGames: {
          ...cur,
          soundEnabled: !cur.soundEnabled,
        },
      };
    });
  };

  const handleSolveBlockPuzzle = (puzzleId: number) => {
    setProgress((prev) => {
      const cur = prev.miniGames ?? DEFAULT_MINI_STATS;
      if (cur.blocksSolved.includes(puzzleId)) return prev;
      return {
        ...prev,
        miniGames: {
          ...cur,
          blocksSolved: [...cur.blocksSolved, puzzleId],
        },
      };
    });
  };

  const handleUpdateSprintBest = (score: number, streak: number) => {
    setProgress((prev) => {
      const cur = prev.miniGames ?? DEFAULT_MINI_STATS;
      return {
        ...prev,
        miniGames: {
          ...cur,
          sprintBestScore: Math.max(cur.sprintBestScore, score),
          sprintBestStreak: Math.max(cur.sprintBestStreak, streak),
        },
      };
    });
  };

  const handleToggleChecklistItem = (id: string) => {
    setProgress((prev) => ({
      ...prev,
      finalChecklist: {
        ...prev.finalChecklist,
        [id]: !prev.finalChecklist[id],
      },
    }));
  };

  const handleResetProgress = () => {
    const fresh = createInitialProgress();
    setProgress(fresh);
    setActiveLevelId(1);
  };

  const currentLevelProgress = progress.levels[activeLevelId] ?? {
    autoCompletedTasks: [],
    earnedPoints: 0,
    practicalSelfChecked: false,
    diceStepsChecked: [],
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Compact 3-Zone Top Bar suitable for half-screen (~600-768px) */}
      <header className="border-b border-slate-200 bg-white">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setView('roadmap')}
            className="text-base font-bold tracking-tight text-slate-900 hover:text-sky-700 whitespace-nowrap shrink-0"
          >
            SketchUp Avontuur
          </button>

          <nav
            aria-label="Hoofdnavigatie"
            className="hidden sm:flex items-center gap-4 text-xs font-medium text-slate-600"
          >
            <button
              type="button"
              onClick={() => setView('roadmap')}
              className={`whitespace-nowrap shrink-0 hover:text-slate-900 ${
                view === 'roadmap' ? 'text-sky-700 underline underline-offset-4' : ''
              }`}
            >
              Route
            </button>
            <button
              type="button"
              onClick={openGames}
              className={`whitespace-nowrap shrink-0 hover:text-slate-900 ${
                view === 'games' ? 'text-sky-700 underline underline-offset-4' : ''
              }`}
            >
              Spelletjes
            </button>
            <button
              type="button"
              onClick={() => setView('checklist')}
              className={`whitespace-nowrap shrink-0 hover:text-slate-900 ${
                view === 'checklist' ? 'text-sky-700 underline underline-offset-4' : ''
              }`}
            >
              Controle
            </button>
            <button
              type="button"
              onClick={() => setView('teacher')}
              className={`whitespace-nowrap shrink-0 hover:text-slate-900 ${
                view === 'teacher' ? 'text-sky-700 underline underline-offset-4' : ''
              }`}
            >
              Docent
            </button>
          </nav>

          <button
            type="button"
            onClick={() => openLevel(progress.lastVisitedLevelId || 1)}
            className="rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 whitespace-nowrap shrink-0"
          >
            Level {progress.lastVisitedLevelId || 1}
          </button>
        </div>

        {/* Tiny screen fallback */}
        <nav
          aria-label="Mobiele navigatie"
          className="flex sm:hidden items-center justify-around border-t border-slate-100 px-2 py-2 text-xs font-medium text-slate-700"
        >
          <button type="button" onClick={() => setView('roadmap')} className={view === 'roadmap' ? 'text-sky-700 font-semibold' : ''}>
            Route
          </button>
          <button type="button" onClick={openGames} className={view === 'games' ? 'text-sky-700 font-semibold' : ''}>
            Spelletjes
          </button>
          <button type="button" onClick={() => setView('checklist')} className={view === 'checklist' ? 'text-sky-700 font-semibold' : ''}>
            Controle
          </button>
          <button type="button" onClick={() => setView('teacher')} className={view === 'teacher' ? 'text-sky-700 font-semibold' : ''}>
            Docent
          </button>
        </nav>
      </header>

      {/* Half-screen friendly single-column workspace */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-6">
        {view === 'roadmap' && (
          <RoadmapView
            progress={progress}
            settings={settings}
            onSelectLevel={openLevel}
            onOpenGames={openGames}
          />
        )}

        {view === 'level' && (
          <LevelRunner
            levelId={activeLevelId}
            levelProgress={currentLevelProgress}
            settings={settings}
            onCompleteAutoTask={handleCompleteAutoTask}
            onTogglePractical={handleTogglePractical}
            onToggleDiceStep={handleToggleDiceStep}
            onNavigateLevel={openLevel}
            onBackToRoadmap={() => setView('roadmap')}
            onOpenGames={openGames}
            onGoToChecklist={() => setView('checklist')}
          />
        )}

        {view === 'games' && (
          <MiniGamesView
            stats={miniStats}
            onToggleSound={handleToggleSound}
            onSolveBlockPuzzle={handleSolveBlockPuzzle}
            onUpdateSprintBest={handleUpdateSprintBest}
            onBackToRoadmap={() => setView('roadmap')}
          />
        )}

        {view === 'checklist' && (
          <FinalChecklistView
            progress={progress}
            settings={settings}
            onToggleChecklistItem={handleToggleChecklistItem}
            onBackToRoadmap={() => setView('roadmap')}
          />
        )}

        {view === 'teacher' && (
          <TeacherSettingsView
            settings={settings}
            onSaveSettings={setSettings}
            onResetStudentProgress={handleResetProgress}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-3xl mx-auto px-4 py-3 text-[11px] text-slate-500 flex flex-wrap justify-between gap-2">
          <span>SketchUp Avontuur · Oefenspel naast SketchUp 2026</span>
          <span>Voortgang lokaal opgeslagen (geen account)</span>
        </div>
      </footer>
    </div>
  );
}
