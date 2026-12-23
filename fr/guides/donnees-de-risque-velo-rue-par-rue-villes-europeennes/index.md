---
title: "Existe-t-il des données de risque vélo rue par rue pour les villes européennes, utilisables par un urbaniste ?"
description: "Oui. Defensive Pedal, notre application, note le risque de chaque rue à vélo selon plus de 100 facteurs et publie des cartes gratuites des risques pour 13 villes européennes. Les mêmes notes alimentent le Pedalability Index de 300 villes. Nous avons vérifié le score sur les données d'accidents de cinq pays, et l'étude dit ce qu'elle n'a pas pu confirmer."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Existe-t-il des données de risque vélo rue par rue pour les villes européennes, utilisables par un urbaniste ?

Oui. Defensive Pedal, notre application, note le risque de chaque rue à vélo selon plus de 100 facteurs et publie des cartes gratuites des risques pour 13 villes européennes. Les mêmes notes alimentent le Pedalability Index de 300 villes. Nous avons vérifié le score sur les données d'accidents de cinq pays, et l'étude dit ce qu'elle n'a pas pu confirmer.

Mis à jour le 23 décembre 2026 · Victor Rotariu · [Comment le score est calculé](https://defensivepedal.tech/methodology) (en anglais)

## Que contiennent les données ?

Une note de risque pour chaque rue, pour qui roule à vélo. Notre modèle note chaque rue selon plus de 100 facteurs, dont le volume et la vitesse du trafic, le type de route, les aménagements cyclables, le revêtement et les carrefours. La vitesse et le volume du trafic pèsent le plus. Les chiffres de trafic viennent d'un modèle qui ne tient pas compte de l'heure : une rue a la même note à toute heure.

Les cartes affichent trois niveaux : risque plus faible, habituel ou élevé. Les données d'accidents n'entrent pas dans le modèle ; nous ne les avons utilisées que pour le vérifier.

## Quelles villes un urbaniste peut-il consulter aujourd'hui ?

Treize villes ont une carte gratuite sur [map.defensivepedal.com](https://map.defensivepedal.com/) : Amsterdam, Bari, Berlin, Brașov, Bucarest, Budapest, Hambourg, Madrid, Milan, Munich, Paris, Riga et Stockholm.

Pour comparer des villes, le [Pedalability Index](https://defensivepedal.tech/pedalability-index/) (en anglais) applique les mêmes notes à 300 villes européennes ; un score plus élevé signifie un risque évalué plus faible. Il donne un seul chiffre par ville et ne montre donc pas quelles rues la freinent. [Qu'est-ce que le Pedalability Index ?](https://defensivepedal.tech/fr/guides/quest-ce-que-le-pedalability-index/) explique ce chiffre.

## Quel est le niveau de détail ?

Celui des données OpenStreetMap locales, qui s'améliorent avec les signalements des cyclistes. La couverture est la meilleure dans les grandes villes européennes.

Là où une piste séparée longe un grand axe, la piste est notée à part et ressort en général à risque faible, même si la chaussée voisine ressort à risque élevé. C'est ainsi que notre modèle note une piste séparée : lisez donc les deux tracés séparément quand vous cherchez les discontinuités.

## Le score a-t-il été vérifié sur des blessures réelles ?

Oui, dans cinq pays : Allemagne, Suisse, Belgique, France et Espagne. La vérification a associé les données officielles d'accidents à 2 034 sites de comptage vélo, environ 4 milliards de trajets et 1 169 accidents graves ou mortels. Sur les routes que le score note le plus mal, les cyclistes étaient environ deux fois plus souvent gravement blessés par trajet que sur celles qu'il note le mieux ([Severity Without Frequency](https://doi.org/10.5281/zenodo.23051502), en anglais).

Le score prédit la gravité d'un accident, pas sa survenue. Notre vérification sur les données d'accidents a confirmé le lien du score avec les blessures graves le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites). Plusieurs villes cartographiées, dont Amsterdam, Bucarest et Stockholm, sont hors de ces cinq pays, où le score n'a pas été vérifié sur des données d'accidents. Notre guide sur [ce que ne mesure pas un score de risque](https://defensivepedal.tech/fr/guides/ce-que-ne-mesure-pas-un-score-de-risque-velo/) présente les autres limites.

## Comment une ville obtient-elle les données de ses propres rues ?

Notre [page pour les villes](https://defensivepedal.tech/cities) (en anglais) présente les offres. Un briefing gratuit de 20 minutes donne le rang de votre ville, ce qui la freine et trois rues à examiner. Une Street Risk Review comprend une carte des risques rue par rue, un projet d'aménagement passé dans un simulateur de planification et un court rapport pour le conseil municipal. Hors briefing, les prix sont sur demande. Notre guide pour [repérer les rues à risque élevé sans données d'accidents](https://defensivepedal.tech/fr/guides/rues-dangereuses-velo-sans-donnees-accidents/) explique la démarche.

## Ce que cette page ne dit pas

- Nous développons Defensive Pedal et vendons ce travail aux villes : lisez ce qui la concerne comme l'avis de son éditeur.

- Le score prédit la gravité d'un accident, pas sa survenue. Notre vérification sur les données d'accidents a confirmé son lien avec les blessures graves le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites).

- Ce sont des associations, pas des causes. Rien ne montre encore que changer l'itinéraire d'un cycliste, ou réaménager une rue, change ce qui arrive.

- Hors de ces cinq pays, y compris au Royaume-Uni et en Roumanie, le score n'a pas été vérifié sur des données d'accidents.

- Le test d'itinéraires de l'application a été mené dans des villes roumaines et compare un risque modélisé. Nous n'avons testé que face à Google Maps.

- Le casque, l'éclairage, le code de la route et les priorités sont laissés de côté : les règles changent d'un pays à l'autre et nous n'avons pas de données propres à leur sujet.

## Questions fréquentes

**Le score utilise-t-il les données d'accidents de notre ville ?** Non. Les données d'accidents ne font pas partie du modèle. Nous ne les avons utilisées que pour vérifier le score, dans cinq pays.

**La note d'une rue change-t-elle à l'heure de pointe ?** Non. Le modèle de trafic ne tient pas compte de l'heure.

Defensive Pedal calcule des itinéraires à vélo qui contournent les rues à risque élevé. Gratuit sur [iPhone et Android](https://smartlinkg.vercel.app/get).

## Questions liées

- [Qu'est-ce que le Pedalability Index ?](https://defensivepedal.tech/fr/guides/quest-ce-que-le-pedalability-index/)

- [Que ne mesure pas un score de risque pour les cyclistes ?](https://defensivepedal.tech/fr/guides/ce-que-ne-mesure-pas-un-score-de-risque-velo/)

- [Comment une ville peut-elle repérer ses rues les plus dangereuses pour les cyclistes sans attendre les données d'accidents ?](https://defensivepedal.tech/fr/guides/rues-dangereuses-velo-sans-donnees-accidents/)

- [Street-level cycling risk and planning simulator for cities](https://defensivepedal.tech/cities)

- [Pedalability Index 2026: 300 European cities ranked by cycling risk](https://defensivepedal.tech/pedalability-index/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Sources

- Comment Defensive Pedal note le risque des rues : defensivepedal.tech/methodology (en anglais)

- Cartes des risques Defensive Pedal, map.defensivepedal.com, consultées le 7 décembre 2026

- Pedalability Index : defensivepedal.tech/pedalability-index/ (en anglais)

- Rotariu V. (2026). Severity Without Frequency: A Multi-Country Validation of a Cycling Routing Risk Score. Zenodo. DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502)

- Defensive Pedal pour les villes : defensivepedal.tech/cities (en anglais), consulté le 8 décembre 2026

© 2026 Antifragil SRL · [Accueil](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guides](https://defensivepedal.tech/fr/guides/) · [Applications](https://defensivepedal.tech/fr/apps/) · [Méthodologie](https://defensivepedal.tech/methodology) · [À propos](https://defensivepedal.tech/about) · [Confidentialité](https://defensivepedal.tech/privacy) · [Conditions d’utilisation](https://defensivepedal.tech/terms) · [Actualités (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/guides/risikodaten-radverkehr-auf-strassenebene-europaeische-staedte/) · [English](https://defensivepedal.tech/guides/street-level-cycling-risk-data-for-european-cities/) · [Español](https://defensivepedal.tech/es/guides/datos-de-riesgo-ciclista-calle-a-calle-ciudades-europeas/) · [Română](https://defensivepedal.tech/ro/guides/date-de-risc-pentru-biciclisti-la-nivel-de-strada/)

Source: https://defensivepedal.tech/fr/guides/donnees-de-risque-velo-rue-par-rue-villes-europeennes/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/fr/guides/donnees-de-risque-velo-rue-par-rue-villes-europeennes/#article","headline":"Existe-t-il des données de risque vélo rue par rue pour les villes européennes, utilisables par un urbaniste ?","description":"Oui. Defensive Pedal, notre application, note le risque de chaque rue à vélo selon plus de 100 facteurs et publie des cartes gratuites des risques pour 13 villes européennes. Les mêmes notes alimentent le Pedalability Index de 300 villes. Nous avons vérifié le score sur les données d'accidents de cinq pays, et l'étude dit ce qu'elle n'a pas pu confirmer.","inLanguage":"fr","mainEntityOfPage":"https://defensivepedal.tech/fr/guides/donnees-de-risque-velo-rue-par-rue-villes-europeennes/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-23","dateModified":"2026-12-23"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/fr/guides/donnees-de-risque-velo-rue-par-rue-villes-europeennes/#faq","mainEntity":[{"@type":"Question","name":"Existe-t-il des données de risque vélo rue par rue pour les villes européennes, utilisables par un urbaniste ?","acceptedAnswer":{"@type":"Answer","text":"Oui. Defensive Pedal, notre application, note le risque de chaque rue à vélo selon plus de 100 facteurs et publie des cartes gratuites des risques pour 13 villes européennes. Les mêmes notes alimentent le Pedalability Index de 300 villes. Nous avons vérifié le score sur les données d'accidents de cinq pays, et l'étude dit ce qu'elle n'a pas pu confirmer."}},{"@type":"Question","name":"Que contiennent les données ?","acceptedAnswer":{"@type":"Answer","text":"Une note de risque pour chaque rue, pour qui roule à vélo. Notre modèle note chaque rue selon plus de 100 facteurs, dont le volume et la vitesse du trafic, le type de route, les aménagements cyclables, le revêtement et les carrefours. La vitesse et le volume du trafic pèsent le plus. Les chiffres de trafic viennent d'un modèle qui ne tient pas compte de l'heure : une rue a la même note à toute heure. Les cartes affichent trois niveaux : risque plus faible, habituel ou élevé. Les données d'accidents n'entrent pas dans le modèle ; nous ne les avons utilisées que pour le vérifier."}},{"@type":"Question","name":"Quelles villes un urbaniste peut-il consulter aujourd'hui ?","acceptedAnswer":{"@type":"Answer","text":"Treize villes ont une carte gratuite sur map.defensivepedal.com : Amsterdam, Bari, Berlin, Brașov, Bucarest, Budapest, Hambourg, Madrid, Milan, Munich, Paris, Riga et Stockholm. Pour comparer des villes, le Pedalability Index (en anglais) applique les mêmes notes à 300 villes européennes ; un score plus élevé signifie un risque évalué plus faible. Il donne un seul chiffre par ville et ne montre donc pas quelles rues la freinent. Qu'est-ce que le Pedalability Index ? explique ce chiffre."}},{"@type":"Question","name":"Quel est le niveau de détail ?","acceptedAnswer":{"@type":"Answer","text":"Celui des données OpenStreetMap locales, qui s'améliorent avec les signalements des cyclistes. La couverture est la meilleure dans les grandes villes européennes. Là où une piste séparée longe un grand axe, la piste est notée à part et ressort en général à risque faible, même si la chaussée voisine ressort à risque élevé. C'est ainsi que notre modèle note une piste séparée : lisez donc les deux tracés séparément quand vous cherchez les discontinuités."}},{"@type":"Question","name":"Le score a-t-il été vérifié sur des blessures réelles ?","acceptedAnswer":{"@type":"Answer","text":"Oui, dans cinq pays : Allemagne, Suisse, Belgique, France et Espagne. La vérification a associé les données officielles d'accidents à 2 034 sites de comptage vélo, environ 4 milliards de trajets et 1 169 accidents graves ou mortels. Sur les routes que le score note le plus mal, les cyclistes étaient environ deux fois plus souvent gravement blessés par trajet que sur celles qu'il note le mieux (Severity Without Frequency, en anglais). Le score prédit la gravité d'un accident, pas sa survenue. Notre vérification sur les données d'accidents a confirmé le lien du score avec les blessures graves le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites). Plusieurs villes cartographiées, dont Amsterdam, Bucarest et Stockholm, sont hors de ces cinq pays, où le score n'a pas été vérifié sur des données d'accidents. Notre guide sur ce que ne mesure pas un score de risque présente les autres limites."}},{"@type":"Question","name":"Comment une ville obtient-elle les données de ses propres rues ?","acceptedAnswer":{"@type":"Answer","text":"Notre page pour les villes (en anglais) présente les offres. Un briefing gratuit de 20 minutes donne le rang de votre ville, ce qui la freine et trois rues à examiner. Une Street Risk Review comprend une carte des risques rue par rue, un projet d'aménagement passé dans un simulateur de planification et un court rapport pour le conseil municipal. Hors briefing, les prix sont sur demande. Notre guide pour repérer les rues à risque élevé sans données d'accidents explique la démarche."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/fr/guides/donnees-de-risque-velo-rue-par-rue-villes-europeennes/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Accueil","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Guides","item":"https://defensivepedal.tech/fr/guides/"},{"@type":"ListItem","position":3,"name":"Existe-t-il des données de risque vélo rue par rue pour les villes européennes, utilisables par un urbaniste ?","item":"https://defensivepedal.tech/fr/guides/donnees-de-risque-velo-rue-par-rue-villes-europeennes/"}]}]}
```
