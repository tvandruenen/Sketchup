export type AppView = 'roadmap' | 'level' | 'games' | 'checklist' | 'teacher';

export type ToolId =
  | 'select'
  | 'eraser'
  | 'line'
  | 'rectangle'
  | 'circle'
  | 'push_pull'
  | 'tape_measure'
  | 'orbit'
  | 'pan'
  | 'zoom';

export interface SketchUpToolInfo {
  id: ToolId;
  englishName: string;
  dutchSummary: string;
  shortAction: string;
  shortcut?: string;
  category: 'tekenen' | 'bewerken' | 'bekijken';
}

export interface BadgeInfo {
  id: string;
  title: string;
  description: string;
  levelId: number;
}

export interface GlossaryItem {
  term: string;
  explanation: string;
}

export interface LevelDefinition {
  id: number;
  title: string;
  subtitle: string;
  shortIntro: string;
  learningGoals: string[];
  glossary: GlossaryItem[];
  practicalTitle: string;
  practicalSteps: string[];
  practicalCheckNote: string;
  learnedSummary: string[];
  nextStepHint: string;
  badge: BadgeInfo;
  maxAutoPoints: number;
}

export interface DiceDimensions {
  sizeMm: number;
  dotDiameterMm: number;
  dotDepthMm: number;
}

export interface TeacherSettings {
  dice: DiceDimensions;
  enabledLevels: Record<number, boolean>;
  customIntros: Record<number, string>;
  customPracticalNotes: Record<number, string>;
}

export interface LevelProgress {
  autoCompletedTasks: string[];
  earnedPoints: number;
  practicalSelfChecked: boolean;
  diceStepsChecked: number[];
}

export interface MiniGameStats {
  blocksSolved: number[];
  sprintBestScore: number;
  sprintBestStreak: number;
  soundEnabled: boolean;
}

export type FontScale = 'normal' | 'large' | 'xlarge';

export interface ReadingPreferences {
  fontScale: FontScale;
  dyslexiaMode: boolean;
}

export interface StudentProgress {
  levels: Record<number, LevelProgress>;
  finalChecklist: Record<string, boolean>;
  lastVisitedLevelId: number;
  miniGames?: MiniGameStats;
}

export interface ChecklistItem {
  id: string;
  label: string;
  isDiceSizeItem?: boolean;
}
