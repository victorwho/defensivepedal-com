---
title: "Machen parkende Autos einen Radweg riskanter?"
description: "Im Risikomodell von Defensive Pedal, unserer App, ja. Parkende Autos gehören zu den über 100 Faktoren in der Bewertung einer Straße, weil sich eine Autotür in den Weg von Radfahrenden öffnen kann. Neben einem aufgemalten Radfahrstreifen zählt das Modell das Parken noch, aber weniger; neben einem getrennten Radweg oder einem Streifen mit Sicherheitstrennstreifen lässt es das Parken weg."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Machen parkende Autos einen Radweg riskanter?

Im Risikomodell von Defensive Pedal, unserer App, ja. Parkende Autos gehören zu den über 100 Faktoren in der Bewertung einer Straße, weil sich eine Autotür in den Weg von Radfahrenden öffnen kann. Neben einem aufgemalten Radfahrstreifen zählt das Modell das Parken noch, aber weniger; neben einem getrennten Radweg oder einem Streifen mit Sicherheitstrennstreifen lässt es das Parken weg.

Aktualisiert am 8. Dezember 2026 · Victor Rotariu · [So wird der Score berechnet](https://defensivepedal.tech/methodology) (auf Englisch)

## Was zählt das Modell, wenn an einer Straße Autos parken?

Längsparken erhöht die Bewertung einer Straße auf jeder Seite, auf der es kartiert ist. Seit der Version, die im Oktober 2026 in Betrieb ging, wiegt es mehr als vorher.

Das Modell findet Parkplätze inzwischen auch an mehr Stellen auf der Karte. Parken, das als eigener Streifen neben der Fahrbahn eingezeichnet ist, zählt mit, und wo eine Straße gar keine Angaben zum Parken hat, füllt eine zusätzliche Datenebene die Lücke. Das sind Entwurfsentscheidungen unseres Modells. Unsere Prüfung anhand von Unfalldaten hat den Score als Ganzes getestet, nicht den Parkabzug für sich.

## Warum hebt ein getrennter Radweg den Parkabzug auf?

Der Parkabzug gilt den Autotüren, also dem Risiko eines Dooring-Unfalls. Ein Radweg hinter einem Bordstein oder ein Streifen mit Sicherheitstrennstreifen hält Radfahrende außer Reichweite einer aufgehenden Tür, deshalb lässt das Modell den Abzug dort weg.

Ein aufgemalter Radfahrstreifen verläuft oft direkt neben den parkenden Autos, in Reichweite einer Tür. Das Modell behält den Abzug dort bei, aber in geringerem Maß. Auf einer Straße mit Parkplätzen hat derselbe aufgemalte Streifen deshalb ein höheres bewertetes Risiko als auf einer Straße ohne.

Beim Radweg selbst bekommt der getrennte Radweg weiterhin eine bessere Bewertung als der Streifen mit Sicherheitstrennstreifen. Dort unterscheiden sich die beiden.

## Was sagen andere Studien über parkende Autos?

Die [Studie von Teschke und Kollegen aus dem Jahr 2012 in Toronto und Vancouver](https://pmc.ncbi.nlm.nih.gov/articles/PMC3519333) (American Journal of Public Health) hat 14 Arten von Strecken mit einem einzigen Vergleichswert verglichen: Hauptstraßen mit Parkstreifen und ohne Radinfrastruktur. Hauptstraßen ohne parkende Autos lagen darunter, mit einem Odds Ratio von 0,63. Getrennte Radwege hatten das geringste Risiko, etwa ein Neuntel dieses Vergleichswerts.

Es ist eine Beobachtungsstudie aus Kanada. Sie zeigt einen Zusammenhang und kann nicht beweisen, dass das Fehlen der Parkplätze den Unterschied verursacht hat; Autotüren hat sie auch nicht eigens untersucht.

## Ändert das, was ein aufgemalter Streifen wert ist?

Zum Teil. Unsere Seite [Sind aufgemalte Radstreifen sicherer als gar kein Radweg?](https://defensivepedal.tech/de/guides/sind-gemalte-radstreifen-sicherer/) behandelt den Hauptpunkt: In unserem Modell hilft ein aufgemalter Radfahrstreifen auf einer Straße mit 30 bis 40 km/h und zählt neben schnellem Verkehr kaum. Das Parken wirft eine zweite Frage auf. Ein aufgemalter Streifen zwischen parkenden Autos und fließendem Verkehr trägt weiterhin einen Teil des Parkabzugs, zusätzlich zu dem, was das Tempo des Verkehrs kostet.

## Wie prüfe ich die Straßen auf meiner Route?

Für 13 Städte, darunter Berlin, München und Hamburg, gibt es unter [map.defensivepedal.com](https://map.defensivepedal.com/) eine kostenlose Risikokarte Straße für Straße. Ihre Bewertungen enthalten die Parkplätze, die das Modell kennt.

Dieses Wissen hat Grenzen. Wie genau eine Bewertung ist, hängt von den örtlichen OpenStreetMap-Daten ab, daher können Parkplätze auf manchen Straßen fehlen oder veraltet sein. Die Bewertung ist außerdem zu jeder Stunde gleich: Eine Reihe von Parkplätzen zählt gleich, ob sie im Berufsverkehr voll oder nachts leer ist.

## Was diese Seite nicht sagt

- Wir entwickeln Defensive Pedal. Lies die Abschnitte dazu also als Sicht des Herstellers.

- Die Hinweise zum Parken und zu den Radwegtypen beschreiben, wie unser Modell sie bewertet. Es sind keine gemessenen Wirkungen.

- Unser Risiko-Score sagt voraus, wie schwer ein Unfall ausgeht, nicht ob er passiert.

- Unsere Prüfung anhand von Unfalldaten hat den Zusammenhang des Scores mit schweren Verletzungen entlang von Straßen bestätigt; an Kreuzungen konnte sie ihn nicht bestätigen (1.320 Orte).

- Unser Routing-Test mit 10.149 Fahrten lief in rumänischen Städten und nur gegen Google Maps. Nichts auf dieser Seite stammt daraus.

- Unsere Ergebnisse sind Zusammenhänge, keine Ursachen, ebenso die kanadische Studie, die aus Nordamerika stammt.

- Helm, Licht und Verkehrsregeln, auch die Regeln zum Öffnen einer Autotür, bleiben außen vor: Sie unterscheiden sich von Land zu Land, und wir haben dazu keine eigenen Daten.

## Häufige Fragen

**Zählt ein Streifen mit Sicherheitstrennstreifen wie ein getrennter Radweg?** Bei parkenden Autos ja: Neben beiden lässt das Modell das Parken außen vor. Beim Radweg selbst bekommt der getrennte Radweg die bessere Bewertung.

**Hat eine Straße nachts, wenn die Parkplätze leer sind, ein geringeres Risiko?** Nein. Unser Verkehrsmodell berücksichtigt die Tageszeit nicht, die Bewertung einer Straße ist also zu jeder Stunde gleich.

Defensive Pedal plant Fahrradrouten, die Straßen mit hohem Risiko umgehen. Kostenlos für [iPhone und Android](https://smartlinkg.vercel.app/get).

## Verwandte Fragen

- [Sind aufgemalte Radstreifen sicherer als gar kein Radweg?](https://defensivepedal.tech/de/guides/sind-gemalte-radstreifen-sicherer/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Quellen

- Wie Defensive Pedal das Risiko von Straßen bewertet: defensivepedal.tech/methodology

- Teschke K, et al. 'Route infrastructure and the risk of injuries to bicyclists: a case-crossover study', American Journal of Public Health 102(12): 2336-2343, 2012. DOI [10.2105/AJPH.2012.300762](https://doi.org/10.2105/AJPH.2012.300762)

- Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (Validierung in fünf Ländern; §3.8 zu Kreuzungen)

- Routing-Test von Defensive Pedal: 10.149 Fahrten zwischen zufälligen Punkten in rumänischen Städten (defensivepedal.tech)

- Risikokarten von Defensive Pedal (map.defensivepedal.com), geprüft am 7. Dezember 2026

© 2026 Antifragil SRL · [Startseite](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Ratgeber](https://defensivepedal.tech/de/guides/) · [Apps](https://defensivepedal.tech/de/apps/) · [Methodik](https://defensivepedal.tech/methodology) · [Über uns](https://defensivepedal.tech/about) · [Datenschutz](https://defensivepedal.tech/privacy) · [Nutzungsbedingungen](https://defensivepedal.tech/terms) · [Neuigkeiten (RSS)](https://defensivepedal.tech/feed.xml) · [English](https://defensivepedal.tech/guides/do-parked-cars-make-a-bike-lane-riskier/) · [Español](https://defensivepedal.tech/es/guides/coches-aparcados-carril-bici-mas-riesgo/) · [Français](https://defensivepedal.tech/fr/guides/voitures-garees-bande-cyclable-plus-risquee/) · [Română](https://defensivepedal.tech/ro/guides/masinile-parcate-pista-de-biciclete-mai-riscanta/)

Source: https://defensivepedal.tech/de/guides/parkende-autos-radweg-riskanter/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/de/guides/parkende-autos-radweg-riskanter/#article","headline":"Machen parkende Autos einen Radweg riskanter?","description":"Im Risikomodell von Defensive Pedal, unserer App, ja. Parkende Autos gehören zu den über 100 Faktoren in der Bewertung einer Straße, weil sich eine Autotür in den Weg von Radfahrenden öffnen kann. Neben einem aufgemalten Radfahrstreifen zählt das Modell das Parken noch, aber weniger; neben einem getrennten Radweg oder einem Streifen mit Sicherheitstrennstreifen lässt es das Parken weg.","inLanguage":"de","mainEntityOfPage":"https://defensivepedal.tech/de/guides/parkende-autos-radweg-riskanter/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-08","dateModified":"2026-12-08"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/de/guides/parkende-autos-radweg-riskanter/#faq","mainEntity":[{"@type":"Question","name":"Machen parkende Autos einen Radweg riskanter?","acceptedAnswer":{"@type":"Answer","text":"Im Risikomodell von Defensive Pedal, unserer App, ja. Parkende Autos gehören zu den über 100 Faktoren in der Bewertung einer Straße, weil sich eine Autotür in den Weg von Radfahrenden öffnen kann. Neben einem aufgemalten Radfahrstreifen zählt das Modell das Parken noch, aber weniger; neben einem getrennten Radweg oder einem Streifen mit Sicherheitstrennstreifen lässt es das Parken weg."}},{"@type":"Question","name":"Was zählt das Modell, wenn an einer Straße Autos parken?","acceptedAnswer":{"@type":"Answer","text":"Längsparken erhöht die Bewertung einer Straße auf jeder Seite, auf der es kartiert ist. Seit der Version, die im Oktober 2026 in Betrieb ging, wiegt es mehr als vorher. Das Modell findet Parkplätze inzwischen auch an mehr Stellen auf der Karte. Parken, das als eigener Streifen neben der Fahrbahn eingezeichnet ist, zählt mit, und wo eine Straße gar keine Angaben zum Parken hat, füllt eine zusätzliche Datenebene die Lücke. Das sind Entwurfsentscheidungen unseres Modells. Unsere Prüfung anhand von Unfalldaten hat den Score als Ganzes getestet, nicht den Parkabzug für sich."}},{"@type":"Question","name":"Warum hebt ein getrennter Radweg den Parkabzug auf?","acceptedAnswer":{"@type":"Answer","text":"Der Parkabzug gilt den Autotüren, also dem Risiko eines Dooring-Unfalls. Ein Radweg hinter einem Bordstein oder ein Streifen mit Sicherheitstrennstreifen hält Radfahrende außer Reichweite einer aufgehenden Tür, deshalb lässt das Modell den Abzug dort weg. Ein aufgemalter Radfahrstreifen verläuft oft direkt neben den parkenden Autos, in Reichweite einer Tür. Das Modell behält den Abzug dort bei, aber in geringerem Maß. Auf einer Straße mit Parkplätzen hat derselbe aufgemalte Streifen deshalb ein höheres bewertetes Risiko als auf einer Straße ohne. Beim Radweg selbst bekommt der getrennte Radweg weiterhin eine bessere Bewertung als der Streifen mit Sicherheitstrennstreifen. Dort unterscheiden sich die beiden."}},{"@type":"Question","name":"Was sagen andere Studien über parkende Autos?","acceptedAnswer":{"@type":"Answer","text":"Die Studie von Teschke und Kollegen aus dem Jahr 2012 in Toronto und Vancouver (American Journal of Public Health) hat 14 Arten von Strecken mit einem einzigen Vergleichswert verglichen: Hauptstraßen mit Parkstreifen und ohne Radinfrastruktur. Hauptstraßen ohne parkende Autos lagen darunter, mit einem Odds Ratio von 0,63. Getrennte Radwege hatten das geringste Risiko, etwa ein Neuntel dieses Vergleichswerts. Es ist eine Beobachtungsstudie aus Kanada. Sie zeigt einen Zusammenhang und kann nicht beweisen, dass das Fehlen der Parkplätze den Unterschied verursacht hat; Autotüren hat sie auch nicht eigens untersucht."}},{"@type":"Question","name":"Ändert das, was ein aufgemalter Streifen wert ist?","acceptedAnswer":{"@type":"Answer","text":"Zum Teil. Unsere Seite Sind aufgemalte Radstreifen sicherer als gar kein Radweg? behandelt den Hauptpunkt: In unserem Modell hilft ein aufgemalter Radfahrstreifen auf einer Straße mit 30 bis 40 km/h und zählt neben schnellem Verkehr kaum. Das Parken wirft eine zweite Frage auf. Ein aufgemalter Streifen zwischen parkenden Autos und fließendem Verkehr trägt weiterhin einen Teil des Parkabzugs, zusätzlich zu dem, was das Tempo des Verkehrs kostet."}},{"@type":"Question","name":"Wie prüfe ich die Straßen auf meiner Route?","acceptedAnswer":{"@type":"Answer","text":"Für 13 Städte, darunter Berlin, München und Hamburg, gibt es unter map.defensivepedal.com eine kostenlose Risikokarte Straße für Straße. Ihre Bewertungen enthalten die Parkplätze, die das Modell kennt. Dieses Wissen hat Grenzen. Wie genau eine Bewertung ist, hängt von den örtlichen OpenStreetMap-Daten ab, daher können Parkplätze auf manchen Straßen fehlen oder veraltet sein. Die Bewertung ist außerdem zu jeder Stunde gleich: Eine Reihe von Parkplätzen zählt gleich, ob sie im Berufsverkehr voll oder nachts leer ist."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/de/guides/parkende-autos-radweg-riskanter/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Startseite","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Ratgeber","item":"https://defensivepedal.tech/de/guides/"},{"@type":"ListItem","position":3,"name":"Machen parkende Autos einen Radweg riskanter?","item":"https://defensivepedal.tech/de/guides/parkende-autos-radweg-riskanter/"}]}]}
```
