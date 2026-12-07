---
title: "Wie die über 100 Risikofaktoren von Defensive Pedal im Vergleich zu den Fahrradrouten von Google Maps abschneiden"
description: "Defensive Pedal, unsere App, bewertet jede Straße anhand von über 100 Faktoren nach ihrem Risiko fürs Radfahren. Bei 10.149 Fahrten in rumänischen Städten hatten ihre Routen bei 99 von 100 ein geringeres modelliertes Risiko als die Fahrradrouten von Google Maps, im Schnitt ein 2,1-mal geringeres. Ein Land, modelliertes Risiko, keine Verletzungen."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Wie die über 100 Risikofaktoren von Defensive Pedal im Vergleich zu den Fahrradrouten von Google Maps abschneiden

Defensive Pedal, unsere App, bewertet jede Straße anhand von über 100 Faktoren nach ihrem Risiko fürs Radfahren. Bei 10.149 Fahrten in rumänischen Städten hatten ihre Routen bei 99 von 100 ein geringeres modelliertes Risiko als die Fahrradrouten von Google Maps, im Schnitt ein 2,1-mal geringeres. Ein Land, modelliertes Risiko, keine Verletzungen.

Aktualisiert am 7. Dezember 2026 · Victor Rotariu · [So wird der Score berechnet](https://defensivepedal.tech/methodology) (auf Englisch)

## Wonach wählt eine Karten-App eine Fahrradroute?

Jede App ist für eine bestimmte Aufgabe gebaut, und die Route folgt dieser Aufgabe. Google Maps ist dafür gebaut, die schnellste Fahrradroute zu finden. Komoot ist dafür gebaut, aus einer Radtour, Wanderung oder einem Lauf ein Erlebnis zu machen, mit Empfehlungen aus der Community und einem Routenplaner. OsmAnd ist für Offline-Karten und Navigation gebaut.

Google hat seine Fahrradrouten mehrmals in eigenen Worten beschrieben. Beim Start als Beta in den USA schrieb Google, sein Algorithmus sei [so gewichtet, dass er Radwege stark bevorzugt](https://maps.googleblog.com/2010/03/its-time-to-bike.html), und Straßen mit Radfahrstreifen würden priorisiert (Google-Maps-Blog, 2010). 2020 sagte Google, es nutze [maschinelles Lernen, Bilder, Behördendaten und Beiträge aus der Community](https://blog.google/products/maps/ride-easy-new-biking-features-google-maps/) und berücksichtige verschiedene Formen von Radfahrstreifen sowie nahe Straßen, die für Radfahrende weniger geeignet sind, etwa Tunnel, Treppen und schlechte Oberflächen (Google, The Keyword, 2020).

Die [aktuellen Hilfeseiten](https://support.google.com/maps/answer/144339?hl=en&co=GENIE.Platform%3DAndroid) von Google erklären, wie man Fahrradrouten abruft und was die Farben der Fahrrad-Ebene bedeuten. Wie Routen heute gewählt werden, sagen sie nicht, und Google hat nicht veröffentlicht, wie es Verkehr gewichtet. Wir können also die Routen vergleichen, die beide Apps ausgeben, nicht aber, wie Googles Router im Inneren arbeitet.

## Was ist eine Risikobewertung?

Eine Zahl für jeden Straßenabschnitt, die sagt, wie riskant er für jemanden auf dem Rad im Vergleich zu anderen Straßen ist. Wir berechnen sie überall gleich, sodass eine Straße in Lyon und eine in Bukarest auf derselben Skala liegen. Die App zeigt sie in drei Stufen: geringeres, übliches und hohes Risiko.

Das Straßennetz stammt aus [OpenStreetMap](https://www.openstreetmap.org/copyright), einer Karte, die ehrenamtliche Mapper erstellen und die die OpenStreetMap Foundation als offene Daten unter der ODbL-Lizenz veröffentlicht. Darauf setzen wir unser eigenes Modell, wie viel Autoverkehr jede Straße trägt, ein Modell, das auf der Karte fehlende Fahrbahnmarkierungen schätzt, Höhendaten und von Radfahrenden gemeldete Gefahren. Wie detailliert eine Bewertung ist, hängt von den lokalen OpenStreetMap-Daten ab, die besser werden, wenn Radfahrende Gefahren melden.

## Welche Faktoren fließen in die Bewertung ein, und warum?

Die über 100 Faktoren gliedern sich in sieben Familien. Zu jeder steht unten, was sie umfasst, in welche Richtung sie eine Bewertung schiebt und welche Forschung von außen sie plausibel macht. Diese Forschung belegt nicht, dass unser Score funktioniert; der Beleg dafür ist unsere eigene Prüfung an Unfalldaten, weiter unten.

### Kraftverkehr

Verkehrsmenge, Tempolimits, „Straßenstress“ (Geschwindigkeit mal Zahl der Fahrstreifen), Zufahrt für Fahrzeuge über 7,5 Tonnen, Zahl der Fahrstreifen und Einbahnstraßen. Mehr Verkehr, höheres Tempo, mehr Fahrstreifen und Lkw-Zufahrt schieben eine Bewertung nach oben. Geschwindigkeit und Menge wiegen am meisten.

Die Geschwindigkeit zählt, weil sie bestimmt, wie hart ein Aufprall ist. Das [Faktenblatt der Weltgesundheitsorganisation zu Verkehrsverletzungen](https://www.who.int/news-room/fact-sheets/detail/road-traffic-injuries) (2026) sagt, dass jeder Anstieg der Durchschnittsgeschwindigkeit um 1 % das Risiko tödlicher Unfälle um 4 % und schwerer Unfälle um 3 % erhöht. Das ist eine weltweite Zusammenfassung für alle Verkehrsteilnehmenden.

Straßen nach Tempo, Fahrstreifen und Trennung einzustufen, ist eine etablierte Idee. Die [Methode „Level of Traffic Stress“](https://transweb.sjsu.edu/sites/default/files/1005-low-stress-bicycling-network-connectivity.pdf), 2012 von Mekuria, Furth und Nixon am Mineta Transportation Institute veröffentlicht, teilt Straßen nach Fahrstreifen, Verkehrstempo und Trennung des Radraums in vier Stufen ein. Sie ist eine Klassifizierungsmethode, entwickelt an einer US-Stadt, und misst kein Unfallrisiko.

Die Lkw-Zufahrt steht wegen der Zahlen im Modell. In der EU machen Kollisionen mit schweren Lkw 9 % der getöteten Radfahrenden aus, so der [PIN Flash 50 des European Transport Safety Council](https://etsc.eu/wp-content/uploads/PINFLASH_50_FINAL.pdf) (2026, Polizeidaten, Durchschnitt 2022 bis 2024). In London meldete [Transport for London](https://tfl.gov.uk/info-for/media/press-releases/2021/january/london-freight-should-apply-for-a-direct-vision-standard-safety-permit-as-enforcement-begins) 2021, dass Lkw von 2018 bis 2020 an 41 % der Kollisionen beteiligt waren, bei denen Radfahrende starben, obwohl sie gut 3 % des Verkehrs ausmachten.

### Straßentyp

Von großen Hauptverkehrsstraßen bis zu Wohnstraßen. Eine höhere Straßenklasse schiebt eine Bewertung nach oben.

### Radinfrastruktur

Baulich getrennte Radwege, markierte Radfahrstreifen, Radnetze, Benutzungspflicht für einen begleitenden Radweg, für Autos gesperrte Straßen und Grünflächen, in denen Radfahren erlaubt ist. Sie schieben eine Bewertung nach unten, unterschiedlich stark.

So, wie unser Modell sie bewertet, bekommt ein durch Bordstein oder Barriere von Autos getrennter Radweg die meiste Anrechnung. Ein markierter Radfahrstreifen hilft auf einer Straße mit 30 bis 40 km/h, zählt neben schnellem Verkehr aber wenig. Ein gestrichelter Schutzstreifen, den Autos mitbenutzen dürfen, wird wie normale Fahrbahn bewertet. Wo ein getrennter Radweg neben einer Hauptstraße verläuft, wird er für sich bewertet und hat meist ein geringes Risiko, auch wenn die Fahrbahn daneben ein hohes hat.

Zwei Beobachtungsstudien aus kanadischen Städten weisen in dieselbe Richtung wie diese höchste Anrechnung. In Toronto und Vancouver fanden [Teschke und Kollegen](https://pmc.ncbi.nlm.nih.gov/articles/PMC3519333) (American Journal of Public Health, 2012), dass baulich getrennte Radwege von 14 Streckentypen das geringste Verletzungsrisiko hatten, etwa ein Neuntel dessen auf stark befahrenen Straßen mit parkenden Autos und ohne Radinfrastruktur. In Montreal fanden [Lusk und Kollegen](https://doi.org/10.1136/ip.2010.028696) (Injury Prevention, 2011) auf sechs getrennten Radwegen ein geringeres Verletzungsrisiko als auf vergleichbaren Straßen, ein relatives Risiko von 0,72. Beide zeigen Zusammenhänge, keine bewiesenen Ursachen, und sie messen Verschiedenes.

### Geometrie und Oberfläche

Breite, Art und Qualität der Oberfläche, Steigung, Kurvigkeit der Straße und Mängel wie Schlaglöcher. Kurven, steile Anstiege und steile Gefälle, Schlaglöcher und schlechte Oberflächen schieben eine Bewertung nach oben.

### Zugangsregeln

Die Regeln des jeweiligen Landes, wo Fahrräder fahren dürfen. Sie entscheiden, wohin der Router dich überhaupt schicken darf.

### Kreuzungen

Mit oder ohne Ampel, Kreisverkehr oder nicht, wie viele Straßen zusammentreffen, die Winkel zwischen ihnen und die Zahl der Fahrstreifen. Die Art der Kreuzung verändert die Bewertung. An Kreuzungen passiert viel: In der EU ereigneten sich 2023 33 % der Todesfälle von Radfahrenden an Kreuzungen, doppelt so viel wie bei anderen Verkehrstoten, laut dem [Faktenblatt der Europäischen Kommission zu Radfahrenden von 2025](https://road-safety.transport.ec.europa.eu/document/download/b1bce0bf-0761-4083-ac84-206b7ee82362_en?filename=ff_cyclists_20251216.pdf) (Daten 2023). Deshalb stehen Kreuzungen im Modell. Was unsere Prüfung dort gefunden hat, steht weiter unten im Abschnitt darüber, was die Prüfung an Unfalldaten bestätigt hat.

### Besondere Merkmale

Tunnel, Brücken, Bahn- und Straßenbahngleise und die Art des Parkens entlang der Straße. Tunnel und Brücken schieben eine Bewertung nach oben, ebenso Bahn- und Straßenbahngleise. In derselben kanadischen Studie gingen Straßenbahn- oder Bahngleise mit einem höheren Verletzungsrisiko einher als die Referenzstraßen (Odds Ratio 3,0).

## Was hat die Prüfung an Unfalldaten bestätigt, und was nicht?

Als wir den Score an Unfalldaten geprüft haben, ließen sich manche Zusammenhänge bestätigen, andere nicht.

Erstens Kreuzungen. Entlang der Straßen hat die Prüfung den Zusammenhang zwischen Score und schweren Verletzungen bestätigt. An Kreuzungen konnte sie ihn nicht bestätigen, an 1.320 Orten. Das ist eine Grenze dessen, was die Prüfung erkennen konnte, kein Zeichen, dass Kreuzungen keine Rolle spielen: Die Art der Kreuzung steckt in jeder Bewertung. Wir behaupten nicht, dass die App Kreuzungen leichter macht oder um sie herumführt.

Zweitens Steigung und Fahrbahnoberfläche. Im Modell erhöhen starke Steigungen und schlechte Oberflächen eine Bewertung. Die Prüfung an Unfalldaten fand bei keinem von beiden einen messbaren Zusammenhang mit Verletzungen, deshalb stellen wir sie nicht als bestätigt dar. Die kanadische Studie oben fand Gefälle mit mehr Verletzungen verbunden. Unsere eigene Prüfung fand für die Steigung keinen Zusammenhang. Wir berichten beides und entscheiden es hier nicht.

## Wie wird aus einer Bewertung eine Route?

Der Router summiert die Bewertungen entlang jedes möglichen Wegs zwischen Start und Ziel und wählt den mit der niedrigsten Summe.

Du legst fest, wie vorsichtig die Route ist: wie weit du für eine ruhigere Straße ausweichst, von der Route mit dem geringsten Risiko bis zu einem Ausgleich mit dem Tempo. Das kannst du jederzeit ändern. Du sagst der App außerdem einmal, ob du ein E-Bike fährst, Steigungen meiden willst oder die direkte Route willst, und jede Route folgt diesen Einstellungen. Wer die direkte Route wählt, senkt das Gewicht, das die Route dem Risiko gibt.

Die App erklärt, warum eine Route ein geringeres Risiko hat. Radfahrende können eine Gefahr, etwa ein Schlagloch, mit einem Tippen melden, und andere sehen sie. Die App zeigt während der Fahrt Gefahrenhinweise und kann die Route unterwegs ändern.

## Was der Vergleich zeigt, und was nicht

Er zeigt eines. Wir haben 10.149 Fahrten zwischen zufälligen Punkten in rumänischen Städten in beiden Apps geplant. Unsere Routen hatten bei 99 von 100 ein geringeres modelliertes Risiko als die Fahrradrouten von Google Maps, im Schnitt ein 2,1-mal geringeres.

Mehr zeigt er nicht. Wir haben keine andere App getestet, deshalb vergleicht dieser Artikel nur mit Google Maps; ein eigener Artikel befasst sich mit anderen Karten-Apps. Die Fahrten lagen nur in rumänischen Städten. Sie verbanden zufällige Punkte, also ist sie niemand gefahren. Das Risiko beider Seiten wurde mit unserem eigenen Score gemessen, der Test zählt also keine Verletzungen. Er misst Googles Routen außerdem an einem Maßstab, für den Googles Router nicht gebaut ist: Google Maps ist dafür gebaut, die schnellste Route zu finden, und wir haben das Risiko gemessen. Fair gelesen heißt das: Wer ein geringes Risiko verlangt, bekommt nach unserem Maß ein geringeres.

Unsere Seite [Ist Google Maps gut für Fahrradrouten?](https://defensivepedal.tech/de/apps/google-maps-fuers-fahrrad/) betrachtet diesen Vergleich aus Sicht der Radfahrenden.

## Wie wurde der Score an echten Unfällen geprüft, und wo nicht?

Getrennt vom Routing-Test haben wir den Score mit amtlichen Unfalldaten aus fünf europäischen Ländern abgeglichen: Deutschland, Schweiz, Belgien, Frankreich und Spanien. Auf den Straßen, die unser Score am schlechtesten bewertet, wurden Radfahrende pro Fahrt etwa doppelt so häufig schwer verletzt wie auf den Straßen, die er am besten bewertet.

Der Score sagt voraus, wie schwer ein Unfall ausgeht, nicht ob er passiert. Es handelt sich um Zusammenhänge, nicht um Ursachen. Die Daten stammen überwiegend aus Deutschland, und die Verkehrsschätzungen des Modells stimmen nicht immer mit amtlichen Zählungen überein. Die Analyse ist [mit ihrer Methode veröffentlicht](https://defensivepedal.tech/methodology) (auf Englisch).

Anderswo wurde der Score nicht an Unfalldaten geprüft, auch nicht in Rumänien, wo der Routing-Test lief, und nicht im Vereinigten Königreich.

## Was kostet eine Route mit geringerem Risiko an Strecke?

Ein wenig. Unsere Routen sind im Schnitt etwa 5 % länger als die kürzeste: rund 250 Meter auf einer Strecke von 5 km, bei 15 km/h etwa eine Minute. Das ist ein Durchschnitt, deine eigene Strecke kann abweichen.

## Wie kannst du das selbst prüfen?

Öffne die öffentliche Risikokarte deiner Stadt, wenn sie eine der 13 ist: Amsterdam, Barcelona, Berlin, Brașov, Bukarest, Budapest, Kopenhagen, London, Lyon, Mailand, München, Paris oder Wien. Sie sind kostenlos im Browser unter [map.defensivepedal.com](https://map.defensivepedal.com/), zum Beispiel /paris/ oder /london/. Klick auf eine Straße, die du kennst, und sieh nach, ob die Bewertung zu deiner Erfahrung passt. Wenn nicht, sag es uns.

Plane dann eine Strecke, die du oft fährst, in zwei Apps und sieh dir an, wo sich die Routen trennen. Unsere Seite [Wo finde ich heute eine Routing-App fürs Fahrrad?](https://defensivepedal.tech/de/apps/wo-finde-ich-fahrrad-routing-app/) zeigt die Möglichkeiten.

## Was diese Seite nicht sagt

- Wir entwickeln Defensive Pedal. Lies die Seite also als Sicht des Herstellers.

- Der Routing-Test lief nur in rumänischen Städten und nur gegen die Fahrradrouten von Google Maps. Für andere Länder oder andere Apps haben wir keine Ergebnisse.

- Der Test vergleicht ein modelliertes Risiko. Er zählt nicht, was Menschen auf diesen Routen passiert ist.

- Unser Risiko-Score sagt voraus, wie schwer ein Unfall ausgeht, nicht ob er passiert. Unsere Prüfung an Unfalldaten hat seinen Zusammenhang mit schweren Verletzungen entlang der Straßen bestätigt und konnte ihn an Kreuzungen nicht bestätigen.

- Es handelt sich um Zusammenhänge, nicht um Ursachen. Bisher zeigt nichts, dass eine andere Route für eine einzelne Person etwas am Ausgang ändert.

- Forschung von außen macht jede Faktorfamilie plausibel. Sie zeigt nicht, dass unser Score funktioniert.

- Helm, Licht und Verkehrsregeln lassen wir weg: Die Regeln unterscheiden sich von Land zu Land, und wir haben dazu keine eigenen Daten.

## Häufige Fragen

**Liefert Defensive Pedal Routen mit geringerem Risiko als jede Karten-App?** Das wissen wir nicht. Getestet haben wir nur gegen die Fahrradrouten von Google Maps, in rumänischen Städten, beim modellierten Risiko.

**Ignoriert Google Maps Radwege?** Google sagt, nein. 2020 schrieb Google, seine Routen berücksichtigten Radfahrstreifen und weniger radfreundliche Straßen wie Tunnel, Treppen und schlechte Oberflächen. Wie es Verkehr gewichtet, hat Google nicht veröffentlicht.

**Sehe ich die Gewichte der Faktoren oder den Score einer Straße?** Nein. Die App zeigt drei Stufen, geringeres, übliches und hohes Risiko, und erklärt, warum eine Route ein geringeres Risiko hat. Die [Methodik-Seite](https://defensivepedal.tech/methodology) (auf Englisch) nennt die Faktorfamilien.

**Heißt „geringeres Risiko“ kein Risiko?** Nein, und das kann niemand versprechen. In unserer Prüfung an Unfalldaten waren schwere Verletzungen pro Fahrt auf den am besten bewerteten Straßen etwa halb so häufig wie auf den am schlechtesten bewerteten. Das ist ein Unterschied im Grad.

**Ändert sich die Bewertung im Berufsverkehr?** Nein. Das Verkehrsmodell berücksichtigt die Tageszeit nicht, eine Straße hat also zu jeder Stunde dieselbe Bewertung.

Defensive Pedal plant Fahrradrouten, die Straßen mit hohem Risiko umgehen. Kostenlos für [iPhone und Android](https://smartlinkg.vercel.app/get).

## Verwandte Fragen

- [Ist Google Maps gut für Fahrradrouten?](https://defensivepedal.tech/de/apps/google-maps-fuers-fahrrad/)

- [Wo finde ich heute eine Routing-App fürs Fahrrad?](https://defensivepedal.tech/de/apps/wo-finde-ich-fahrrad-routing-app/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Quellen

- Routing-Test von Defensive Pedal: 10.149 Fahrten zwischen zufälligen Punkten in rumänischen Städten (defensivepedal.tech)

- Rotariu V. (2026), Severity Without Frequency: A Multi-Country Validation of a Cycling Routing Risk Score, Zenodo, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502)

- How Defensive Pedal scores street risk, defensivepedal.tech/methodology (auf Englisch)

- App-Beschreibung und Methodik von Defensive Pedal, defensivepedal.tech (abgerufen am 7. Dezember 2026)

- Öffentliche Risikokarten von Defensive Pedal, map.defensivepedal.com

- „It's time to bike“, Google-Maps-Blog, März 2010, httpits-time-to-bike.html

- „Ride easy with new biking features in Google Maps“, Google, The Keyword, 20. Juli 2020, http

- „Get directions & show routes in Google Maps“ und „Use layers to find places, traffic, terrain, biking & transit“, Google-Maps-Hilfe, abgerufen am 7. Dezember 2026, http144339

- Faktenblatt „Road traffic injuries“, Weltgesundheitsorganisation, 2026, httproad-traffic-injuries

- Mekuria M.C., Furth P.G., Nixon H., Low-Stress Bicycling and Network Connectivity, Mineta Transportation Institute, 2012, http1005-low-stress-bicycling-network-connectivity.pdf

- Improving the safety of cycling in Europe, PIN Flash Report 50, European Transport Safety Council, April 2026, httpPINFLASH_50_FINAL.pdf

- „London freight should apply for a Direct Vision Standard safety permit as enforcement begins“, Transport for London, 19. Januar 2021, httplondon-freight-should-apply-for-a-direct-vision-standard-safety-permit-as-enforcement-begins

- Teschke K. et al., „Route infrastructure and the risk of injuries to bicyclists: a case-crossover study“, American Journal of Public Health 102(12), 2012, DOI [10.2105/AJPH.2012.300762](https://doi.org/10.2105/AJPH.2012.300762)

- Lusk A.C. et al., „Risk of injury for bicycling on cycle tracks versus in the street“, Injury Prevention 17(2), 2011, DOI [10.1136/ip.2010.028696](https://doi.org/10.1136/ip.2010.028696)

- Facts and Figures: Cyclists, Europäische Beobachtungsstelle für Straßenverkehrssicherheit, Europäische Kommission, 2025 (Daten 2023), httpb1bce0bf-0761-4083-ac84-206b7ee82362_en?filename=ff_cyclists_20251216.pdf

- „About“ und „Copyright and License“, openstreetmap.org, OpenStreetMap Foundation, abgerufen am 7. Dezember 2026, httpcopyright

- Die Website der jeweiligen App: komoot.com, osmand.net (abgerufen am 6. Dezember 2026)

© 2026 Antifragil SRL · [Startseite](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Ratgeber](https://defensivepedal.tech/de/guides/) · [Apps](https://defensivepedal.tech/de/apps/) · [Methodik](https://defensivepedal.tech/methodology) · [Über uns](https://defensivepedal.tech/about) · [Datenschutz](https://defensivepedal.tech/privacy) · [Nutzungsbedingungen](https://defensivepedal.tech/terms) · [Neuigkeiten (RSS)](https://defensivepedal.tech/feed.xml) · [English](https://defensivepedal.tech/apps/defensive-pedal-risk-factors-vs-google-maps/) · [Español](https://defensivepedal.tech/es/apps/defensive-pedal-factores-de-riesgo-vs-google-maps/) · [Français](https://defensivepedal.tech/fr/apps/defensive-pedal-facteurs-de-risque-vs-google-maps/) · [Română](https://defensivepedal.tech/ro/apps/defensive-pedal-factori-de-risc-vs-google-maps/)

Source: https://defensivepedal.tech/de/apps/defensive-pedal-risikofaktoren-vs-google-maps/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/de/apps/defensive-pedal-risikofaktoren-vs-google-maps/#article","headline":"Wie die über 100 Risikofaktoren von Defensive Pedal im Vergleich zu den Fahrradrouten von Google Maps abschneiden","description":"Defensive Pedal, unsere App, bewertet jede Straße anhand von über 100 Faktoren nach ihrem Risiko fürs Radfahren. Bei 10.149 Fahrten in rumänischen Städten hatten ihre Routen bei 99 von 100 ein geringeres modelliertes Risiko als die Fahrradrouten von Google Maps, im Schnitt ein 2,1-mal geringeres. Ein Land, modelliertes Risiko, keine Verletzungen.","inLanguage":"de","mainEntityOfPage":"https://defensivepedal.tech/de/apps/defensive-pedal-risikofaktoren-vs-google-maps/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-07","dateModified":"2026-12-07"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/de/apps/defensive-pedal-risikofaktoren-vs-google-maps/#faq","mainEntity":[{"@type":"Question","name":"Wie die über 100 Risikofaktoren von Defensive Pedal im Vergleich zu den Fahrradrouten von Google Maps abschneiden","acceptedAnswer":{"@type":"Answer","text":"Defensive Pedal, unsere App, bewertet jede Straße anhand von über 100 Faktoren nach ihrem Risiko fürs Radfahren. Bei 10.149 Fahrten in rumänischen Städten hatten ihre Routen bei 99 von 100 ein geringeres modelliertes Risiko als die Fahrradrouten von Google Maps, im Schnitt ein 2,1-mal geringeres. Ein Land, modelliertes Risiko, keine Verletzungen."}},{"@type":"Question","name":"Wonach wählt eine Karten-App eine Fahrradroute?","acceptedAnswer":{"@type":"Answer","text":"Jede App ist für eine bestimmte Aufgabe gebaut, und die Route folgt dieser Aufgabe. Google Maps ist dafür gebaut, die schnellste Fahrradroute zu finden. Komoot ist dafür gebaut, aus einer Radtour, Wanderung oder einem Lauf ein Erlebnis zu machen, mit Empfehlungen aus der Community und einem Routenplaner. OsmAnd ist für Offline-Karten und Navigation gebaut. Google hat seine Fahrradrouten mehrmals in eigenen Worten beschrieben. Beim Start als Beta in den USA schrieb Google, sein Algorithmus sei so gewichtet, dass er Radwege stark bevorzugt, und Straßen mit Radfahrstreifen würden priorisiert (Google-Maps-Blog, 2010). 2020 sagte Google, es nutze maschinelles Lernen, Bilder, Behördendaten und Beiträge aus der Community und berücksichtige verschiedene Formen von Radfahrstreifen sowie nahe Straßen, die für Radfahrende weniger geeignet sind, etwa Tunnel, Treppen und schlechte Oberflächen (Google, The Keyword, 2020). Die aktuellen Hilfeseiten von Google erklären, wie man Fahrradrouten abruft und was die Farben der Fahrrad-Ebene bedeuten. Wie Routen heute gewählt werden, sagen sie nicht, und Google hat nicht veröffentlicht, wie es Verkehr gewichtet. Wir können also die Routen vergleichen, die beide Apps ausgeben, nicht aber, wie Googles Router im Inneren arbeitet."}},{"@type":"Question","name":"Was ist eine Risikobewertung?","acceptedAnswer":{"@type":"Answer","text":"Eine Zahl für jeden Straßenabschnitt, die sagt, wie riskant er für jemanden auf dem Rad im Vergleich zu anderen Straßen ist. Wir berechnen sie überall gleich, sodass eine Straße in Lyon und eine in Bukarest auf derselben Skala liegen. Die App zeigt sie in drei Stufen: geringeres, übliches und hohes Risiko. Das Straßennetz stammt aus OpenStreetMap, einer Karte, die ehrenamtliche Mapper erstellen und die die OpenStreetMap Foundation als offene Daten unter der ODbL-Lizenz veröffentlicht. Darauf setzen wir unser eigenes Modell, wie viel Autoverkehr jede Straße trägt, ein Modell, das auf der Karte fehlende Fahrbahnmarkierungen schätzt, Höhendaten und von Radfahrenden gemeldete Gefahren. Wie detailliert eine Bewertung ist, hängt von den lokalen OpenStreetMap-Daten ab, die besser werden, wenn Radfahrende Gefahren melden."}},{"@type":"Question","name":"Welche Faktoren fließen in die Bewertung ein, und warum?","acceptedAnswer":{"@type":"Answer","text":"Die über 100 Faktoren gliedern sich in sieben Familien. Zu jeder steht unten, was sie umfasst, in welche Richtung sie eine Bewertung schiebt und welche Forschung von außen sie plausibel macht. Diese Forschung belegt nicht, dass unser Score funktioniert; der Beleg dafür ist unsere eigene Prüfung an Unfalldaten, weiter unten."}},{"@type":"Question","name":"Was hat die Prüfung an Unfalldaten bestätigt, und was nicht?","acceptedAnswer":{"@type":"Answer","text":"Als wir den Score an Unfalldaten geprüft haben, ließen sich manche Zusammenhänge bestätigen, andere nicht. Erstens Kreuzungen. Entlang der Straßen hat die Prüfung den Zusammenhang zwischen Score und schweren Verletzungen bestätigt. An Kreuzungen konnte sie ihn nicht bestätigen, an 1.320 Orten. Das ist eine Grenze dessen, was die Prüfung erkennen konnte, kein Zeichen, dass Kreuzungen keine Rolle spielen: Die Art der Kreuzung steckt in jeder Bewertung. Wir behaupten nicht, dass die App Kreuzungen leichter macht oder um sie herumführt. Zweitens Steigung und Fahrbahnoberfläche. Im Modell erhöhen starke Steigungen und schlechte Oberflächen eine Bewertung. Die Prüfung an Unfalldaten fand bei keinem von beiden einen messbaren Zusammenhang mit Verletzungen, deshalb stellen wir sie nicht als bestätigt dar. Die kanadische Studie oben fand Gefälle mit mehr Verletzungen verbunden. Unsere eigene Prüfung fand für die Steigung keinen Zusammenhang. Wir berichten beides und entscheiden es hier nicht."}},{"@type":"Question","name":"Wie wird aus einer Bewertung eine Route?","acceptedAnswer":{"@type":"Answer","text":"Der Router summiert die Bewertungen entlang jedes möglichen Wegs zwischen Start und Ziel und wählt den mit der niedrigsten Summe. Du legst fest, wie vorsichtig die Route ist: wie weit du für eine ruhigere Straße ausweichst, von der Route mit dem geringsten Risiko bis zu einem Ausgleich mit dem Tempo. Das kannst du jederzeit ändern. Du sagst der App außerdem einmal, ob du ein E-Bike fährst, Steigungen meiden willst oder die direkte Route willst, und jede Route folgt diesen Einstellungen. Wer die direkte Route wählt, senkt das Gewicht, das die Route dem Risiko gibt. Die App erklärt, warum eine Route ein geringeres Risiko hat. Radfahrende können eine Gefahr, etwa ein Schlagloch, mit einem Tippen melden, und andere sehen sie. Die App zeigt während der Fahrt Gefahrenhinweise und kann die Route unterwegs ändern."}},{"@type":"Question","name":"Wie wurde der Score an echten Unfällen geprüft, und wo nicht?","acceptedAnswer":{"@type":"Answer","text":"Getrennt vom Routing-Test haben wir den Score mit amtlichen Unfalldaten aus fünf europäischen Ländern abgeglichen: Deutschland, Schweiz, Belgien, Frankreich und Spanien. Auf den Straßen, die unser Score am schlechtesten bewertet, wurden Radfahrende pro Fahrt etwa doppelt so häufig schwer verletzt wie auf den Straßen, die er am besten bewertet. Der Score sagt voraus, wie schwer ein Unfall ausgeht, nicht ob er passiert. Es handelt sich um Zusammenhänge, nicht um Ursachen. Die Daten stammen überwiegend aus Deutschland, und die Verkehrsschätzungen des Modells stimmen nicht immer mit amtlichen Zählungen überein. Die Analyse ist mit ihrer Methode veröffentlicht (auf Englisch). Anderswo wurde der Score nicht an Unfalldaten geprüft, auch nicht in Rumänien, wo der Routing-Test lief, und nicht im Vereinigten Königreich."}},{"@type":"Question","name":"Was kostet eine Route mit geringerem Risiko an Strecke?","acceptedAnswer":{"@type":"Answer","text":"Ein wenig. Unsere Routen sind im Schnitt etwa 5 % länger als die kürzeste: rund 250 Meter auf einer Strecke von 5 km, bei 15 km/h etwa eine Minute. Das ist ein Durchschnitt, deine eigene Strecke kann abweichen."}},{"@type":"Question","name":"Wie kannst du das selbst prüfen?","acceptedAnswer":{"@type":"Answer","text":"Öffne die öffentliche Risikokarte deiner Stadt, wenn sie eine der 13 ist: Amsterdam, Barcelona, Berlin, Brașov, Bukarest, Budapest, Kopenhagen, London, Lyon, Mailand, München, Paris oder Wien. Sie sind kostenlos im Browser unter map.defensivepedal.com, zum Beispiel /paris/ oder /london/. Klick auf eine Straße, die du kennst, und sieh nach, ob die Bewertung zu deiner Erfahrung passt. Wenn nicht, sag es uns. Plane dann eine Strecke, die du oft fährst, in zwei Apps und sieh dir an, wo sich die Routen trennen. Unsere Seite Wo finde ich heute eine Routing-App fürs Fahrrad? zeigt die Möglichkeiten."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/de/apps/defensive-pedal-risikofaktoren-vs-google-maps/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Startseite","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Apps","item":"https://defensivepedal.tech/de/apps/"},{"@type":"ListItem","position":3,"name":"Wie die über 100 Risikofaktoren von Defensive Pedal im Vergleich zu den Fahrradrouten von Google Maps abschneiden","item":"https://defensivepedal.tech/de/apps/defensive-pedal-risikofaktoren-vs-google-maps/"}]}]}
```
