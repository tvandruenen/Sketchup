import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  Box,
  CheckCircle2,
  Flame,
  Gamepad2,
  HelpCircle,
  RotateCcw,
  Trophy,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { SKETCHUP_TOOLS } from '../data/levels';
import { MiniGameStats, ToolId } from '../types/game';
import { playTone } from '../utils/soundFx';
import { CustomToolIllustration } from './illustrations/SketchUpIllustrations';

interface MiniGamesViewProps {
  stats: MiniGameStats;
  onToggleSound: () => void;
  onSolveBlockPuzzle: (puzzleId: number) => void;
  onUpdateSprintBest: (score: number, streak: number) => void;
  onBackToRoadmap: () => void;
}

/* =========================================================
 * SPEL 1 DATA: 3D BLOKJES-BOUWER (RUIMTELIJK INZICHT)
 * ========================================================= */
interface BlockPuzzle {
  id: number;
  name: string;
  difficulty: string;
  hint: string;
  // 3x3 target heights [row][col] (0..3)
  sampleSolution: number[][];
}

const BLOCK_PUZZLES: BlockPuzzle[] = [
  {
    id: 1,
    name: 'De Trap',
    difficulty: 'Makkelijk',
    hint: 'Maak de linkerkolom 1 blok hoog, het midden 2 blokken hoog en rechts 3 blokken hoog.',
    sampleSolution: [
      [1, 2, 3],
      [1, 2, 3],
      [1, 2, 3],
    ],
  },
  {
    id: 2,
    name: 'De Toren in de Hoek',
    difficulty: 'Makkelijk',
    hint: 'Zet achteraan rechts een toren van 3 hoog, en laat de voorste rij laag (1 hoog).',
    sampleSolution: [
      [1, 1, 3],
      [1, 2, 2],
      [1, 1, 1],
    ],
  },
  {
    id: 3,
    name: 'De Poort',
    difficulty: 'Gemiddeld',
    hint: 'Links en rechts moeten hoog zijn (3), en in het midden blijft hij laag (1).',
    sampleSolution: [
      [3, 1, 3],
      [3, 1, 3],
      [2, 1, 2],
    ],
  },
  {
    id: 4,
    name: 'De Piramide',
    difficulty: 'Gemiddeld',
    hint: 'Het middelste vakje is het hoogste punt (3), en de randen zijn 1 hoog.',
    sampleSolution: [
      [1, 1, 1],
      [1, 3, 1],
      [1, 1, 1],
    ],
  },
  {
    id: 5,
    name: 'Het Kasteel',
    difficulty: 'Meesterbouwer',
    hint: 'Vier hoge hoektorens (3 hoog) en lage muren ertussen (1 of 2 hoog).',
    sampleSolution: [
      [3, 1, 3],
      [1, 2, 1],
      [3, 1, 3],
    ],
  },
];

function computeFrontProfile(grid: number[][]): number[] {
  // Columns c = 0, 1, 2 -> max height across all rows r
  return [0, 1, 2].map((c) => Math.max(grid[0][c], grid[1][c], grid[2][c]));
}

function computeSideProfile(grid: number[][]): number[] {
  // Rows r = 2, 1, 0 (front to back) -> max height across all cols c
  return [2, 1, 0].map((r) => Math.max(grid[r][0], grid[r][1], grid[r][2]));
}

function profilesEqual(a: number[], b: number[]): boolean {
  return a[0] === b[0] && a[1] === b[1] && a[2] === b[2];
}

/* =========================================================
 * SPEL 2 DATA: GEREEDSCHAP-SPRINT
 * ========================================================= */
interface SprintQuestion {
  prompt: string;
  correctTool: ToolId;
  options: ToolId[];
  explanation: string;
}

const SPRINT_BANK: SprintQuestion[] = [
  {
    prompt: 'Je hebt een vierkant getekend en wilt er nu een 3D-kubus van maken!',
    correctTool: 'push_pull',
    options: ['push_pull', 'rectangle', 'eraser', 'orbit'],
    explanation: 'Push/Pull trekt elk plat vlak omhoog of duwt het naar binnen.',
  },
  {
    prompt: 'Oeps! Er steekt een los lijntje uit dat weg moet.',
    correctTool: 'eraser',
    options: ['select', 'eraser', 'tape_measure', 'pan'],
    explanation: 'Met Eraser gum je losse lijnen of hulplijnen weg.',
  },
  {
    prompt: 'Je wilt snel een rechthoek van 40 × 20 mm tekenen.',
    correctTool: 'rectangle',
    options: ['line', 'circle', 'rectangle', 'push_pull'],
    explanation: 'Met Rectangle teken je in één keer een vierkant of rechthoek.',
  },
  {
    prompt: 'Je wilt op een dobbelsteen een stip van 4 mm doorsnede tekenen.',
    correctTool: 'circle',
    options: ['circle', 'rectangle', 'zoom', 'select'],
    explanation: 'Met Circle teken je ronde stippen (vergeet niet: typ de straal!).',
  },
  {
    prompt: 'Je wilt de achterkant van je dobbelsteen bekijken om daar stippen te maken.',
    correctTool: 'orbit',
    options: ['pan', 'zoom', 'orbit', 'tape_measure'],
    explanation: 'Orbit draait de camera helemaal rondom je model.',
  },
  {
    prompt: 'Je wilt een stippellijn (hulplijn) uitzetten op 7,5 mm vanaf de rand.',
    correctTool: 'tape_measure',
    options: ['line', 'tape_measure', 'eraser', 'select'],
    explanation: 'Tape Measure meet afstanden én trekt hulplijnen vanaf een rand.',
  },
  {
    prompt: 'Je wilt een driehoek tekenen met drie rechte lijnen.',
    correctTool: 'line',
    options: ['rectangle', 'circle', 'line', 'push_pull'],
    explanation: 'Met Line teken je losse rechte lijnen van punt naar punt.',
  },
  {
    prompt: 'Je tekening staat een beetje links uit beeld: schuif het scherm opzij zonder te draaien.',
    correctTool: 'pan',
    options: ['orbit', 'pan', 'zoom', 'select'],
    explanation: 'Pan schuift je beeld horizontaal of verticaal zonder te draaien.',
  },
  {
    prompt: 'Het kruispunt voor de stip is te klein op je scherm. Haal het dichterbij!',
    correctTool: 'zoom',
    options: ['zoom', 'orbit', 'pan', 'tape_measure'],
    explanation: 'Zoom haalt je tekening dichterbij of verder weg.',
  },
  {
    prompt: 'Je wilt eerst een lijn of vlak aanwijzen voordat je verdergaat.',
    correctTool: 'select',
    options: ['select', 'eraser', 'line', 'circle'],
    explanation: 'Met het pijltje Select kies of wijs je onderdelen aan.',
  },
];

export const MiniGamesView: React.FC<MiniGamesViewProps> = ({
  stats,
  onToggleSound,
  onSolveBlockPuzzle,
  onUpdateSprintBest,
  onBackToRoadmap,
}) => {
  const [activeTab, setActiveTab] = useState<'blocks' | 'sprint'>('blocks');

  /* ---- SPEL 1 STATE ---- */
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [grid, setGrid] = useState<number[][]>([
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
  ]);
  const [toolMode, setToolMode] = useState<'up' | 'down'>('up');
  const [showHint, setShowHint] = useState(false);

  const currentPuzzle = BLOCK_PUZZLES[puzzleIdx];
  const targetFront = computeFrontProfile(currentPuzzle.sampleSolution);
  const targetSide = computeSideProfile(currentPuzzle.sampleSolution);
  const userFront = computeFrontProfile(grid);
  const userSide = computeSideProfile(grid);
  const frontMatches = profilesEqual(userFront, targetFront);
  const sideMatches = profilesEqual(userSide, targetSide);
  const puzzleSolved = frontMatches && sideMatches;

  useEffect(() => {
    if (puzzleSolved && !stats.blocksSolved.includes(currentPuzzle.id)) {
      playTone('win', stats.soundEnabled);
      onSolveBlockPuzzle(currentPuzzle.id);
    }
  }, [puzzleSolved, currentPuzzle.id, stats.blocksSolved, stats.soundEnabled, onSolveBlockPuzzle]);

  const adjustCell = (r: number, c: number, deltaOverride?: number) => {
    const delta = deltaOverride ?? (toolMode === 'up' ? 1 : -1);
    setGrid((prev) => {
      const next = prev.map((row) => [...row]);
      const cur = next[r][c];
      if (delta > 0) {
        next[r][c] = cur >= 3 ? 0 : cur + 1;
      } else {
        next[r][c] = cur <= 0 ? 0 : cur - 1;
      }
      return next;
    });
    playTone('click', stats.soundEnabled);
  };

  const resetGrid = () => {
    setGrid([
      [0, 0, 0],
      [0, 0, 0],
      [0, 0, 0],
    ]);
    setShowHint(false);
  };

  /* ---- SPEL 2 STATE ---- */
  const [sprintPhase, setSprintPhase] = useState<'MENU' | 'PLAYING' | 'SUMMARY'>('MENU');
  const [sprintQIndex, setSprintQIndex] = useState(0);
  const [sprintScore, setSprintScore] = useState(0);
  const [sprintStreak, setSprintStreak] = useState(0);
  const [sprintMaxStreak, setSprintMaxStreak] = useState(0);
  const [sprintLastFeedback, setSprintLastFeedback] = useState<{
    correct: boolean;
    text: string;
  } | null>(null);

  const startSprint = () => {
    setSprintPhase('PLAYING');
    setSprintQIndex(0);
    setSprintScore(0);
    setSprintStreak(0);
    setSprintMaxStreak(0);
    setSprintLastFeedback(null);
    playTone('click', stats.soundEnabled);
  };

  const handleSprintPick = useCallback(
    (pickedId: ToolId) => {
      if (sprintPhase !== 'PLAYING' || sprintLastFeedback !== null) return;
      const q = SPRINT_BANK[sprintQIndex];
      const isRight = pickedId === q.correctTool;

      let nextScore = sprintScore;
      let nextStreak = sprintStreak;
      let nextMaxStreak = sprintMaxStreak;

      if (isRight) {
        nextStreak = sprintStreak + 1;
        nextMaxStreak = Math.max(sprintMaxStreak, nextStreak);
        nextScore = sprintScore + 10 + (nextStreak >= 3 ? 5 : 0);
        playTone('correct', stats.soundEnabled);
        setSprintLastFeedback({
          correct: true,
          text: `Raak! ${q.explanation} (+${nextStreak >= 3 ? 15 : 10} pt)`,
        });
      } else {
        nextStreak = 0;
        playTone('wrong', stats.soundEnabled);
        const toolName = SKETCHUP_TOOLS.find((t) => t.id === q.correctTool)?.englishName;
        setSprintLastFeedback({
          correct: false,
          text: `Dat was ${toolName}. ${q.explanation}`,
        });
      }

      setSprintScore(nextScore);
      setSprintStreak(nextStreak);
      setSprintMaxStreak(nextMaxStreak);

      setTimeout(() => {
        if (sprintQIndex + 1 >= SPRINT_BANK.length) {
          setSprintPhase('SUMMARY');
          onUpdateSprintBest(nextScore, nextMaxStreak);
          playTone('win', stats.soundEnabled);
        } else {
          setSprintQIndex((i) => i + 1);
          setSprintLastFeedback(null);
        }
      }, 1150);
    },
    [
      sprintPhase,
      sprintLastFeedback,
      sprintQIndex,
      sprintScore,
      sprintStreak,
      sprintMaxStreak,
      stats.soundEnabled,
      onUpdateSprintBest,
    ]
  );

  // Keyboard shortcuts 1-4 during Gereedschap-Sprint
  useEffect(() => {
    if (activeTab !== 'sprint' || sprintPhase !== 'PLAYING') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const idx = ['1', '2', '3', '4'].indexOf(e.key);
      if (idx !== -1) {
        const q = SPRINT_BANK[sprintQIndex];
        if (q && q.options[idx]) {
          handleSprintPick(q.options[idx]);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab, sprintPhase, sprintQIndex, handleSprintPick]);

  /* ---- Isometric SVG Geometry Helper ---- */
  const tileW = 36;
  const tileH = 18;
  const cubeH = 24;
  const ox = 180;
  const oy = 112;

  // Painter's order: sort cells by (r + c) ascending so back cells draw before front cells
  const cellsBackToFront: Array<{ r: number; c: number }> = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      cellsBackToFront.push({ r, c });
    }
  }
  cellsBackToFront.sort((a, b) => a.r + a.c - (b.r + b.c));

  const renderProfileBars = (heights: number[], labelPrefix: string, isMatch?: boolean) => (
    <div className="flex items-end gap-1.5 h-20 px-3 pt-2 pb-1 bg-slate-50 rounded-lg border border-slate-200">
      {heights.map((h, i) => (
        <div key={i} className="flex-1 flex flex-col items-center justify-end h-full">
          <div className="w-full flex flex-col-reverse gap-0.5 items-center">
            {Array.from({ length: h }).map((_, blockIdx) => (
              <div
                key={blockIdx}
                className={`w-full h-4 rounded-xs border ${
                  isMatch === undefined
                    ? 'bg-sky-500 border-sky-700'
                    : isMatch
                    ? 'bg-emerald-500 border-emerald-700'
                    : 'bg-amber-400 border-amber-600'
                }`}
              />
            ))}
          </div>
          <span className="text-[10px] font-mono text-slate-500 mt-1">
            {labelPrefix}
            {i + 1}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Top Bar of Arcade */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToRoadmap}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-sky-700"
        >
          <ArrowLeft className="w-4 h-4" />
          Terug naar routekaart
        </button>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleSound}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            {stats.soundEnabled ? (
              <>
                <Volume2 className="w-4 h-4 text-sky-600" />
                Geluid aan
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-slate-400" />
                Geluid uit
              </>
            )}
          </button>
        </div>
      </div>

      {/* Header + Segmented Game Switcher */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-700">
            <Gamepad2 className="w-4 h-4" />
            <span>Speelhoek · Tussendoor oefenen met 3D en gereedschappen</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900">
            Korte spelletjes voor tussendoor
          </h1>
          <p className="text-sm text-slate-600">
            Train je ruimtelijk inzicht en SketchUp-snelheid. Speelpunten tellen als leuke extra uitdaging naast de lessen.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('blocks')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'blocks'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Box className="w-4 h-4 text-sky-600" />
            3D Blokjes-Bouwer ({stats.blocksSolved.length}/5)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('sprint')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'sprint'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Zap className="w-4 h-4 text-amber-600" />
            Gereedschap-Sprint
          </button>
        </div>
      </div>

      {/* =========================================================
          SPEL 1: 3D BLOKJES-BOUWER
         ========================================================= */}
      {activeTab === 'blocks' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Stage: Interactive 3D Isometric Grid */}
          <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-mono text-sky-700 font-semibold">
                  Puzzel {currentPuzzle.id} van {BLOCK_PUZZLES.length} · {currentPuzzle.difficulty}
                </span>
                <h2 className="text-lg font-bold text-slate-900">{currentPuzzle.name}</h2>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setToolMode('up')}
                    className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors ${
                      toolMode === 'up' ? 'bg-sky-600 text-white' : 'text-slate-700'
                    }`}
                  >
                    + Omhoog (Push/Pull)
                  </button>
                  <button
                    type="button"
                    onClick={() => setToolMode('down')}
                    className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors ${
                      toolMode === 'down' ? 'bg-amber-600 text-white' : 'text-slate-700'
                    }`}
                  >
                    − Omlaag
                  </button>
                </div>

                <button
                  type="button"
                  onClick={resetGrid}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Leegmaken
                </button>
              </div>
            </div>

            <p className="text-sm text-slate-600">
              Klik op een vakje op het 3D-platform om blokjes omhoog te trekken (net als Push/Pull in SketchUp!). Zorg dat jouw Vooraanzicht en Zijaanzicht precies kloppen met het voorbeeld rechts.
            </p>

            {/* Isometric 3D Canvas */}
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 flex flex-col items-center">
              <svg
                viewBox="0 0 360 250"
                className="w-full max-w-[420px] h-auto select-none"
                role="img"
                aria-label="Interactief 3D blokjes-bouwer platform"
              >
                {/* Direction labels */}
                <text x="68" y="218" fontSize="11" fontWeight="600" fill="#0369A1">
                  ← Vooraanzicht
                </text>
                <text x="220" y="218" fontSize="11" fontWeight="600" fill="#B45309">
                  Zijaanzicht →
                </text>

                {cellsBackToFront.map(({ r, c }) => {
                  const h = grid[r][c];
                  const cx = ox + (c - r) * tileW;
                  const baseY = oy + (c + r) * tileH;

                  return (
                    <g
                      key={`${r}-${c}`}
                      onClick={() => adjustCell(r, c)}
                      className="cursor-pointer group"
                    >
                      {/* Base plate diamond */}
                      <polygon
                        points={`${cx},${baseY - tileH} ${cx + tileW},${baseY} ${cx},${baseY + tileH} ${cx - tileW},${baseY}`}
                        fill="#FFFFFF"
                        stroke="#CBD5E1"
                        strokeWidth="1.5"
                        className="group-hover:fill-sky-50"
                      />

                      {/* Stacked 3D blocks */}
                      {Array.from({ length: h }).map((_, z) => {
                        const y = baseY - (z + 1) * cubeH;
                        return (
                          <g key={z}>
                            {/* Top face */}
                            <polygon
                              points={`${cx},${y - tileH} ${cx + tileW},${y} ${cx},${y + tileH} ${cx - tileW},${y}`}
                              fill={puzzleSolved ? '#A7F3D0' : '#BAE6FD'}
                              stroke={puzzleSolved ? '#047857' : '#0369A1'}
                              strokeWidth="1.5"
                            />
                            {/* Left face (facing front) */}
                            <polygon
                              points={`${cx - tileW},${y} ${cx},${y + tileH} ${cx},${y + tileH + cubeH} ${cx - tileW},${y + cubeH}`}
                              fill={puzzleSolved ? '#34D399' : '#38BDF8'}
                              stroke={puzzleSolved ? '#047857' : '#0369A1'}
                              strokeWidth="1.5"
                            />
                            {/* Right face (facing right side) */}
                            <polygon
                              points={`${cx},${y + tileH} ${cx + tileW},${y} ${cx + tileW},${y + cubeH} ${cx},${y + tileH + cubeH}`}
                              fill={puzzleSolved ? '#10B981' : '#0284C7'}
                              stroke={puzzleSolved ? '#047857' : '#0369A1'}
                              strokeWidth="1.5"
                            />
                          </g>
                        );
                      })}
                    </g>
                  );
                })}
              </svg>

              {/* Keyboard-accessible 3x3 height buttons right below */}
              <div className="mt-2 w-full max-w-xs">
                <div className="text-[11px] text-center text-slate-500 mb-1.5">
                  Of klik op het hoogteraster (0 t/m 3 hoog):
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {grid.map((row, r) =>
                    row.map((val, c) => (
                      <button
                        key={`${r}-${c}`}
                        type="button"
                        onClick={() => adjustCell(r, c)}
                        className="rounded border border-slate-300 bg-white py-1.5 text-xs font-mono font-semibold text-slate-800 hover:border-sky-500 hover:bg-sky-50"
                        aria-label={`Vakje rij ${r + 1} kolom ${c + 1}, huidige hoogte ${val}`}
                      >
                        {val}
                      </button>
                    ))
                  )}
                </div>
              </div>
            </div>

            {puzzleSolved && (
              <div
                role="status"
                className="rounded-lg border border-emerald-300 bg-emerald-50 p-4 flex flex-wrap items-center justify-between gap-3 text-emerald-950"
              >
                <div className="flex items-center gap-2.5 text-sm font-semibold">
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                  <span>Gelukt! Jouw 3D-bouwwerk klopt met allebei de aanzichten!</span>
                </div>
                {puzzleIdx + 1 < BLOCK_PUZZLES.length && (
                  <button
                    type="button"
                    onClick={() => {
                      setPuzzleIdx((i) => i + 1);
                      resetGrid();
                    }}
                    className="rounded-lg bg-emerald-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800"
                  >
                    Volgende puzzel →
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Right Deck: Target Views & Puzzle Picker */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
              <h3 className="text-sm font-bold text-slate-900">
                Doel-aanzichten (dit moet je nabouwen)
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="text-xs font-semibold text-sky-800 mb-1">
                    Vooraanzicht (doel)
                  </div>
                  {renderProfileBars(targetFront, 'K')}
                </div>
                <div>
                  <div className="text-xs font-semibold text-amber-800 mb-1">
                    Zijaanzicht (doel)
                  </div>
                  {renderProfileBars(targetSide, 'R')}
                </div>
              </div>

              <div className="border-t border-slate-200 pt-3">
                <div className="text-xs font-semibold text-slate-700 mb-2">
                  Jouw bouwwerk nu:
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="text-[11px] text-slate-600 mb-1">
                      Voor: {frontMatches ? 'Klopt! ✓' : 'Nog aanpassen'}
                    </div>
                    {renderProfileBars(userFront, 'K', frontMatches)}
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-600 mb-1">
                      Zij: {sideMatches ? 'Klopt! ✓' : 'Nog aanpassen'}
                    </div>
                    {renderProfileBars(userSide, 'R', sideMatches)}
                  </div>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setShowHint((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 underline underline-offset-4"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  {showHint ? 'Verberg tip' : 'Toon tip'}
                </button>
                {showHint && (
                  <p className="mt-2 rounded-lg bg-amber-50 border border-amber-200 p-3 text-xs text-amber-950">
                    {currentPuzzle.hint}
                  </p>
                )}
              </div>
            </div>

            {/* Puzzle Selector */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
              <h3 className="text-sm font-bold text-slate-900">Kies een puzzel</h3>
              <div className="space-y-2">
                {BLOCK_PUZZLES.map((p, i) => {
                  const solved = stats.blocksSolved.includes(p.id);
                  const active = i === puzzleIdx;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setPuzzleIdx(i);
                        resetGrid();
                      }}
                      className={`w-full flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                        active
                          ? 'bg-sky-50 border-sky-500 text-slate-900 font-semibold'
                          : 'bg-white border-slate-200 hover:border-sky-400 text-slate-700'
                      }`}
                    >
                      <span>
                        {p.id}. {p.name} ({p.difficulty})
                      </span>
                      {solved && (
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                          <CheckCircle2 className="w-4 h-4" />
                          Opgelost
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
          SPEL 2: GEREEDSCHAP-SPRINT
         ========================================================= */}
      {activeTab === 'sprint' && (
        <div className="max-w-3xl mx-auto rounded-xl border border-slate-200 bg-white p-6 md:p-8">
          {sprintPhase === 'MENU' && (
            <div className="text-center space-y-5 py-4">
              <Zap className="w-10 h-10 text-amber-600 mx-auto" />
              <div className="space-y-2">
                <h2 className="text-xl font-bold text-slate-900">
                  Gereedschap-Sprint: welk SketchUp-gereedschap pak je?
                </h2>
                <p className="text-sm text-slate-600 max-w-lg mx-auto">
                  Je krijgt 10 situaties uit SketchUp. Klik zo snel en slim mogelijk op het juiste gereedschap (of gebruik toetsen <kbd className="bg-slate-100 border border-slate-300 px-1.5 rounded font-mono text-xs">1</kbd>–<kbd className="bg-slate-100 border border-slate-300 px-1.5 rounded font-mono text-xs">4</kbd>). Haal je 3 op rij goed, dan verdien je bonuspunten!
                </p>
              </div>

              <div className="flex justify-center gap-8 text-sm border-y border-slate-200 py-3 max-w-md mx-auto">
                <div>
                  <div className="text-xs text-slate-500">Beste score</div>
                  <div className="font-mono font-bold text-slate-900 tabular-nums">
                    {stats.sprintBestScore} pt
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Langste reeks</div>
                  <div className="font-mono font-bold text-slate-900 tabular-nums">
                    {stats.sprintBestStreak}× op rij
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={startSprint}
                className="rounded-lg bg-sky-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
              >
                Start sprint (10 vragen)
              </button>
            </div>
          )}

          {sprintPhase === 'PLAYING' && (
            <div className="space-y-6">
              {/* HUD */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3 text-xs">
                <span className="font-mono font-semibold text-slate-700 tabular-nums">
                  Vraag {sprintQIndex + 1} / {SPRINT_BANK.length}
                </span>
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-1 font-mono font-semibold text-amber-700 tabular-nums">
                    <Flame className="w-4 h-4" />
                    Reeks: {sprintStreak}
                  </span>
                  <span className="font-mono font-bold text-slate-900 tabular-nums">
                    Score: {sprintScore} pt
                  </span>
                </div>
              </div>

              {/* Situation Prompt */}
              <div className="rounded-lg bg-slate-50 border border-slate-200 p-5 text-center">
                <div className="text-xs font-semibold text-sky-700 mb-1">Situatie</div>
                <p className="text-lg font-bold text-slate-900">
                  {SPRINT_BANK[sprintQIndex].prompt}
                </p>
              </div>

              {/* 4 Tool Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SPRINT_BANK[sprintQIndex].options.map((toolId, idx) => {
                  const tool = SKETCHUP_TOOLS.find((t) => t.id === toolId)!;
                  const isCorrectOpt = toolId === SPRINT_BANK[sprintQIndex].correctTool;
                  return (
                    <button
                      key={toolId}
                      type="button"
                      disabled={sprintLastFeedback !== null}
                      onClick={() => handleSprintPick(toolId)}
                      className={`flex items-center gap-3.5 rounded-xl border p-3.5 text-left transition-colors ${
                        sprintLastFeedback !== null && isCorrectOpt
                          ? 'bg-emerald-50 border-emerald-400'
                          : 'bg-white border-slate-200 hover:border-sky-500 hover:bg-sky-50/40'
                      }`}
                    >
                      <span className="font-mono text-xs font-bold text-slate-400 w-4 shrink-0">
                        {idx + 1}
                      </span>
                      <CustomToolIllustration toolId={toolId} className="w-12 h-12 shrink-0" />
                      <div>
                        <div className="text-sm font-bold text-slate-900">
                          {tool.englishName}
                        </div>
                        <div className="text-xs text-slate-600">{tool.shortAction}</div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {sprintLastFeedback && (
                <div
                  role="status"
                  className={`rounded-lg border px-4 py-3 text-sm font-medium ${
                    sprintLastFeedback.correct
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-rose-50 border-rose-200 text-rose-950'
                  }`}
                >
                  {sprintLastFeedback.text}
                </div>
              )}
            </div>
          )}

          {sprintPhase === 'SUMMARY' && (
            <div className="text-center space-y-5 py-4">
              <Trophy className="w-11 h-11 text-amber-500 mx-auto" />
              <div className="space-y-1">
                <h2 className="text-2xl font-bold text-slate-900">Sprint afgelopen!</h2>
                <p className="text-sm text-slate-600">
                  Knap gespeeld! Je kent de SketchUp-knoppen steeds sneller.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto rounded-lg border border-slate-200 bg-slate-50 p-4">
                <div>
                  <div className="text-xs text-slate-500">Jouw score</div>
                  <div className="text-xl font-bold font-mono text-slate-900 tabular-nums">
                    {sprintScore} pt
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Langste reeks</div>
                  <div className="text-xl font-bold font-mono text-slate-900 tabular-nums">
                    {sprintMaxStreak}×
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={startSprint}
                  className="rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
                >
                  Nog een keer spelen
                </button>
                <button
                  type="button"
                  onClick={onBackToRoadmap}
                  className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                >
                  Terug naar routekaart
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
