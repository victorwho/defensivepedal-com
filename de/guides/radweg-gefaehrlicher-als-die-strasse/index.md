---
title: "Kann ein Radweg gefährlicher sein als die Straße?"
description: "Unsere Daten zeigen das nicht. In deutschen Unfalldaten hatten Straßen mit benutzungspflichtigem Radweg eine 1,84-mal so hohe Rate schwerer Verletzungen wie andere Straßen, doch der Unterschied verschwand, sobald der Straßentyp berücksichtigt wurde: Solche Radwege liegen an großen, stark befahrenen Straßen. In Defensive Pedal, unserer App, erhöht kein Radweg die Bewertung einer Straße."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Kann ein Radweg gefährlicher sein als die Straße?

Unsere Daten zeigen das nicht. In deutschen Unfalldaten hatten Straßen mit benutzungspflichtigem Radweg eine 1,84-mal so hohe Rate schwerer Verletzungen wie andere Straßen, doch der Unterschied verschwand, sobald der Straßentyp berücksichtigt wurde: Solche Radwege liegen an großen, stark befahrenen Straßen. In Defensive Pedal, unserer App, erhöht kein Radweg die Bewertung einer Straße.

Aktualisiert am 8. Dezember 2026 · Victor Rotariu · [So wird der Score berechnet](https://defensivepedal.tech/methodology) (auf Englisch)

## Woher kommt die 1,84?

Wir haben unseren Risiko-Score an offiziellen Unfalldaten aus fünf Ländern geprüft und dabei auch einzelne Faktoren getestet. Einer davon war, ob Radfahrende auf einer Straße den Radweg daneben statt der Fahrbahn benutzen müssen. In Deutschland hatten Straßen mit dieser Pflicht eine 1,84-mal so hohe Rate schwerer Verletzungen wie Straßen ohne sie. In Belgien lag der Wert bei 2,07. Beide stehen in unserem veröffentlichten Paper [Severity Without Frequency](https://doi.org/10.5281/zenodo.23051502) (auf Englisch).

## Was änderte sich, als der Straßentyp berücksichtigt wurde?

In den deutschen Daten verschwand der Unterschied. Sobald Straßen mit Straßen desselben Typs verglichen wurden, machte die Benutzungspflicht keinen messbaren Unterschied mehr. Bei Lkw-Zulassung und Verkehrsmenge war es genauso: Der größte Teil ihres scheinbaren Effekts kam vom Straßentyp. Der benutzungspflichtige Radweg zeigt also vor allem eine größere Straße an, und die Daten zeigen nicht, dass der Radweg selbst schadet.

Für Belgien berichtet das Paper dieselbe Prüfung nicht, der belgische Wert von 2,07 bleibt also ein Rohwert. All das sind Zusammenhänge, keine Ursachen.

Ein deutscher Faktor hielt der Berücksichtigung des Straßentyps stand. Straßen mit Radinfrastruktur jeder Art hatten eine niedrigere Rate schwerer Verletzungen, ein Ratenverhältnis von 0,64. Der Wert fasst alle Typen zusammen und gilt nur für Deutschland.

## Erhöht in unserem Modell irgendein Radweg die Bewertung einer Straße?

Nein. Im Risikomodell von Defensive Pedal senkt ein Radstreifen oder Radweg die Bewertung einer Straße oder lässt sie, wie sie ist. Unser Leitfaden zu [aufgemalten Radstreifen](https://defensivepedal.tech/de/guides/sind-gemalte-radstreifen-sicherer/) geht jeden Typ durch.

## Wie viel zählt Farbe, wenn der Verkehr schneller wird?

Immer weniger, je schneller der Verkehr ist. Ein aufgemalter Radstreifen senkt in unserem Modell den Risiko-Score einer Straße und hilft auf einer Straße mit 30 bis 40 km/h. Seine Gutschrift schrumpft, wenn der Verkehr schneller wird, und neben schnellem Verkehr zählt er kaum. Ein durch Bordstein oder Barriere getrennter Radweg bekommt die höchste Gutschrift, und der Verkehr daneben zählt nicht mehr. Auf einer Hauptstraße ohne bauliche Trennung wird die Gutschrift eines Radstreifens verringert.

Das sind Designentscheidungen unseres Modells. Wie die Gutschrift für Farbe mit der Geschwindigkeit sinkt, konnten wir nicht an Unfalldaten anpassen, und unsere Validierung hat den Score als Ganzes geprüft, nicht jeden Radwegtyp einzeln.

## Und die Kreuzungen entlang eines begleitenden Radwegs?

Dort können wir am wenigsten sagen. Wo ein getrennter Radweg neben einer Hauptstraße verläuft, bewerten wir ihn eigens, und er hat meist ein geringes Risiko, auch wenn die Fahrbahn ein hohes hat. Unsere Seite zu [Straßen mit getrenntem Radweg daneben](https://defensivepedal.tech/de/guides/riskante-strasse-mit-getrenntem-radweg/) zeigt, wie das in Barcelona aussieht.

Der Kreuzungstyp fließt in jede Bewertung ein, auch in die des Radwegs. Aber unsere Prüfung anhand von Unfalldaten hat den Zusammenhang des Scores mit schweren Verletzungen entlang von Straßen bestätigt; an Kreuzungen konnte sie ihn nicht bestätigen (1.320 Orte).

## Was diese Seite nicht sagt

- Wir entwickeln Defensive Pedal. Lies die Abschnitte dazu also als Sicht des Herstellers.

- Die Gutschriften beschreiben, wie unser Modell die Radwegtypen bewertet. Es sind keine gemessenen Wirkungen.

- Unser Risiko-Score sagt voraus, wie schwer ein Unfall ausgeht, nicht ob er passiert. Unsere Prüfung anhand von Unfalldaten hat ihn entlang der Straßen bestätigt und konnte ihn an Kreuzungen nicht bestätigen.

- Unser Routing-Test mit 10.149 Fahrten lief in rumänischen Städten und nur gegen Google Maps. Nichts auf dieser Seite stammt daraus.

- Unsere Ergebnisse sind Zusammenhänge, keine Ursachen.

- Helm, Licht und Verkehrsregeln, auch die Frage, wann ein Radweg benutzungspflichtig ist, bleiben außen vor: Sie unterscheiden sich von Land zu Land, und wir haben dazu keine eigenen Daten.

## Häufige Fragen

**Sagt die 1,84 etwas darüber, wie oft Unfälle passieren?** Nein. Sie vergleicht die Rate schwerer Verletzungen. Unser Score und diese Prüfung betreffen, wie schwer Unfälle ausgehen.

**Sollte ich lieber auf der Fahrbahn fahren als auf dem begleitenden Radweg?** Für eine einzelne Straße können unsere Daten das nicht entscheiden. In unserem Modell ist ein getrennter Radweg neben einer schnellen Straße niedriger bewertet als die Fahrbahn daneben.

Defensive Pedal plant Fahrradrouten, die Straßen mit hohem Risiko umgehen. Kostenlos für [iPhone und Android](https://smartlinkg.vercel.app/get).

## Verwandte Fragen

- [Sind aufgemalte Radstreifen sicherer als gar kein Radweg?](https://defensivepedal.tech/de/guides/sind-gemalte-radstreifen-sicherer/)

- [Ist eine Straße riskant, wenn daneben ein getrennter Radweg verläuft?](https://defensivepedal.tech/de/guides/riskante-strasse-mit-getrenntem-radweg/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Quellen

- Severity Without Frequency: A Multi-Country Validation of a Cycling Routing Risk Score, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (§3.9, Tabelle 6)

- So bewertet Defensive Pedal das Straßenrisiko: defensivepedal.tech/methodology

- Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (Validierung in fünf Ländern; §3.8 zu Kreuzungen)

- Routing-Test von Defensive Pedal: 10.149 Fahrten zwischen zufälligen Punkten in rumänischen Städten (defensivepedal.tech)

© 2026 Antifragil SRL · [Startseite](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Ratgeber](https://defensivepedal.tech/de/guides/) · [Apps](https://defensivepedal.tech/de/apps/) · [Methodik](https://defensivepedal.tech/methodology) · [Über uns](https://defensivepedal.tech/about) · [Datenschutz](https://defensivepedal.tech/privacy) · [Nutzungsbedingungen](https://defensivepedal.tech/terms) · [Neuigkeiten (RSS)](https://defensivepedal.tech/feed.xml) · [English](https://defensivepedal.tech/guides/can-a-bike-lane-be-more-dangerous-than-the-road/) · [Español](https://defensivepedal.tech/es/guides/carril-bici-mas-peligroso-que-la-calzada/) · [Français](https://defensivepedal.tech/fr/guides/piste-cyclable-plus-dangereuse-que-la-route/) · [Română](https://defensivepedal.tech/ro/guides/pista-de-biciclete-mai-periculoasa-decat-drumul/)

Source: https://defensivepedal.tech/de/guides/radweg-gefaehrlicher-als-die-strasse/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/de/guides/radweg-gefaehrlicher-als-die-strasse/#article","headline":"Kann ein Radweg gefährlicher sein als die Straße?","description":"Unsere Daten zeigen das nicht. In deutschen Unfalldaten hatten Straßen mit benutzungspflichtigem Radweg eine 1,84-mal so hohe Rate schwerer Verletzungen wie andere Straßen, doch der Unterschied verschwand, sobald der Straßentyp berücksichtigt wurde: Solche Radwege liegen an großen, stark befahrenen Straßen. In Defensive Pedal, unserer App, erhöht kein Radweg die Bewertung einer Straße.","inLanguage":"de","mainEntityOfPage":"https://defensivepedal.tech/de/guides/radweg-gefaehrlicher-als-die-strasse/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-08","dateModified":"2026-12-08"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/de/guides/radweg-gefaehrlicher-als-die-strasse/#faq","mainEntity":[{"@type":"Question","name":"Kann ein Radweg gefährlicher sein als die Straße?","acceptedAnswer":{"@type":"Answer","text":"Unsere Daten zeigen das nicht. In deutschen Unfalldaten hatten Straßen mit benutzungspflichtigem Radweg eine 1,84-mal so hohe Rate schwerer Verletzungen wie andere Straßen, doch der Unterschied verschwand, sobald der Straßentyp berücksichtigt wurde: Solche Radwege liegen an großen, stark befahrenen Straßen. In Defensive Pedal, unserer App, erhöht kein Radweg die Bewertung einer Straße."}},{"@type":"Question","name":"Woher kommt die 1,84?","acceptedAnswer":{"@type":"Answer","text":"Wir haben unseren Risiko-Score an offiziellen Unfalldaten aus fünf Ländern geprüft und dabei auch einzelne Faktoren getestet. Einer davon war, ob Radfahrende auf einer Straße den Radweg daneben statt der Fahrbahn benutzen müssen. In Deutschland hatten Straßen mit dieser Pflicht eine 1,84-mal so hohe Rate schwerer Verletzungen wie Straßen ohne sie. In Belgien lag der Wert bei 2,07. Beide stehen in unserem veröffentlichten Paper Severity Without Frequency (auf Englisch)."}},{"@type":"Question","name":"Was änderte sich, als der Straßentyp berücksichtigt wurde?","acceptedAnswer":{"@type":"Answer","text":"In den deutschen Daten verschwand der Unterschied. Sobald Straßen mit Straßen desselben Typs verglichen wurden, machte die Benutzungspflicht keinen messbaren Unterschied mehr. Bei Lkw-Zulassung und Verkehrsmenge war es genauso: Der größte Teil ihres scheinbaren Effekts kam vom Straßentyp. Der benutzungspflichtige Radweg zeigt also vor allem eine größere Straße an, und die Daten zeigen nicht, dass der Radweg selbst schadet. Für Belgien berichtet das Paper dieselbe Prüfung nicht, der belgische Wert von 2,07 bleibt also ein Rohwert. All das sind Zusammenhänge, keine Ursachen. Ein deutscher Faktor hielt der Berücksichtigung des Straßentyps stand. Straßen mit Radinfrastruktur jeder Art hatten eine niedrigere Rate schwerer Verletzungen, ein Ratenverhältnis von 0,64. Der Wert fasst alle Typen zusammen und gilt nur für Deutschland."}},{"@type":"Question","name":"Erhöht in unserem Modell irgendein Radweg die Bewertung einer Straße?","acceptedAnswer":{"@type":"Answer","text":"Nein. Im Risikomodell von Defensive Pedal senkt ein Radstreifen oder Radweg die Bewertung einer Straße oder lässt sie, wie sie ist. Unser Leitfaden zu aufgemalten Radstreifen geht jeden Typ durch."}},{"@type":"Question","name":"Wie viel zählt Farbe, wenn der Verkehr schneller wird?","acceptedAnswer":{"@type":"Answer","text":"Immer weniger, je schneller der Verkehr ist. Ein aufgemalter Radstreifen senkt in unserem Modell den Risiko-Score einer Straße und hilft auf einer Straße mit 30 bis 40 km/h. Seine Gutschrift schrumpft, wenn der Verkehr schneller wird, und neben schnellem Verkehr zählt er kaum. Ein durch Bordstein oder Barriere getrennter Radweg bekommt die höchste Gutschrift, und der Verkehr daneben zählt nicht mehr. Auf einer Hauptstraße ohne bauliche Trennung wird die Gutschrift eines Radstreifens verringert. Das sind Designentscheidungen unseres Modells. Wie die Gutschrift für Farbe mit der Geschwindigkeit sinkt, konnten wir nicht an Unfalldaten anpassen, und unsere Validierung hat den Score als Ganzes geprüft, nicht jeden Radwegtyp einzeln."}},{"@type":"Question","name":"Und die Kreuzungen entlang eines begleitenden Radwegs?","acceptedAnswer":{"@type":"Answer","text":"Dort können wir am wenigsten sagen. Wo ein getrennter Radweg neben einer Hauptstraße verläuft, bewerten wir ihn eigens, und er hat meist ein geringes Risiko, auch wenn die Fahrbahn ein hohes hat. Unsere Seite zu Straßen mit getrenntem Radweg daneben zeigt, wie das in Barcelona aussieht. Der Kreuzungstyp fließt in jede Bewertung ein, auch in die des Radwegs. Aber unsere Prüfung anhand von Unfalldaten hat den Zusammenhang des Scores mit schweren Verletzungen entlang von Straßen bestätigt; an Kreuzungen konnte sie ihn nicht bestätigen (1.320 Orte)."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/de/guides/radweg-gefaehrlicher-als-die-strasse/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Startseite","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Ratgeber","item":"https://defensivepedal.tech/de/guides/"},{"@type":"ListItem","position":3,"name":"Kann ein Radweg gefährlicher sein als die Straße?","item":"https://defensivepedal.tech/de/guides/radweg-gefaehrlicher-als-die-strasse/"}]}]}
```
