'use client';

import { useState } from 'react';
import { botanicalNpcKitchenScene, evaluateBotanicalNpcAnswer } from '../../lib/health/botanicalNpc';

/**
 * Deterministic NPC kitchen dialogue for the botanical health prototype.
 * The same answer always produces the same assessment; there is no random
 * state, no diagnosis, no dose and no unlock.
 */
export default function BotanicalNpcKitchenScene() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const assessment = selectedId ? evaluateBotanicalNpcAnswer(selectedId) : null;

  return (
    <section
      aria-label="NPC-Küchendialog: Erfahrung und Evidenz unterscheiden"
      style={{
        border: '1px solid var(--border)',
        borderRadius: 10,
        padding: '16px 18px',
        background: 'var(--soft, #F5F4F0)',
        display: 'grid',
        gap: 12,
      }}
    >
      <p style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--muted)' }}>
        NPC-Begegnung · Küche
      </p>
      <p style={{ margin: 0, fontSize: 13, color: 'var(--muted)', lineHeight: 1.6 }}>
        {botanicalNpcKitchenScene.setting}
      </p>
      <div>
        <strong>{botanicalNpcKitchenScene.npcName}</strong>
        <p style={{ margin: '4px 0 0', fontSize: 14, lineHeight: 1.65 }}>
          „{botanicalNpcKitchenScene.testimony}“
        </p>
      </div>
      <p style={{ margin: 0, fontSize: 14, lineHeight: 1.65 }}>
        <strong>{botanicalNpcKitchenScene.prompt}</strong>
      </p>
      <div style={{ display: 'grid', gap: 8 }}>
        {botanicalNpcKitchenScene.options.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={selectedId === option.id}
            onClick={() => setSelectedId(option.id)}
            style={{
              textAlign: 'left',
              padding: '10px 12px',
              borderRadius: 8,
              border: selectedId === option.id ? '1.5px solid var(--gold, #C9A84C)' : '1px solid var(--border)',
              background: selectedId === option.id ? 'var(--gold-bg, #FFF8E7)' : 'var(--paper, #fff)',
              color: 'var(--ink)',
              fontSize: 13,
              lineHeight: 1.55,
              cursor: 'pointer',
            }}
          >
            {option.statement}
          </button>
        ))}
      </div>
      {assessment && (
        <p
          role="status"
          style={{
            margin: 0,
            padding: '10px 12px',
            borderRadius: 8,
            background: assessment.evidenceBased ? '#E8F3E8' : '#FBEAEA',
            color: assessment.evidenceBased ? '#245C24' : '#7A2020',
            fontSize: 13,
            lineHeight: 1.6,
          }}
        >
          <strong>{assessment.evidenceBased ? 'Evidenzgerecht: ' : 'Nicht evidenzgerecht: '}</strong>
          {assessment.feedback}
        </p>
      )}
    </section>
  );
}
