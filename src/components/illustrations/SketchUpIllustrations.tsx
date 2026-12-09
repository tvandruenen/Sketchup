import React from 'react';
import { ToolId } from '../../types/game';

/**
 * Eenvoudige zelfgemaakte oefenpictogrammen voor de 10 gereedschappen.
 * Dit zijn bewust eigen, vereenvoudigde illustraties (geen officiële SketchUp-iconen).
 */
export const CustomToolIllustration: React.FC<{ toolId: ToolId; className?: string }> = ({
  toolId,
  className = 'w-12 h-12',
}) => {
  switch (toolId) {
    case 'select':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="6" y="6" width="52" height="52" rx="10" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
          <path
            d="M22 16 L22 44 L29 37 L35 48 L40 45 L34 34 L44 34 Z"
            fill="#0F172A"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'eraser':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="6" y="6" width="52" height="52" rx="10" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
          <path d="M16 46 L48 46" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 3" />
          <g transform="rotate(-28 32 32)">
            <rect x="18" y="22" width="28" height="16" rx="3" fill="#FDA4AF" stroke="#BE123C" strokeWidth="2" />
            <rect x="18" y="22" width="11" height="16" rx="2" fill="#E2E8F0" stroke="#BE123C" strokeWidth="2" />
          </g>
        </svg>
      );
    case 'line':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="6" y="6" width="52" height="52" rx="10" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
          <line x1="16" y1="46" x2="46" y2="18" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="16" cy="46" r="4" fill="#0F172A" />
          <circle cx="46" cy="18" r="4" fill="#0F172A" />
        </svg>
      );
    case 'rectangle':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="6" y="6" width="52" height="52" rx="10" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="16" y="20" width="32" height="24" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
          <circle cx="16" cy="20" r="3" fill="#0F172A" />
          <circle cx="48" cy="44" r="3" fill="#0F172A" />
        </svg>
      );
    case 'circle':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="6" y="6" width="52" height="52" rx="10" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="32" cy="32" r="15" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
          <line x1="32" y1="32" x2="47" y2="32" stroke="#D97706" strokeWidth="2.5" />
          <circle cx="32" cy="32" r="2.8" fill="#0F172A" />
        </svg>
      );
    case 'push_pull':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="6" y="6" width="52" height="52" rx="10" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
          <polygon points="16,42 32,48 48,42 32,36" fill="#CBD5E1" stroke="#475569" strokeWidth="1.8" />
          <polygon points="16,28 32,34 48,28 32,22" fill="#7DD3FC" stroke="#0284C7" strokeWidth="2" />
          <line x1="16" y1="28" x2="16" y2="42" stroke="#475569" strokeWidth="1.8" />
          <line x1="32" y1="34" x2="32" y2="48" stroke="#475569" strokeWidth="1.8" />
          <line x1="48" y1="28" x2="48" y2="42" stroke="#475569" strokeWidth="1.8" />
          <path d="M32 25 L32 12 M27 17 L32 11 L37 17" fill="none" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'tape_measure':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="6" y="6" width="52" height="52" rx="10" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="14" y="25" width="36" height="14" rx="2" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
          <line x1="21" y1="25" x2="21" y2="32" stroke="#B45309" strokeWidth="2" />
          <line x1="28" y1="25" x2="28" y2="30" stroke="#B45309" strokeWidth="2" />
          <line x1="35" y1="25" x2="35" y2="32" stroke="#B45309" strokeWidth="2" />
          <line x1="42" y1="25" x2="42" y2="30" stroke="#B45309" strokeWidth="2" />
          <line x1="14" y1="45" x2="50" y2="45" stroke="#0284C7" strokeWidth="2" strokeDasharray="4 3" />
        </svg>
      );
    case 'orbit':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="6" y="6" width="52" height="52" rx="10" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
          <ellipse cx="32" cy="32" rx="18" ry="9" fill="none" stroke="#0284C7" strokeWidth="2.5" transform="rotate(-22 32 32)" />
          <ellipse cx="32" cy="32" rx="18" ry="9" fill="none" stroke="#D97706" strokeWidth="2.5" transform="rotate(28 32 32)" />
          <circle cx="32" cy="32" r="4" fill="#0F172A" />
        </svg>
      );
    case 'pan':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="6" y="6" width="52" height="52" rx="10" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
          <path d="M32 14 L32 50 M14 32 L50 32" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M27 19 L32 13 L37 19 M27 45 L32 51 L37 45 M19 27 L13 32 L19 37 M45 27 L51 32 L45 37" fill="none" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'zoom':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="6" y="6" width="52" height="52" rx="10" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="28" cy="28" r="11" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
          <line x1="36" y1="36" x2="48" y2="48" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
          <line x1="28" y1="23" x2="28" y2="33" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
          <line x1="23" y1="28" x2="33" y2="28" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
};

export const ClosedVsOpenFaceIllustration: React.FC = () => (
  <svg viewBox="0 0 420 175" className="w-full h-auto" role="img" aria-label="Verschil tussen een open vorm zonder vlak en een gesloten vorm met vlak">
    <rect x="0" y="0" width="420" height="175" rx="10" fill="#F8FAFC" stroke="#E2E8F0" />
    {/* Open shape */}
    <text x="105" y="26" textAnchor="middle" fontSize="13" fontWeight="600" fill="#B91C1C">
      Open figuur (geen vlak)
    </text>
    <polyline
      points="45,120 45,50 165,50 165,120 62,120"
      fill="none"
      stroke="#0F172A"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="53" cy="120" r="10" fill="none" stroke="#DC2626" strokeWidth="2" strokeDasharray="3 2" />
    <text x="105" y="150" textAnchor="middle" fontSize="11.5" fill="#475569">
      Kier bij de hoek: Push/Pull werkt nog niet
    </text>

    <line x1="210" y1="20" x2="210" y2="155" stroke="#CBD5E1" strokeDasharray="4 4" />

    {/* Closed shape */}
    <text x="315" y="26" textAnchor="middle" fontSize="13" fontWeight="600" fill="#047857">
      Gesloten vlak (klaar voor 3D)
    </text>
    <rect x="255" y="50" width="120" height="70" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3" />
    <text x="315" y="90" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0369A1">
      Gevuld vlak
    </text>
    <text x="315" y="150" textAnchor="middle" fontSize="11.5" fill="#475569">
      Alle hoeken dicht: klaar voor Push/Pull!
    </text>
  </svg>
);

export const RadiusVsDiameterIllustration: React.FC<{ diameterMm?: number }> = ({ diameterMm = 20 }) => {
  const radiusMm = diameterMm / 2;
  return (
    <svg viewBox="0 0 380 185" className="w-full h-auto" role="img" aria-label={`Uitleg straal ${radiusMm} mm versus diameter ${diameterMm} mm`}>
      <rect x="0" y="0" width="380" height="185" rx="10" fill="#F8FAFC" stroke="#E2E8F0" />
      <circle cx="110" cy="95" r="56" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
      <circle cx="110" cy="95" r="3.5" fill="#0F172A" />
      {/* Diameter line */}
      <line x1="54" y1="95" x2="166" y2="95" stroke="#475569" strokeWidth="2" strokeDasharray="4 3" />
      {/* Radius line */}
      <line x1="110" y1="95" x2="150" y2="55" stroke="#D97706" strokeWidth="3" />
      <text x="110" y="28" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#0F172A">
        Diameter = {diameterMm} mm (hele breedte)
      </text>
      <text x="270" y="75" textAnchor="middle" fontSize="13" fontWeight="700" fill="#B45309">
        Straal (Radius) = {radiusMm} mm
      </text>
      <text x="270" y="97" textAnchor="middle" fontSize="11.5" fill="#475569">
        Van het midden naar de rand.
      </text>
      <text x="270" y="117" textAnchor="middle" fontSize="11.5" fill="#475569">
        In SketchUp typ je bij Circle
      </text>
      <text x="270" y="135" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0284C7">
        altijd de STRAAL ({radiusMm}) in!
      </text>
    </svg>
  );
};

export const Shapes3DIllustration: React.FC = () => (
  <svg viewBox="0 0 420 175" className="w-full h-auto" role="img" aria-label="Kubus, balk en cilinder getekend met Push/Pull">
    <rect x="0" y="0" width="420" height="175" rx="10" fill="#F8FAFC" stroke="#E2E8F0" />
    {/* Kubus */}
    <g transform="translate(26, 26)">
      <polygon points="24,20 56,8 88,20 56,32" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
      <polygon points="24,20 56,32 56,74 24,62" fill="#7DD3FC" stroke="#0284C7" strokeWidth="2" />
      <polygon points="56,32 88,20 88,62 56,74" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
      <text x="56" y="102" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#0F172A">Kubus</text>
      <text x="56" y="118" textAnchor="middle" fontSize="11" fill="#475569">30 × 30 × 30 mm</text>
    </g>
    {/* Balk */}
    <g transform="translate(152, 34)">
      <polygon points="10,24 62,10 106,24 54,38" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
      <polygon points="10,24 54,38 54,64 10,50" fill="#FCD34D" stroke="#D97706" strokeWidth="2" />
      <polygon points="54,38 106,24 106,50 54,64" fill="#FBBF24" stroke="#D97706" strokeWidth="2" />
      <text x="58" y="94" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#0F172A">Balk</text>
      <text x="58" y="110" textAnchor="middle" fontSize="11" fill="#475569">40 × 20 × 15 mm</text>
    </g>
    {/* Cilinder */}
    <g transform="translate(302, 24)">
      <path d="M22,26 L22,74 A26,10 0 0,0 74,74 L74,26 Z" fill="#6EE7B7" stroke="#059669" strokeWidth="2" />
      <ellipse cx="48" cy="26" rx="26" ry="10" fill="#A7F3D0" stroke="#059669" strokeWidth="2" />
      <text x="48" y="104" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#0F172A">Cilinder</text>
      <text x="48" y="120" textAnchor="middle" fontSize="11" fill="#475569">Ø 20 mm, h 30 mm</text>
    </g>
  </svg>
);

export const DiceDotGridIllustration: React.FC<{ faceValue: number; diceSizeMm: number }> = ({
  faceValue,
  diceSizeMm,
}) => {
  const g1 = +(diceSizeMm * 0.25).toFixed(1);
  const g2 = +(diceSizeMm * 0.5).toFixed(1);
  const g3 = +(diceSizeMm * 0.75).toFixed(1);

  // Coordinates on a 120x120 face box inside 220x205 SVG
  const boxX = 55;
  const boxY = 36;
  const boxSize = 120;
  const cx1 = boxX + boxSize * 0.25;
  const cx2 = boxX + boxSize * 0.5;
  const cx3 = boxX + boxSize * 0.75;
  const cy1 = boxY + boxSize * 0.25;
  const cy2 = boxY + boxSize * 0.5;
  const cy3 = boxY + boxSize * 0.75;

  const dotCoords: Record<number, Array<[number, number]>> = {
    1: [[cx2, cy2]],
    2: [
      [cx1, cy1],
      [cx3, cy3],
    ],
    3: [
      [cx1, cy1],
      [cx2, cy2],
      [cx3, cy3],
    ],
    4: [
      [cx1, cy1],
      [cx3, cy1],
      [cx1, cy3],
      [cx3, cy3],
    ],
    5: [
      [cx1, cy1],
      [cx3, cy1],
      [cx2, cy2],
      [cx1, cy3],
      [cx3, cy3],
    ],
    6: [
      [cx1, cy1],
      [cx3, cy1],
      [cx1, cy2],
      [cx3, cy2],
      [cx1, cy3],
      [cx3, cy3],
    ],
  };

  const dots = dotCoords[faceValue] ?? dotCoords[1];

  return (
    <svg viewBox="0 0 220 205" className="w-full max-w-[240px] h-auto mx-auto" role="img" aria-label={`Dobbelsteen vlak voor ${faceValue} met hulplijnen op ${g1}, ${g2} en ${g3} mm`}>
      <rect x="0" y="0" width="220" height="205" rx="10" fill="#F8FAFC" stroke="#E2E8F0" />
      {/* Square face */}
      <rect x={boxX} y={boxY} width={boxSize} height={boxSize} fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />

      {/* Vertical guide lines */}
      {[cx1, cx2, cx3].map((xPos, idx) => (
        <line key={`v-${idx}`} x1={xPos} y1={boxY - 8} x2={xPos} y2={boxY + boxSize + 8} stroke="#0284C7" strokeWidth="1.2" strokeDasharray="3 3" />
      ))}

      {/* Horizontal guide lines */}
      {[cy1, cy2, cy3].map((yPos, idx) => (
        <line key={`h-${idx}`} x1={boxX - 8} y1={yPos} x2={boxX + boxSize + 8} y2={yPos} stroke="#0284C7" strokeWidth="1.2" strokeDasharray="3 3" />
      ))}

      {/* Labels for horizontal guide distances */}
      <text x={cx1} y={22} textAnchor="middle" fontSize="10" fill="#0369A1" fontFamily="monospace">{g1}</text>
      <text x={cx2} y={22} textAnchor="middle" fontSize="10" fill="#0369A1" fontFamily="monospace">{g2}</text>
      <text x={cx3} y={22} textAnchor="middle" fontSize="10" fill="#0369A1" fontFamily="monospace">{g3}</text>

      {/* Labels for vertical guide distances */}
      <text x={42} y={cy1 + 3} textAnchor="end" fontSize="10" fill="#0369A1" fontFamily="monospace">{g1}</text>
      <text x={42} y={cy2 + 3} textAnchor="end" fontSize="10" fill="#0369A1" fontFamily="monospace">{g2}</text>
      <text x={42} y={cy3 + 3} textAnchor="end" fontSize="10" fill="#0369A1" fontFamily="monospace">{g3}</text>

      {/* Dots */}
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="9" fill="#0F172A" />
      ))}

      <text x="115" y="186" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A">
        Oog {faceValue} (hulplijnen in mm vanaf rand)
      </text>
    </svg>
  );
};

export const SaveFileIllustration: React.FC = () => (
  <svg viewBox="0 0 380 165" className="w-full h-auto" role="img" aria-label="Voorbeeld van het opslaan van een SketchUp-bestand als Dobbelsteen_voornaam.skp">
    <rect x="0" y="0" width="380" height="165" rx="10" fill="#F8FAFC" stroke="#E2E8F0" />
    <rect x="24" y="20" width="332" height="125" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
    <rect x="24" y="20" width="332" height="28" rx="8" fill="#E2E8F0" />
    <text x="38" y="38" fontSize="12" fontWeight="600" fill="#0F172A">Save As (Voorbeeldvenster)</text>
    <text x="38" y="70" fontSize="11.5" fill="#475569">Map:</text>
    <rect x="112" y="54" width="224" height="24" rx="4" fill="#F1F5F9" stroke="#CBD5E1" />
    <text x="122" y="70" fontSize="11.5" fontFamily="monospace" fill="#0F172A">Documenten / Techniek</text>
    <text x="38" y="102" fontSize="11.5" fill="#475569">Bestandsnaam:</text>
    <rect x="112" y="86" width="224" height="24" rx="4" fill="#E0F2FE" stroke="#0284C7" />
    <text x="122" y="102" fontSize="11.5" fontWeight="600" fontFamily="monospace" fill="#0369A1">Dobbelsteen_voornaam.skp</text>
    <rect x="256" y="118" width="80" height="20" rx="4" fill="#0284C7" />
    <text x="296" y="132" textAnchor="middle" fontSize="11" fontWeight="600" fill="#FFFFFF">Save</text>
  </svg>
);
