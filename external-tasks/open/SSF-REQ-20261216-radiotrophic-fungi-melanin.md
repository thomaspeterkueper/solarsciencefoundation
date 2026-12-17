# SSF Request: Radiotrophe Pilze aus Tschernobyl – Strahlung, Abschirmung, Melanin und Schlagzeilen prüfen

Origin: NOXIA (Thomas, 16.12.2026, Link Berliner Morgenpost zum „schwarzen Pilz aus Tschernobyl“)
Priority: medium
Sibling: SSF-REQ-20261008-biological-robustness-tardigrades (gleiches Muster)
Full case: thomaspeterkueper/noxiagame, docs/ssf-radiotrophe-pilze-strahlenschutz.md · KG: EXT-NOXIA-KG-20261216-001

Lernpfad (Vorschlag) mit Evidenzstufen und Jahreszahlen:

1. **Ionisierende Strahlung:**
   - Alpha-, Beta- und Gammastrahlung gegen Teilchenstrahlung im All (galaktische kosmische Strahlung, Sonnenteilchen).
   - Dosis in Gy und Sv.
   - Rahmenzahlen aus der Studie: Erde ~6,2 mSv/Jahr, ISS ~144 mSv/Jahr, ~400 mSv nach dem ersten Jahr einer dreijährigen Marsmission.
2. **Abschirmung:**
   - Lambert-Gesetz, Schwächungskoeffizient, Sekundärstrahlung (Build-up).
   - Startmasse und In-situ-Ressourcennutzung.
3. **Melanin:** Pigment, Elektronenstruktur, UV-Schutz, Bezug zur Haut.
   - Laborbefund Dadachova et al. 2007 (PLoS ONE, DOI 10.1371/journal.pone.0000457): Melanisierte Pilze wachsen unter Strahlung schneller.
4. **Tschernobyl nach 40 Jahren:**
   - Extremophile und positiver Radiotropismus.
   - Gegenbeispiel: Wildpilze in Süddeutschland speichern noch Cäsium-137 – Belastung, keine Radiotrophie.
5. **Übungsfall „Schlagzeile prüfen“:**
   - Preprint 2020 (DOI 10.1101/2020.07.16.205534; v1: „21 cm Pilz schützt auf dem Mars“) gegen begutachtete Fassung 2022 (Frontiers in Microbiology 13:877625: nur „möglicherweise“).
   - Virale KI-Bilder.
   - „Radiosynthese“ als Hypothese kennzeichnen.

Correct the narrative „Pilz frisst Strahlung und schützt Astronauten“. Nicht als neue Entdeckung darstellen: Die Befunde stammen von 2007 bzw. 2020/2022.

## Umsetzung (2026-12-17)
- Lernpfad `PATH:SSF:RADIOTROPHIC-FUNGI-0001` in `lib/learningPaths/radiotrophicFungi.ts` (Prototyp, 5 Units, 15 Quizfragen, keine Spiel-Freischaltung), registriert in `lib/learningPathRegistry.ts`.
- Test `tests/radiotrophicFungiLearningPath.test.ts`, in `tsconfig.test.json` eingetragen; voller Testlauf 154/154 grün.
- Entwurf ChatGPT, Prüfung und Kürzung Claude. Offen: Sichtprüfung im Frontend; KG-Konzepte (EXT-NOXIA-KG-20261216-001).
