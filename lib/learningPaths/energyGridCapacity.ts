import type { LearningPath } from '../learningPaths';
import { q, quiz } from './quizAuthoring';

// EXT-ENG-SSF-20260928. Technische Begriffe und Grenzen: ENG-SYS-EGCA-0001 / ENG-EGCA-r1 (Engineering bleibt maßgeblich).
// Reale Netzwerte: KUE-SCI-0214-2026-DE. Übungszahlen sind erfunden. Keine Spiel-Freischaltung: die gehört NOXIA.
export const energyGridCapacityLearningPath: LearningPath = {
  id: 'PATH:SSF:ENERGY-GRID-CAPACITY-0001',
  title: 'Warum kommt der Strom nicht an?',
  subtitle: 'Vom Solarfeld bis zur Steckdose: verfügbare und lieferbare Leistung, Speicher, Engpässe, flexible Lasten und Neustart – auf der Erde, auf Mond und Mars und im Orbit.',
  status: 'prototype',
  sourceModuleId: 'SSF-LOCAL-ENERGY-GRID-CAPACITY',
  kxfModuleId: 'LRN:SSF:LOCAL-ENERGY-GRID-CAPACITY',
  domainsNeeded: ['KD:ENG-POWER-GENERATION:N2', 'KD:PHYS:N1'],
  suppliedBy: {
    knowledgeGraph: ['CON:L1:installed-capacity', 'CON:L1:instantaneous-generation', 'CON:L1:deliverable-power', 'CON:L1:grid-loss', 'CON:L1:energy-storage', 'CON:L1:state-of-charge', 'CON:L1:grid-congestion', 'CON:L1:curtailment', 'CON:L1:flexible-load', 'CON:L1:demand-response', 'CON:L1:microgrid', 'CON:L1:grid-outage'],
    kueperCom: ['DOC:KUE:KUE-SCI-0214-2026-DE'],
    overtimeArchive: [],
    ssf: [
      'Technische Architektur: ENG-SYS-EGCA-0001 (KUEPER Engineering)',
      'https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html',
      'https://science.nasa.gov/mission/mer-opportunity/',
      'https://www.energy.gov/ne/articles/5-things-you-need-know-about-fission-surface-power-systems',
      'https://www.nasa.gov/international-space-station/space-station-facts-and-figures/',
      'Übungszahlen sind erfunden.',
    ],
  },
  unlocks: [],
  units: [
    {
      id: 'UNIT:GRID:AVAILABLE', title: 'Gebaut heißt nicht verfügbar',
      entryQuestion: 'Auf dem Schild steht 100 Kilowatt. Warum liefert das Solarfeld am Abend trotzdem nichts?',
      takeaway: 'Installierte Leistung beschreibt, was eine Anlage unter festgelegten Bedingungen könnte – verfügbar ist nur, was Wetter, Tageszeit und Zustand gerade zulassen.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:GRID:PATH' },
      sections: [
        { id: 'OBS:GRID:AVAILABLE', kind: 'observation', title: 'Dasselbe Feld, drei Zeiten', summary: 'Mittags bei klarem Himmel liefert ein Solarfeld viel. Unter dichten Wolken liefert es wenig, nachts gar nichts. Das Schild am Wechselrichter bleibt dabei immer gleich.' },
        { id: 'EXPL:GRID:AVAILABLE', kind: 'explanation', title: 'Zwei Zahlen für eine Anlage', summary: 'Die installierte Leistung ist die Nennleistung der gebauten Anlage. Die verfügbare Leistung ist das, was sie in diesem Moment abgeben kann. Dazwischen stehen Sonne oder Wind, Brennstoff, Wartung und Defekte. Auch ein Kraftwerk mit Brennstoff kann ausfallen; es hängt nur nicht vom Wetter ab wie ein Solarfeld.' },
        { id: 'EXERCISE:GRID:AVAILABLE', kind: 'exercise', title: 'Ein wolkiger Nachmittag', summary: 'Ein Solarfeld besteht aus zehn gleichen Teilen mit zusammen 100 kW Nennleistung. Zwei Teile werden gewartet. Wegen der Wolken liefern die übrigen nur die Hälfte ihrer Nennleistung. Wie viel Leistung ist verfügbar?', solution: 'Acht Teile haben zusammen 80 kW Nennleistung. Die Hälfte davon sind 40 kW. Installiert bleiben 100 kW, verfügbar sind 40 kW.' },
        { id: 'QUIZ:GRID:AVAILABLE', kind: 'quiz', title: 'Kurztest: installiert oder verfügbar?', summary: quiz([
          q('Ein Windpark mit 60 kW Nennleistung läuft bei schwachem Wind mit einem Viertel davon. Wie viel Leistung ist verfügbar?', ['15 kW', '60 kW, denn so viel ist gebaut', '45 kW, denn ein Viertel geht verloren', '240 kW über vier Stunden'], 0, 'Ein Viertel von 60 kW sind 15 kW. Die Nennleistung ändert sich durch schwachen Wind nicht, die verfügbare Leistung schon.'),
          q('Warum reicht die installierte Leistung nicht, um die Versorgung um 22 Uhr zu beurteilen?', ['Weil Nennleistung immer in Kilowattstunden gemessen wird', 'Weil sie nichts über Sonne, Wind, Brennstoff und Zustand zu dieser Stunde sagt', 'Weil Anlagen nachts grundsätzlich abgeschaltet werden müssen', 'Weil sich die Nennleistung jede Stunde ändert und neu gemessen werden muss'], 1, 'Die Nennleistung ist ein fester Wert der Anlage. Ob sie um 22 Uhr etwas abgeben kann, entscheiden die Bedingungen in dieser Stunde.'),
          q('Eine Siedlung verdoppelt ihr Solarfeld und baut sonst nichts. Was ändert sich in einer klaren Nacht?', ['Sie hat nachts doppelt so viel Leistung zur Verfügung', 'Sie hat nachts halb so viel Leistung zur Verfügung', 'Nichts: Ohne Licht bleibt die Erzeugung des Feldes bei null', 'Die Nennleistung sinkt nachts auf null und steigt am Morgen wieder'], 2, 'Doppelt so viel von null ist null. Nachts helfen Speicher oder eine Quelle, die nicht vom Licht abhängt.'),
        ]) },
      ],
    },
    {
      id: 'UNIT:GRID:PATH', title: 'Der Weg zum Verbraucher',
      entryQuestion: 'Das Solarfeld liefert genug. Warum läuft die Maschine am anderen Ende trotzdem nicht?',
      takeaway: 'Lieferbar ist, was die engste Stelle auf dem Weg durchlässt, abzüglich der Verluste und dessen, was andere schon beziehen.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:GRID:STORAGE' },
      sections: [
        { id: 'OBS:GRID:PATH', kind: 'observation', title: 'Viel Wasser, dünner Schlauch', summary: 'Ein voller Teich nützt wenig, wenn nur ein dünner Schlauch zum Garten führt. Beim Strom ist es ähnlich: Zwischen Erzeuger und Maschine liegen mehrere Stellen, die jeweils nur eine bestimmte Leistung vertragen.' },
        { id: 'EXPL:GRID:PATH', kind: 'explanation', title: 'Anschluss, Leitung, Umspannung, Schutz', summary: 'Der Anschluss begrenzt, was ein Erzeuger einspeisen darf. Leitungen werden bei zu hohem Strom zu heiß. Umspannstationen und Umrichter haben eigene Grenzen und eigene Verluste. Schutzgeräte trennen ab, bevor etwas Schaden nimmt. Liegen diese Teile hintereinander, bestimmt das schwächste, wie viel durchkommt. Diese Leistung teilen sich dann alle, die dahinter angeschlossen sind.' },
        { id: 'EXERCISE:GRID:PATH', kind: 'exercise', title: 'Rechne den Weg nach', summary: 'Verfügbar sind 80 kW. Der Anschluss lässt 60 kW zu, die Leitung 50 kW. Auf der Leitung gehen 4 % verloren. Die Umspannstation schafft 45 kW, und die Nachbarn beziehen dahinter schon 15 kW. Wie viel kann die Werkstatt höchstens bekommen?', solution: 'In die Leitung passen höchstens 50 kW. Nach 4 % Verlust kommen 48 kW an. Die Umspannstation lässt davon 45 kW durch. Abzüglich 15 kW für die Nachbarn bleiben 30 kW für die Werkstatt.' },
        { id: 'QUIZ:GRID:PATH', kind: 'quiz', title: 'Kurztest: die engste Stelle', summary: quiz([
          q('Verfügbar sind 70 kW, der Anschluss schafft 90 kW, die Leitung 40 kW, die Umspannstation 60 kW. Verluste und Nachbarn gibt es nicht. Wie viel kommt höchstens an?', ['70 kW', '65 kW, der Mittelwert aller vier Werte', '60 kW', '40 kW'], 3, 'Die Teile liegen hintereinander. Durch die Leitung passen nur 40 kW, also kommt auch dahinter nicht mehr an.'),
          q('Warum können zwei Werkstätten hinter derselben Umspannstation nicht beide zugleich so viel beziehen, wie die Station höchstens schafft?', ['Weil sie sich die Grenze der Station teilen', 'Weil Strom immer zuerst zur näheren Werkstatt fließt und dort bleibt', 'Weil jede Station nur einen Verbraucher versorgen darf', 'Weil die zweite Werkstatt den Strom der ersten zurückschickt'], 0, 'Die Grenze gilt für die Summe. Was die eine bezieht, steht der anderen in diesem Moment nicht zur Verfügung.'),
          q('Ein Dorf meldet: „Im Land ist genug Strom da, bei uns gehen trotzdem keine weiteren Ladesäulen.“ Was passt dazu?', ['Das kann nicht sein, denn genug Erzeugung reicht überall', 'Im Ortsnetz sind Leitung oder Transformator ausgelastet', 'Die Ladesäulen brauchen Energie, aber keine Leistung', 'Das Dorf muss nur ein größeres Kraftwerk im Nachbarland bauen'], 1, 'Ausreichende Erzeugung im ganzen Land sagt nichts über den letzten Abschnitt. Lokale Leitungen und Transformatoren haben eigene Grenzen.'),
        ]) },
      ],
    },
    {
      id: 'UNIT:GRID:STORAGE', title: 'Speicher haben zwei Grenzen',
      entryQuestion: 'Der Akku ist voll. Warum kann er die große Maschine trotzdem nicht antreiben?',
      takeaway: 'Ein Speicher braucht zwei Angaben: wie viel er auf einmal abgeben kann und wie lange der Vorrat reicht.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:GRID:CONGESTION' },
      sections: [
        { id: 'OBS:GRID:STORAGE', kind: 'observation', title: 'Große Kanne, enge Tülle', summary: 'Eine große Kanne mit enger Tülle gießt lange, aber langsam. Ein kleiner Becher ist in einem Schwung leer. Wie viel hineinpasst und wie schnell es herausfließt, sind zwei verschiedene Eigenschaften.' },
        { id: 'EXPL:GRID:STORAGE', kind: 'explanation', title: 'Kilowatt und Kilowattstunden', summary: 'Die Entladeleistung in Kilowatt sagt, welche Last der Speicher gleichzeitig tragen kann. Die nutzbare Energie in Kilowattstunden sagt, wie lange. Auch beim Laden gibt es eine Leistungsgrenze. Ein Teil der Energie kann als Reserve gesperrt sein. Ein Speicher erzeugt nichts; beim Laden und Entladen geht etwas verloren.' },
        { id: 'EXP:GRID:STORAGE', kind: 'experiment', title: 'Kommt das Habitat durch die Nacht?', summary: 'Verändere Solarspitze, Grundlast und Batteriekapazität. Beobachte, wann der Vorrat zu Ende geht. Das Modell prüft nur die Energiemenge; die Grenze der Entladeleistung kommt in der nächsten Aufgabe dazu.', interactive: true, interactiveId: 'EXP:POWER:HABITAT' },
        { id: 'EXERCISE:GRID:STORAGE', kind: 'exercise', title: 'Wie lange hält der Speicher?', summary: 'Ein Speicher hat 100 kWh nutzbare Energie und höchstens 20 kW Entladeleistung. 20 kWh sind als Notreserve gesperrt. Wie lange versorgt er eine Last von 5 kW ohne Griff in die Reserve? Und was passiert bei einer Last von 30 kW? Verluste bleiben außen vor.', solution: 'Frei sind 100 − 20 = 80 kWh. Bei 5 kW reicht das 80 ÷ 5 = 16 Stunden. Eine Last von 30 kW kann der Speicher allein gar nicht tragen, auch nicht kurz: Er gibt höchstens 20 kW ab. Die Energie wäre da, die Leistung fehlt.' },
        { id: 'QUIZ:GRID:STORAGE', kind: 'quiz', title: 'Kurztest: Leistung oder Energie?', summary: quiz([
          q('Ein Speicher hat 60 kWh frei verfügbare Energie und 15 kW Entladeleistung. Wie lange trägt er eine Last von 10 kW ohne Verluste?', ['4 Stunden', '10 Stunden', '6 Stunden', '1,5 Stunden'], 2, '60 kWh geteilt durch 10 kW sind 6 Stunden. Die 15 kW sind nur die Obergrenze; die Last liegt darunter. Wer durch 15 teilt, rechnet mit der falschen Leistung.'),
          q('Warum sagt die Angabe „20 kW“ allein nicht, wie lange ein Speicher durchhält?', ['Weil die Dauer allein vom Alter des Speichers abhängt', 'Weil die Leistung nur beim Laden gilt und beim Entladen keine Rolle spielt', 'Weil 20 kW immer genau eine Stunde bedeuten', 'Weil dafür auch die gespeicherte Energie und die Last bekannt sein müssen'], 3, 'Leistung ist Energie pro Zeit. Erst mit dem Energievorrat und der tatsächlichen Last ergibt sich eine Dauer.'),
          q('Ein voller Speicher steht neben einer Maschine, die beim Anlaufen kurz 50 kW braucht. Er schafft 20 kW. Was hilft?', ['Eine zweite Quelle, die für den Anlauf die fehlenden 30 kW liefert', 'Den Speicher noch einige Stunden länger zu laden', 'Die Maschine seltener anlaufen zu lassen, damit Energie gespart wird', 'Nichts, denn volle Speicher können jede Last tragen'], 0, 'Es fehlt Leistung, nicht Energie. Längeres Laden oder selteneres Anlaufen ändert die Grenze von 20 kW nicht.'),
        ]) },
      ],
    },
    {
      id: 'UNIT:GRID:CONGESTION', title: 'Engpass und Abregelung',
      entryQuestion: 'Warum stehen Windräder still, obwohl der Wind weht und anderswo Strom gebraucht wird?',
      takeaway: 'Abregelung ist kein Ausfall: Die Anlage könnte liefern, aber das Netz kann die Leistung gerade nicht aufnehmen – und wer eine Stelle verstärkt, findet den Engpass an der nächsten.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:GRID:FLEXIBLE' },
      sections: [
        { id: 'OBS:GRID:CONGESTION', kind: 'observation', title: 'Stillstand bei gutem Wind', summary: 'In Deutschland wurden 2025 rund 3,5 % der erneuerbaren Stromerzeugung abgeregelt. Die Ursache lag bei etwa zwei Dritteln dieser Menge im Übertragungsnetz, beim Rest im Verteilnetz. Die Anlagen waren nicht kaputt.' },
        { id: 'EXPL:GRID:CONGESTION', kind: 'explanation', title: 'Drei Gründe für ein stehendes Windrad', summary: 'Ein Windrad kann stehen, weil kein Wind weht, weil es defekt ist oder weil es gedrosselt wird. Im dritten Fall heißt das Abregelung: Verfügbare Leistung wird bewusst nicht eingespeist, etwa weil eine Leitung voll ist oder niemand den Strom abnimmt. Ein Engpass liegt an einem bestimmten Ort. Mehr Erzeugung vor dem Engpass hilft dahinter nicht.' },
        { id: 'EXP:GRID:BOTTLENECK', kind: 'experiment', title: 'Schick den Engpass auf Wanderschaft', summary: 'Die Werkstatt braucht 70 kW, verfügbar sind 90 kW. Verstärke zuerst die Leitung, dann die Umspannstation. Was begrenzt jeweils, und wie viel wird abgeregelt?', interactive: true, interactiveId: 'EXP:GRID:BOTTLENECK' },
        { id: 'EXERCISE:GRID:CONGESTION', kind: 'exercise', title: 'Ausbau in zwei Schritten', summary: 'Verfügbar sind 90 kW, gebraucht werden 70 kW. Die Leitung schafft 40 kW, die Umspannstation 60 kW. Verluste gibt es nicht. Wie viel kommt an, und wie viel wird abgeregelt: jetzt, nach Ausbau der Leitung auf 80 kW und nach zusätzlichem Ausbau der Station auf 100 kW?', solution: 'Jetzt begrenzt die Leitung: 40 kW kommen an, 50 kW werden abgeregelt. Mit der neuen Leitung begrenzt die Station: 60 kW kommen an, 30 kW werden abgeregelt. Mit der neuen Station begrenzt nur noch der Bedarf: 70 kW kommen an, 20 kW bleiben ungenutzt.' },
        { id: 'QUIZ:GRID:CONGESTION', kind: 'quiz', title: 'Kurztest: Engpass oder Ausfall?', summary: quiz([
          q('Ein Solarfeld könnte 50 kW liefern. Die Leitung nimmt 35 kW auf, dahinter werden 45 kW gebraucht. Wie viel wird abgeregelt?', ['5 kW', '15 kW', '10 kW', '0 kW, denn der Bedarf ist groß genug'], 1, '50 kW minus 35 kW sind 15 kW. Hinter der Leitung fehlen gleichzeitig 10 kW: Überschuss und Mangel bestehen zur selben Zeit an verschiedenen Orten.'),
          q('Woran erkennt man, dass ein stehendes Windrad abgeregelt und nicht ausgefallen ist?', ['Es dreht sich auch bei starkem Wind nie wieder', 'Es steht nur, wenn kein Wind weht', 'Es könnte liefern, wird aber bewusst gedrosselt', 'Seine Nennleistung wurde auf null gesetzt'], 2, 'Bei einer Abregelung ist die Anlage betriebsbereit. Die Drosselung ist eine Entscheidung im Netzbetrieb.'),
          q('Eine Stadt verdoppelt die Leitung zum Windpark, doch es kommt kaum mehr an. Was ist die naheliegende Erklärung?', ['Die neue Leitung verbraucht den zusätzlichen Strom vollständig selbst', 'Der Windpark merkt nicht, dass die Leitung verstärkt wurde', 'Leitungen haben keinen Einfluss auf die lieferbare Leistung', 'Nun begrenzt ein anderes Teil, etwa die Umspannstation'], 3, 'Ein Ausbau hebt nur eine Grenze an. Danach bestimmt die nächstengere Stelle, wie viel durchkommt. Deshalb plant man den ganzen Weg.'),
        ]) },
      ],
    },
    {
      id: 'UNIT:GRID:FLEXIBLE', title: 'Arbeit verschieben statt Strom erzeugen',
      entryQuestion: 'Wie versorgt man mehr Maschinen, ohne ein einziges Kraftwerk zu bauen?',
      takeaway: 'Flexible Lasten erzeugen keine Energie, sie nutzen vorhandene besser – solange Ort, Zeitfenster und Leistung passen.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:GRID:RESILIENCE' },
      sections: [
        { id: 'OBS:GRID:FLEXIBLE', kind: 'observation', title: 'Wäsche am Mittag', summary: 'Wer die Waschmaschine mittags statt abends startet, verbraucht gleich viel Strom. Nutzt er dabei Solarstrom vom eigenen Dach, der sonst ungenutzt bliebe, sinkt der Bedarf am Abend. Das Licht im Treppenhaus lässt sich dagegen nicht auf morgen verschieben.' },
        { id: 'EXPL:GRID:FLEXIBLE', kind: 'explanation', title: 'Was eine Last flexibel macht', summary: 'Eine Last ist flexibel, wenn sie ein Zeitfenster hat: frühester Start, spätestes Ende, benötigte Energie und höchste Leistung. Autos laden, Wasser spalten oder Wärme speichern geht oft später oder langsamer. Beatmung, Kühlung von Medikamenten oder Druckhaltung nicht. Gegen einen Engpass hilft das Verschieben nur, wenn es den Stromfluss durch diese Stelle in den kritischen Stunden senkt. Sind alle Stunden überlastet, hilft Verschieben nicht mehr.' },
        { id: 'EXERCISE:GRID:FLEXIBLE', kind: 'exercise', title: 'Finde das passende Zeitfenster', summary: 'Ein Gerät zur Wasserspaltung braucht bis 20 Uhr 120 kWh und darf mit höchstens 30 kW laufen. Zwischen 11 und 15 Uhr sind durchgehend 30 kW frei, zwischen 15 und 20 Uhr nur 5 kW. Wann muss es laufen? Was passiert, wenn es erst um 13 Uhr startet?', solution: 'Von 11 bis 15 Uhr: 4 Stunden × 30 kW = 120 kWh, genau genug. Beim Start um 13 Uhr bleiben 2 Stunden × 30 kW = 60 kWh und danach 5 Stunden × 5 kW = 25 kWh, zusammen 85 kWh. Es fehlen 35 kWh. Flexibel heißt nicht beliebig.' },
        { id: 'QUIZ:GRID:FLEXIBLE', kind: 'quiz', title: 'Kurztest: Was lässt sich verschieben?', summary: quiz([
          q('Ein Fahrzeug braucht 40 kWh und steht acht Stunden an der Säule. Wie viel Leistung genügt, wenn es gleichmäßig über die ganze Zeit lädt?', ['5 kW', '8 kW', '40 kW', '320 kW'], 0, '40 kWh geteilt durch 8 Stunden sind 5 kW. Mit 40 kW wäre es nach einer Stunde fertig, würde das Netz aber achtmal so stark belasten.'),
          q('Warum kann Lastverschiebung Abregelung verringern, obwohl sie nichts erzeugt?', ['Weil verschobene Geräte insgesamt keine Energie mehr benötigen', 'Weil sie Verbrauch in Stunden legt, in denen sonst gedrosselt würde', 'Weil sie die Nennleistung der Solarfelder erhöht', 'Weil sie Leitungen für kurze Zeit ohne Grenzen nutzbar macht'], 1, 'Die Energiemenge des Geräts bleibt etwa gleich. Sie wird nur dann entnommen, wenn sie vorhanden ist und sonst ungenutzt bliebe.'),
          q('Vor einer überlasteten Leitung liegt ein Solarfeld, dahinter eine Stadt. Welche zusätzliche Last am Mittag nutzt den Überschuss, ohne die Leitung zu belasten?', ['Ein Wärmespeicher in der Stadt', 'Eine Ladestation in der Stadt, die mittags besonders schnell lädt', 'Eine Wasserspaltung direkt am Solarfeld', 'Jede Last, denn der Ort spielt keine Rolle'], 2, 'Nur eine Last vor dem Engpass nimmt den Überschuss ab, ohne dass er durch die volle Leitung muss. Der Ort entscheidet mit.'),
        ]) },
      ],
    },
    {
      id: 'UNIT:GRID:RESILIENCE', title: 'Inseln, Reserve und Neustart',
      entryQuestion: 'Alles ist dunkel, aber nichts ist kaputt. Warum kann man den Strom nicht einfach wieder einschalten?',
      takeaway: 'Ein widerstandsfähiges Netz kann sich aufteilen, hält Reserve zurück und kennt die Reihenfolge, in der es wieder anläuft.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:GRID:WORLDS' },
      sections: [
        { id: 'OBS:GRID:RESILIENCE', kind: 'observation', title: 'Alle Geräte auf einmal', summary: 'Nach einem Stromausfall wollen Kühlschränke, Pumpen und Heizungen gleichzeitig anlaufen. Schaltet man alles auf einen Schlag zu, kann das Netz sofort wieder zusammenbrechen.' },
        { id: 'EXPL:GRID:RESILIENCE', kind: 'explanation', title: 'Aufteilen, zurückhalten, geordnet starten', summary: 'Ein Inselnetz (englisch microgrid) kann einen Ortsteil allein versorgen, wenn es Erzeugung oder Speicher, eigene Steuerung und passenden Schutz hat. Reserve ist Leistung oder Energie, die man im Alltag bewusst nicht verbraucht. Viele Kraftwerke brauchen selbst Strom zum Starten. Für den Schwarzstart, also den Start ohne Hilfe von außen, braucht es deshalb eine Quelle, die allein anlaufen kann. Danach kommen lebenswichtige Lasten, dann weitere Erzeuger und erst später der Rest.' },
        { id: 'EXP:GRID:RESILIENCE', kind: 'experiment', title: 'Lass Teile ausfallen', summary: 'Schalte Ausfälle ein und prüfe, welche Ursache mehrere Quellen zugleich lahmlegt.', interactive: true, interactiveId: 'EXP:POWER:REDUNDANCY' },
        { id: 'EXERCISE:GRID:RESILIENCE', kind: 'exercise', title: 'Bring das Netz zurück', summary: 'Ordne für ein kleines Inselnetz nach einem Totalausfall: Werkstatt, Steuerung und Funk, Solarfeld, Lüftung und Wärmepumpe, Batterie mit eigenständigem Wechselrichter. Was startet wann?', solution: 'Eine sinnvolle Reihenfolge: zuerst die Batterie mit eigenständigem Wechselrichter, sie gibt Spannung und Takt vor. Dann Steuerung und Funk, danach Lüftung und Wärme. Anschließend das Solarfeld, das sich auf das bestehende Netz aufschaltet und die Batterie entlastet. Zuletzt die Werkstatt. In echten Anlagen legt ein geprüfter Plan die Reihenfolge fest.' },
        { id: 'QUIZ:GRID:RESILIENCE', kind: 'quiz', title: 'Kurztest: Was hält ein Netz am Leben?', summary: quiz([
          q('Ein Inselnetz hat 50 kWh im Speicher, davon 30 kWh Notreserve. Die Werkstatt möchte 25 kWh. Wie viel darf sie im Normalbetrieb höchstens bekommen?', ['25 kWh', '50 kWh', '30 kWh', '20 kWh'], 3, '50 minus 30 sind 20 kWh. Die Reserve ist vorhanden, steht dem Alltag aber absichtlich nicht zur Verfügung.'),
          q('Warum braucht ein Schwarzstart eine besondere Quelle?', ['Weil viele Anlagen zum Anlaufen selbst schon Strom oder ein laufendes Netz brauchen', 'Weil nach einem Ausfall alle Kraftwerke ersetzt werden müssen', 'Weil nur nachts neu gestartet werden darf', 'Weil die Leitungen nach einem Ausfall zuerst mit Energie gefüllt werden müssen'], 0, 'Pumpen, Steuerung und viele Wechselrichter setzen ein vorhandenes Netz voraus. Irgendeine Quelle muss ohne diese Hilfe beginnen.'),
          q('Eine Station hat zwei Generatoren. Beide hängen an einem einzigen Schaltschrank. Wie gut ist sie gegen dessen Ausfall geschützt?', ['Vollständig, denn zwei Generatoren bedeuten doppelte Sicherheit', 'Gar nicht, denn der Schrank legt beide zugleich lahm', 'Zur Hälfte, denn ein Generator läuft immer weiter', 'Besser als mit getrennten Schränken, weil die Wege kürzer sind'], 1, 'Doppelt vorhanden ist nur der Generator. Der gemeinsame Schrank ist eine einzelne Schwachstelle. Unabhängige Wege zählen, nicht die Stückzahl.'),
        ]) },
      ],
    },
    {
      id: 'UNIT:GRID:WORLDS', title: 'Dieselben Regeln an anderen Orten',
      entryQuestion: 'Was wird knapp, wenn es keinen Nachbarn gibt, der Strom schickt?',
      takeaway: 'Die Regeln des Netzes bleiben überall gleich – Nacht, Staub, Schatten und Entfernung entscheiden, welche Grenze zuerst erreicht wird.',
      sections: [
        { id: 'OBS:GRID:WORLDS', kind: 'observation', title: 'Ein Rover verstummt', summary: 'Im Juni 2018 hüllte ein Staubsturm den ganzen Mars ein. Der solarbetriebene Rover Opportunity bekam zu wenig Licht. Sein letztes Signal kam am 10. Juni. Seine Solarzellen waren noch da, die verfügbare Leistung nicht.' },
        { id: 'EXPL:GRID:WORLDS', kind: 'explanation', title: 'Mond, Mars, Umlaufbahn', summary: 'Gemessen oder gut bekannt: Eine Mondnacht dauert etwa 14 Erdtage. Den Mars erreichen im Mittel rund 43 % des Sonnenlichts, das die Erde erreicht (jeweils oberhalb der Atmosphäre), und seine Luft ist sehr dünn. Die Raumstation ISS umrundet die Erde in etwa 90 Minuten und durchquert dabei meist den Erdschatten. Annahmen für künftige Anlagen sind dagegen: wie groß ein Netz auf Mond oder Mars wird, welche Quelle die Nacht überbrückt und wie Leitungen verlegt werden. Solche Entwürfe gehören zur Technikplanung und sind kein gesichertes Wissen.' },
        { id: 'EXERCISE:GRID:WORLDS', kind: 'exercise', title: 'Vierzehn Tage Dunkelheit', summary: 'Ein gedachter Außenposten auf dem Mond braucht durchgehend 10 kW. Wie viel Energie müsste ein Speicher für 14 Erdtage Nacht liefern? Was folgt daraus für die Planung? Verluste bleiben außen vor.', solution: '14 Tage × 24 Stunden = 336 Stunden. 336 h × 10 kW = 3.360 kWh. Das ist sehr viel für eine kleine Last. Planer suchen deshalb nach Standorten mit längerem Licht, nach Quellen ohne Sonnenlicht wie Kernspaltung und nach Arbeiten, die in der Nacht ruhen können. Welche Lösung passt, ist eine Entwurfsfrage.' },
        { id: 'QUIZ:GRID:WORLDS', kind: 'quiz', title: 'Kurztest: Netze ohne Nachbarn', summary: quiz([
          q('Solarzellen liefern im Erdabstand zur Sonne 100 kW. Wie viel liefern sie im Marsabstand bei 43 % der Lichtstärke, wenn sonst alles gleich bleibt?', ['100 kW', '57 kW', '43 kW', '143 kW'], 2, 'Vereinfacht folgt die Leistung der Lichtstärke: 43 % von 100 kW sind 43 kW. Staub, Nacht und Temperatur ändern den Wert zusätzlich.'),
          q('Warum löst ein doppelt so großes Solarfeld das Problem der Mondnacht an den meisten Orten nicht?', ['Weil Solarzellen im Vakuum grundsätzlich nicht funktionieren', 'Weil der Mond keine Atmosphäre hat, die das Licht verstärkt', 'Weil größere Felder nachts mehr Strom verbrauchen, als sie am Tag liefern', 'Weil das Feld in der Dunkelheit nichts liefert und Energie gespeichert sein muss'], 3, 'Auch ein großes Feld liefert ohne Licht nichts. Es kann am Tag mehr laden, aber dann entscheiden Speichergröße und Ladeleistung.'),
          q('Ein Entwurf für eine Marssiedlung nennt „200 kW Solar“. Welche Frage klärt am ehesten, ob ein bestimmter Wohnbereich im Staubsturm versorgt ist?', ['Was ist dort dann noch lieferbar, und welche Reserve ist dafür gesperrt?', 'Wie viele zusätzliche Solarmodule passen noch auf die freien Dächer?', 'Wie viel Energie erzeugt das Feld im besten Monat?', 'Hat die Siedlung mehr Nennleistung als die Nachbarsiedlung?'], 0, 'Nennleistung und gute Monate sagen wenig über den Ernstfall. Entscheidend sind die lieferbare Leistung an diesem Ort und der geschützte Vorrat.'),
        ]) },
      ],
    },
  ],
};
