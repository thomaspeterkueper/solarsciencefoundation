'use client';

import { useState } from 'react';
import { GRID_LIMIT_LABEL, gridCapacity, type GridCapacityInput } from '../../lib/gridCapacity';

const SLIDERS: { key: keyof GridCapacityInput; label: string; unit: string; max: number }[] = [
  { key: 'availableKw', label: 'Jetzt verfügbare Erzeugung', unit: 'kW', max: 120 },
  { key: 'connectionKw', label: 'Anschluss der Erzeuger', unit: 'kW', max: 120 },
  { key: 'lineKw', label: 'Leitung', unit: 'kW', max: 120 },
  { key: 'lossPercent', label: 'Verlust auf der Leitung', unit: '%', max: 20 },
  { key: 'substationKw', label: 'Umspannstation', unit: 'kW', max: 120 },
  { key: 'neighboursKw', label: 'Verbrauch der Nachbarn', unit: 'kW', max: 60 },
  { key: 'demandKw', label: 'Bedarf der Werkstatt', unit: 'kW', max: 120 },
];

const kw = (value: number) => `${value.toLocaleString('de-DE', { maximumFractionDigits: 1 })} kW`;

export default function GridBottleneckExperiment() {
  const [input, setInput] = useState<GridCapacityInput>({
    availableKw: 90, connectionKw: 100, lineKw: 40, lossPercent: 0, substationKw: 60, neighboursKw: 0, demandKw: 70,
  });
  const result = gridCapacity(input);
  const bars: [string, number, string][] = [
    ['Verfügbar', input.availableKw, '#d5a82a'],
    ['Kommt an', result.deliveredKw, '#4e9b68'],
    ['Abgeregelt', result.curtailedKw, '#a65b4b'],
  ];

  return (
    <div style={{ border: '1px solid #d8d4ca', borderRadius: 12, padding: 16, background: '#fff' }}>
      <h4 style={{ marginTop: 0 }}>Engpass-Labor: Was kommt in der Werkstatt an?</h4>
      <p>Der Strom fließt vom Solarfeld über Anschluss, Leitung und Umspannstation zur Werkstatt. Verstärke eine Stelle nach der anderen und beobachte, wohin der Engpass wandert.</p>
      {SLIDERS.map(({ key, label, unit, max }) => (
        <label key={key} style={{ display: 'block' }}>
          {label}: {input[key]} {unit}
          <input type="range" min="0" max={max} value={input[key]} onChange={(event) => setInput({ ...input, [key]: Number(event.target.value) })} style={{ width: '100%' }} />
        </label>
      ))}
      <div style={{ marginTop: 16 }}>
        {bars.map(([label, value, color]) => (
          <div key={label} style={{ marginBottom: 6 }}>
            <span style={{ fontSize: '.85rem' }}>{label}: {kw(value)}</span>
            <div style={{ height: 14, width: `${Math.min(100, (value / 120) * 100)}%`, background: color, borderRadius: 4 }} />
          </div>
        ))}
      </div>
      <p aria-live="polite"><strong>Es begrenzt: {GRID_LIMIT_LABEL[result.limit]}.</strong></p>
      <p style={{ marginBottom: 0 }}>Vereinfachtes Modell mit erfundenen Zahlen: eine einzige Strecke ohne Speicher. Spannung, Blindleistung und Schutztechnik fehlen.</p>
    </div>
  );
}
