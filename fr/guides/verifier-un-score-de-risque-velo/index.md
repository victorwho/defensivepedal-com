---
title: "Comment une ville peut-elle vérifier qu'un score de risque vélo est fiable ?"
description: "En le confrontant aux blessés graves par trajet, pas aux accidents par rue, avec des données d'accidents et des comptages vélo sur les mêmes rues. Nous l'avons fait pour le score de Defensive Pedal, notre application, avec environ 4 milliards de trajets devant 2 034 sites de comptage dans cinq pays, en publiant aussi ce qui a échoué."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Comment une ville peut-elle vérifier qu'un score de risque vélo est fiable ?

En le confrontant aux blessés graves par trajet, pas aux accidents par rue, avec des données d'accidents et des comptages vélo sur les mêmes rues. Nous l'avons fait pour le score de Defensive Pedal, notre application, avec environ 4 milliards de trajets devant 2 034 sites de comptage dans cinq pays, en publiant aussi ce qui a échoué.

Mis à jour le 23 décembre 2026 · Victor Rotariu · [Comment le score est calculé](https://defensivepedal.tech/methodology) (en anglais)

## Pourquoi ne pas comparer le score à une carte des accidents ?

Un décompte par rue mêle le risque et le nombre de cyclistes. Les nombres sont faibles : dans les données que nous avons utilisées, 1 169 accidents graves ou mortels ont été enregistrés autour de 2 034 sites de comptage, moins d'un par site en moyenne.

Rapportez donc à l'exposition : avec des comptages vélo sur les mêmes rues, on peut comparer les blessés graves par trajet sur les rues qu'un score note à risque élevé et sur celles qu'il note à risque faible. Notre guide [pourquoi compter les accidents ne mesure pas la sécurité à vélo](https://defensivepedal.tech/fr/guides/pourquoi-compter-les-accidents-ne-mesure-pas-la-securite-a-velo/) détaille ce problème.

## Quel résultat la vérification doit-elle utiliser ?

Testez séparément la fréquence des accidents et leur gravité, car un score peut réussir l'un et échouer l'autre.

Nous avons testé les deux : notre score prédit la gravité d'un accident, pas sa survenue. Dans les données officielles d'Allemagne, de Suisse, de Belgique, de France et d'Espagne, les cyclistes étaient environ deux fois plus souvent gravement blessés par trajet sur les routes que le score note le plus mal que sur celles qu'il note le mieux ([Severity Without Frequency](https://doi.org/10.5281/zenodo.23051502), en anglais).

## Faut-il vérifier séparément les rues et les carrefours ?

Oui. Dans l'UE, en 2023, 33 % des cyclistes tués l'ont été à un carrefour, contre 17 % pour les autres usagers tués, selon la [fiche 2025 de la Commission européenne sur les cyclistes](https://road-safety.transport.ec.europa.eu/document/download/b1bce0bf-0761-4083-ac84-206b7ee82362_en?filename=ff_cyclists_20251216.pdf) (en anglais). Un score testé sur l'un dit peu de l'autre.

Notre vérification sur les données d'accidents a confirmé le lien du score avec les blessures graves le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites). Le type de carrefour entre malgré tout dans chaque note.

## Le score mesure-t-il plus que la taille de la route ?

Vérifiez-le à type de route égal : les grands axes ont un trafic rapide, et tout score qui les note haut paraîtra bon. En Allemagne et en Belgique, les routes où les cyclistes doivent emprunter la piste latérale avaient plus de blessés graves (rapports de taux 1,84 et 2,07), et l'écart a disparu une fois le type de route pris en compte. Les rues allemandes dotées d'aménagements cyclables, de tout type, avaient environ un tiers de blessés graves ou de tués en moins par passage de cycliste (0,64), et ce résultat a tenu après le même contrôle.

Puis facteur par facteur : dans notre modèle, pentes raides et revêtements dégradés augmentent la note, mais la vérification n'a trouvé aucun lien mesurable avec les blessures. Nous ne les disons donc pas confirmés.

## Que doit demander une ville avant de se fier à un score ?

- Quel résultat a été testé : la fréquence des accidents, leur gravité, ou les deux ?

- Les résultats sont-ils calculés par trajet, avec des comptages vélo ?

- Les rues et les carrefours ont-ils été testés séparément ?

- Le résultat tient-il après prise en compte du type de route ?

- Dans quels pays, et sur quelles données ?

- Les résultats négatifs sont-ils publiés à côté de ceux qui ont tenu ?

Les nôtres sont publiés avec un DOI (10.5281/zenodo.23051502) et résumés sur notre [page de méthodologie](https://defensivepedal.tech/methodology) (en anglais). Les données d'accidents ne font pas partie de notre modèle, ce qui en fait un test indépendant.

## Ce que cette page ne dit pas

- Nous développons Defensive Pedal et vendons ce travail aux villes : lisez ce qui concerne notre score comme l'avis de son éditeur.

- Le score prédit la gravité d'un accident, pas sa survenue. Notre vérification sur les données d'accidents a confirmé son lien avec les blessures graves le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites).

- Ce sont des associations, pas des causes. Rien ne montre encore que changer l'itinéraire d'un cycliste, ou réaménager une rue, change ce qui arrive.

- Hors des cinq pays, y compris au Royaume-Uni et en Roumanie, le score n'a pas été vérifié sur des données d'accidents.

- Le test d'itinéraires a été mené dans des villes roumaines, face à Google Maps seulement.

- Le casque, l'éclairage, le code de la route et les priorités sont laissés de côté : les règles changent d'un pays à l'autre et nous n'avons pas de données propres à leur sujet.

## Questions fréquentes

**De quoi une ville a-t-elle besoin pour mener cette vérification ?** De deux choses sur les mêmes rues : des données officielles d'accidents qui indiquent la gravité de chaque blessure, et des comptages vélo.

**Un score validé montre-t-il qu'une nouvelle piste sera utile ?** Non. Une vérification comme la nôtre montre des associations, pas des causes.

Defensive Pedal calcule des itinéraires à vélo qui contournent les rues à risque élevé. Gratuit sur [iPhone et Android](https://smartlinkg.vercel.app/get).

## Questions liées

- [Pourquoi ne peut-on pas mesurer la sécurité à vélo simplement en comptant les accidents ?](https://defensivepedal.tech/fr/guides/pourquoi-compter-les-accidents-ne-mesure-pas-la-securite-a-velo/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Sources

- Rotariu V. (2026). Severity Without Frequency: A Multi-Country Validation of a Cycling Routing Risk Score. Zenodo. DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) ; tableau de validation sur defensivepedal.tech/methodology (en anglais)

- Rotariu V. (2026). Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (§3.8 sur les carrefours)

- Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (§3.9)

- Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) ; Comment Defensive Pedal note le risque des rues : defensivepedal.tech/methodology (en anglais)

- Commission européenne, Observatoire européen de la sécurité routière, 'Facts and Figures: Cyclists', édition 2025 (données 2023), en anglais. road-safety.transport.ec.europa.eu

- Comment Defensive Pedal note le risque des rues : defensivepedal.tech/methodology (en anglais)

© 2026 Antifragil SRL · [Accueil](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guides](https://defensivepedal.tech/fr/guides/) · [Applications](https://defensivepedal.tech/fr/apps/) · [Méthodologie](https://defensivepedal.tech/methodology) · [À propos](https://defensivepedal.tech/about) · [Confidentialité](https://defensivepedal.tech/privacy) · [Conditions d’utilisation](https://defensivepedal.tech/terms) · [Actualités (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/guides/risikoscore-radverkehr-pruefen/) · [English](https://defensivepedal.tech/guides/how-to-check-a-cycling-risk-score/) · [Español](https://defensivepedal.tech/es/guides/comprobar-una-puntuacion-de-riesgo-ciclista/) · [Română](https://defensivepedal.tech/ro/guides/cum-verifici-un-scor-de-risc-pentru-biciclisti/)

Source: https://defensivepedal.tech/fr/guides/verifier-un-score-de-risque-velo/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/fr/guides/verifier-un-score-de-risque-velo/#article","headline":"Comment une ville peut-elle vérifier qu'un score de risque vélo est fiable ?","description":"En le confrontant aux blessés graves par trajet, pas aux accidents par rue, avec des données d'accidents et des comptages vélo sur les mêmes rues. Nous l'avons fait pour le score de Defensive Pedal, notre application, avec environ 4 milliards de trajets devant 2 034 sites de comptage dans cinq pays, en publiant aussi ce qui a échoué.","inLanguage":"fr","mainEntityOfPage":"https://defensivepedal.tech/fr/guides/verifier-un-score-de-risque-velo/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-23","dateModified":"2026-12-23"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/fr/guides/verifier-un-score-de-risque-velo/#faq","mainEntity":[{"@type":"Question","name":"Comment une ville peut-elle vérifier qu'un score de risque vélo est fiable ?","acceptedAnswer":{"@type":"Answer","text":"En le confrontant aux blessés graves par trajet, pas aux accidents par rue, avec des données d'accidents et des comptages vélo sur les mêmes rues. Nous l'avons fait pour le score de Defensive Pedal, notre application, avec environ 4 milliards de trajets devant 2 034 sites de comptage dans cinq pays, en publiant aussi ce qui a échoué."}},{"@type":"Question","name":"Pourquoi ne pas comparer le score à une carte des accidents ?","acceptedAnswer":{"@type":"Answer","text":"Un décompte par rue mêle le risque et le nombre de cyclistes. Les nombres sont faibles : dans les données que nous avons utilisées, 1 169 accidents graves ou mortels ont été enregistrés autour de 2 034 sites de comptage, moins d'un par site en moyenne. Rapportez donc à l'exposition : avec des comptages vélo sur les mêmes rues, on peut comparer les blessés graves par trajet sur les rues qu'un score note à risque élevé et sur celles qu'il note à risque faible. Notre guide pourquoi compter les accidents ne mesure pas la sécurité à vélo détaille ce problème."}},{"@type":"Question","name":"Quel résultat la vérification doit-elle utiliser ?","acceptedAnswer":{"@type":"Answer","text":"Testez séparément la fréquence des accidents et leur gravité, car un score peut réussir l'un et échouer l'autre. Nous avons testé les deux : notre score prédit la gravité d'un accident, pas sa survenue. Dans les données officielles d'Allemagne, de Suisse, de Belgique, de France et d'Espagne, les cyclistes étaient environ deux fois plus souvent gravement blessés par trajet sur les routes que le score note le plus mal que sur celles qu'il note le mieux (Severity Without Frequency, en anglais)."}},{"@type":"Question","name":"Faut-il vérifier séparément les rues et les carrefours ?","acceptedAnswer":{"@type":"Answer","text":"Oui. Dans l'UE, en 2023, 33 % des cyclistes tués l'ont été à un carrefour, contre 17 % pour les autres usagers tués, selon la fiche 2025 de la Commission européenne sur les cyclistes (en anglais). Un score testé sur l'un dit peu de l'autre. Notre vérification sur les données d'accidents a confirmé le lien du score avec les blessures graves le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites). Le type de carrefour entre malgré tout dans chaque note."}},{"@type":"Question","name":"Le score mesure-t-il plus que la taille de la route ?","acceptedAnswer":{"@type":"Answer","text":"Vérifiez-le à type de route égal : les grands axes ont un trafic rapide, et tout score qui les note haut paraîtra bon. En Allemagne et en Belgique, les routes où les cyclistes doivent emprunter la piste latérale avaient plus de blessés graves (rapports de taux 1,84 et 2,07), et l'écart a disparu une fois le type de route pris en compte. Les rues allemandes dotées d'aménagements cyclables, de tout type, avaient environ un tiers de blessés graves ou de tués en moins par passage de cycliste (0,64), et ce résultat a tenu après le même contrôle. Puis facteur par facteur : dans notre modèle, pentes raides et revêtements dégradés augmentent la note, mais la vérification n'a trouvé aucun lien mesurable avec les blessures. Nous ne les disons donc pas confirmés."}},{"@type":"Question","name":"Que doit demander une ville avant de se fier à un score ?","acceptedAnswer":{"@type":"Answer","text":"Quel résultat a été testé : la fréquence des accidents, leur gravité, ou les deux ? Les résultats sont-ils calculés par trajet, avec des comptages vélo ? Les rues et les carrefours ont-ils été testés séparément ? Le résultat tient-il après prise en compte du type de route ? Dans quels pays, et sur quelles données ? Les résultats négatifs sont-ils publiés à côté de ceux qui ont tenu ? Les nôtres sont publiés avec un DOI (10.5281/zenodo.23051502) et résumés sur notre page de méthodologie (en anglais). Les données d'accidents ne font pas partie de notre modèle, ce qui en fait un test indépendant."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/fr/guides/verifier-un-score-de-risque-velo/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Accueil","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Guides","item":"https://defensivepedal.tech/fr/guides/"},{"@type":"ListItem","position":3,"name":"Comment une ville peut-elle vérifier qu'un score de risque vélo est fiable ?","item":"https://defensivepedal.tech/fr/guides/verifier-un-score-de-risque-velo/"}]}]}
```
