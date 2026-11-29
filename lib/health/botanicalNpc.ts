/**
 * Deterministic NPC kitchen scene for the botanical health prototype.
 * The scene only teaches the difference between testimony, laboratory
 * findings and clinical evidence. It contains no diagnosis, no dose and no
 * medical unlock; the same option always produces the same feedback.
 */
import { deepFreeze } from './deepFreeze';

export const BOTANICAL_NPC_SCENE_KEY = 'NPC:HEALTH:KITCHEN-TESTIMONY' as const;

export type BotanicalNpcOption = Readonly<{
  id: string;
  statement: string;
  evidenceBased: boolean;
  feedback: string;
}>;

export type BotanicalNpcScene = Readonly<{
  key: string;
  setting: string;
  npcName: string;
  testimony: string;
  prompt: string;
  options: readonly BotanicalNpcOption[];
}>;

export const botanicalNpcKitchenScene = deepFreeze({
  key: BOTANICAL_NPC_SCENE_KEY,
  setting: 'Küche am Nachmittag. Eine Nachbarin erzählt von einem Hausmittel.',
  npcName: 'Nachbarin',
  testimony: 'Mir hat der Sud letzte Woche geholfen. Deshalb muss er doch Erkältungen verhindern, oder?',
  prompt: 'Was antwortest du?',
  options: [
    {
      id: 'npc.anecdote-as-proof',
      statement: 'Weil es dir geholfen hat, muss der Sud wirken.',
      evidenceBased: false,
      feedback: 'Persönliche Besserung kann viele Ursachen haben. Ohne Vergleichsgruppe oder Studie lässt sich daraus keine allgemeine Wirkung ableiten.',
    },
    {
      id: 'npc.evidence-comparison',
      statement: 'Die Beobachtung ist wichtig für dich, aber erst eine geeignete Vergleichsstudie kann zeigen, ob der Sud Erkältungen verhindert.',
      evidenceBased: true,
      feedback: 'Genau: Erfahrung und belastbare Wirksamkeitsprüfung sind zwei verschiedene Aussagen. Die persönliche Beobachtung bleibt wertvoll, trägt aber allein keine allgemeine Empfehlung.',
    },
    {
      id: 'npc.lab-as-clinical-proof',
      statement: 'Laborversuche mit Knoblauch beweisen, dass das Getränk Menschen heilt.',
      evidenceBased: false,
      feedback: 'Eine Laborwirkung ist kein Nachweis am Menschen. Zwischen Zellversuch und klinischer Wirksamkeit liegen mehrere Prüfstufen.',
    },
    {
      id: 'npc.website-as-safety-proof',
      statement: 'Eine Webseite nennt vier Monate Haltbarkeit, also ist das Rezept sicher.',
      evidenceBased: false,
      feedback: 'Eine Haltbarkeitsbehauptung im Netz ist kein Sicherheitsnachweis. Lagerdauer, Säuregrad und Hygiene müssen belastbar geprüft werden.',
    },
  ],
} satisfies BotanicalNpcScene);

export type BotanicalNpcAssessment = Readonly<{
  evidenceBased: boolean;
  feedback: string;
}>;

export function evaluateBotanicalNpcAnswer(optionId: string): BotanicalNpcAssessment {
  const option = botanicalNpcKitchenScene.options.find((candidate) => candidate.id === optionId);
  if (!option) throw new Error('Unknown NPC answer');
  return deepFreeze({ evidenceBased: option.evidenceBased, feedback: option.feedback });
}
