import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Nutzungsbedingungen · Solar Science Foundation',
};

const styles = {
  main: { maxWidth: '680px', margin: '3rem auto', padding: '0 2rem 6rem' } as React.CSSProperties,
  h1: { fontFamily: 'var(--font-serif)', fontSize: '1.75rem', fontWeight: 400,
        marginBottom: '2.5rem', paddingBottom: '1rem', borderBottom: '0.5px solid var(--border)' } as React.CSSProperties,
  h2: { fontSize: '0.7rem', textTransform: 'uppercase' as const, letterSpacing: '0.12em',
        color: 'var(--muted)', marginTop: '2rem', marginBottom: '0.75rem' },
  p: { fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '0.75rem' } as React.CSSProperties,
  ul: { fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.8,
        paddingLeft: '1.5rem', marginBottom: '0.75rem' } as React.CSSProperties,
  a: { color: 'var(--text)' } as React.CSSProperties,
};

export default function NutzungsbedingungenPage() {
  return (
    <main style={styles.main}>
      <h1 style={styles.h1}>Nutzungsbedingungen</h1>

      <h2 style={styles.h2}>Zweck der Plattform</h2>
      <p style={styles.p}>
        Die Solar Science Foundation ist eine Lern- und Forschungsplattform für
        Wissenschaft und Astronomie. Die Inhalte dienen der Bildung und wissenschaftlichen
        Information.
      </p>

      <h2 style={styles.h2}>Benutzerkonten</h2>
      <p style={styles.p}>
        Die Registrierung erfordert eine gültige E-Mail-Adresse. Zugangsdaten sind
        vertraulich zu behandeln. Die Weitergabe an Dritte ist nicht gestattet.
      </p>

      <h2 style={styles.h2}>Urheberrecht</h2>
      <p style={styles.p}>
        Inhalte dieser Website können urheberrechtlich geschützt sein. Gesetzliche
        Nutzungsbefugnisse und ausdrücklich ausgewiesene Lizenzen bleiben unberührt.
      </p>

      <h2 style={styles.h2}>Haftung</h2>
      <p style={styles.p}>
        Für Haftung, Mängelrechte und Gewährleistung gelten die gesetzlichen Bestimmungen.
      </p>

      <h2 style={styles.h2}>Änderungen</h2>
      <p style={styles.p}>
        Änderungen erfolgen unter Beachtung bestehender vertraglicher Pflichten und
        gesetzlicher Informations-, Zustimmungs- und Beendigungsrechte.
      </p>

      <h2 style={styles.h2}>Anwendbares Recht</h2>
      <p style={styles.p}>
        Es gilt deutsches Recht. Zwingende Verbraucherschutzbestimmungen des Staates
        des gewöhnlichen Aufenthalts des Verbrauchers bleiben unberührt. Für die
        gerichtliche Zuständigkeit gelten die gesetzlichen Vorschriften.
      </p>

      <p style={{ ...styles.p, marginTop: '2rem', fontSize: '0.85rem', color: 'var(--muted)' }}>
        Stand: 02.12.2026
      </p>
    </main>
  );
}
