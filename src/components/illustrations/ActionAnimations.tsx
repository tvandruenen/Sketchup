import React, { useState } from 'react';
import { SKETCHUP_TOOLS } from '../../data/levels';
import { DiceDimensions, ToolId } from '../../types/game';
import { CustomToolIllustration } from './SketchUpIllustrations';

export const ToolActionAnimation: React.FC<{ toolId: ToolId }> = ({ toolId }) => {
  const tool = SKETCHUP_TOOLS.find((t) => t.id === toolId)!;

  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 space-y-2">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <CustomToolIllustration toolId={toolId} className="w-8 h-8 shrink-0" />
          <div>
            <div className="text-sm font-bold text-slate-900">{tool.englishName}</div>
            <div className="text-xs text-slate-600">{tool.dutchSummary}</div>
          </div>
        </div>
        {tool.shortcut && (
          <span className="text-xs font-mono bg-white border border-slate-200 rounded px-2 py-0.5 text-slate-700 shrink-0">
            {tool.shortcut}
          </span>
        )}
      </div>

      <svg
        viewBox="0 0 280 120"
        className="w-full max-w-[320px] h-auto mx-auto rounded-md bg-white border border-slate-200"
        role="img"
        aria-label={`Animatie van ${tool.englishName}: ${tool.shortAction}`}
      >
        {toolId === 'select' && (
          <g>
            <rect x="70" y="26" width="140" height="68" fill="#E2E8F0" stroke="#475569" strokeWidth="2" />
            <rect
              x="70"
              y="26"
              width="140"
              height="68"
              fill="#7DD3FC"
              stroke="#0284C7"
              strokeWidth="3"
              className="anim-pulse-soft"
            />
            <path d="M136 56 L136 80 L142 74 L147 83 L151 81 L146 72 L154 72 Z" fill="#0F172A" />
            <text x="140" y="110" textAnchor="middle" fontSize="10.5" fill="#475569">
              Klik op een vlak of lijn om te kiezen
            </text>
          </g>
        )}

        {toolId === 'eraser' && (
          <g>
            <rect x="65" y="25" width="100" height="65" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
            <line
              x1="165"
              y1="57"
              x2="225"
              y2="57"
              stroke="#DC2626"
              strokeWidth="3"
              className="anim-erase-fade"
            />
            <g className="anim-pan-move" transform="translate(178, 32)">
              <rect x="0" y="0" width="24" height="14" rx="3" fill="#FDA4AF" stroke="#BE123C" strokeWidth="1.8" />
            </g>
            <text x="140" y="110" textAnchor="middle" fontSize="10.5" fill="#475569">
              Klik op een losse lijn om te gummen
            </text>
          </g>
        )}

        {toolId === 'line' && (
          <g>
            <circle cx="68" cy="84" r="4" fill="#0F172A" />
            <circle cx="212" cy="34" r="4" fill="#0F172A" />
            <line
              x1="68"
              y1="84"
              x2="212"
              y2="34"
              stroke="#0284C7"
              strokeWidth="3.5"
              strokeLinecap="round"
              className="anim-draw-line"
            />
            <text x="140" y="110" textAnchor="middle" fontSize="10.5" fill="#475569">
              Klik punt 1 → beweeg → klik punt 2
            </text>
          </g>
        )}

        {toolId === 'rectangle' && (
          <g>
            <rect
              x="70"
              y="24"
              width="140"
              height="68"
              fill="#BAE6FD"
              stroke="#0284C7"
              strokeWidth="2.5"
              className="anim-grow-rect"
            />
            <circle cx="70" cy="92" r="3.5" fill="#0F172A" />
            <text x="140" y="110" textAnchor="middle" fontSize="10.5" fill="#475569">
              Klik 1×, beweeg schuin, typ maat + Enter
            </text>
          </g>
        )}

        {toolId === 'circle' && (
          <g>
            <g className="anim-zoom-scale">
              <circle cx="140" cy="56" r="32" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
              <line x1="140" y1="56" x2="172" y2="56" stroke="#D97706" strokeWidth="2.5" />
              <text x="156" y="50" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#B45309">
                straal
              </text>
            </g>
            <circle cx="140" cy="56" r="3" fill="#0F172A" />
            <text x="140" y="110" textAnchor="middle" fontSize="10.5" fill="#475569">
              Klik midden, typ straal + Enter
            </text>
          </g>
        )}

        {toolId === 'push_pull' && (
          <g>
            {/* Base */}
            <polygon points="95,84 140,98 185,84 140,70" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.5" />
            {/* Side walls */}
            <g className="anim-push-side">
              <polygon points="95,52 140,66 140,98 95,84" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.5" />
              <polygon points="140,66 185,52 185,84 140,98" fill="#0284C7" stroke="#0369A1" strokeWidth="1.5" />
            </g>
            {/* Top face rising */}
            <g className="anim-push-up">
              <polygon points="95,52 140,66 185,52 140,38" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
              <path d="M140 50 L140 24 M134 30 L140 22 L146 30" fill="none" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <text x="140" y="113" textAnchor="middle" fontSize="10.5" fill="#475569">
              Klik vlak, beweeg omhoog, typ hoogte + Enter
            </text>
          </g>
        )}

        {toolId === 'tape_measure' && (
          <g>
            <rect x="75" y="24" width="130" height="68" fill="#F1F5F9" stroke="#0F172A" strokeWidth="2" />
            <line x1="75" y1="24" x2="75" y2="92" stroke="#D97706" strokeWidth="3" />
            <g className="anim-guide-slide">
              <line x1="125" y1="18" x2="125" y2="98" stroke="#0284C7" strokeWidth="2" strokeDasharray="4 3" />
              <text x="100" y="54" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#0369A1">
                7,5 mm
              </text>
            </g>
            <text x="140" y="110" textAnchor="middle" fontSize="10.5" fill="#475569">
              Sleep vanaf een rand voor een hulplijn
            </text>
          </g>
        )}

        {toolId === 'orbit' && (
          <g>
            <g className="anim-orbit-spin">
              <polygon points="110,44 140,32 170,44 140,56" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
              <polygon points="110,44 140,56 140,84 110,72" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
              <polygon points="140,56 170,44 170,72 140,84" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
            </g>
            <ellipse cx="140" cy="60" rx="54" ry="14" fill="none" stroke="#D97706" strokeWidth="1.8" strokeDasharray="5 3" />
            <text x="140" y="110" textAnchor="middle" fontSize="10.5" fill="#475569">
              Houd scrollwiel ingedrukt en draai rond
            </text>
          </g>
        )}

        {toolId === 'pan' && (
          <g>
            <g className="anim-pan-move">
              <polygon points="116,44 140,34 164,44 140,54" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
              <polygon points="116,44 140,54 140,80 116,70" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
              <polygon points="140,54 164,44 164,70 140,80" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
            </g>
            <text x="140" y="110" textAnchor="middle" fontSize="10.5" fill="#475569">
              Shift + scrollwiel schuift het beeld opzij
            </text>
          </g>
        )}

        {toolId === 'zoom' && (
          <g>
            <g className="anim-zoom-scale">
              <polygon points="118,44 140,34 162,44 140,54" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
              <polygon points="118,44 140,54 140,78 118,68" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
              <polygon points="140,54 162,44 162,68 140,78" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
            </g>
            <text x="140" y="110" textAnchor="middle" fontSize="10.5" fill="#475569">
              Draai aan je scrollwiel om in/uit te zoomen
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};

export const LevelActionAnimation: React.FC<{
  levelId: number;
  dice: DiceDimensions;
}> = ({ levelId, dice }) => {
  const [selectedTool, setSelectedTool] = useState<ToolId>('push_pull');

  if (levelId === 3) {
    return (
      <div className="space-y-3">
        <div className="text-xs font-semibold text-slate-700">
          Klik op een knop om de bewegende uitleg te zien:
        </div>
        <div className="flex flex-wrap gap-1.5">
          {SKETCHUP_TOOLS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSelectedTool(t.id)}
              className={`px-2.5 py-1.5 rounded-md text-xs font-semibold border transition-colors ${
                selectedTool === t.id
                  ? 'bg-sky-600 border-sky-600 text-white'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-sky-400'
              }`}
            >
              {t.englishName}
            </button>
          ))}
        </div>
        <ToolActionAnimation toolId={selectedTool} />
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 space-y-2">
      <div className="text-xs font-semibold text-sky-800">Zo werkt het in SketchUp</div>

      {levelId === 1 && (
        <svg viewBox="0 0 280 115" className="w-full max-w-[320px] h-auto mx-auto rounded bg-white border border-slate-200" role="img" aria-label="Template Architectural Millimeters kiezen">
          <rect x="24" y="18" width="98" height="58" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
          <text x="73" y="45" textAnchor="middle" fontSize="10" fill="#64748B">Meters</text>
          <rect x="140" y="18" width="116" height="58" rx="6" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" className="anim-pulse-soft" />
          <text x="198" y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369A1">Architectural</text>
          <text x="198" y="56" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369A1">Millimeters</text>
          <rect x="165" y="84" width="90" height="20" rx="3" fill="#0F172A" />
          <text x="210" y="98" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#38BDF8">30,0 mm</text>
        </svg>
      )}

      {levelId === 2 && (
        <svg viewBox="0 0 280 115" className="w-full max-w-[320px] h-auto mx-auto rounded bg-white border border-slate-200" role="img" aria-label="View naar Toolbars openen">
          <rect x="16" y="12" width="248" height="22" fill="#F1F5F9" stroke="#CBD5E1" />
          <rect x="68" y="14" width="40" height="18" rx="3" fill="#0284C7" />
          <text x="88" y="27" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">View</text>
          <rect x="68" y="34" width="108" height="44" rx="4" fill="#FFFFFF" stroke="#94A3B8" />
          <rect x="72" y="38" width="100" height="18" rx="2" fill="#E0F2FE" className="anim-pulse-soft" />
          <text x="122" y="51" textAnchor="middle" fontSize="10" fontWeight="600" fill="#0369A1">Toolbars...</text>
          <text x="122" y="69" textAnchor="middle" fontSize="9.5" fill="#64748B">Guides</text>
          <rect x="188" y="40" width="68" height="58" rx="4" fill="#F8FAFC" stroke="#CBD5E1" />
          <text x="222" y="57" textAnchor="middle" fontSize="9" fontWeight="600" fill="#0F172A">✓ Large Tool</text>
          <text x="222" y="72" textAnchor="middle" fontSize="9" fontWeight="600" fill="#0F172A">✓ Views</text>
        </svg>
      )}

      {levelId === 4 && (
        <svg viewBox="0 0 280 115" className="w-full max-w-[320px] h-auto mx-auto rounded bg-white border border-slate-200" role="img" aria-label="Gesloten figuur tekenen en maat invoeren">
          <rect x="44" y="20" width="110" height="64" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" className="anim-grow-rect" />
          <rect x="172" y="42" width="84" height="24" rx="4" fill="#0F172A" />
          <text x="214" y="58" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#38BDF8">30;30</text>
          <text x="140" y="104" textAnchor="middle" fontSize="10.5" fill="#475569">
            Sluit de vorm tot een gevuld vlak + typ maat
          </text>
        </svg>
      )}

      {levelId === 5 && <ToolActionAnimation toolId="push_pull" />}

      {levelId === 6 && <ToolActionAnimation toolId="tape_measure" />}

      {levelId === 7 && (
        <svg viewBox="0 0 280 115" className="w-full max-w-[320px] h-auto mx-auto rounded bg-white border border-slate-200" role="img" aria-label="Stippen op dobbelsteen 1 mm naar binnen drukken">
          <rect x="48" y="18" width="74" height="74" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          <line x1="85" y1="14" x2="85" y2="96" stroke="#0284C7" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1="44" y1="55" x2="126" y2="55" stroke="#0284C7" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="85" cy="55" r="9" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          {/* Side cut showing push down */}
          <rect x="155" y="40" width="90" height="44" fill="#E2E8F0" stroke="#475569" strokeWidth="1.5" />
          <rect x="186" y="40" width="28" height="14" fill="#0284C7" className="anim-push-down" />
          <text x="200" y="32" textAnchor="middle" fontSize="10" fontWeight="600" fill="#B45309">
            Push/Pull: {dice.dotDepthMm} mm in
          </text>
          <text x="140" y="107" textAnchor="middle" fontSize="10" fill="#475569">
            Hulplijn → cirkel (straal {(dice.dotDiameterMm / 2).toFixed(1).replace('.', ',')} mm) → {dice.dotDepthMm} mm indrukken
          </text>
        </svg>
      )}

      {levelId === 8 && (
        <svg viewBox="0 0 280 115" className="w-full max-w-[320px] h-auto mx-auto rounded bg-white border border-slate-200" role="img" aria-label="Bestand opslaan als Dobbelsteen_voornaam.skp">
          <rect x="30" y="18" width="220" height="76" rx="6" fill="#FFFFFF" stroke="#94A3B8" />
          <rect x="30" y="18" width="220" height="20" rx="6" fill="#E2E8F0" />
          <text x="42" y="31" fontSize="9.5" fontWeight="700" fill="#0F172A">File → Save As...</text>
          <rect x="44" y="48" width="142" height="22" rx="4" fill="#E0F2FE" stroke="#0284C7" className="anim-pulse-soft" />
          <text x="50" y="63" fontSize="9.5" fontFamily="monospace" fill="#0369A1">Dobbelsteen_voornaam.skp</text>
          <rect x="194" y="48" width="44" height="22" rx="4" fill="#0284C7" />
          <text x="216" y="63" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFFFFF">Save</text>
        </svg>
      )}
    </div>
  );
};
