// kgEntityIds.ts
// Erstellt: 11.12.2026 – noxiagame #1418: `suppliedBy.knowledgeGraph` enthält neben
//            KG-Kennungen auch Beschreibungen, Kandidaten und Links (z. B. „… issues/370
//            (kanonische Zuordnung ausstehend)“). An NOXIA gehen als `sourceEntityIds`
//            nur echte KG-Kennungen.

/**
 * Eine KG-Kennung beginnt mit einem Präfix aus Großbuchstaben, gefolgt von `-` oder `:`
 * (z. B. `PHY-L1-000030`, `CON:L1:kraft`, `KD:PHYS:N1`, `LRN:SSF:NOX-RESOURCE-EXTRACTION`)
 * und enthält keine Leerzeichen. Links, Freitext und „Kandidat …“-Einträge fallen heraus.
 */
const KG_ENTITY_ID = /^[A-Z][A-Z0-9]*[-:][A-Za-z0-9][A-Za-z0-9:._-]*$/;

export function isKgEntityId(value: unknown): value is string {
  return typeof value === 'string' && value.length < 150 && KG_ENTITY_ID.test(value);
}

/** Nur KG-Kennungen, ohne Dubletten, in der Reihenfolge des Eintrags. */
export function kgEntityIds(values: readonly unknown[] | null | undefined): string[] {
  if (!Array.isArray(values)) return [];
  return [...new Set(values.filter(isKgEntityId))];
}
