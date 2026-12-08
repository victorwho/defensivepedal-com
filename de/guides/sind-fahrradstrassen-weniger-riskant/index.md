---
title: "Sind Fahrradstraßen für Radfahrer weniger riskant?"
description: "Im Risikomodell von Defensive Pedal, unserer App, das Straßen nach über 100 Faktoren bewertet, schneiden sie besser ab. Eine deutsche Fahrradstraße bekommt eine Gutschrift, eine niederländische oder belgische fietsstraat eine größere, so viel Grundgutschrift wie ein durch Bordstein getrennter Radweg. Das sind Entscheidungen des Modells, nicht einzeln geprüft."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Sind Fahrradstraßen für Radfahrer weniger riskant?

Im Risikomodell von Defensive Pedal, unserer App, das Straßen nach über 100 Faktoren bewertet, schneiden sie besser ab. Eine deutsche Fahrradstraße bekommt eine Gutschrift, eine niederländische oder belgische fietsstraat eine größere, so viel Grundgutschrift wie ein durch Bordstein getrennter Radweg. Das sind Entscheidungen des Modells, nicht einzeln geprüft.

Aktualisiert am 8. Dezember 2026 · Victor Rotariu · [So wird der Score berechnet](https://defensivepedal.tech/methodology) (auf Englisch)

## Was zählt unser Modell als Fahrradstraße?

Die deutsche Fahrradstraße und die niederländische oder belgische fietsstraat. Das Modell erkennt eine solche Straße nur, wenn sie in OpenStreetMap so eingetragen ist.

Was Autofahrer auf diesen Straßen dürfen, legen nationale Regeln fest. Sie unterscheiden sich, und wir haben dazu keine Daten, deshalb lässt diese Seite sie weg.

## Warum bekommen die beiden unterschiedliche Gutschriften?

Eine fietsstraat bekommt so viel Grundgutschrift wie ein Radweg, der durch einen Bordstein oder eine Barriere von den Autos getrennt ist. Eine Fahrradstraße bekommt weniger.

Diese Werte sind Entscheidungen in unserem Routing-Profil. Unsere Prüfung anhand von Unfalldaten hat den Score als Ganzes getestet, nicht jeden Straßentyp. Der Unterschied zeigt also, wie unser Modell sie bewertet, keinen gemessenen Unterschied.

## Was ändert sich, wenn eine Fahrradstraße an einer Hauptstraße liegt?

Liegt eine Fahrradstraße an einer Hauptstraße ohne bauliche Trennung, wird ihre Gutschrift verringert. Mit Radstreifen an solchen Straßen verfährt das Modell genauso. Eine fietsstraat behält an einer Hauptstraße ihre volle Gutschrift.

## Zählt der Rest der Straße noch?

Ja. Die Gutschrift ist ein Faktor von über 100, und Geschwindigkeit und Menge des Verkehrs wiegen am meisten, auf einer Fahrradstraße wie auf jeder anderen. Mehr Fahrstreifen, Lkw-Verkehr und Straßenbahnschienen erhöhen die Risikobewertung, und der Kreuzungstyp verändert sie. Eine Fahrradstraße mit schnellem, dichtem Verkehr wird mit diesem Verkehr bewertet.

2021 forderte die [WHO-Kampagne Streets for Life](https://www.who.int/news/item/17-05-2021-streets-for-life-campaign-calls-for-30-km-h-urban-streets-to-ensure-safe-healthy-green-and-liveable-cities) (auf Englisch) Tempo 30 auf Straßen, auf denen sich Fußgänger und Radfahrende mit dem Verkehr mischen. Es ist eine Kampagnenmitteilung, keine Studie.

## Gibt es Belege, dass Fahrradstraßen das Verletzungsrisiko senken?

Nicht für Fahrradstraßen allein. Wir haben den Score als Ganzes anhand amtlicher Unfalldaten aus fünf europäischen Ländern geprüft: Deutschland, Schweiz, Belgien, Frankreich und Spanien. Auf den Straßen, die er am schlechtesten bewertet, wurden Radfahrende pro Fahrt etwa doppelt so wahrscheinlich schwer verletzt wie auf den am besten bewerteten.

Der nächstliegende veröffentlichte Befund stammt aus Deutschland. In unserer [Validierungsstudie](https://doi.org/10.5281/zenodo.23051502) (auf Englisch) gab es an deutschen Zählstellen auf Straßen mit Radinfrastruktur pro Radfahrerdurchfahrt etwa ein Drittel weniger schwere Verletzungen, und das galt auch nach Berücksichtigung des Straßentyps. Der Befund umfasst Radinfrastruktur jeder Art, nicht nach Typ aufgeschlüsselt, und sagt daher nichts über Fahrradstraßen im Besonderen. Die Niederlande waren nicht unter den fünf Ländern: Der Score wurde nicht anhand niederländischer Unfalldaten geprüft.

## Wie sehe ich, wie eine Fahrradstraße bewertet ist?

Für 13 Städte, darunter Amsterdam, Berlin, Hamburg und München, gibt es unter [map.defensivepedal.com](https://map.defensivepedal.com/) eine kostenlose Risikokarte Straße für Straße. Die Bewertungen haben drei Stufen: geringeres, typisches und hohes Risiko.

Anderswo planst du die Fahrt in der App, die in 31 europäischen Ländern funktioniert und erklärt, warum eine Route ein geringeres Risiko hat.

Unsere Seite zum [Schutzstreifen](https://defensivepedal.tech/de/guides/was-ist-ein-schutzstreifen/) behandelt den gestrichelten Streifen, den Autos befahren dürfen.

## Was diese Seite nicht sagt

- Wir entwickeln Defensive Pedal. Lies die Abschnitte dazu also als Sicht des Herstellers.

- Die Werte der Gutschriften beschreiben, wie unser Modell Fahrradstraßen bewertet. Es sind Entscheidungen des Modells, keine gemessenen Wirkungen.

- Unser Risiko-Score sagt voraus, wie schwer ein Unfall ausgeht, nicht ob er passiert. Unsere Prüfung anhand von Unfalldaten hat den Zusammenhang des Scores mit schweren Verletzungen entlang von Straßen bestätigt; an Kreuzungen konnte sie ihn nicht bestätigen (1.320 Orte).

- Unser Routing-Test mit 10.149 Fahrten lief in rumänischen Städten und nur gegen Google Maps. Nichts auf dieser Seite stammt daraus.

- Unsere Ergebnisse sind Zusammenhänge, keine Ursachen.

- Der Score wurde nicht anhand von Unfalldaten aus den Niederlanden geprüft.

- Die Regeln zu Fahrradstraßen, Helm und Licht unterscheiden sich von Land zu Land, und wir haben dazu keine eigenen Daten.

## Häufige Fragen

**Wird eine fietsstraat wie ein getrennter Radweg bewertet?** Sie bekommt dieselbe Grundgutschrift. Der Unterschied ist der Verkehr. Tempo und Fahrstreifen der Straße neben einem getrennten Radweg erhöhen dessen Risiko nicht, während eine fietsstraat mit dem Verkehr bewertet wird, den sie selbst trägt.

**Wird eine Fahrradstraße im Berufsverkehr anders bewertet?** Nein. Unser Verkehrsmodell berücksichtigt die Tageszeit nicht, die Bewertung einer Straße ist also zu jeder Stunde gleich.

Defensive Pedal plant Fahrradrouten, die Straßen mit hohem Risiko umgehen. Kostenlos für [iPhone und Android](https://smartlinkg.vercel.app/get).

## Verwandte Fragen

- [Was ist ein Schutzstreifen für Radfahrer, und zählt er überhaupt?](https://defensivepedal.tech/de/guides/was-ist-ein-schutzstreifen/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Quellen

- So bewertet Defensive Pedal das Risiko von Straßen: defensivepedal.tech/methodology

- Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (Validierung in fünf Ländern; §3.8 zu Kreuzungen)

- Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502), §3.9

- Weltgesundheitsorganisation, 'Streets for Life campaign calls for 30 km/h urban streets', Pressemitteilung, 17. Mai 2021. who.int/news/item/17-05-2021-streets-for-life-campaign-calls-for-30-km-h-urban-streets-to-ensure-safe-healthy-green-and-liveable-cities

- Routing-Test von Defensive Pedal: 10.149 Fahrten zwischen zufälligen Punkten in rumänischen Städten (defensivepedal.tech)

- Risikokarten von Defensive Pedal (map.defensivepedal.com) und App-Beschreibung (defensivepedal.tech), geprüft am 7. Dezember 2026

© 2026 Antifragil SRL · [Startseite](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Ratgeber](https://defensivepedal.tech/de/guides/) · [Apps](https://defensivepedal.tech/de/apps/) · [Methodik](https://defensivepedal.tech/methodology) · [Über uns](https://defensivepedal.tech/about) · [Datenschutz](https://defensivepedal.tech/privacy) · [Nutzungsbedingungen](https://defensivepedal.tech/terms) · [Neuigkeiten (RSS)](https://defensivepedal.tech/feed.xml) · [English](https://defensivepedal.tech/guides/are-bicycle-streets-lower-risk/) · [Español](https://defensivepedal.tech/es/guides/son-menos-arriesgadas-las-calles-ciclistas/) · [Français](https://defensivepedal.tech/fr/guides/les-rues-cyclables-sont-elles-moins-risquees/) · [Română](https://defensivepedal.tech/ro/guides/sunt-strazile-pentru-biciclete-mai-putin-riscante/)

Source: https://defensivepedal.tech/de/guides/sind-fahrradstrassen-weniger-riskant/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/de/guides/sind-fahrradstrassen-weniger-riskant/#article","headline":"Sind Fahrradstraßen für Radfahrer weniger riskant?","description":"Im Risikomodell von Defensive Pedal, unserer App, das Straßen nach über 100 Faktoren bewertet, schneiden sie besser ab. Eine deutsche Fahrradstraße bekommt eine Gutschrift, eine niederländische oder belgische fietsstraat eine größere, so viel Grundgutschrift wie ein durch Bordstein getrennter Radweg. Das sind Entscheidungen des Modells, nicht einzeln geprüft.","inLanguage":"de","mainEntityOfPage":"https://defensivepedal.tech/de/guides/sind-fahrradstrassen-weniger-riskant/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-08","dateModified":"2026-12-08"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/de/guides/sind-fahrradstrassen-weniger-riskant/#faq","mainEntity":[{"@type":"Question","name":"Sind Fahrradstraßen für Radfahrer weniger riskant?","acceptedAnswer":{"@type":"Answer","text":"Im Risikomodell von Defensive Pedal, unserer App, das Straßen nach über 100 Faktoren bewertet, schneiden sie besser ab. Eine deutsche Fahrradstraße bekommt eine Gutschrift, eine niederländische oder belgische fietsstraat eine größere, so viel Grundgutschrift wie ein durch Bordstein getrennter Radweg. Das sind Entscheidungen des Modells, nicht einzeln geprüft."}},{"@type":"Question","name":"Was zählt unser Modell als Fahrradstraße?","acceptedAnswer":{"@type":"Answer","text":"Die deutsche Fahrradstraße und die niederländische oder belgische fietsstraat. Das Modell erkennt eine solche Straße nur, wenn sie in OpenStreetMap so eingetragen ist. Was Autofahrer auf diesen Straßen dürfen, legen nationale Regeln fest. Sie unterscheiden sich, und wir haben dazu keine Daten, deshalb lässt diese Seite sie weg."}},{"@type":"Question","name":"Warum bekommen die beiden unterschiedliche Gutschriften?","acceptedAnswer":{"@type":"Answer","text":"Eine fietsstraat bekommt so viel Grundgutschrift wie ein Radweg, der durch einen Bordstein oder eine Barriere von den Autos getrennt ist. Eine Fahrradstraße bekommt weniger. Diese Werte sind Entscheidungen in unserem Routing-Profil. Unsere Prüfung anhand von Unfalldaten hat den Score als Ganzes getestet, nicht jeden Straßentyp. Der Unterschied zeigt also, wie unser Modell sie bewertet, keinen gemessenen Unterschied."}},{"@type":"Question","name":"Was ändert sich, wenn eine Fahrradstraße an einer Hauptstraße liegt?","acceptedAnswer":{"@type":"Answer","text":"Liegt eine Fahrradstraße an einer Hauptstraße ohne bauliche Trennung, wird ihre Gutschrift verringert. Mit Radstreifen an solchen Straßen verfährt das Modell genauso. Eine fietsstraat behält an einer Hauptstraße ihre volle Gutschrift."}},{"@type":"Question","name":"Zählt der Rest der Straße noch?","acceptedAnswer":{"@type":"Answer","text":"Ja. Die Gutschrift ist ein Faktor von über 100, und Geschwindigkeit und Menge des Verkehrs wiegen am meisten, auf einer Fahrradstraße wie auf jeder anderen. Mehr Fahrstreifen, Lkw-Verkehr und Straßenbahnschienen erhöhen die Risikobewertung, und der Kreuzungstyp verändert sie. Eine Fahrradstraße mit schnellem, dichtem Verkehr wird mit diesem Verkehr bewertet. 2021 forderte die WHO-Kampagne Streets for Life (auf Englisch) Tempo 30 auf Straßen, auf denen sich Fußgänger und Radfahrende mit dem Verkehr mischen. Es ist eine Kampagnenmitteilung, keine Studie."}},{"@type":"Question","name":"Gibt es Belege, dass Fahrradstraßen das Verletzungsrisiko senken?","acceptedAnswer":{"@type":"Answer","text":"Nicht für Fahrradstraßen allein. Wir haben den Score als Ganzes anhand amtlicher Unfalldaten aus fünf europäischen Ländern geprüft: Deutschland, Schweiz, Belgien, Frankreich und Spanien. Auf den Straßen, die er am schlechtesten bewertet, wurden Radfahrende pro Fahrt etwa doppelt so wahrscheinlich schwer verletzt wie auf den am besten bewerteten. Der nächstliegende veröffentlichte Befund stammt aus Deutschland. In unserer Validierungsstudie (auf Englisch) gab es an deutschen Zählstellen auf Straßen mit Radinfrastruktur pro Radfahrerdurchfahrt etwa ein Drittel weniger schwere Verletzungen, und das galt auch nach Berücksichtigung des Straßentyps. Der Befund umfasst Radinfrastruktur jeder Art, nicht nach Typ aufgeschlüsselt, und sagt daher nichts über Fahrradstraßen im Besonderen. Die Niederlande waren nicht unter den fünf Ländern: Der Score wurde nicht anhand niederländischer Unfalldaten geprüft."}},{"@type":"Question","name":"Wie sehe ich, wie eine Fahrradstraße bewertet ist?","acceptedAnswer":{"@type":"Answer","text":"Für 13 Städte, darunter Amsterdam, Berlin, Hamburg und München, gibt es unter map.defensivepedal.com eine kostenlose Risikokarte Straße für Straße. Die Bewertungen haben drei Stufen: geringeres, typisches und hohes Risiko. Anderswo planst du die Fahrt in der App, die in 31 europäischen Ländern funktioniert und erklärt, warum eine Route ein geringeres Risiko hat. Unsere Seite zum Schutzstreifen behandelt den gestrichelten Streifen, den Autos befahren dürfen."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/de/guides/sind-fahrradstrassen-weniger-riskant/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Startseite","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Ratgeber","item":"https://defensivepedal.tech/de/guides/"},{"@type":"ListItem","position":3,"name":"Sind Fahrradstraßen für Radfahrer weniger riskant?","item":"https://defensivepedal.tech/de/guides/sind-fahrradstrassen-weniger-riskant/"}]}]}
```
