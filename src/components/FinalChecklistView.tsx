import React from 'react';
import { Award, CheckCircle2, Info, MonitorCheck, Sparkles } from 'lucide-react';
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
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="rounded-xl border border-slate-200 bg-white p-6 md:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-sky-700">Eindcontrole</div>
            <h1 className="text-2xl font-bold text-slate-900">
              Ben je klaar met je SketchUp-dobbelsteen?
            </h1>
          </div>
          <div className="text-right">
            <div className="text-xs text-slate-600">Zelf afgevinkt</div>
            <div className="text-xl font-bold font-mono text-slate-900 tabular-nums">
              {checkedCount} / {DEFAULT_CHECKLIST.length}
            </div>
          </div>
        </div>

        {/* Explicit disclaimer: Self-check vs Automated check */}
        <div className="rounded-lg border border-amber-300 bg-amber-50 p-4 flex items-start gap-3">
          <Info className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" />
          <div className="text-sm text-amber-950">
            <strong>Belangrijk: dit is een zelfcontrole.</strong> Deze website kan jouw echte SketchUp-bestand (<code className="font-mono">.skp</code>) niet openen of automatisch beoordelen. Vraag daarom na het invullen altijd aan je docent om je dobbelsteen in SketchUp te controleren.
          </div>
        </div>

        {/* 8-item checklist */}
        <div className="space-y-2.5 pt-2">
          {DEFAULT_CHECKLIST.map((item, idx) => {
            const checked = Boolean(progress.finalChecklist[item.id]);
            const label = item.isDiceSizeItem
              ? `Mijn dobbelsteen is ${dice.sizeMm} × ${dice.sizeMm} × ${dice.sizeMm} mm (stippen Ø ${dice.dotDiameterMm} mm, diepte ${dice.dotDepthMm} mm), zoals afgesproken.`
              : item.label;

            return (
              <label
                key={item.id}
                className={`flex items-start gap-3 rounded-lg border p-3.5 cursor-pointer transition-colors ${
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
                  <span className="font-mono text-xs font-semibold text-slate-500 mr-2">
                    {idx + 1}.
                  </span>
                  {label}
                </span>
              </label>
            );
          })}
        </div>

        {checkedCount === DEFAULT_CHECKLIST.length && (
          <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-4 flex items-center gap-3 text-emerald-950 text-sm">
            <Sparkles className="w-5 h-5 text-emerald-700 shrink-0" />
            <span>
              Alle 8 controlepunten zijn door jou afgevinkt! Laat nu je scherm of opgeslagen bestand zien aan je docent voor de definitieve controle.
            </span>
          </div>
        )}
      </div>

      {/* Clear Comparison: What is automatically checked vs not automatically checked */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
          <div className="flex items-center gap-2 text-emerald-800">
            <Award className="w-5 h-5 shrink-0" />
            <h2 className="text-base font-bold text-slate-900">
              Wel automatisch gecontroleerd (score: {totalAutoPoints}/{maxAutoPoints} pt)
            </h2>
          </div>
          <p className="text-xs text-slate-600">
            Hiervoor heeft de webapp je antwoorden direct nagekeken en punten/badges gegeven:
          </p>
          <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-5">
            <li>Level 1: Juiste template kiezen en millimeter-eenheid herkennen.</li>
            <li>Level 2: Oefenmenu klikken (View → Toolbars → Large Tool Set &amp; Views).</li>
            <li>Level 3: Alle 10 gereedschappen koppelen aan hun functie.</li>
            <li>Level 4: Driehoek-gereedschap, gesloten vlak en maatnotatie typen.</li>
            <li>Level 5: Startvlakken kiezen en straal vs. diameter berekenen.</li>
            <li>Level 6: Aanzichten herkennen en Tape Measure op een rand starten.</li>
            <li>Level 7: De tegenover-7-puzzel voor de dobbelsteen.</li>
            <li>Level 8: De juiste volgorde voor opslaan en terugvinden.</li>
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
          <div className="flex items-center gap-2 text-amber-800">
            <MonitorCheck className="w-5 h-5 shrink-0" />
            <h2 className="text-base font-bold text-slate-900">
              Niet automatisch gecontroleerd (zelf afgevinkt)
            </h2>
          </div>
          <p className="text-xs text-slate-600">
            Deze stappen doe je buiten de browser in SketchUp Desktop. De leerling of docent controleert ze:
          </p>
          <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-5">
            <li>Het echt openen van SketchUp 2026 met Architectural Millimeters.</li>
            <li>Het zichtbaar zetten van de werkbalken op jouw Windows-scherm.</li>
            <li>Het tekenen van de echte 2D-vormen en 3D-lichamen in SketchUp.</li>
            <li>Alle 9 bouwstappen van jouw eigen dobbelsteen (stappenplan Level 7).</li>
            <li>Het daadwerkelijk opslaan en terugvinden van <code className="font-mono">.skp</code>.</li>
            <li>De 8 punten in deze eindcontrole-checklist.</li>
          </ul>
        </div>
      </section>

      <div>
        <button
          type="button"
          onClick={onBackToRoadmap}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
        >
          <CheckCircle2 className="w-4 h-4 text-sky-700" />
          Terug naar de routekaart
        </button>
      </div>
    </div>
  );
};
