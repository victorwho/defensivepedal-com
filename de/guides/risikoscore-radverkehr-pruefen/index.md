---
title: "Wie kann eine Stadt prüfen, ob ein Risikoscore für den Radverkehr etwas taugt?"
description: "Indem sie ihn mit Schwerverletzten pro Fahrt vergleicht, nicht mit Unfallzahlen pro Straße: Dafür braucht es amtliche Unfalldaten und Radzählungen auf denselben Straßen. Wir haben das für den Score in Defensive Pedal, unserer App, gemacht, mit etwa 4 Milliarden Fahrten an 2.034 Zählstellen in fünf Ländern, und auch veröffentlicht, was nicht hielt."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Wie kann eine Stadt prüfen, ob ein Risikoscore für den Radverkehr etwas taugt?

Indem sie ihn mit Schwerverletzten pro Fahrt vergleicht, nicht mit Unfallzahlen pro Straße: Dafür braucht es amtliche Unfalldaten und Radzählungen auf denselben Straßen. Wir haben das für den Score in Defensive Pedal, unserer App, gemacht, mit etwa 4 Milliarden Fahrten an 2.034 Zählstellen in fünf Ländern, und auch veröffentlicht, was nicht hielt.

Aktualisiert am 23. Dezember 2026 · Victor Rotariu · [So wird der Score berechnet](https://defensivepedal.tech/methodology) (auf Englisch)

## Warum nicht einfach den Score mit einer Unfallkarte vergleichen?

Eine Unfallzahl pro Straße vermischt das Risiko mit der Zahl der Menschen, die dort fahren. Die Zahlen sind außerdem klein: In den von uns genutzten Daten wurden rund um 2.034 Zählstellen 1.169 Unfälle mit Schwerverletzten oder Toten erfasst, im Schnitt weniger als einer pro Zählstelle.

Teile also durch die Exposition. Mit Radzählungen auf denselben Straßen kannst du die Schwerverletzten pro Fahrt auf Straßen, die ein Score mit hohem Risiko bewertet, mit denen auf Straßen mit niedrigem Risiko vergleichen. Unser Leitfaden, [warum Unfallzahlen die Sicherheit beim Radfahren nicht messen](https://defensivepedal.tech/de/guides/warum-unfallzahlen-die-sicherheit-beim-radfahren-nicht-messen/), erklärt das Problem roher Zahlen.

## Welches Ergebnis sollte die Prüfung nutzen?

Teste getrennt, wie oft Unfälle passieren und wie schwer sie ausgehen, denn ein Score kann den einen Test bestehen und den anderen nicht.

Für unseren Score haben wir beides getestet. Er sagt voraus, wie schwer ein Unfall ausgeht, nicht ob er passiert. In amtlichen Daten aus Deutschland, der Schweiz, Belgien, Frankreich und Spanien wurden Radfahrende auf den am schlechtesten bewerteten Straßen pro Fahrt etwa doppelt so häufig schwer verletzt wie auf den am besten bewerteten ([Severity Without Frequency](https://doi.org/10.5281/zenodo.23051502), auf Englisch).

## Sollten Straßen und Kreuzungen getrennt geprüft werden?

Ja. In der EU starben 2023 33 % der getöteten Radfahrenden an Kreuzungen, gegenüber 17 % der übrigen Verkehrstoten, so das [Faktenblatt der Europäischen Kommission zu Radfahrenden von 2025](https://road-safety.transport.ec.europa.eu/document/download/b1bce0bf-0761-4083-ac84-206b7ee82362_en?filename=ff_cyclists_20251216.pdf) (auf Englisch). Ein Score, der nur an einer Art von Ort getestet wurde, sagt wenig über die andere.

Unsere Prüfung anhand von Unfalldaten hat den Zusammenhang des Scores mit schweren Verletzungen entlang von Straßen bestätigt; an Kreuzungen konnte sie ihn nicht bestätigen (1.320 Orte). Der Kreuzungstyp fließt trotzdem in jede Bewertung ein; die Grenze liegt also bei der Prüfung.

## Misst der Score mehr als die Größe der Straße?

Prüfe ihn, nachdem der Straßentyp berücksichtigt ist: Große Straßen tragen schnellen Verkehr, und jeder Score, der sie hoch bewertet, wird gut aussehen. In Daten aus Deutschland und Belgien hatten Straßen, auf denen Radfahrende den Radweg benutzen müssen, mehr Schwerverletzte (Ratenverhältnisse 1,84 und 2,07), und der Unterschied verschwand, sobald der Straßentyp berücksichtigt war. Deutsche Straßen mit Radinfrastruktur jeder Art hatten etwa ein Drittel weniger Schwerverletzte oder Tote pro Radpassage (0,64), und dieses Ergebnis blieb nach derselben Kontrolle bestehen.

Dann nimm die Faktoren einzeln. In unserem Modell erhöhen steile Steigungen und schlechte Oberflächen die Bewertung, aber die Prüfung fand keinen messbaren Zusammenhang mit Verletzungen, daher stellen wir sie nicht als bestätigt dar.

## Was sollte eine Stadt fragen, bevor sie sich auf einen Score verlässt?

- Welches Ergebnis wurde getestet: wie oft Unfälle passieren, wie schwer sie ausgehen oder beides?

- Wurden die Ergebnisse pro Fahrt berechnet, mit Radzählungen?

- Wurden Straßen und Kreuzungen getrennt getestet?

- Hielt das Ergebnis, nachdem der Straßentyp berücksichtigt war?

- In welchen Ländern, mit welchen Daten?

- Werden Ergebnisse, die nicht hielten, neben denen veröffentlicht, die hielten?

Unsere: fünf Länder, 13 Regionen, veröffentlicht mit einer DOI (10.5281/zenodo.23051502) und zusammengefasst auf unserer [Methodikseite](https://defensivepedal.tech/methodology) (auf Englisch). Unfalldaten sind nicht Teil unseres Modells, sie dienen also als unabhängiger Test.

## Was diese Seite nicht sagt

- Wir entwickeln Defensive Pedal und verkaufen diese Arbeit an Städte. Lies die Abschnitte zu unserem Score also als Sicht des Herstellers.

- Der Score sagt voraus, wie schwer ein Unfall ausgeht, nicht ob er passiert. Unsere Prüfung an Unfalldaten hat seinen Zusammenhang mit schweren Verletzungen entlang der Straßen bestätigt; an Kreuzungen konnte sie ihn nicht bestätigen (1.320 Orte).

- Es handelt sich um Zusammenhänge, nicht um Ursachen. Bisher zeigt nichts, dass eine andere Route für eine einzelne Person oder der Umbau einer Straße etwas am Ausgang ändert.

- Außerhalb der fünf Länder, auch im Vereinigten Königreich und in Rumänien, wurde der Score nicht an Unfalldaten geprüft.

- Unser separater Routing-Test lief in rumänischen Städten, nur gegen Google Maps.

- Helm, Licht, Verkehrsregeln und Vorfahrt lässt diese Seite aus: Die Regeln unterscheiden sich von Land zu Land, und wir haben dazu keine eigenen Daten.

## Häufige Fragen

**Was braucht eine Stadt für eine solche Prüfung?** Zwei Dinge auf denselben Straßen: amtliche Unfalldaten, die festhalten, wie schwer jede Verletzung war, und Radzählungen.

**Zeigt ein validierter Score, dass ein neuer Radweg hilft?** Nein. Eine Prüfung wie unsere zeigt Zusammenhänge, keine Ursachen.

Defensive Pedal plant Fahrradrouten, die Straßen mit hohem Risiko umgehen. Kostenlos für [iPhone und Android](https://smartlinkg.vercel.app/get).

## Verwandte Fragen

- [Warum kann man die Sicherheit beim Radfahren nicht einfach an der Zahl der Unfälle messen?](https://defensivepedal.tech/de/guides/warum-unfallzahlen-die-sicherheit-beim-radfahren-nicht-messen/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Quellen

- Rotariu V. (2026). Severity Without Frequency: A Multi-Country Validation of a Cycling Routing Risk Score. Zenodo. DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502); Validierungstabelle auf defensivepedal.tech/methodology (auf Englisch)

- Rotariu V. (2026). Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (§3.8 zu Kreuzungen)

- Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (§3.9)

- Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502); So bewertet Defensive Pedal das Risiko von Straßen: defensivepedal.tech/methodology (auf Englisch)

- Europäische Kommission, European Road Safety Observatory, 'Facts and Figures: Cyclists', Ausgabe 2025 (Daten 2023), auf Englisch. road-safety.transport.ec.europa.eu

- So bewertet Defensive Pedal das Risiko von Straßen: defensivepedal.tech/methodology (auf Englisch)

© 2026 Antifragil SRL · [Startseite](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Ratgeber](https://defensivepedal.tech/de/guides/) · [Apps](https://defensivepedal.tech/de/apps/) · [Methodik](https://defensivepedal.tech/methodology) · [Über uns](https://defensivepedal.tech/about) · [Datenschutz](https://defensivepedal.tech/privacy) · [Nutzungsbedingungen](https://defensivepedal.tech/terms) · [Neuigkeiten (RSS)](https://defensivepedal.tech/feed.xml) · [English](https://defensivepedal.tech/guides/how-to-check-a-cycling-risk-score/) · [Español](https://defensivepedal.tech/es/guides/comprobar-una-puntuacion-de-riesgo-ciclista/) · [Français](https://defensivepedal.tech/fr/guides/verifier-un-score-de-risque-velo/) · [Română](https://defensivepedal.tech/ro/guides/cum-verifici-un-scor-de-risc-pentru-biciclisti/)

Source: https://defensivepedal.tech/de/guides/risikoscore-radverkehr-pruefen/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/de/guides/risikoscore-radverkehr-pruefen/#article","headline":"Wie kann eine Stadt prüfen, ob ein Risikoscore für den Radverkehr etwas taugt?","description":"Indem sie ihn mit Schwerverletzten pro Fahrt vergleicht, nicht mit Unfallzahlen pro Straße: Dafür braucht es amtliche Unfalldaten und Radzählungen auf denselben Straßen. Wir haben das für den Score in Defensive Pedal, unserer App, gemacht, mit etwa 4 Milliarden Fahrten an 2.034 Zählstellen in fünf Ländern, und auch veröffentlicht, was nicht hielt.","inLanguage":"de","mainEntityOfPage":"https://defensivepedal.tech/de/guides/risikoscore-radverkehr-pruefen/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-23","dateModified":"2026-12-23"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/de/guides/risikoscore-radverkehr-pruefen/#faq","mainEntity":[{"@type":"Question","name":"Wie kann eine Stadt prüfen, ob ein Risikoscore für den Radverkehr etwas taugt?","acceptedAnswer":{"@type":"Answer","text":"Indem sie ihn mit Schwerverletzten pro Fahrt vergleicht, nicht mit Unfallzahlen pro Straße: Dafür braucht es amtliche Unfalldaten und Radzählungen auf denselben Straßen. Wir haben das für den Score in Defensive Pedal, unserer App, gemacht, mit etwa 4 Milliarden Fahrten an 2.034 Zählstellen in fünf Ländern, und auch veröffentlicht, was nicht hielt."}},{"@type":"Question","name":"Warum nicht einfach den Score mit einer Unfallkarte vergleichen?","acceptedAnswer":{"@type":"Answer","text":"Eine Unfallzahl pro Straße vermischt das Risiko mit der Zahl der Menschen, die dort fahren. Die Zahlen sind außerdem klein: In den von uns genutzten Daten wurden rund um 2.034 Zählstellen 1.169 Unfälle mit Schwerverletzten oder Toten erfasst, im Schnitt weniger als einer pro Zählstelle. Teile also durch die Exposition. Mit Radzählungen auf denselben Straßen kannst du die Schwerverletzten pro Fahrt auf Straßen, die ein Score mit hohem Risiko bewertet, mit denen auf Straßen mit niedrigem Risiko vergleichen. Unser Leitfaden, warum Unfallzahlen die Sicherheit beim Radfahren nicht messen, erklärt das Problem roher Zahlen."}},{"@type":"Question","name":"Welches Ergebnis sollte die Prüfung nutzen?","acceptedAnswer":{"@type":"Answer","text":"Teste getrennt, wie oft Unfälle passieren und wie schwer sie ausgehen, denn ein Score kann den einen Test bestehen und den anderen nicht. Für unseren Score haben wir beides getestet. Er sagt voraus, wie schwer ein Unfall ausgeht, nicht ob er passiert. In amtlichen Daten aus Deutschland, der Schweiz, Belgien, Frankreich und Spanien wurden Radfahrende auf den am schlechtesten bewerteten Straßen pro Fahrt etwa doppelt so häufig schwer verletzt wie auf den am besten bewerteten (Severity Without Frequency, auf Englisch)."}},{"@type":"Question","name":"Sollten Straßen und Kreuzungen getrennt geprüft werden?","acceptedAnswer":{"@type":"Answer","text":"Ja. In der EU starben 2023 33 % der getöteten Radfahrenden an Kreuzungen, gegenüber 17 % der übrigen Verkehrstoten, so das Faktenblatt der Europäischen Kommission zu Radfahrenden von 2025 (auf Englisch). Ein Score, der nur an einer Art von Ort getestet wurde, sagt wenig über die andere. Unsere Prüfung anhand von Unfalldaten hat den Zusammenhang des Scores mit schweren Verletzungen entlang von Straßen bestätigt; an Kreuzungen konnte sie ihn nicht bestätigen (1.320 Orte). Der Kreuzungstyp fließt trotzdem in jede Bewertung ein; die Grenze liegt also bei der Prüfung."}},{"@type":"Question","name":"Misst der Score mehr als die Größe der Straße?","acceptedAnswer":{"@type":"Answer","text":"Prüfe ihn, nachdem der Straßentyp berücksichtigt ist: Große Straßen tragen schnellen Verkehr, und jeder Score, der sie hoch bewertet, wird gut aussehen. In Daten aus Deutschland und Belgien hatten Straßen, auf denen Radfahrende den Radweg benutzen müssen, mehr Schwerverletzte (Ratenverhältnisse 1,84 und 2,07), und der Unterschied verschwand, sobald der Straßentyp berücksichtigt war. Deutsche Straßen mit Radinfrastruktur jeder Art hatten etwa ein Drittel weniger Schwerverletzte oder Tote pro Radpassage (0,64), und dieses Ergebnis blieb nach derselben Kontrolle bestehen. Dann nimm die Faktoren einzeln. In unserem Modell erhöhen steile Steigungen und schlechte Oberflächen die Bewertung, aber die Prüfung fand keinen messbaren Zusammenhang mit Verletzungen, daher stellen wir sie nicht als bestätigt dar."}},{"@type":"Question","name":"Was sollte eine Stadt fragen, bevor sie sich auf einen Score verlässt?","acceptedAnswer":{"@type":"Answer","text":"Welches Ergebnis wurde getestet: wie oft Unfälle passieren, wie schwer sie ausgehen oder beides? Wurden die Ergebnisse pro Fahrt berechnet, mit Radzählungen? Wurden Straßen und Kreuzungen getrennt getestet? Hielt das Ergebnis, nachdem der Straßentyp berücksichtigt war? In welchen Ländern, mit welchen Daten? Werden Ergebnisse, die nicht hielten, neben denen veröffentlicht, die hielten? Unsere: fünf Länder, 13 Regionen, veröffentlicht mit einer DOI (10.5281/zenodo.23051502) und zusammengefasst auf unserer Methodikseite (auf Englisch). Unfalldaten sind nicht Teil unseres Modells, sie dienen also als unabhängiger Test."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/de/guides/risikoscore-radverkehr-pruefen/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Startseite","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Ratgeber","item":"https://defensivepedal.tech/de/guides/"},{"@type":"ListItem","position":3,"name":"Wie kann eine Stadt prüfen, ob ein Risikoscore für den Radverkehr etwas taugt?","item":"https://defensivepedal.tech/de/guides/risikoscore-radverkehr-pruefen/"}]}]}
```
