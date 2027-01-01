import type { LearningPath } from '../learningPaths';
import { q, quiz } from './quizAuthoring';

// SSF-20260929. Begriffe und Invarianten: KG exports/ontology-recovery-connectedness-0.1.json. Quellenstand 01.01.2027.
// Alle Fallpersonen sind erfunden. Keine Diagnose, keine Therapieempfehlung, keine Spiel-Freischaltung.
export const connectednessRecoveryLearningPath: LearningPath = {
  id: 'PATH:SSF:MED-CONNECTEDNESS-RECOVERY-0001',
  title: 'Warum Oxytocin nicht das Liebeshormon ist',
  subtitle: 'Vom Botenstoff zur Beziehung: was Moleküle erklären, was ein Medikament leisten kann und warum Teilhabe mehr ist als weniger Symptome. Lernstoff, keine medizinische Beratung.',
  status: 'prototype',
  sourceModuleId: 'SSF-LOCAL-CONNECTEDNESS-RECOVERY',
  kxfModuleId: 'LRN:SSF:LOCAL-CONNECTEDNESS-RECOVERY',
  domainsNeeded: ['KD:MED-RECOVERY-PARTICIPATION:N2', 'KD:BIO:N1'],
  suppliedBy: {
    knowledgeGraph: ['CON:MED:clozapine', 'CON:MED:clinical-stabilization', 'CON:MED:symptom-reduction', 'CON:MED:functional-recovery', 'CON:MED:discharge-readiness', 'CON:MED:salience-processing', 'CON:MED:social-cognition', 'CON:MED:agency-capacity', 'CON:SOC:social-interaction', 'CON:SOC:social-participation', 'CON:SOC:belonging', 'CON:SOC:subjective-connectedness', 'CON:SOC:participation-threshold'],
    kueperCom: [],
    overtimeArchive: [],
    ssf: [
      'https://doi.org/10.1038/s41562-020-0878-x',
      'https://doi.org/10.1073/pnas.1015316108',
      'https://doi.org/10.1016/j.neuron.2023.02.011',
      'https://doi.org/10.1176/appi.ajp.160.1.13',
      'https://doi.org/10.1016/j.biopsych.2018.05.015',
      'https://doi.org/10.3390/biom11071030',
      'https://doi.org/10.1001/archpsyc.1988.01800330013001',
      'https://doi.org/10.1176/appi.ajp.2016.16050503',
      'https://doi.org/10.1007/s40263-018-0565-x',
      'https://doi.org/10.1038/s41537-026-00763-w',
      'https://doi.org/10.1016/j.neubiorev.2010.07.001',
      'https://doi.org/10.1093/schbul/sbs130',
      'Quellenstand: 01.01.2027, geprüft anhand der Zusammenfassungen in PubMed.',
      'Alle Fallpersonen und Übungszahlen sind erfunden, sofern keine Studie genannt ist.',
    ],
  },
  unlocks: [],
  units: [
    {
      id: 'UNIT:CONN:OXYTOCIN', title: 'Ein Molekül ist kein Gefühl',
      entryQuestion: 'Kann man Vertrauen aus einer Flasche sprühen?',
      takeaway: 'Korrelation, Mechanismus, Erleben und Beziehung sind vier verschiedene Aussagen – ein Messwert auf der einen Ebene beweist nichts auf der nächsten.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:CONN:SALIENCE' },
      sections: [
        { id: 'OBS:CONN:OXYTOCIN', kind: 'observation', title: 'Eine berühmte Schlagzeile', summary: 'Im Jahr 2005 berichtete eine Studie, dass Menschen nach einem Nasenspray mit Oxytocin Fremden in einem Spiel mehr Geld anvertrauen. Oxytocin wurde als „Liebeshormon“ bekannt. 2020 wiederholte eine große, vorab angemeldete Studie den Versuch. Sie fand in der Bedingung, die dem Original entsprach, keine Wirkung auf das Vertrauen.' },
        { id: 'EXPL:CONN:OXYTOCIN', kind: 'explanation', title: 'Vier Ebenen auseinanderhalten', summary: 'Oxytocin ist ein Botenstoff mit mehreren Aufgaben, unter anderem bei Geburt und Stillen. Was es im Sozialverhalten bewirkt, hängt von der Situation ab: In Versuchen mit Männern bevorzugten die Teilnehmer danach stärker die eigene Gruppe. Präriewühlmäuse, denen der bekannte Oxytocin-Rezeptor fehlt, gingen trotzdem Paarbindungen ein. Deshalb trennen wir vier Aussagen. Korrelation: Zwei Dinge treten gemeinsam auf. Mechanismus: Das eine bewirkt das andere auf einem bekannten Weg. Erleben: So fühlt es sich für jemanden an. Beziehung: Das geschieht zwischen Menschen, über längere Zeit.' },
        { id: 'EXERCISE:CONN:OXYTOCIN', kind: 'exercise', title: 'Sortiere vier Sätze', summary: 'Ordne jedem Satz eine Ebene zu: (1) „Bei Paaren mit viel Körperkontakt wurde mehr Oxytocin gemessen.“ (2) „Ich fühle mich bei dir sicher.“ (3) „Der Stoff bindet an einen Rezeptor und verändert die Aktivität der Zelle.“ (4) „Die beiden helfen einander seit Jahren.“ Die Sätze sind erfunden.', solution: '(1) ist eine Korrelation: Was die Ursache ist, bleibt offen. (2) ist Erleben. (3) beschreibt einen Mechanismus in der Zelle. (4) beschreibt eine Beziehung. Aus keinem der Sätze folgt automatisch ein anderer.' },
        { id: 'QUIZ:CONN:OXYTOCIN', kind: 'quiz', title: 'Kurztest: Welche Ebene ist gemeint?', summary: quiz([
          q('In einer Gruppe haben Menschen mit vielen Freunden im Mittel höhere Oxytocin-Werte. Was zeigt das?', ['Oxytocin erzeugt Freundschaften', 'Beides tritt gemeinsam auf, die Ursache ist offen', 'Freundschaft besteht aus Oxytocin', 'Wer wenig Oxytocin hat, kann keine Freunde finden'], 1, 'Das ist eine Korrelation. Freundschaften könnten die Werte verändern, umgekehrt könnte es auch sein, oder etwas Drittes beeinflusst beides.'),
          q('Warum wiegt die Wiederholungsstudie von 2020 schwer?', ['Sie ist neuer, und neue Studien haben immer recht', 'Sie hat bewiesen, dass Oxytocin im Körper keine Aufgabe hat', 'Ihr Plan stand vorher fest, und sie hatte viele Teilnehmende', 'Sie hat statt Menschen nur Tiere untersucht'], 2, 'Ein vorab festgelegter Plan verhindert, dass man sich passende Ergebnisse aussucht. Viele Teilnehmende machen es unwahrscheinlicher, einen Effekt zu übersehen. Andere Aufgaben des Stoffes sind damit nicht widerlegt.'),
          q('Eine Firma verkauft ein Spray, das „Ihre Ehe rettet, weil es den Bindungsrezeptor aktiviert“. Wo liegt der Denkfehler?', ['Aus einem Vorgang in der Zelle wird direkt auf eine Beziehung geschlossen', 'Rezeptoren gibt es nur bei Präriewühlmäusen und nicht bei Menschen', 'Sprays können grundsätzlich keine Botenstoffe enthalten', 'Eine Ehe ist eine Korrelation und deshalb nicht messbar'], 0, 'Selbst wenn der Rezeptor aktiviert würde, wäre das nur eine Aussage über Zellen. Erleben und gemeinsames Handeln sind andere Ebenen und brauchen eigene Belege.'),
        ]) },
      ],
    },
    {
      id: 'UNIT:CONN:SALIENCE', title: 'Was wichtig erscheint',
      entryQuestion: 'Warum fällt dir in einem vollen Raum ausgerechnet dein eigener Name auf?',
      takeaway: 'Botenstoffe beeinflussen, was bedeutsam erscheint – wie jemand andere versteht, entsteht im Zusammenspiel ganzer Netzwerke mit Erfahrung und Situation.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:CONN:CLOZAPINE' },
      sections: [
        { id: 'OBS:CONN:SALIENCE', kind: 'observation', title: 'Zwei Fremde lachen', summary: 'Du gehst an zwei Fremden vorbei, und sie lachen. Meist denkst du nicht weiter darüber nach. An einem schlechten Tag fragst du dich vielleicht: Lachen sie über mich? Das Geräusch ist dasselbe. Anders ist, wie wichtig es dir erscheint und welche Absicht du vermutest.' },
        { id: 'EXPL:CONN:SALIENCE', kind: 'explanation', title: 'Bedeutsamkeit, Botenstoffe und Vermutungen', summary: 'Salienz heißt: Etwas hebt sich als bedeutsam ab. Ein einflussreiches Modell von 2003 nimmt an, dass Dopamin daran mitwirkt und dass in einer Psychose auch Nebensächliches übermäßig bedeutsam wirken kann. Eine Psychose ist ein Zustand, in dem sich Wahrnehmung und Überzeugungen stark von dem lösen, was andere teilen. Glutamat wirkt im Gehirn meist erregend, GABA meist hemmend. Ihr Verhältnis prägt mit, wie ganze Netzwerke arbeiten. Soziale Inferenz ist das Erschließen von Absichten anderer. Modelle der Vorhersage beschreiben sie als Abgleich von Erwartung und Eindruck; die Befunde dazu sind nicht einheitlich. Alle diese Modelle erklären Teile und sind kein Testverfahren für einzelne Menschen.' },
        { id: 'EXERCISE:CONN:SALIENCE', kind: 'exercise', title: 'Rezeptor oder Netzwerk?', summary: 'Welche Aussage betrifft einen Rezeptor, welche ein Netzwerk, welche das Verhalten? (1) „Mehrere Hirnregionen sind stärker im Gleichtakt.“ (2) „Ein Wirkstoff besetzt eine Andockstelle.“ (3) „Jemand fragt nach, statt eine böse Absicht anzunehmen.“ Warum genügt (2) nicht, um (3) vorherzusagen?', solution: '(1) betrifft ein Netzwerk, (2) einen Rezeptor, (3) das Verhalten. Zwischen Andockstelle und Verhalten liegen viele Zellen und Netzwerke, dazu Erfahrung, Schlaf, Stress und die Situation. Derselbe Wirkstoff kann deshalb bei zwei Menschen Verschiedenes bewirken.' },
        { id: 'QUIZ:CONN:SALIENCE', kind: 'quiz', title: 'Kurztest: bedeutsam oder nicht?', summary: quiz([
          q('Jemand hört im Bus eine Durchsage und ist plötzlich überzeugt, sie enthalte eine geheime Nachricht nur für ihn. Was beschreibt das Salienzmodell daran?', ['Etwas Nebensächliches erscheint übermäßig bedeutsam', 'Das Gehör nimmt Töne lauter auf, als sie sind', 'Die Person hat die Durchsage absichtlich falsch verstanden', 'Ein einzelner Rezeptor hat die Nachricht geschrieben'], 0, 'Das Modell beschreibt eine veränderte Zuweisung von Bedeutung. Ob bei einem Menschen eine Erkrankung vorliegt, lässt sich aus einer einzelnen Szene nicht ableiten.'),
          q('Warum ist „zu viel Dopamin“ keine vollständige Erklärung für soziales Missverstehen?', ['Weil Dopamin nur in Muskeln und nicht im Gehirn vorkommt', 'Weil Missverstehen immer eine bewusste Entscheidung ist', 'Weil Botenstoffe keinerlei Einfluss auf das Denken haben', 'Weil auch Netzwerke, Erfahrung und Situation mitwirken'], 3, 'Dopamin kann beteiligt sein. Das Erschließen von Absichten hängt aber von vielen Vorgängen ab, die ein einzelner Stoffwert nicht abbildet.'),
          q('Eine App misst einen Blutwert und meldet: „Sie verstehen andere Menschen schlecht.“ Was ist der stärkste Einwand?', ['Blutwerte ändern sich im Laufe eines Lebens nie', 'Verstehen zeigt sich nur im Schlaf', 'Der Wert sagt nichts Direktes über soziales Verstehen', 'Die App hätte den Wert zweimal anzeigen müssen'], 2, 'Zwischen einem Stoffwert und dem Umgang mit anderen liegen mehrere Ebenen. Soziales Verstehen müsste man selbst untersuchen, zum Beispiel mit geeigneten Aufgaben und Gesprächen.'),
        ]) },
      ],
    },
    {
      id: 'UNIT:CONN:CLOZAPINE', title: 'Ein Medikament unter der Lupe',
      entryQuestion: 'Ein Mittel hilft, wo andere versagt haben. Was genau hat es dann verbessert?',
      takeaway: 'Clozapin kann Symptome lindern, wenn andere Mittel nicht geholfen haben – eine Überlegenheit bei der Alltagsfunktion ist damit nicht gezeigt.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:CONN:RECOVERY' },
      sections: [
        { id: 'OBS:CONN:CLOZAPINE', kind: 'observation', title: 'Dreißig gegen vier', summary: 'Eine Studie von 1988 untersuchte Menschen mit Schizophrenie, denen mehrere Medikamente nicht geholfen hatten. Nach sechs Wochen galten 30 % der mit Clozapin Behandelten nach vorher festgelegten Regeln als gebessert. Mit dem Vergleichsmittel waren es 4 %.' },
        { id: 'EXPL:CONN:CLOZAPINE', kind: 'explanation', title: 'Wirksam, riskant, nicht ganz verstanden', summary: 'Therapieresistent heißt vereinfacht: Mindestens zwei verschiedene, ausreichend lange und ausreichend dosierte Behandlungen haben nicht genug geholfen. Dafür ist Clozapin ein wichtiges Mittel. Es kann selten einen gefährlichen Mangel an weißen Blutzellen auslösen; deshalb gehören Blutkontrollen dazu. Es wirkt auf viele Andockstellen zugleich. Warum es hier besser wirkt, ist nicht abschließend geklärt; diskutiert wird unter anderem das Verhältnis von Glutamat und GABA. Eine Auswertung von 2018 verglich die psychosoziale Funktion, also etwa Arbeit, Kontakte und Selbstversorgung. Dort war Clozapin anderen Mitteln nicht überlegen. In Deutschland ging die Verordnung von 2012 bis 2022 um 16 % zurück, mit großen regionalen Unterschieden. Ob ein Mittel für einen Menschen passt, klärt nur die ärztliche Behandlung. Medikamente nie eigenmächtig absetzen.' },
        { id: 'EXERCISE:CONN:CLOZAPINE', kind: 'exercise', title: 'Lies die Zahlen genau', summary: 'Stell dir vor, zwei Gruppen mit je 100 Menschen hätten dieselben Anteile wie in der Studie von 1988. Wie viele sind in jeder Gruppe gebessert? Wie viele in der Clozapin-Gruppe nicht? Welche Frage zum Alltag bleibt offen?', solution: 'Gebessert sind 30 und 4, also 26 mehr mit Clozapin. 70 von 100 erfüllen die Regel dort nicht. Offen bleibt, ob die 30 wieder arbeiten, Freunde treffen oder sich zugehörig fühlen. Gemessen wurden vor allem Symptome und das klinische Gesamtbild über sechs Wochen.' },
        { id: 'QUIZ:CONN:CLOZAPINE', kind: 'quiz', title: 'Kurztest: Was ist gezeigt?', summary: quiz([
          q('In einer erfundenen Studie sinkt der Symptomwert deutlich. Die Zahl der Treffen mit Freunden bleibt gleich. Welche Aussage stimmt?', ['Die Behandlung ist wirkungslos', 'Die Teilnehmenden wollten keine Freunde treffen', 'Die Freundschaften werden sicher in wenigen Wochen folgen', 'Die Symptome sind geringer, die Kontakte sind unverändert'], 3, 'Beide Ergebnisse gelten nebeneinander. Weniger Symptome sind ein echter Gewinn. Ob und wann sich Kontakte ändern, ist eine eigene Frage.'),
          q('Warum kann ein Mittel Symptome besser lindern und bei der Alltagsfunktion trotzdem nicht überlegen sein?', ['Weil Symptome nur eingebildet sind', 'Weil der Alltag auch von Denken, Umfeld und Chancen abhängt', 'Weil Studien den Alltag grundsätzlich nicht untersuchen dürfen', 'Weil weniger Symptome den Alltag immer schwerer machen'], 1, 'Wohnung, Arbeit, Unterstützung, Konzentration und Nebenwirkungen zählen mit. Ein Medikament ändert davon höchstens einen Teil.'),
          q('Jemand liest von den Blutkontrollen und möchte sein Medikament sofort weglassen. Was folgt aus dem Gelernten?', ['Das Absetzen mit der Ärztin oder dem Arzt besprechen', 'Sofort aufhören, denn jedes Risiko spricht gegen ein Mittel', 'Die Menge selbst halbieren und eine Woche abwarten', 'Die Kontrollen auslassen, wenn man sich gut fühlt'], 0, 'Ein Lernpfad kennt weder die Person noch ihre Vorgeschichte. Plötzliches Absetzen kann gefährlich sein. Nutzen und Risiko werden in der Behandlung gemeinsam abgewogen.'),
        ]) },
      ],
    },
    {
      id: 'UNIT:CONN:RECOVERY', title: 'Vier Arten, gesund zu werden',
      entryQuestion: 'Wann ist jemand nach einer schweren Krise wieder „gesund“?',
      takeaway: 'Klinische, funktionelle, soziale und subjektive Erholung können zu verschiedenen Zeiten kommen – Entlassung aus der Klinik heißt noch nicht Teilhabe.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:CONN:CASE' },
      sections: [
        { id: 'OBS:CONN:RECOVERY', kind: 'observation', title: 'Der Gips ist ab', summary: 'Nach einem Beinbruch ist der Knochen verheilt und der Gips entfernt. Trotzdem fällt die Treppe schwer, das Team hat ohne dich weitergespielt, und beim ersten Lauf hast du Angst. Was davon ist „geheilt“?' },
        { id: 'EXPL:CONN:RECOVERY', kind: 'explanation', title: 'Vier Blickwinkel', summary: 'Klinische Erholung (englisch recovery): Symptome gehen zurück. Funktionelle Erholung: Der Alltag gelingt wieder, etwa Einkaufen oder Arbeiten. Soziale Erholung: Man nimmt an Gemeinschaft teil. Subjektive Erholung: Man erlebt das eigene Leben als sinnvoll und sich selbst als zugehörig. Soziale Kognition, also das Verstehen anderer, hängt mit dem Alltag zusammen. In einer großen Auswertung blieben aber drei Viertel der Unterschiede im Alltag durch die untersuchten Denkfähigkeiten unerklärt. Andere zu verstehen ist auch noch kein Treffen mit ihnen. Eine andere Auswertung verlangte Besserung bei Symptomen und im sozialen Leben, mindestens ein Teil davon über zwei Jahre. Im Mittel der Studien (Median) erfüllten das 13,5 % der Menschen mit Schizophrenie. Mit anderen Kriterien käme eine andere Zahl heraus.' },
        { id: 'EXERCISE:CONN:RECOVERY', kind: 'exercise', title: 'Vier Aussagen zuordnen', summary: 'Ordne zu: (1) „Ich höre seit Monaten keine Stimmen mehr.“ (2) „Ich koche und zahle meine Rechnungen selbst.“ (3) „Dienstags singe ich im Chor.“ (4) „Im Chor fühle ich mich trotzdem fremd.“ Die Aussagen sind erfunden.', solution: '(1) klinisch, (2) funktionell, (3) sozial, (4) subjektiv – hier fehlt die Zugehörigkeit noch. Satz (3) und (4) zeigen: Teilnahme und Gefühl der Verbundenheit sind nicht dasselbe.' },
        { id: 'QUIZ:CONN:RECOVERY', kind: 'quiz', title: 'Kurztest: Welche Erholung?', summary: quiz([
          q('Nach der Entlassung geht eine erfundene Person wieder einkaufen und arbeiten, trifft aber niemanden. Was ist erreicht?', ['Soziale Erholung ohne funktionelle Erholung', 'Alle vier Arten der Erholung', 'Funktionelle Erholung, die soziale steht noch aus', 'Keine Erholung, denn Kontakte fehlen'], 2, 'Der Alltag gelingt, das ist funktionelle Erholung. Gemeinschaft ist ein weiterer Bereich. Wer nur auf einen schaut, übersieht Fortschritt oder Bedarf.'),
          q('Warum darf man „kann entlassen werden“ nicht mit „nimmt am Leben teil“ gleichsetzen?', ['Weil die Entlassung nur sagt, dass keine Klinik mehr nötig ist', 'Weil Kliniken ihren Patienten die Teilhabe absichtlich verwehren', 'Weil nach jeder Entlassung ein Rückfall folgt', 'Weil Teilhabe nur innerhalb einer Klinik möglich ist'], 0, 'Entlassungsfähigkeit beschreibt, was für die Sicherheit und Behandlung nötig ist. Teilhabe hängt zusätzlich von Wohnung, Geld, Menschen und Gelegenheiten ab.'),
          q('Eine Stadt meldet: „Unser Programm heilt 60 %.“ Was musst du zuerst wissen?', ['Ob die Zahl höher ist als in der Nachbarstadt', 'Wie das Programm heißt und wer es erfunden hat', 'Ob die Zahl auf eine Stelle nach dem Komma stimmt', 'Was mit „heilt“ gemeint ist und wie lange es anhielt'], 3, 'Je nachdem, ob Symptome, Alltag, Kontakte oder Erleben gemeint sind, ändert sich die Zahl stark. Ohne Kriterium und Zeitraum ist sie nicht vergleichbar.'),
        ]) },
      ],
    },
    {
      id: 'UNIT:CONN:CASE', title: 'Fallübung: stabil und trotzdem außen vor',
      entryQuestion: 'Alle sagen, es gehe ihr wieder gut. Warum sitzt sie trotzdem allein zu Hause?',
      takeaway: 'Liegt der Alltag über dem, was gerade möglich ist, kann man die Person stärken oder die Hürde senken – und darf aus dem Abstand keine Ursache erraten.',
      sections: [
        { id: 'OBS:CONN:CASE', kind: 'observation', title: 'Person M. (frei erfunden)', summary: 'Person M. hatte eine Psychose. Seit vier Monaten sind die Symptome gering, die Behandlung läuft weiter, die Klinik ist Vergangenheit. Der Sportverein trifft sich um 20 Uhr am anderen Ende der Stadt. M. müsste zweimal umsteigen und vor einer lauten Gruppe erklären, wo sie so lange war. M. geht nicht hin.' },
        { id: 'EXPL:CONN:CASE', kind: 'explanation', title: 'Die Teilhabeschwelle', summary: 'Die Teilhabeschwelle ist ein Denkmodell: Umwelt und Alltag stellen Anforderungen, und eine Person hat gerade eine bestimmte Handlungsfähigkeit. Liegen die Anforderungen darüber, misslingt Teilhabe, auch wenn die Krankheit stabil ist. Die Schwelle ist keine feste Zahl und kein Urteil über die Person. Sie sinkt, wenn jemand mitfährt oder die Gruppe kleiner ist. Die Schritte von Stabilität über Handeln und Kontakt bis zur Verbundenheit sind wahrscheinlich, nicht sicher. Sie wirken auch zurück: Ein gutes Treffen kann das nächste leichter machen.' },
        { id: 'EXERCISE:CONN:CASE', kind: 'exercise', title: 'Was darfst du NICHT schließen?', summary: 'Prüfe vier Schlüsse über Person M.: (1) „Sie geht nicht hin, also wirkt das Medikament nicht.“ (2) „Ihr fehlt Oxytocin.“ (3) „Sie will keine Menschen um sich haben.“ (4) „Wenn sie hingeht, fühlt sie sich verbunden.“ Welche Ebene wird jeweils übersprungen? Nenne danach zwei Änderungen, die nicht bei M. ansetzen.', solution: '(1) schließt von Teilhabe auf Wirkung gegen Symptome; die Symptome sind aber gering. (2) macht aus Verhalten einen Mechanismus, den niemand untersucht hat. (3) macht aus Verhalten ein Erleben; gefragt hat niemand. (4) setzt Anwesenheit mit Beziehung und Zugehörigkeit gleich. Mögliche Änderungen: ein Treffen am Nachmittag, eine Mitfahrgelegenheit, eine kleinere Gruppe oder die Abmachung, dass niemand seine Abwesenheit erklären muss. Was passt, weiß am ehesten M. selbst.' },
        { id: 'QUIZ:CONN:CASE', kind: 'quiz', title: 'Kurztest: die vier Ebenen am Fall', summary: quiz([
          q('Eine Nachbarin holt Person M. ab, und M. geht zum Training. Was hat sich nach dem Modell sicher geändert?', ['Die Erkrankung von M. ist vollständig ausgeheilt', 'Die Anforderung des Weges ist gesunken', 'M. fühlt sich dem Verein nun tief verbunden', 'Der Hirnstoffwechsel von M. hat sich normalisiert'], 1, 'Geändert hat sich die Umgebung: Der Weg ist leichter. Über Krankheit, Erleben oder Stoffwechsel sagt die Szene nichts.'),
          q('Warum sind „M. geht hin“ und „M. fühlt sich verbunden“ zwei Aussagen?', ['Weil Gefühle erst nach einem Jahr entstehen können', 'Weil das erste nur Ärztinnen und Ärzte beurteilen dürfen', 'Weil das erste Verhalten ist und das zweite Erleben', 'Weil Verbundenheit nur mit einem Bluttest nachweisbar ist'], 2, 'Anwesenheit kann man beobachten, Verbundenheit muss man erfragen. Das eine kann das andere begünstigen, garantiert es aber nicht.'),
          q('Ein Schüler zieht nach langer Krankheit in eine neue Klasse und bleibt in den Pausen allein. Welcher nächste Schritt passt zum Gelernten?', ['Ihn fragen, was es ihm leichter machen würde', 'Annehmen, dass er lieber allein sein möchte', 'Aus dem Alleinsein auf einen Botenstoffmangel schließen', 'Abwarten, denn Gesunde finden von selbst Anschluss'], 0, 'Fragen ersetzt Raten über Mechanismus oder Erleben. Danach lässt sich die Hürde senken, zum Beispiel durch eine Patin oder einen Paten in der Klasse.'),
        ]) },
      ],
    },
  ],
};
