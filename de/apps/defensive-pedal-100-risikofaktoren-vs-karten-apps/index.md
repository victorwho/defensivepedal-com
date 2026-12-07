---
title: "Wie die über 100 Risikofaktoren von Defensive Pedal herkömmliche Karten-Apps übertreffen"
description: "Defensive Pedal, unsere App, bewertet jede Straße anhand von über 100 Risikofaktoren. Wir haben gelesen, was 16 Fahrrad-Apps und Routing-Engines über ihre Routenwahl veröffentlichen. „Übertreffen“ stimmt in drei Punkten: eine veröffentlichte Bewertung pro Straße, eine veröffentlichte Prüfung an Unfalldaten und, in einem Test, ein geringeres modelliertes Risiko als Google Maps, die einzige getestete App."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Wie die über 100 Risikofaktoren von Defensive Pedal herkömmliche Karten-Apps übertreffen

Defensive Pedal, unsere App, bewertet jede Straße anhand von über 100 Risikofaktoren. Wir haben gelesen, was 16 Fahrrad-Apps und Routing-Engines über ihre Routenwahl veröffentlichen. „Übertreffen“ stimmt in drei Punkten: eine veröffentlichte Bewertung pro Straße, eine veröffentlichte Prüfung an Unfalldaten und, in einem Test, ein geringeres modelliertes Risiko als Google Maps, die einzige getestete App.

Aktualisiert am 7. Dezember 2026 · Victor Rotariu · [So wird der Score berechnet](https://defensivepedal.tech/methodology) (auf Englisch)

## In welchem Sinn stimmt „übertreffen“?

Der Titel behauptet mehr, als unsere Belege tragen. Am 7. Dezember 2026 haben wir gelesen, was 16 Fahrrad-Apps und Routing-Engines darüber sagen, wie sie eine Route wählen, und zwar auf ihren eigenen Seiten: Hilfeseiten, Produktseiten, Dokumentation, Blogs und Quellcode.

Erstens: was bewertet wird. Wir bewerten jede Straße anhand von über 100 Faktoren und zeigen das Ergebnis: drei Stufen in der App, die erklärt, warum eine Route ein geringeres Risiko hat, und öffentliche Karten für 13 Städte. In den offiziellen Unterlagen dieser 16 haben wir keine gefunden, die eine Risikobewertung pro Straße veröffentlicht. Mehrere bieten stattdessen eine Routenvorliebe an.

Zweitens: was geprüft wurde. Wir haben unseren Score an amtlichen Unfalldaten aus fünf europäischen Ländern geprüft und das Ergebnis veröffentlicht, auch das, was sich nicht bestätigen ließ (DOI 10.5281/zenodo.23051502). Auf den offiziellen Seiten, die wir gelesen haben, fanden wir keine andere App, die eine solche Prüfung an Unfall- oder Verletzungsdaten veröffentlicht.

Drittens: ein einziger direkter Test, nur gegen Google Maps. Bei 10.149 Fahrten in rumänischen Städten hatten unsere Routen bei 99 von 100 ein geringeres modelliertes Risiko, im Schnitt ein 2,1-mal geringeres.

Darüber hinaus stimmt das Wort nicht. Wir haben Routen mit keiner anderen App verglichen, und „keine gefunden“ beweist nicht, dass es keine gibt. Das modellierte Risiko ist unser eigener Maßstab. Die anderen Apps sind für Aufgaben gebaut, die unsere nicht erfüllt, und dafür sind sie die bessere Wahl. Unser Score wurde außerhalb von fünf Ländern nicht an Unfalldaten geprüft, und an Kreuzungen konnte die Prüfung ihn nicht bestätigen.

## Wie wählen Fahrrad-Apps nach eigener Aussage eine Route?

Jede Beschreibung stammt aus dem eigenen Material der App, verlinkt; Zitate bleiben in der Originalsprache. „Nicht angegeben“ heißt, dass die Seite dazu schweigt, nicht, dass der App etwas fehlt.

### Die schnellste Route, mit Blick auf Radinfrastruktur

Google Maps ist dafür gebaut, die schnellste Fahrradroute zu finden. 2020 [schrieb Google](https://blog.google/products/maps/ride-easy-new-biking-features-google-maps/), es berücksichtige „various forms of bike lanes and nearby streets“, die für Radfahrende weniger geeignet sind, etwa Tunnel, Treppen und schlechte Oberflächen. Unser [Artikel zu Google Maps](https://defensivepedal.tech/de/apps/defensive-pedal-risikofaktoren-vs-google-maps/) behandelt das und unsere Faktorfamilien ausführlich. Apples [iPhone-Handbuch](https://support.apple.com/guide/iphone/get-cycling-directions-iph431ac5856/ios) sagt, dass Fahrradrouten Radwege, Radfahrstreifen und fahrradfreundliche Straßen nutzen, und hat einen Abschnitt „Avoid hills or busy roads“. Wie „busy“ gemessen wird, sagt es nicht.

### Planer für Ausflüge und Touren

Ein [Blogbeitrag von komoot aus dem Jahr 2023](https://www.komoot.com/adventure-hub/7whv02BZHhPnx4CDjWfkN/why-am-i-hiking-on-a-road-and-other-routing-mysteries-solved) sagt, der Planer bewerte jeden Meter nach Kriterien wie Oberfläche und Schwierigkeit des Wegs, gewichtet nach der gewählten Sportart. Der Routenplaner von Strava kann [„follow the most popular or direct route“](https://support.strava.com/en-us/articles/15401971-how-do-i-create-and-manage-routes-on-the-strava-website). Ride with GPS sagt, sein Modus Cycling werde [„prioritize based on safety for cycling“](https://support.ridewithgps.com/hc/en-us/articles/4415462488475-Route-Planning-101) und führe zu [Radfahrstreifen, gemeinsamen Wegen und Straßen mit weniger Verkehr](https://ridewithgps.com/route-planner); wie beides gemessen wird, sagt es nicht. Die Option Balanced von Bikemap meidet „roads with a speed limit higher than 50 km/h (31 mph) whenever possible“, und die Premium-Option Smooth Ride ist „designed to prioritize comfort and safety“ ([Bikemap Help Center](https://help.bikemap.net/hc/en-us/articles/5898973357084-Routing-Options)). [Outdooractive](https://www.outdooractive.com/en/knowledgepage/the-routing-engine-calculating-the-best-route/51818552/) bewertet Abschnitte nach Distanz, Wegenetz und Aktivität und bevorzugt Radwege.

### Profile mit Vorlieben

Die [FAQ von Geovelo](https://faq.geovelo.app/fr/article/a-quoi-correspondent-les-differents-types-ditineraires-1jtnabp/) beschreibt die Route Sécurisé als die mit der meisten Radinfrastruktur. Das [Profil Comfortable](https://www.bikecitizens.net/en/faq) von Bike Citizens bevorzugt eigene Radinfrastruktur und kleine Nebenstraßen. Das [Alltagsprofil](https://www.naviki.org/en/faq/web-faq/) von Naviki bevorzugt „minor roads, bicycle lanes, rather short and straight routes“. Der [Planer von Cyclers](https://cyclers.app/plan) kann „Avoid car traffic even at the cost of a detour“. Der Stil [Prefer byways](https://osmand.net/docs/user/navigation/routing/bicycle-based-routing/) von OsmAnd bevorzugt „less busy roads with tags secondary and residential“.

### Open-Source-Routing-Engines

Das [Trekking-Profil von BRouter](https://github.com/abrensch/brouter/blob/master/misc/profiles2/trekking.brf) ist „for slow travel and avoiding car traffic“. [GraphHopper](https://github.com/graphhopper/graphhopper/blob/master/core/src/main/java/com/graphhopper/routing/util/parsers/BikeCommonPriorityParser.java) gibt jedem Weg eine Priorität aus den OpenStreetMap-Tags, bevorzugt Radwege und meidet Straßen mit hoher Höchstgeschwindigkeit. [Valhallas Option use_roads](https://valhalla.github.io/valhalla/api/route/api-reference/) bestraft „roads with certain classifications and higher speeds“. Das [Standard-Fahrradprofil von OSRM](https://github.com/Project-OSRM/osrm-backend/blob/master/profiles/bicycle.lua) gewichtet die Fahrzeit.

| App oder Engine | Was sie nach eigener Aussage optimiert | Option für ruhige oder geschützte Routen, mit eigenem Namen | Veröffentlicht eine Risikobewertung pro Straße | Veröffentlicht eine Prüfung an Unfalldaten |
| --- | --- | --- | --- | --- |
| Google Maps | Schnellste Fahrradroute | Nicht angegeben | Keine gefunden | Keine gefunden |
| Apple Karten | Radwege und Radfahrstreifen | „Avoid hills or busy roads“ | Keine gefunden | Keine gefunden |
| Komoot | Kürzeste, angenehmste Route | Nicht angegeben | Keine gefunden | Keine gefunden |
| Strava | Beliebteste oder direkte Route | Nicht angegeben | Keine gefunden | Keine gefunden |
| Ride with GPS | Radfahrstreifen, weniger Verkehr | Modus Cycling | Keine gefunden | Keine gefunden |
| Bikemap | Benannte Optionen | Balanced; Smooth Ride | Keine gefunden | Keine gefunden |
| Outdooractive | Distanz, Wege, Aktivität | Nicht angegeben | Keine gefunden | Keine gefunden |
| Geovelo | Vier Routentypen | Sécurisé | Keine gefunden | Keine gefunden |
| Bike Citizens | Drei Profile | Comfortable | Keine gefunden | Keine gefunden |
| Naviki | Sechs Profile | Nicht angegeben | Keine gefunden | Keine gefunden |
| Cyclers | Deine eigenen Vorlieben | Autoverkehr: „Avoid“ | Keine gefunden | Keine gefunden |
| OsmAnd | Standardmäßig die schnellste Route | Prefer byways | Keine gefunden | Keine gefunden |
| BRouter | Konfigurierbare Profile | avoid_unsafe, consider_traffic | Keine gefunden | Keine gefunden |
| GraphHopper | Priorität aus Karten-Tags | Nicht angegeben | Keine gefunden | Keine gefunden |
| Valhalla | Leichter Vorzug für Radwege | use_roads | Keine gefunden | Keine gefunden |
| OSRM | Fahrzeit | Nicht angegeben | Keine gefunden | Keine gefunden |
| Defensive Pedal | Geringstes Risiko oder ein Ausgleich | Vorsichtseinstellung | Ja: drei Stufen, Karten für 13 Städte | Ja: fünf Länder |

„Keine gefunden“ heißt nur, dass die offiziellen Seiten, die wir am 7. Dezember 2026 gelesen haben, keine enthielten.

## Was bringt eine Bewertung pro Straße gegenüber einer Routenvorliebe?

Eine Vorliebe sagt dem Router, was er bevorzugen soll, und mehrere der Optionen oben zielen in dieselbe Richtung wie unsere; die 50-km/h-Regel von Bikemap ist genauer formuliert als die meisten. Eine Bewertung bringt zwei Dinge: Jede Straße liegt auf einer Skala, die du ansehen und anzweifeln kannst, und ein Wert pro Straße lässt sich an Unfalldaten prüfen, was wir getan haben.

Die [Methode „Level of Traffic Stress“](https://transweb.sjsu.edu/sites/default/files/1005-low-stress-bicycling-network-connectivity.pdf) (Mekuria, Furth und Nixon, Mineta Transportation Institute, 2012) teilt Straßen nach Fahrstreifen, Verkehrstempo und Trennung in vier Stufen ein; sie ist eine Klassifizierungsmethode, entwickelt an einer US-Stadt, und misst kein Unfallrisiko. In einer [Umfrage von 2011 in der Region Portland, Oregon](https://www.littlerock.gov/media/1419/dill__mcneil_2012_four_types_of_cyclists_examining_a_typology_to_better_understand_bicycling_behavior_and_potential.pdf) (Dill und McNeil, 2013) sagten 56 % der Erwachsenen, sie seien am Radfahren interessiert, fühlten sich auf Hauptstraßen aber nicht wohl. Unsere eigene Zahl, etwa sechs Menschen, die gern Rad fahren würden, auf jeden, der es tut, weist in dieselbe Richtung.

In unserer Bewertung schieben mehr Verkehr, höheres Tempo, mehr Fahrstreifen, Lkw-Zufahrt und eine höhere Straßenklasse die Bewertung einer Straße nach oben, ebenso Kurvigkeit, steile Anstiege und Gefälle, Schlaglöcher und schlechte Oberflächen, Tunnel und Brücken sowie Bahn- und Straßenbahngleise. Getrennte Radwege, markierte Radfahrstreifen, Radnetze, autofreie Straßen und Grünflächen, in denen Radfahren erlaubt ist, schieben sie nach unten, unterschiedlich stark. Die Art der Kreuzung verändert sie. Tempo und Menge des Verkehrs wiegen am meisten: Das [Faktenblatt der Weltgesundheitsorganisation zu Verkehrsverletzungen](https://www.who.int/news-room/fact-sheets/detail/road-traffic-injuries) (2026) sagt, dass jeder Anstieg der Durchschnittsgeschwindigkeit um 1 % das Risiko tödlicher Unfälle um 4 % und schwerer Unfälle um 3 % erhöht (eine weltweite Zahl für alle Verkehrsteilnehmenden).

## Was hat unabhängige Forschung über Routing-Apps herausgefunden?

Wir haben zwei Studien gefunden und nur ihre Zusammenfassungen gelesen. [Loidl und Hochmair](https://doi.org/10.3390/safety4010009) (Safety, 2018) untersuchten 35 Fahrrad-Routing-Anwendungen und fanden, dass den meisten Routing-Optionen zum Schutz Radfahrender fehlten. Sie betrachteten die Optionen, nicht die Ergebnisse, und die Apps haben sich seitdem verändert. [Schirck-Matthews und Kollegen](https://doi.org/10.1080/19427867.2022.2050494) (Transportation Letters, 2022) fanden, dass per GPS erfasste Radfahrende in Miami-Dade, Florida, und in Nordholland durch weniger Ampeln fuhren und mehr Radwege, Gehwege oder Radfahrstreifen nutzten als die von Google Maps und MapQuest vorgeschlagenen Routen. Keine der beiden Studien prüft Routen an Unfalldaten, und wir fanden keine, die das für benannte Verbraucher-Apps tut.

## Was wurde an Unfalldaten geprüft, und was nicht?

Wir haben unseren Score mit amtlichen Unfalldaten aus fünf europäischen Ländern abgeglichen: Deutschland, Schweiz, Belgien, Frankreich und Spanien. Auf den Straßen, die unser Score am schlechtesten bewertet, wurden Radfahrende pro Fahrt etwa doppelt so häufig schwer verletzt wie auf den Straßen, die er am besten bewertet. Die [Methodik-Seite](https://defensivepedal.tech/methodology) (auf Englisch) beschreibt die Methode.

Der Score sagt voraus, wie schwer ein Unfall ausgeht, nicht ob er passiert. Es handelt sich um Zusammenhänge, nicht um Ursachen. Unsere Prüfung an Unfalldaten hat den Zusammenhang zwischen Score und schweren Verletzungen entlang der Straßen bestätigt; an Kreuzungen konnte sie ihn nicht bestätigen (1.320 Orte). In der EU ereigneten sich 2023 33 % der Todesfälle von Radfahrenden an Kreuzungen, laut dem [Faktenblatt der Europäischen Kommission zu Radfahrenden von 2025](https://road-safety.transport.ec.europa.eu/document/download/b1bce0bf-0761-4083-ac84-206b7ee82362_en?filename=ff_cyclists_20251216.pdf) (Daten 2023). Die Art der Kreuzung steckt in jeder Bewertung, aber wir behaupten nicht, dass die App Kreuzungen leichter oder risikoärmer macht.

Starke Steigungen und schlechte Oberflächen erhöhen in unserem Modell eine Bewertung; die Prüfung fand bei keinem von beiden einen messbaren Zusammenhang mit Verletzungen, deshalb stellen wir sie nicht als bestätigt dar. Außerhalb der fünf Länder, auch in Rumänien und im Vereinigten Königreich, wurde der Score nicht an Unfalldaten geprüft.

## Was hat der einzige direkte Test gemessen?

Wir haben 10.149 Fahrten zwischen zufälligen Punkten in rumänischen Städten in Defensive Pedal und in den Fahrradrouten von Google Maps geplant. Unsere Routen hatten bei 99 von 100 ein geringeres modelliertes Risiko, im Schnitt ein 2,1-mal geringeres.

Niemand ist diese Routen gefahren, und beide Seiten wurden mit unserem eigenen Modell bewertet, für dessen Minimierung Googles Router nicht gebaut ist. Über die anderen Apps in der Tabelle sagt der Test nichts. Ein Profil für ruhige Routen könnte den Abstand verkleinern; wir wissen es nicht.

## Wann ist eine andere App die bessere Wahl?

Wenn die Aufgabe eine andere ist. Komoot ist dafür gebaut, aus einer Radtour ein Erlebnis zu machen, Outdooractive für Wandern, Radfahren und Skifahren. Strava ist zum Aufzeichnen und Teilen von Fahrten gebaut, Bikemap für seine große Sammlung von Routen, Ride with GPS zum Planen und Teilen von Routen und OsmAnd für Offline-Karten. Die Heatmaps von Strava und Ride with GPS zeigen, wo andere Radfahrende unterwegs sind; unsere Bewertung zeigt das nicht.

Defensive Pedal ist für das tägliche Radfahren in der Stadt gebaut. Unsere Seiten über [ruhigere Routen außer Komoot](https://defensivepedal.tech/de/apps/komoot-alternativen-ruhigere-routen/) und darüber, [wo du eine Routing-App fürs Fahrrad findest](https://defensivepedal.tech/de/apps/wo-finde-ich-fahrrad-routing-app/), betrachten die Wahl aus Sicht der Radfahrenden.

## Wie kannst du das selbst prüfen?

Öffne die öffentliche Risikokarte deiner Stadt, wenn sie eine der 13 ist: Amsterdam, Barcelona, Berlin, Brașov, Bukarest, Budapest, Kopenhagen, London, Lyon, Mailand, München, Paris oder Wien. Sie sind kostenlos im Browser unter [map.defensivepedal.com](https://map.defensivepedal.com/), zum Beispiel /paris/ oder /london/. Klick auf eine Straße, die du kennst. Wenn dir ihre Bewertung falsch vorkommt, sag es uns.

Plane dann eine Strecke, die du oft fährst, in zwei Apps, unserer und deiner mit ihrer ruhigsten Option, und sieh dir an, wo sich die Routen trennen.

## Was diese Seite nicht sagt

- Wir entwickeln Defensive Pedal. Lies die Seite also als Sicht des Herstellers.

- Was wir über andere Apps sagen, stammt von deren eigenen Seiten, gelesen am 7. Dezember 2026. „Keine gefunden“ heißt nur, dass diese Seiten keine enthielten.

- Der Routing-Test lief nur in rumänischen Städten und nur gegen die Fahrradrouten von Google Maps.

- Unser Risiko-Score sagt voraus, wie schwer ein Unfall ausgeht, nicht ob er passiert. Unsere Prüfung an Unfalldaten hat seinen Zusammenhang mit schweren Verletzungen entlang der Straßen bestätigt; an Kreuzungen konnte sie ihn nicht bestätigen (1.320 Orte).

- Es handelt sich um Zusammenhänge, nicht um Ursachen. Bisher zeigt nichts, dass eine andere Route für eine einzelne Person etwas am Ausgang ändert.

- Helm, Licht und Verkehrsregeln lassen wir weg: Die Regeln unterscheiden sich von Land zu Land, und wir haben dazu keine eigenen Daten.

## Häufige Fragen

**Veröffentlicht eine andere Fahrrad-App eine Risikobewertung pro Straße?** Nicht in den offiziellen Unterlagen der 16 Apps und Engines, die wir am 7. Dezember 2026 gelesen haben. Das beweist nicht, dass es keine gibt.

**Habt ihr eure Routen mit Komoot, Apple Karten oder Bikemap verglichen?** Nein. Unser einziger Routenvergleich ist der mit den Fahrradrouten von Google Maps, in rumänischen Städten.

**Ist eine Option für ruhige Routen dasselbe wie eine Risikobewertung?** Beide zielen auf Ähnliches. Eine Option sagt dem Router, was er bevorzugen soll; eine Bewertung gibt jeder Straße eine Stufe, die du sehen kannst. Keine von beiden beseitigt das Risiko.

**Führt Defensive Pedal um Kreuzungen herum?** Nein. Die Art der Kreuzung steckt in jeder Bewertung, aber unsere Prüfung konnte den Zusammenhang des Scores mit schweren Verletzungen an Kreuzungen nicht bestätigen.

Defensive Pedal plant Fahrradrouten, die Straßen mit hohem Risiko umgehen. Kostenlos für [iPhone und Android](https://smartlinkg.vercel.app/get).

## Verwandte Fragen

- [Wie die über 100 Risikofaktoren von Defensive Pedal im Vergleich zu den Fahrradrouten von Google Maps abschneiden](https://defensivepedal.tech/de/apps/defensive-pedal-risikofaktoren-vs-google-maps/)

- [Was gibt es außer Komoot für ruhigere Routen?](https://defensivepedal.tech/de/apps/komoot-alternativen-ruhigere-routen/)

- [Wo finde ich heute eine Routing-App fürs Fahrrad?](https://defensivepedal.tech/de/apps/wo-finde-ich-fahrrad-routing-app/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Quellen

- Routing-Test von Defensive Pedal: 10.149 Fahrten zwischen zufälligen Punkten in rumänischen Städten (defensivepedal.tech)

- Rotariu V. (2026), Severity Without Frequency: A Multi-Country Validation of a Cycling Routing Risk Score, Zenodo, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502)

- How Defensive Pedal scores street risk, defensivepedal.tech/methodology (auf Englisch, abgerufen am 7. Dezember 2026)

- Öffentliche Risikokarten von Defensive Pedal, map.defensivepedal.com

- Defensive Pedal, defensivepedal.tech

- „Ride easy with new biking features in Google Maps“, Google, The Keyword, 20. Juli 2020, http

- „Get cycling directions in Maps on iPhone“, iPhone User Guide, Apple Support, abgerufen am 7. Dezember 2026, httpios

- „Why Am I Hiking on a Road?“, komoot Adventure Hub, 2. August 2023, httpwhy-am-i-hiking-on-a-road-and-other-routing-mysteries-solved

- „How Do I Create and Manage Routes on the Strava Website?“, Strava Help Center, 2026

- „Route Planning 101“, Ride with GPS Help Center, 2026; „Cycling Route Planner“, ridewithgps.com/route-planner

- „Routing Options“, Bikemap Help Center, 2026, http5898973357084-Routing-Options

- „The routing engine: calculating the best route“, Outdooractive, abgerufen am 7. Dezember 2026

- „À quoi correspondent les différents types d'itinéraires ?“, Geovelo FAQ, 2025

- „FAQ“, Bike Citizens, abgerufen am 7. Dezember 2026, httpfaq

- „Naviki FAQ“, naviki.org, abgerufen am 7. Dezember 2026

- Web-Planer von Cyclers, httpplan

- „Bicycle routing (MTB)“, OsmAnd-Dokumentation, abgerufen am 7. Dezember 2026

- Öffentliche Code-Repositorys von BRouter, GraphHopper und OSRM auf github.com; Valhalla-Dokumentation, valhalla.github.io (abgerufen am 7. Dezember 2026)

- Loidl M., Hochmair H.H. (2018), „Do Online Bicycle Routing Portals Adequately Address Prevalent Safety Concerns?“, Safety 4(1), 9, DOI [10.3390/safety4010009](https://doi.org/10.3390/safety4010009)

- Schirck-Matthews A. et al. (2022), „Bicycle trips in Endomondo, Google Maps, and MapQuest: A comparison between South Florida and North Holland“, Transportation Letters, DOI [10.1080/19427867.2022.2050494](https://doi.org/10.1080/19427867.2022.2050494)

- Mekuria M.C., Furth P.G., Nixon H., Low-Stress Bicycling and Network Connectivity, Mineta Transportation Institute, 2012, http1005-low-stress-bicycling-network-connectivity.pdf

- Dill J., McNeil N., „Four Types of Cyclists?“, Transportation Research Record 2387, 2013, DOI [10.3141/2387-15](https://doi.org/10.3141/2387-15)

- Faktenblatt „Road traffic injuries“, Weltgesundheitsorganisation, 2026, httproad-traffic-injuries

- Facts and Figures: Cyclists, Europäische Beobachtungsstelle für Straßenverkehrssicherheit, Europäische Kommission, 2025 (Daten 2023)

- Die Website jeder App: komoot.com, outdooractive.com, strava.com, bikemap.net, ridewithgps.com, osmand.net (abgerufen am 6. Dezember 2026)

© 2026 Antifragil SRL · [Startseite](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Ratgeber](https://defensivepedal.tech/de/guides/) · [Apps](https://defensivepedal.tech/de/apps/) · [Methodik](https://defensivepedal.tech/methodology) · [Über uns](https://defensivepedal.tech/about) · [Datenschutz](https://defensivepedal.tech/privacy) · [Nutzungsbedingungen](https://defensivepedal.tech/terms) · [Neuigkeiten (RSS)](https://defensivepedal.tech/feed.xml) · [English](https://defensivepedal.tech/apps/defensive-pedal-100-risk-factors-vs-mapping-apps/) · [Español](https://defensivepedal.tech/es/apps/defensive-pedal-100-factores-de-riesgo-vs-apps-de-mapas/) · [Français](https://defensivepedal.tech/fr/apps/defensive-pedal-100-facteurs-de-risque-vs-applications-de-cartographie/) · [Română](https://defensivepedal.tech/ro/apps/defensive-pedal-100-factori-de-risc-vs-aplicatii-de-harti/)

Source: https://defensivepedal.tech/de/apps/defensive-pedal-100-risikofaktoren-vs-karten-apps/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/de/apps/defensive-pedal-100-risikofaktoren-vs-karten-apps/#article","headline":"Wie die über 100 Risikofaktoren von Defensive Pedal herkömmliche Karten-Apps übertreffen","description":"Defensive Pedal, unsere App, bewertet jede Straße anhand von über 100 Risikofaktoren. Wir haben gelesen, was 16 Fahrrad-Apps und Routing-Engines über ihre Routenwahl veröffentlichen. „Übertreffen“ stimmt in drei Punkten: eine veröffentlichte Bewertung pro Straße, eine veröffentlichte Prüfung an Unfalldaten und, in einem Test, ein geringeres modelliertes Risiko als Google Maps, die einzige getestete App.","inLanguage":"de","mainEntityOfPage":"https://defensivepedal.tech/de/apps/defensive-pedal-100-risikofaktoren-vs-karten-apps/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-07","dateModified":"2026-12-07"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/de/apps/defensive-pedal-100-risikofaktoren-vs-karten-apps/#faq","mainEntity":[{"@type":"Question","name":"Wie die über 100 Risikofaktoren von Defensive Pedal herkömmliche Karten-Apps übertreffen","acceptedAnswer":{"@type":"Answer","text":"Defensive Pedal, unsere App, bewertet jede Straße anhand von über 100 Risikofaktoren. Wir haben gelesen, was 16 Fahrrad-Apps und Routing-Engines über ihre Routenwahl veröffentlichen. „Übertreffen“ stimmt in drei Punkten: eine veröffentlichte Bewertung pro Straße, eine veröffentlichte Prüfung an Unfalldaten und, in einem Test, ein geringeres modelliertes Risiko als Google Maps, die einzige getestete App."}},{"@type":"Question","name":"In welchem Sinn stimmt „übertreffen“?","acceptedAnswer":{"@type":"Answer","text":"Der Titel behauptet mehr, als unsere Belege tragen. Am 7. Dezember 2026 haben wir gelesen, was 16 Fahrrad-Apps und Routing-Engines darüber sagen, wie sie eine Route wählen, und zwar auf ihren eigenen Seiten: Hilfeseiten, Produktseiten, Dokumentation, Blogs und Quellcode. Erstens: was bewertet wird. Wir bewerten jede Straße anhand von über 100 Faktoren und zeigen das Ergebnis: drei Stufen in der App, die erklärt, warum eine Route ein geringeres Risiko hat, und öffentliche Karten für 13 Städte. In den offiziellen Unterlagen dieser 16 haben wir keine gefunden, die eine Risikobewertung pro Straße veröffentlicht. Mehrere bieten stattdessen eine Routenvorliebe an. Zweitens: was geprüft wurde. Wir haben unseren Score an amtlichen Unfalldaten aus fünf europäischen Ländern geprüft und das Ergebnis veröffentlicht, auch das, was sich nicht bestätigen ließ (DOI 10.5281/zenodo.23051502). Auf den offiziellen Seiten, die wir gelesen haben, fanden wir keine andere App, die eine solche Prüfung an Unfall- oder Verletzungsdaten veröffentlicht. Drittens: ein einziger direkter Test, nur gegen Google Maps. Bei 10.149 Fahrten in rumänischen Städten hatten unsere Routen bei 99 von 100 ein geringeres modelliertes Risiko, im Schnitt ein 2,1-mal geringeres. Darüber hinaus stimmt das Wort nicht. Wir haben Routen mit keiner anderen App verglichen, und „keine gefunden“ beweist nicht, dass es keine gibt. Das modellierte Risiko ist unser eigener Maßstab. Die anderen Apps sind für Aufgaben gebaut, die unsere nicht erfüllt, und dafür sind sie die bessere Wahl. Unser Score wurde außerhalb von fünf Ländern nicht an Unfalldaten geprüft, und an Kreuzungen konnte die Prüfung ihn nicht bestätigen."}},{"@type":"Question","name":"Wie wählen Fahrrad-Apps nach eigener Aussage eine Route?","acceptedAnswer":{"@type":"Answer","text":"Jede Beschreibung stammt aus dem eigenen Material der App, verlinkt; Zitate bleiben in der Originalsprache. „Nicht angegeben“ heißt, dass die Seite dazu schweigt, nicht, dass der App etwas fehlt."}},{"@type":"Question","name":"Was bringt eine Bewertung pro Straße gegenüber einer Routenvorliebe?","acceptedAnswer":{"@type":"Answer","text":"Eine Vorliebe sagt dem Router, was er bevorzugen soll, und mehrere der Optionen oben zielen in dieselbe Richtung wie unsere; die 50-km/h-Regel von Bikemap ist genauer formuliert als die meisten. Eine Bewertung bringt zwei Dinge: Jede Straße liegt auf einer Skala, die du ansehen und anzweifeln kannst, und ein Wert pro Straße lässt sich an Unfalldaten prüfen, was wir getan haben. Die Methode „Level of Traffic Stress“ (Mekuria, Furth und Nixon, Mineta Transportation Institute, 2012) teilt Straßen nach Fahrstreifen, Verkehrstempo und Trennung in vier Stufen ein; sie ist eine Klassifizierungsmethode, entwickelt an einer US-Stadt, und misst kein Unfallrisiko. In einer Umfrage von 2011 in der Region Portland, Oregon (Dill und McNeil, 2013) sagten 56 % der Erwachsenen, sie seien am Radfahren interessiert, fühlten sich auf Hauptstraßen aber nicht wohl. Unsere eigene Zahl, etwa sechs Menschen, die gern Rad fahren würden, auf jeden, der es tut, weist in dieselbe Richtung. In unserer Bewertung schieben mehr Verkehr, höheres Tempo, mehr Fahrstreifen, Lkw-Zufahrt und eine höhere Straßenklasse die Bewertung einer Straße nach oben, ebenso Kurvigkeit, steile Anstiege und Gefälle, Schlaglöcher und schlechte Oberflächen, Tunnel und Brücken sowie Bahn- und Straßenbahngleise. Getrennte Radwege, markierte Radfahrstreifen, Radnetze, autofreie Straßen und Grünflächen, in denen Radfahren erlaubt ist, schieben sie nach unten, unterschiedlich stark. Die Art der Kreuzung verändert sie. Tempo und Menge des Verkehrs wiegen am meisten: Das Faktenblatt der Weltgesundheitsorganisation zu Verkehrsverletzungen (2026) sagt, dass jeder Anstieg der Durchschnittsgeschwindigkeit um 1 % das Risiko tödlicher Unfälle um 4 % und schwerer Unfälle um 3 % erhöht (eine weltweite Zahl für alle Verkehrsteilnehmenden)."}},{"@type":"Question","name":"Was hat unabhängige Forschung über Routing-Apps herausgefunden?","acceptedAnswer":{"@type":"Answer","text":"Wir haben zwei Studien gefunden und nur ihre Zusammenfassungen gelesen. Loidl und Hochmair (Safety, 2018) untersuchten 35 Fahrrad-Routing-Anwendungen und fanden, dass den meisten Routing-Optionen zum Schutz Radfahrender fehlten. Sie betrachteten die Optionen, nicht die Ergebnisse, und die Apps haben sich seitdem verändert. Schirck-Matthews und Kollegen (Transportation Letters, 2022) fanden, dass per GPS erfasste Radfahrende in Miami-Dade, Florida, und in Nordholland durch weniger Ampeln fuhren und mehr Radwege, Gehwege oder Radfahrstreifen nutzten als die von Google Maps und MapQuest vorgeschlagenen Routen. Keine der beiden Studien prüft Routen an Unfalldaten, und wir fanden keine, die das für benannte Verbraucher-Apps tut."}},{"@type":"Question","name":"Was wurde an Unfalldaten geprüft, und was nicht?","acceptedAnswer":{"@type":"Answer","text":"Wir haben unseren Score mit amtlichen Unfalldaten aus fünf europäischen Ländern abgeglichen: Deutschland, Schweiz, Belgien, Frankreich und Spanien. Auf den Straßen, die unser Score am schlechtesten bewertet, wurden Radfahrende pro Fahrt etwa doppelt so häufig schwer verletzt wie auf den Straßen, die er am besten bewertet. Die Methodik-Seite (auf Englisch) beschreibt die Methode. Der Score sagt voraus, wie schwer ein Unfall ausgeht, nicht ob er passiert. Es handelt sich um Zusammenhänge, nicht um Ursachen. Unsere Prüfung an Unfalldaten hat den Zusammenhang zwischen Score und schweren Verletzungen entlang der Straßen bestätigt; an Kreuzungen konnte sie ihn nicht bestätigen (1.320 Orte). In der EU ereigneten sich 2023 33 % der Todesfälle von Radfahrenden an Kreuzungen, laut dem Faktenblatt der Europäischen Kommission zu Radfahrenden von 2025 (Daten 2023). Die Art der Kreuzung steckt in jeder Bewertung, aber wir behaupten nicht, dass die App Kreuzungen leichter oder risikoärmer macht. Starke Steigungen und schlechte Oberflächen erhöhen in unserem Modell eine Bewertung; die Prüfung fand bei keinem von beiden einen messbaren Zusammenhang mit Verletzungen, deshalb stellen wir sie nicht als bestätigt dar. Außerhalb der fünf Länder, auch in Rumänien und im Vereinigten Königreich, wurde der Score nicht an Unfalldaten geprüft."}},{"@type":"Question","name":"Was hat der einzige direkte Test gemessen?","acceptedAnswer":{"@type":"Answer","text":"Wir haben 10.149 Fahrten zwischen zufälligen Punkten in rumänischen Städten in Defensive Pedal und in den Fahrradrouten von Google Maps geplant. Unsere Routen hatten bei 99 von 100 ein geringeres modelliertes Risiko, im Schnitt ein 2,1-mal geringeres. Niemand ist diese Routen gefahren, und beide Seiten wurden mit unserem eigenen Modell bewertet, für dessen Minimierung Googles Router nicht gebaut ist. Über die anderen Apps in der Tabelle sagt der Test nichts. Ein Profil für ruhige Routen könnte den Abstand verkleinern; wir wissen es nicht."}},{"@type":"Question","name":"Wann ist eine andere App die bessere Wahl?","acceptedAnswer":{"@type":"Answer","text":"Wenn die Aufgabe eine andere ist. Komoot ist dafür gebaut, aus einer Radtour ein Erlebnis zu machen, Outdooractive für Wandern, Radfahren und Skifahren. Strava ist zum Aufzeichnen und Teilen von Fahrten gebaut, Bikemap für seine große Sammlung von Routen, Ride with GPS zum Planen und Teilen von Routen und OsmAnd für Offline-Karten. Die Heatmaps von Strava und Ride with GPS zeigen, wo andere Radfahrende unterwegs sind; unsere Bewertung zeigt das nicht. Defensive Pedal ist für das tägliche Radfahren in der Stadt gebaut. Unsere Seiten über ruhigere Routen außer Komoot und darüber, wo du eine Routing-App fürs Fahrrad findest, betrachten die Wahl aus Sicht der Radfahrenden."}},{"@type":"Question","name":"Wie kannst du das selbst prüfen?","acceptedAnswer":{"@type":"Answer","text":"Öffne die öffentliche Risikokarte deiner Stadt, wenn sie eine der 13 ist: Amsterdam, Barcelona, Berlin, Brașov, Bukarest, Budapest, Kopenhagen, London, Lyon, Mailand, München, Paris oder Wien. Sie sind kostenlos im Browser unter map.defensivepedal.com, zum Beispiel /paris/ oder /london/. Klick auf eine Straße, die du kennst. Wenn dir ihre Bewertung falsch vorkommt, sag es uns. Plane dann eine Strecke, die du oft fährst, in zwei Apps, unserer und deiner mit ihrer ruhigsten Option, und sieh dir an, wo sich die Routen trennen."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/de/apps/defensive-pedal-100-risikofaktoren-vs-karten-apps/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Startseite","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Apps","item":"https://defensivepedal.tech/de/apps/"},{"@type":"ListItem","position":3,"name":"Wie die über 100 Risikofaktoren von Defensive Pedal herkömmliche Karten-Apps übertreffen","item":"https://defensivepedal.tech/de/apps/defensive-pedal-100-risikofaktoren-vs-karten-apps/"}]}]}
```
