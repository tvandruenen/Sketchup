import React from 'react';
import { CheckCircle2, Info, Sparkles } from 'lucide-react';
import { DEFAULT_CHECKLIST, LEVELS } from '../data/levels';
import { StudentProgress, TeacherSettings } from '../types/game';

interface FinalChecklistViewProps {
  progress: StudentProgress;
  settings: TeacherSettings;
  onToggleChecklistItem: (id: string) => void;
  onBackToRoadmap: () => void;
}

export const FinalChecklistView: React.FC<FinalChecklistViewProps> = ({
  progress,
  settings,
  onToggleChecklistItem,
  onBackToRoadmap,
}) => {
  const { dice } = settings;
  const checkedCount = DEFAULT_CHECKLIST.filter((c) => progress.finalChecklist[c.id]).length;
  const totalAutoPoints = Object.values(progress.levels).reduce(
    (sum, lp) => sum + lp.earnedPoints,
    0
  );
  const enabledLevels = LEVELS.filter((l) => settings.enabledLevels[l.id] !== false);
  const maxAutoPoints = enabledLevels.reduce((sum, l) => sum + l.maxAutoPoints, 0);

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="text-xl font-bold text-slate-900">Eindcontrole (zelfcontrole)</h1>
            <p className="text-xs text-slate-600 mt-0.5">
              Vink zelf af wat gelukt is en laat je dobbelsteen controleren door de docent.
            </p>
          </div>
          <div className="text-sm font-mono font-bold text-slate-900 tabular-nums">
            {checkedCount}/{DEFAULT_CHECKLIST.length}
          </div>
        </div>

        <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 flex items-start gap-2.5 text-xs text-amber-950">
          <Info className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
          <span>
            Deze website kan je <code className="font-mono">.skp</code>-bestand niet zelf openen of nakijken. Dit is een zelfcontrole naast SketchUp.
          </span>
        </div>

        <div className="space-y-2">
          {DEFAULT_CHECKLIST.map((item, idx) => {
            const checked = Boolean(progress.finalChecklist[item.id]);
            const label = item.isDiceSizeItem
              ? `Mijn dobbelsteen is ${dice.sizeMm} × ${dice.sizeMm} × ${dice.sizeMm} mm (stippen Ø ${dice.dotDiameterMm} mm, diepte ${dice.dotDepthMm} mm).`
              : item.label;

            return (
              <label
                key={item.id}
                className={`flex items-start gap-3 rounded-lg border p-3 cursor-pointer transition-colors ${
                  checked
                    ? 'bg-emerald-50/50 border-emerald-300'
                    : 'bg-white border-slate-200 hover:border-sky-400'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggleChecklistItem(item.id)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
                />
                <span className="text-sm text-slate-800">
                  <span className="font-mono text-xs font-semibold text-slate-500 mr-1.5">
                    {idx + 1}.
                  </span>
                  {label}
                </span>
              </label>
            );
          })}
        </div>

        {checkedCount === DEFAULT_CHECKLIST.length && (
          <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-3 flex items-center gap-2.5 text-emerald-950 text-sm font-medium">
            <Sparkles className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>Alles afgevinkt! Laat je resultaat nu even zien aan je docent.</span>
          </div>
        )}
      </div>

      <details className="rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-700">
        <summary className="cursor-pointer font-semibold text-slate-900">
          Overzicht: wat is wel en niet automatisch gecontroleerd? ({totalAutoPoints}/{maxAutoPoints} pt)
        </summary>
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <div className="font-semibold text-emerald-800 mb-1">Wel automatisch gecontroleerd</div>
            <p>
              Quizvragen, template kiezen, oefenmenu (View → Toolbars), 10 gereedschappen koppelen, maten/straal, aanzichten, tegenover-7, opslaan-volgorde en 3D-puzzels.
            </p>
          </div>
          <div>
            <div className="font-semibold text-amber-800 mb-1">Zelf afgevinkt (niet automatisch)</div>
            <p>
              Alle echte tekenstappen in SketchUp Desktop, de 9 dobbelsteenstappen, het opslaan van je .skp-bestand en deze eindcontrole.
            </p>
          </div>
        </div>
      </details>

      <button
        type="button"
        onClick={onBackToRoadmap}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-sky-700"
      >
        <CheckCircle2 className="w-4 h-4 text-sky-700" />
        Terug naar de routekaart
      </button>
    </div>
  );
};
