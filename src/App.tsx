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
      {/* Strict 3-Zone Top Bar */}
      <header className="border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Title */}
          <button
            type="button"
            onClick={() => setView('roadmap')}
            className="text-lg font-bold tracking-tight text-slate-900 hover:text-sky-700 whitespace-nowrap shrink-0"
          >
            SketchUp Avontuur
          </button>

          {/* Zone 2: 5 Concise Nav Links */}
          <nav
            aria-label="Hoofdnavigatie"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <button
              type="button"
              onClick={() => setView('roadmap')}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 ${
                view === 'roadmap' ? 'text-sky-700 underline underline-offset-4' : ''
              }`}
            >
              Routekaart
            </button>
            <button
              type="button"
              onClick={() => openLevel(progress.lastVisitedLevelId || activeLevelId)}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 ${
                view === 'level' ? 'text-sky-700 underline underline-offset-4' : ''
              }`}
            >
              Huidig level
            </button>
            <button
              type="button"
              onClick={openGames}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 ${
                view === 'games' ? 'text-sky-700 underline underline-offset-4' : ''
              }`}
            >
              Spelletjes
            </button>
            <button
              type="button"
              onClick={() => setView('checklist')}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 ${
                view === 'checklist' ? 'text-sky-700 underline underline-offset-4' : ''
              }`}
            >
              Eindcontrole
            </button>
            <button
              type="button"
              onClick={() => setView('teacher')}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 ${
                view === 'teacher' ? 'text-sky-700 underline underline-offset-4' : ''
              }`}
            >
              Docent
            </button>
          </nav>

          {/* Zone 3: Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => openLevel(progress.lastVisitedLevelId || 1)}
              className="rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0"
            >
              Verder leren
            </button>
          </div>
        </div>

        {/* Mobile Secondary Nav Row */}
        <nav
          aria-label="Mobiele navigatie"
          className="flex md:hidden items-center justify-around border-t border-slate-100 px-2 py-2 text-xs font-medium text-slate-700"
        >
          <button
            type="button"
            onClick={() => setView('roadmap')}
            className={view === 'roadmap' ? 'text-sky-700 font-semibold' : ''}
          >
            Routekaart
          </button>
          <button
            type="button"
            onClick={() => openLevel(progress.lastVisitedLevelId || activeLevelId)}
            className={view === 'level' ? 'text-sky-700 font-semibold' : ''}
          >
            Level {activeLevelId}
          </button>
          <button
            type="button"
            onClick={openGames}
            className={view === 'games' ? 'text-sky-700 font-semibold' : ''}
          >
            Spelletjes
          </button>
          <button
            type="button"
            onClick={() => setView('checklist')}
            className={view === 'checklist' ? 'text-sky-700 font-semibold' : ''}
          >
            Eindcontrole
          </button>
          <button
            type="button"
            onClick={() => setView('teacher')}
            className={view === 'teacher' ? 'text-sky-700 font-semibold' : ''}
          >
            Docent
          </button>
        </nav>
      </header>

      {/* Main Content Container */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
        {view === 'roadmap' && (
          <RoadmapView
            progress={progress}
            settings={settings}
            onSelectLevel={openLevel}
            onOpenGames={openGames}
            onOpenChecklist={() => setView('checklist')}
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
      </div>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>SketchUp Avontuur · Oefenspel voor vmbo klas 1 naast SketchUp 2026 Desktop</span>
          <span>Voortgang wordt lokaal op dit apparaat opgeslagen (geen account nodig)</span>
        </div>
      </footer>
    </div>
  );
}
