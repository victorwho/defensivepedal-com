---
title: "Senken Fahrradpiktogramme auf der Fahrbahn das Risiko einer Straße?"
description: "Etwas, für alle, die Rad fahren. Ein Fahrradpiktogramm auf der Fahrbahn (Sharrow) ist ein aufgemaltes Radsymbol in einer Spur, die man mit Autos teilt. Im Risikomodell hinter Defensive Pedal, unserer App, senkt es die Bewertung einer Straße, weniger als ein getrennter Radweg. In Belgien gab es dort weniger Schwerverletzte: Ratenverhältnis 0,39, nur ein Zusammenhang."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Senken Fahrradpiktogramme auf der Fahrbahn das Risiko einer Straße?

Etwas, für alle, die Rad fahren. Ein Fahrradpiktogramm auf der Fahrbahn (Sharrow) ist ein aufgemaltes Radsymbol in einer Spur, die man mit Autos teilt. Im Risikomodell hinter Defensive Pedal, unserer App, senkt es die Bewertung einer Straße, weniger als ein getrennter Radweg. In Belgien gab es dort weniger Schwerverletzte: Ratenverhältnis 0,39, nur ein Zusammenhang.

Aktualisiert am 8. Dezember 2026 · Victor Rotariu · [So wird der Score berechnet](https://defensivepedal.tech/methodology) (auf Englisch)

## Was genau ist ein Fahrradpiktogramm auf der Fahrbahn?

Es ist ein Radsymbol, das auf den Asphalt einer gewöhnlichen Fahrspur gemalt ist. Keine Linie grenzt einen Bereich für dich ab: Autos und Räder nutzen dieselbe Spur.

Unsere Bewertungen lesen die Merkmale einer Straße aus OpenStreetMap, wo Mappende ein solches Piktogramm als geteilte Spur eintragen. Wo es niemand erfasst hat, sieht unser Modell es nicht.

## Bekommen Piktogramme in unserem Modell eine Gutschrift?

Ja. Fahrradpiktogramme senken in unserem Modell die Risikobewertung einer Straße. Wir haben diese Gutschrift teils wegen des belgischen Ergebnisses weiter unten beibehalten.

Es bleibt eine Designentscheidung. Unsere Prüfung anhand von Unfalldaten hat den Score als Ganzes getestet, nicht jeden Radwegtyp einzeln. Die Gutschrift für Piktogramme ist also nicht für sich allein belegt.

## Wie schneiden sie im Vergleich zu einem getrennten Radweg ab?

Ein Radweg, der durch einen Bordstein oder eine Barriere von den Autos getrennt ist, bekommt mehr Gutschrift als Piktogramme. Auf einem getrennten Radweg zählt der Verkehr daneben in der Bewertung nicht mehr. Mit Piktogrammen fährst du in derselben Spur wie dieser Verkehr. Sein Tempo und seine Menge zählen also voll, und genau diese beiden wiegen unter den über 100 Faktoren, die wir bewerten, am schwersten.

Auf einer ruhigen Straße senken Piktogramme eine Bewertung, die schon niedrig ist. Auf einer schnellen, viel befahrenen Straße senken sie sie ein wenig, und die Straße kann trotzdem ein hohes Risiko behalten. Unser [Leitfaden zu aufgemalten Radstreifen](https://defensivepedal.tech/de/guides/sind-gemalte-radstreifen-sicherer/) erklärt, warum das Tempo für Farbe auf der Straße so viel ausmacht.

## Was zeigten die belgischen Unfalldaten?

Unsere Validierungsstudie, [Severity Without Frequency](https://doi.org/10.5281/zenodo.23051502) (auf Englisch), verbindet amtliche Unfalldaten mit Fahrradzählern in fünf Ländern und prüft auch einzelne Faktoren. In Belgien hatten Straßen mit Piktogrammen eine niedrigere Rate an Schwerverletzten oder Getöteten pro gezählter Radfahrt: ein Ratenverhältnis von 0,39. Bei gleich vielen Radfahrenden sind das etwa 39 Schwerverletzte oder Getötete auf je 100 auf Straßen ohne.

Die Fehlerspanne reicht von 0,19 bis 0,79, die Größe des Unterschieds ist also sehr unsicher. Das Ergebnis stammt nur aus Belgien. Das Paper berichtet für diesen Faktor keine Prüfung nach Straßentyp, daher markieren Piktogramme vielleicht zum Teil ruhigere Straßen. Unser Leitfaden zu [Radwegen und schweren Verletzungen](https://defensivepedal.tech/de/guides/verringern-radwege-schwere-verletzungen/) zeigt, wie stark diese Prüfung ein Ergebnis verändern kann.

Eine externe Studie zu Fahrradpiktogrammen, die wir zitieren könnten, haben wir nicht.

## Können Piktogramme eine Straße schlechter machen?

In unseren Bewertungen nicht: Sie senken eine Bewertung nur. Unsere Seite über [Radwege, die schlechter sein könnten als die Straße](https://defensivepedal.tech/de/guides/radweg-gefaehrlicher-als-die-strasse/) geht genauer darauf ein.

Wie eine Straße mit Piktogrammen abschneidet, siehst du auf der kostenlosen Risikokarte Straße für Straße, die es für 13 Städte unter [map.defensivepedal.com](https://map.defensivepedal.com/) gibt. In der App wählst du, wie weit du für eine ruhigere Straße einen Umweg fährst, und sie erklärt, warum eine Route ein geringeres Risiko hat.

## Was diese Seite nicht sagt

- Wir entwickeln Defensive Pedal. Lies die Abschnitte dazu also als Sicht des Herstellers.

- Die Gutschrift für Piktogramme beschreibt, wie unser Modell sie bewertet. Sie ist keine gemessene Wirkung.

- Die belgische Zahl stammt aus einem einzigen Land, hat eine große Fehlerspanne und keine berichtete Prüfung nach Straßentyp.

- Unser Risiko-Score sagt voraus, wie schwer ein Unfall ausgeht, nicht ob er passiert.

- Unsere Prüfung anhand von Unfalldaten hat den Zusammenhang des Scores mit schweren Verletzungen entlang von Straßen bestätigt; an Kreuzungen konnte sie ihn nicht bestätigen (1.320 Orte).

- Unser Routing-Test mit 10.149 Fahrten lief in rumänischen Städten und nur gegen Google Maps. Nichts auf dieser Seite stammt daraus.

- Unsere Ergebnisse sind Zusammenhänge, keine Ursachen.

- Helm, Licht und Verkehrsregeln, auch wo du in der Spur fahren darfst, bleiben außen vor: Sie unterscheiden sich von Land zu Land, und wir haben dazu keine eigenen Daten.

## Häufige Fragen

**Geben mir Piktogramme einen eigenen Bereich auf der Fahrbahn?** Nein. Sie markieren eine Spur, die du mit Autos teilst.

**Heißt 0,39, dass Piktogramme mein eigenes Risiko um etwa 60 % senken?** Nein. Die Zahl vergleicht Raten von Schwerverletzten oder Getöteten pro gezählter Radfahrt zwischen belgischen Straßen mit und ohne Piktogramme. Sie ist kein Versprechen für eine bestimmte Straße oder Fahrt.

Defensive Pedal plant Fahrradrouten, die Straßen mit hohem Risiko umgehen. Kostenlos für [iPhone und Android](https://smartlinkg.vercel.app/get).

## Verwandte Fragen

- [Sind aufgemalte Radstreifen sicherer als gar kein Radweg?](https://defensivepedal.tech/de/guides/sind-gemalte-radstreifen-sicherer/)

- [Kann ein Radweg gefährlicher sein als die Straße?](https://defensivepedal.tech/de/guides/radweg-gefaehrlicher-als-die-strasse/)

- [Verringern Radwege die Zahl schwerer Verletzungen?](https://defensivepedal.tech/de/guides/verringern-radwege-schwere-verletzungen/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Quellen

- Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (§3.9, Faktorenanalyse, Tabelle 6)

- So bewertet Defensive Pedal das Risiko von Straßen: defensivepedal.tech/methodology

- Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (Validierung in fünf Ländern; §3.8 zu Kreuzungen)

- Routing-Test von Defensive Pedal: 10.149 Fahrten zwischen zufälligen Punkten in rumänischen Städten (defensivepedal.tech)

- Risikokarten von Defensive Pedal (map.defensivepedal.com) und App-Beschreibung (defensivepedal.tech), geprüft am 7. Dezember 2026

© 2026 Antifragil SRL · [Startseite](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Ratgeber](https://defensivepedal.tech/de/guides/) · [Apps](https://defensivepedal.tech/de/apps/) · [Methodik](https://defensivepedal.tech/methodology) · [Über uns](https://defensivepedal.tech/about) · [Datenschutz](https://defensivepedal.tech/privacy) · [Nutzungsbedingungen](https://defensivepedal.tech/terms) · [Neuigkeiten (RSS)](https://defensivepedal.tech/feed.xml) · [English](https://defensivepedal.tech/guides/do-sharrows-make-a-street-lower-risk-for-cyclists/) · [Español](https://defensivepedal.tech/es/guides/pictogramas-de-bici-en-la-calzada-menos-riesgo/) · [Français](https://defensivepedal.tech/fr/guides/doubles-chevrons-velo-rue-moins-risquee/) · [Română](https://defensivepedal.tech/ro/guides/marcajele-sharrow-reduc-riscul-strazii/)

Source: https://defensivepedal.tech/de/guides/senken-fahrradpiktogramme-das-risiko/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/de/guides/senken-fahrradpiktogramme-das-risiko/#article","headline":"Senken Fahrradpiktogramme auf der Fahrbahn das Risiko einer Straße?","description":"Etwas, für alle, die Rad fahren. Ein Fahrradpiktogramm auf der Fahrbahn (Sharrow) ist ein aufgemaltes Radsymbol in einer Spur, die man mit Autos teilt. Im Risikomodell hinter Defensive Pedal, unserer App, senkt es die Bewertung einer Straße, weniger als ein getrennter Radweg. In Belgien gab es dort weniger Schwerverletzte: Ratenverhältnis 0,39, nur ein Zusammenhang.","inLanguage":"de","mainEntityOfPage":"https://defensivepedal.tech/de/guides/senken-fahrradpiktogramme-das-risiko/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-08","dateModified":"2026-12-08"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/de/guides/senken-fahrradpiktogramme-das-risiko/#faq","mainEntity":[{"@type":"Question","name":"Senken Fahrradpiktogramme auf der Fahrbahn das Risiko einer Straße?","acceptedAnswer":{"@type":"Answer","text":"Etwas, für alle, die Rad fahren. Ein Fahrradpiktogramm auf der Fahrbahn (Sharrow) ist ein aufgemaltes Radsymbol in einer Spur, die man mit Autos teilt. Im Risikomodell hinter Defensive Pedal, unserer App, senkt es die Bewertung einer Straße, weniger als ein getrennter Radweg. In Belgien gab es dort weniger Schwerverletzte: Ratenverhältnis 0,39, nur ein Zusammenhang."}},{"@type":"Question","name":"Was genau ist ein Fahrradpiktogramm auf der Fahrbahn?","acceptedAnswer":{"@type":"Answer","text":"Es ist ein Radsymbol, das auf den Asphalt einer gewöhnlichen Fahrspur gemalt ist. Keine Linie grenzt einen Bereich für dich ab: Autos und Räder nutzen dieselbe Spur. Unsere Bewertungen lesen die Merkmale einer Straße aus OpenStreetMap, wo Mappende ein solches Piktogramm als geteilte Spur eintragen. Wo es niemand erfasst hat, sieht unser Modell es nicht."}},{"@type":"Question","name":"Bekommen Piktogramme in unserem Modell eine Gutschrift?","acceptedAnswer":{"@type":"Answer","text":"Ja. Fahrradpiktogramme senken in unserem Modell die Risikobewertung einer Straße. Wir haben diese Gutschrift teils wegen des belgischen Ergebnisses weiter unten beibehalten. Es bleibt eine Designentscheidung. Unsere Prüfung anhand von Unfalldaten hat den Score als Ganzes getestet, nicht jeden Radwegtyp einzeln. Die Gutschrift für Piktogramme ist also nicht für sich allein belegt."}},{"@type":"Question","name":"Wie schneiden sie im Vergleich zu einem getrennten Radweg ab?","acceptedAnswer":{"@type":"Answer","text":"Ein Radweg, der durch einen Bordstein oder eine Barriere von den Autos getrennt ist, bekommt mehr Gutschrift als Piktogramme. Auf einem getrennten Radweg zählt der Verkehr daneben in der Bewertung nicht mehr. Mit Piktogrammen fährst du in derselben Spur wie dieser Verkehr. Sein Tempo und seine Menge zählen also voll, und genau diese beiden wiegen unter den über 100 Faktoren, die wir bewerten, am schwersten. Auf einer ruhigen Straße senken Piktogramme eine Bewertung, die schon niedrig ist. Auf einer schnellen, viel befahrenen Straße senken sie sie ein wenig, und die Straße kann trotzdem ein hohes Risiko behalten. Unser Leitfaden zu aufgemalten Radstreifen erklärt, warum das Tempo für Farbe auf der Straße so viel ausmacht."}},{"@type":"Question","name":"Was zeigten die belgischen Unfalldaten?","acceptedAnswer":{"@type":"Answer","text":"Unsere Validierungsstudie, Severity Without Frequency (auf Englisch), verbindet amtliche Unfalldaten mit Fahrradzählern in fünf Ländern und prüft auch einzelne Faktoren. In Belgien hatten Straßen mit Piktogrammen eine niedrigere Rate an Schwerverletzten oder Getöteten pro gezählter Radfahrt: ein Ratenverhältnis von 0,39. Bei gleich vielen Radfahrenden sind das etwa 39 Schwerverletzte oder Getötete auf je 100 auf Straßen ohne. Die Fehlerspanne reicht von 0,19 bis 0,79, die Größe des Unterschieds ist also sehr unsicher. Das Ergebnis stammt nur aus Belgien. Das Paper berichtet für diesen Faktor keine Prüfung nach Straßentyp, daher markieren Piktogramme vielleicht zum Teil ruhigere Straßen. Unser Leitfaden zu Radwegen und schweren Verletzungen zeigt, wie stark diese Prüfung ein Ergebnis verändern kann. Eine externe Studie zu Fahrradpiktogrammen, die wir zitieren könnten, haben wir nicht."}},{"@type":"Question","name":"Können Piktogramme eine Straße schlechter machen?","acceptedAnswer":{"@type":"Answer","text":"In unseren Bewertungen nicht: Sie senken eine Bewertung nur. Unsere Seite über Radwege, die schlechter sein könnten als die Straße geht genauer darauf ein. Wie eine Straße mit Piktogrammen abschneidet, siehst du auf der kostenlosen Risikokarte Straße für Straße, die es für 13 Städte unter map.defensivepedal.com gibt. In der App wählst du, wie weit du für eine ruhigere Straße einen Umweg fährst, und sie erklärt, warum eine Route ein geringeres Risiko hat."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/de/guides/senken-fahrradpiktogramme-das-risiko/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Startseite","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Ratgeber","item":"https://defensivepedal.tech/de/guides/"},{"@type":"ListItem","position":3,"name":"Senken Fahrradpiktogramme auf der Fahrbahn das Risiko einer Straße?","item":"https://defensivepedal.tech/de/guides/senken-fahrradpiktogramme-das-risiko/"}]}]}
```
