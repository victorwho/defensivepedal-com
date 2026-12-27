---
title: "Kann Claude mit Defensive Pedal eine Fahrradroute planen?"
description: "Ja, über einen kostenlosen Connector. Defensive Pedal, unsere Fahrrad-App, hat einen Connector für Claude unter https://defensivepedal.tech/mcp. Danach plant Claude zwischen zwei Orten in 31 europäischen Ländern eine Route mit geringerem Risiko und eine schnelle Route und schlägt 300 Städte im Pedalability Index nach. Ein Konto brauchst du nicht."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Kann Claude mit Defensive Pedal eine Fahrradroute planen?

Ja, über einen kostenlosen Connector. Defensive Pedal, unsere Fahrrad-App, hat einen Connector für Claude unter https://defensivepedal.tech/mcp. Danach plant Claude zwischen zwei Orten in 31 europäischen Ländern eine Route mit geringerem Risiko und eine schnelle Route und schlägt 300 Städte im Pedalability Index nach. Ein Konto brauchst du nicht.

Aktualisiert am 27. Dezember 2026 · Victor Rotariu · [So wird der Score berechnet](https://defensivepedal.tech/methodology) (auf Englisch)

## Wie füge ich ihn hinzu?

Der Connector steht nicht im Connector-Verzeichnis von Claude, Claude schlägt ihn also nicht von selbst vor. Du fügst ihn einmal hinzu:

- Öffne in Claude die Connector-Seite (claude.ai/customize/connectors).

- Wähle **+ Add**, dann **Add custom connector**.

- Füge https://defensivepedal.tech/mcp ein und bestätige.

Anmelden musst du dich nirgends. Ob du ihn hinzufügen kannst, hängt von deinem Claude-Tarif ab: Laut [Anthropics Hilfe-Center](https://support.claude.com/en/articles/11175166-getting-started-with-custom-connectors-using-remote-mcp) (auf Englisch) haben alle Tarife benutzerdefinierte Connectoren, auch Free, dort allerdings nur einen. In Team- und Enterprise-Tarifen fügt ihn zuerst ein Inhaber hinzu.

## Was kann ich fragen?

Drei Anfragen zum Einfügen:

- „Plane mit Defensive Pedal eine Fahrradroute mit geringerem Risiko vom Berliner Hauptbahnhof zum Alexanderplatz.“

- „Plane mit Defensive Pedal eine Fahrradroute vom Marienplatz in München zum Englischen Garten, ohne Steigungen.“

- „Wie schneidet Köln laut Defensive Pedal im Pedalability Index ab, und wie im Vergleich zu Düsseldorf?“

Orte gehen als Namen, Adressen, Postleitzahlen oder Wahrzeichen, in örtlicher Schreibweise oder Schrift. Unbefestigte Wege kannst du ebenfalls ausschließen.

## Was bekomme ich zurück?

Für eine Strecke: die Route mit geringerem Risiko und zum Vergleich eine schnelle Fahrradroute, jeweils mit Länge, Zeit und Metern auf Straßen mit hohem Risiko, dazu ein kurzer Satz zum Unterschied. Claude zeigt eine Karte im Chat und einen Link, der die Route auf routes.defensivepedal.com und in der App öffnet.

Für eine Stadt: ihre veröffentlichten Werte aus dem [Pedalability Index 2026](https://defensivepedal.tech/pedalability-index/) (auf Englisch), der 300 europäische Städte vergleicht (ein höherer Wert bedeutet ein geringeres bewertetes Risiko), oder einen Vergleich zweier Städte.

## Was kann der Connector nicht?

- Strecken über 100 km Luftlinie planen oder außerhalb der 31 abgedeckten Länder.

- Straßennamen nennen. Die Route siehst du auf der Karte.

- Realistische Zeiten angeben: Beide sind die Strecke bei 15 km/h, Steigungen und Stopps nicht berücksichtigt.

- Über Fähren oder durch für Räder gesperrte Tunnel führen.

- Jeden Tippfehler erkennen: Ein falsch geschriebener Name kann einen anderen Ort treffen, prüfe also Start und Ziel in der Antwort.

- Immer antworten: Alle teilen sich ein tägliches Limit für Routen, er kann also zeitweise nicht verfügbar sein.

Auf manchen kurzen Strecken ist die Route mit geringerem Risiko nicht besser als die schnelle, und die Antwort sagt das. Den Wortlaut schreibt Claude selbst, er kann also anders klingen als in der App.

## Was passiert mit den Orten, die ich eingebe?

Claude schickt die Ortsnamen an den Connector. Die geplante Route wird 30 Tage gespeichert, damit ihr Link funktioniert, und die geteilte Seite blendet den ersten und letzten Abschnitt der Linie aus. Eine sehr kurze Strecke bekommt keinen Link, weil sich ihre Enden nicht ausblenden ließen.

## Wann ist die App das bessere Werkzeug?

Beim Fahren. Der Connector plant eine Route, führt dich aber nicht. Die App navigiert Abbiegung für Abbiegung, zeigt während der Fahrt Gefahrenhinweise und kann die Route unterwegs ändern. Dort legst du auch fest, wie weit du für eine ruhigere Straße ausweichst.

## Was diese Seite nicht sagt

- Wir entwickeln Defensive Pedal und den Connector. Lies diese Seite also als Sicht des Herstellers.

- Wir haben den Connector mit einem automatisierten Client getestet (30 Routen, 39 Städteabfragen), Gefundenes behoben und nutzen ihn in Claude. In keinem anderen Assistenten haben wir ihn getestet.

- Unser Routing-Test mit 10.149 Fahrten zwischen zufälligen Punkten in rumänischen Städten verglich ein modelliertes Risiko nur mit Google Maps.

- Unser Risiko-Score sagt voraus, wie schwer ein Unfall ausgeht, nicht ob er passiert. Unsere Prüfung an Unfalldaten hat seinen Zusammenhang mit schweren Verletzungen entlang der Straßen bestätigt; an Kreuzungen konnte sie ihn nicht bestätigen (1.320 Orte).

- Diese Prüfung nutzte amtliche Daten aus Deutschland, der Schweiz, Belgien, Frankreich und Spanien. Anderswo wurde der Score nicht mit Unfalldaten geprüft.

- Es handelt sich um Zusammenhänge, nicht um Ursachen. Bisher zeigt nichts, dass eine andere Route für eine einzelne Person etwas am Ausgang ändert.

- Helm, Licht und Verkehrsregeln behandelt diese Seite nicht: Die Regeln sind von Land zu Land verschieden, und wir haben dazu keine eigenen Daten.

## Häufige Fragen

**Funktioniert das in ChatGPT oder Gemini?** Für sie haben wir keinen Connector, und unseren haben wir nur in Claude getestet. Mehr zu Assistenten allgemein auf unserer Seite, [ob ein KI-Assistent eine Fahrradroute planen kann](https://defensivepedal.tech/de/apps/ki-assistent-fahrradroute/).

**Ist der Connector kostenlos?** Ja. Was Claude selbst kostet, hängt von deinem Tarif ab.

Defensive Pedal plant Fahrradrouten, die Straßen mit hohem Risiko umgehen. Kostenlos für [iPhone und Android](https://smartlinkg.vercel.app/get).

## Verwandte Fragen

- [Kann ChatGPT oder ein anderer KI-Assistent mir eine sichere Fahrradroute planen?](https://defensivepedal.tech/de/apps/ki-assistent-fahrradroute/)

- [Pedalability Index 2026: 300 European cities ranked by cycling risk](https://defensivepedal.tech/pedalability-index/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Quellen

- Defensive-Pedal-Connector für Claude (defensivepedal.tech/mcp), geprüft am 25. und 26. Dezember 2026

- Anthropic, 'Getting started with custom connectors using remote MCP', Claude Help Center (auf Englisch), support.claude.com/en/articles/11175166, gelesen am 26. Dezember 2026

- Beschreibung der App Defensive Pedal (defensivepedal.tech), geprüft am 7. Dezember 2026

- Routing-Test von Defensive Pedal: 10.149 Fahrten zwischen zufälligen Punkten in rumänischen Städten (defensivepedal.tech)

- Rotariu V. (2026). Severity Without Frequency: A Multi-Country Validation of a Cycling Routing Risk Score. Zenodo. DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502)

© 2026 Antifragil SRL · [Startseite](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Ratgeber](https://defensivepedal.tech/de/guides/) · [Apps](https://defensivepedal.tech/de/apps/) · [Methodik](https://defensivepedal.tech/methodology) · [Über uns](https://defensivepedal.tech/about) · [Datenschutz](https://defensivepedal.tech/privacy) · [Nutzungsbedingungen](https://defensivepedal.tech/terms) · [Neuigkeiten (RSS)](https://defensivepedal.tech/feed.xml) · [English](https://defensivepedal.tech/apps/can-claude-plan-a-bike-route/) · [Español](https://defensivepedal.tech/es/apps/claude-ruta-bici/) · [Français](https://defensivepedal.tech/fr/apps/claude-itineraire-velo/) · [Română](https://defensivepedal.tech/ro/apps/claude-traseu-bicicleta/)

Source: https://defensivepedal.tech/de/apps/claude-fahrradroute/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/de/apps/claude-fahrradroute/#article","headline":"Kann Claude mit Defensive Pedal eine Fahrradroute planen?","description":"Ja, über einen kostenlosen Connector. Defensive Pedal, unsere Fahrrad-App, hat einen Connector für Claude unter https://defensivepedal.tech/mcp. Danach plant Claude zwischen zwei Orten in 31 europäischen Ländern eine Route mit geringerem Risiko und eine schnelle Route und schlägt 300 Städte im Pedalability Index nach. Ein Konto brauchst du nicht.","inLanguage":"de","mainEntityOfPage":"https://defensivepedal.tech/de/apps/claude-fahrradroute/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-27","dateModified":"2026-12-27"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/de/apps/claude-fahrradroute/#faq","mainEntity":[{"@type":"Question","name":"Kann Claude mit Defensive Pedal eine Fahrradroute planen?","acceptedAnswer":{"@type":"Answer","text":"Ja, über einen kostenlosen Connector. Defensive Pedal, unsere Fahrrad-App, hat einen Connector für Claude unter https://defensivepedal.tech/mcp. Danach plant Claude zwischen zwei Orten in 31 europäischen Ländern eine Route mit geringerem Risiko und eine schnelle Route und schlägt 300 Städte im Pedalability Index nach. Ein Konto brauchst du nicht."}},{"@type":"Question","name":"Wie füge ich ihn hinzu?","acceptedAnswer":{"@type":"Answer","text":"Der Connector steht nicht im Connector-Verzeichnis von Claude, Claude schlägt ihn also nicht von selbst vor. Du fügst ihn einmal hinzu: Öffne in Claude die Connector-Seite (claude.ai/customize/connectors). Wähle + Add, dann Add custom connector. Füge https://defensivepedal.tech/mcp ein und bestätige. Anmelden musst du dich nirgends. Ob du ihn hinzufügen kannst, hängt von deinem Claude-Tarif ab: Laut Anthropics Hilfe-Center (auf Englisch) haben alle Tarife benutzerdefinierte Connectoren, auch Free, dort allerdings nur einen. In Team- und Enterprise-Tarifen fügt ihn zuerst ein Inhaber hinzu."}},{"@type":"Question","name":"Was kann ich fragen?","acceptedAnswer":{"@type":"Answer","text":"Drei Anfragen zum Einfügen: „Plane mit Defensive Pedal eine Fahrradroute mit geringerem Risiko vom Berliner Hauptbahnhof zum Alexanderplatz.“ „Plane mit Defensive Pedal eine Fahrradroute vom Marienplatz in München zum Englischen Garten, ohne Steigungen.“ „Wie schneidet Köln laut Defensive Pedal im Pedalability Index ab, und wie im Vergleich zu Düsseldorf?“ Orte gehen als Namen, Adressen, Postleitzahlen oder Wahrzeichen, in örtlicher Schreibweise oder Schrift. Unbefestigte Wege kannst du ebenfalls ausschließen."}},{"@type":"Question","name":"Was bekomme ich zurück?","acceptedAnswer":{"@type":"Answer","text":"Für eine Strecke: die Route mit geringerem Risiko und zum Vergleich eine schnelle Fahrradroute, jeweils mit Länge, Zeit und Metern auf Straßen mit hohem Risiko, dazu ein kurzer Satz zum Unterschied. Claude zeigt eine Karte im Chat und einen Link, der die Route auf routes.defensivepedal.com und in der App öffnet. Für eine Stadt: ihre veröffentlichten Werte aus dem Pedalability Index 2026 (auf Englisch), der 300 europäische Städte vergleicht (ein höherer Wert bedeutet ein geringeres bewertetes Risiko), oder einen Vergleich zweier Städte."}},{"@type":"Question","name":"Was kann der Connector nicht?","acceptedAnswer":{"@type":"Answer","text":"Strecken über 100 km Luftlinie planen oder außerhalb der 31 abgedeckten Länder. Straßennamen nennen. Die Route siehst du auf der Karte. Realistische Zeiten angeben: Beide sind die Strecke bei 15 km/h, Steigungen und Stopps nicht berücksichtigt. Über Fähren oder durch für Räder gesperrte Tunnel führen. Jeden Tippfehler erkennen: Ein falsch geschriebener Name kann einen anderen Ort treffen, prüfe also Start und Ziel in der Antwort. Immer antworten: Alle teilen sich ein tägliches Limit für Routen, er kann also zeitweise nicht verfügbar sein. Auf manchen kurzen Strecken ist die Route mit geringerem Risiko nicht besser als die schnelle, und die Antwort sagt das. Den Wortlaut schreibt Claude selbst, er kann also anders klingen als in der App."}},{"@type":"Question","name":"Was passiert mit den Orten, die ich eingebe?","acceptedAnswer":{"@type":"Answer","text":"Claude schickt die Ortsnamen an den Connector. Die geplante Route wird 30 Tage gespeichert, damit ihr Link funktioniert, und die geteilte Seite blendet den ersten und letzten Abschnitt der Linie aus. Eine sehr kurze Strecke bekommt keinen Link, weil sich ihre Enden nicht ausblenden ließen."}},{"@type":"Question","name":"Wann ist die App das bessere Werkzeug?","acceptedAnswer":{"@type":"Answer","text":"Beim Fahren. Der Connector plant eine Route, führt dich aber nicht. Die App navigiert Abbiegung für Abbiegung, zeigt während der Fahrt Gefahrenhinweise und kann die Route unterwegs ändern. Dort legst du auch fest, wie weit du für eine ruhigere Straße ausweichst."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/de/apps/claude-fahrradroute/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Startseite","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Apps","item":"https://defensivepedal.tech/de/apps/"},{"@type":"ListItem","position":3,"name":"Kann Claude mit Defensive Pedal eine Fahrradroute planen?","item":"https://defensivepedal.tech/de/apps/claude-fahrradroute/"}]}]}
```
