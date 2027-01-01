/**
 * Lehrmodell „Was kommt beim Verbraucher an?“ (EXT-ENG-SSF-20260928).
 * Vereinfachte Reihenschaltung von Grenzen, keine Lastflussrechnung. Technische Begriffe:
 * ENG-SYS-EGCA-0001 (KUEPER Engineering, maßgeblich). Alle Zahlen in der Übung sind erfunden.
 */
export type GridCapacityInput = {
  /** Jetzt verfügbare Erzeugung in kW (nicht die installierte Leistung) */
  availableKw: number;
  connectionKw: number;
  lineKw: number;
  /** Leitungsverlust in Prozent der eingespeisten Leistung */
  lossPercent: number;
  substationKw: number;
  /** Leistung, die Nachbarn hinter derselben Umspannstation schon beziehen */
  neighboursKw: number;
  demandKw: number;
};

export type GridLimit = 'erzeugung' | 'anschluss' | 'leitung' | 'umspannung' | 'bedarf';

export type GridCapacityResult = {
  /** Obergrenze für diesen Verbraucher, unabhängig von seinem Bedarf */
  deliverableKw: number;
  deliveredKw: number;
  /** Verfügbar, aber wegen Netzgrenzen oder fehlender Nachfrage nicht eingespeist */
  curtailedKw: number;
  limit: GridLimit;
};

export const GRID_LIMIT_LABEL: Record<GridLimit, string> = {
  erzeugung: 'die verfügbare Erzeugung',
  anschluss: 'der Anschluss der Erzeuger',
  leitung: 'die Leitung',
  umspannung: 'die Umspannstation',
  bedarf: 'der Bedarf – es gibt gerade keinen Engpass',
};

export function gridCapacity(input: GridCapacityInput): GridCapacityResult {
  const keep = 1 - input.lossPercent / 100;
  // Alle Grenzen als Leistung hinter der Leitung, damit sie vergleichbar sind.
  const limits: [Exclude<GridLimit, 'bedarf'>, number][] = [
    ['erzeugung', input.availableKw * keep],
    ['anschluss', input.connectionKw * keep],
    ['leitung', input.lineKw * keep],
    ['umspannung', input.substationKw],
  ];
  const [limit, arrivingKw] = limits.reduce((lowest, entry) => (entry[1] < lowest[1] ? entry : lowest));
  const neighboursKw = Math.min(input.neighboursKw, arrivingKw);
  const deliverableKw = arrivingKw - neighboursKw;
  const deliveredKw = Math.min(deliverableKw, input.demandKw);
  const fedInKw = keep > 0 ? (deliveredKw + neighboursKw) / keep : 0;
  return {
    deliverableKw,
    deliveredKw,
    curtailedKw: Math.max(0, input.availableKw - fedInKw),
    limit: input.demandKw <= deliverableKw ? 'bedarf' : limit,
  };
}
