import React, { useState } from 'react';
import { RotateCcw, Save, Settings2, Trash2 } from 'lucide-react';
import { DEFAULT_TEACHER_SETTINGS, LEVELS } from '../data/levels';
import { TeacherSettings } from '../types/game';

interface TeacherSettingsViewProps {
  settings: TeacherSettings;
  onSaveSettings: (next: TeacherSettings) => void;
  onResetStudentProgress: () => void;
}

export const TeacherSettingsView: React.FC<TeacherSettingsViewProps> = ({
  settings,
  onSaveSettings,
  onResetStudentProgress,
}) => {
  const [draft, setDraft] = useState<TeacherSettings>(settings);
  const [savedNotice, setSavedNotice] = useState(false);
  const [confirmResetProgress, setConfirmResetProgress] = useState(false);
  const [progressClearedNotice, setProgressClearedNotice] = useState(false);

  const g1 = +(draft.dice.sizeMm * 0.25).toFixed(1);
  const g2 = +(draft.dice.sizeMm * 0.5).toFixed(1);
  const g3 = +(draft.dice.sizeMm * 0.75).toFixed(1);
  const radius = +(draft.dice.dotDiameterMm / 2).toFixed(1);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings(draft);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleRestoreDefaults = () => {
    setDraft(DEFAULT_TEACHER_SETTINGS);
    onSaveSettings(DEFAULT_TEACHER_SETTINGS);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="rounded-xl border border-slate-200 bg-white p-6 md:p-8 space-y-2">
        <div className="flex items-center gap-2 text-sky-700">
          <Settings2 className="w-5 h-5" />
          <span className="text-xs font-semibold">Docentinstellingen</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900">
          Spel en dobbelsteenmaten aanpassen
        </h1>
        <p className="text-sm text-slate-600">
          Aanpassingen worden lokaal op dit apparaat opgeslagen en passen Level 7 en de eindcontrole meteen aan.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* 1. Dice Measurements */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">
            1. Voorbeeldmaten van de dobbelsteen
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Ribbe dobbelsteen (mm)
              </span>
              <input
                type="number"
                min={10}
                max={100}
                step={1}
                value={draft.dice.sizeMm}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    dice: { ...prev.dice, sizeMm: Math.max(10, Number(e.target.value) || 30) },
                  }))
                }
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Stip diameter (mm)
              </span>
              <input
                type="number"
                min={1}
                max={20}
                step={0.5}
                value={draft.dice.dotDiameterMm}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    dice: {
                      ...prev.dice,
                      dotDiameterMm: Math.max(1, Number(e.target.value) || 4),
                    },
                  }))
                }
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Stip diepte (mm)
              </span>
              <input
                type="number"
                min={0.5}
                max={10}
                step={0.5}
                value={draft.dice.dotDepthMm}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    dice: {
                      ...prev.dice,
                      dotDepthMm: Math.max(0.5, Number(e.target.value) || 1),
                    },
                  }))
                }
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
              />
            </label>
          </div>

          <div className="rounded-lg bg-slate-50 border border-slate-200 px-4 py-3 text-xs text-slate-700">
            <strong>Automatisch berekend voor leerlingen:</strong> hulplijnen op{' '}
            <span className="font-mono font-semibold">{g1} mm</span>,{' '}
            <span className="font-mono font-semibold">{g2} mm</span> en{' '}
            <span className="font-mono font-semibold">{g3} mm</span> · cirkel-straal{' '}
            <span className="font-mono font-semibold">{radius} mm</span>.
          </div>
        </section>

        {/* 2. Enable / Disable Levels & Custom Instructions */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">
            2. Levels aan/uit zetten en instructieteksten aanpassen
          </h2>

          <div className="space-y-4">
            {LEVELS.map((lvl) => {
              const enabled = draft.enabledLevels[lvl.id] !== false;
              return (
                <div
                  key={lvl.id}
                  className="rounded-lg border border-slate-200 bg-slate-50/50 p-4 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900">
                      Level {lvl.id}: {lvl.title}
                    </span>

                    <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={enabled}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            enabledLevels: {
                              ...prev.enabledLevels,
                              [lvl.id]: e.target.checked,
                            },
                          }))
                        }
                        className="h-4 w-4 rounded border-slate-300 text-sky-600"
                      />
                      <span>{enabled ? 'Actief' : 'Uitgeschakeld'}</span>
                    </label>
                  </div>

                  <label className="block">
                    <span className="text-xs text-slate-600">
                      Uitlegtekst (laat leeg voor standaardtekst)
                    </span>
                    <textarea
                      rows={2}
                      value={draft.customIntros[lvl.id] ?? ''}
                      placeholder={lvl.shortIntro}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          customIntros: {
                            ...prev.customIntros,
                            [lvl.id]: e.target.value,
                          },
                        }))
                      }
                      className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs text-slate-800"
                    />
                  </label>
                </div>
              );
            })}
          </div>
        </section>

        {/* Save / Reset Settings Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
            >
              <Save className="w-4 h-4" />
              Instellingen opslaan
            </button>
            <button
              type="button"
              onClick={handleRestoreDefaults}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              <RotateCcw className="w-4 h-4" />
              Standaardinstellingen herstellen
            </button>
          </div>

          {savedNotice && (
            <span role="status" className="text-sm font-semibold text-emerald-700">
              Instellingen opgeslagen!
            </span>
          )}
        </div>
      </form>

      {/* 3. Reset Progress on this Device */}
      <section className="rounded-xl border border-rose-200 bg-rose-50/40 p-6 space-y-3">
        <h2 className="text-base font-bold text-slate-900">
          3. Voortgang op dit apparaat wissen
        </h2>
        <p className="text-sm text-slate-700">
          Gebruik dit als een volgende leerling op deze laptop opnieuw wil beginnen. Alle punten, badges en vinkjes op dit apparaat worden gewist.
        </p>

        {!confirmResetProgress ? (
          <button
            type="button"
            onClick={() => setConfirmResetProgress(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-rose-300 bg-white px-4 py-2 text-sm font-semibold text-rose-800 hover:bg-rose-100"
          >
            <Trash2 className="w-4 h-4" />
            Voortgang resetten
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onResetStudentProgress();
                setConfirmResetProgress(false);
                setProgressClearedNotice(true);
                setTimeout(() => setProgressClearedNotice(false), 3000);
              }}
              className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700"
            >
              Ja, wis alle voortgang op dit apparaat
            </button>
            <button
              type="button"
              onClick={() => setConfirmResetProgress(false)}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              Annuleren
            </button>
          </div>
        )}

        {progressClearedNotice && (
          <p role="status" className="text-sm font-semibold text-emerald-700">
            Voortgang gewist. De leerling kan weer bij Level 1 beginnen.
          </p>
        )}
      </section>
    </div>
  );
};
