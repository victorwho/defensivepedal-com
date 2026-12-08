---
title: "Le revêtement de la route et les côtes influent-ils sur le risque de blessure à vélo ?"
description: "À vélo, nos données ne permettent pas de le montrer. Defensive Pedal, notre application, note chaque rue selon plus de 100 facteurs ; les pentes raides et les mauvais revêtements augmentent la note. Vérifiés sur des données d'accidents officielles de cinq pays, ni l'un ni l'autre n'a montré de lien mesurable avec les blessures. Cela ne prouve pas l'absence d'effet."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Le revêtement de la route et les côtes influent-ils sur le risque de blessure à vélo ?

À vélo, nos données ne permettent pas de le montrer. Defensive Pedal, notre application, note chaque rue selon plus de 100 facteurs ; les pentes raides et les mauvais revêtements augmentent la note. Vérifiés sur des données d'accidents officielles de cinq pays, ni l'un ni l'autre n'a montré de lien mesurable avec les blessures. Cela ne prouve pas l'absence d'effet.

Mis à jour le 8 décembre 2026 · Victor Rotariu · [Comment le score est calculé](https://defensivepedal.tech/methodology) (en anglais)

## Qu'a trouvé la vérification sur les pentes et le revêtement ?

Nous avons vérifié le score de risque sur les données officielles d'accidents d'Allemagne, de Suisse, de Belgique, de France et d'Espagne. Sur les routes qu'il note le plus mal, les cyclistes étaient environ deux fois plus souvent gravement blessés par trajet que sur celles qu'il note le mieux. Le score prédit la gravité d'un accident, pas sa survenue.

La pente et le revêtement font partie de ses entrées, et pour ces deux-là la vérification n'a trouvé aucun lien mesurable avec les blessures. Nous avons publié ce résultat avec le reste de l'analyse dans [Severity Without Frequency](https://doi.org/10.5281/zenodo.23051502) (en anglais).

## « Aucun lien mesurable », cela veut-il dire que les côtes et les routes abîmées ne comptent pas ?

Non. Cela veut dire que notre vérification n'a pas trouvé de lien dans ces données. Elle ne montre pas qu'il n'y en a aucun, et une vérification peut passer à côté d'un petit effet.

D'autres travaux en ont trouvé un pour les pentes. [L'étude de Teschke et ses collègues de 2012 à Toronto et Vancouver](https://pmc.ncbi.nlm.nih.gov/articles/PMC3519333) (American Journal of Public Health, en anglais) a comparé les lieux où 690 cyclistes ont été blessés à d'autres points des mêmes trajets. Les descentes allaient de pair avec une probabilité de blessure plus élevée (rapport de cotes de 2,3). C'est une étude observationnelle menée dans deux villes canadiennes : elle montre une association, pas une cause, et elle n'a pas testé notre score.

## Pourquoi la note en tient-elle encore compte ?

Ils font partie du modèle. Les montées et les descentes raides augmentent la note d'une rue, tout comme les nids-de-poule et les mauvais revêtements. Un itinéraire qui évite une forte montée suit donc les entrées du modèle, pas un résultat confirmé sur les blessures.

La vitesse et le volume du trafic pèsent le plus dans la note. La liste complète des facteurs se trouve sur [Comment fonctionne le score](https://defensivepedal.tech/methodology) (en anglais).

## En quoi est-ce différent de ce que nous avons trouvé pour le trafic ?

Le score dans son ensemble, où la vitesse et le volume du trafic pèsent le plus, a bien montré un lien avec les blessures graves. Notre vérification sur les données d'accidents a confirmé ce lien le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites). Le type de carrefour entre malgré tout dans chaque note.

Notre guide [les routes à fort trafic provoquent-elles plus d'accidents, ou des accidents plus graves ?](https://defensivepedal.tech/fr/guides/routes-a-fort-trafic-plus-d-accidents-ou-plus-graves/) traite la question du trafic.

## Que faire des côtes et des nids-de-poule sur mon trajet ?

Si les côtes vous gênent, réglez une fois l'application pour les éviter : chaque itinéraire suit ce réglage.

Pour un nid-de-poule, un geste suffit à le signaler, et les autres cyclistes le voient. L'application affiche des alertes pendant le trajet. Le niveau de détail des notes dépend des données OpenStreetMap locales, qui s'améliorent à mesure que les cyclistes signalent des dangers.

Pour 13 villes, une carte gratuite des risques, rue par rue, est sur [map.defensivepedal.com](https://map.defensivepedal.com/).

## Ce que cette page ne dit pas

- Nous développons Defensive Pedal : lisez donc ce qui la concerne comme l'avis de son éditeur.

- La pente et le revêtement augmentent une note dans notre modèle, mais la vérification sur les données d'accidents n'a trouvé aucun lien mesurable entre l'un ou l'autre et les blessures. L'absence de lien mesurable n'est pas la preuve d'une absence d'effet.

- Notre score de risque prédit la gravité d'un accident, pas sa survenue. Notre vérification sur les données d'accidents a confirmé son lien avec les blessures graves le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites).

- Ce sont des associations, pas des causes.

- En dehors de l'Allemagne, de la Suisse, de la Belgique, de la France et de l'Espagne, le score n'a pas été vérifié sur des données d'accidents.

- Notre test d'itinéraires, distinct, a été mené dans des villes roumaines et compare un risque modélisé. Nous n'avons testé que face à Google Maps.

- Le casque, l'éclairage, le code de la route et les priorités sont laissés de côté : les règles changent d'un pays à l'autre et nous n'avons pas de données propres à leur sujet.

## Questions fréquentes

**Une rue en pente est-elle notée plus risquée qu'une rue plate ?** Dans notre modèle, une montée ou une descente raide augmente la note d'une rue. La vitesse et le volume du trafic pèsent le plus.

**L'application m'évite-t-elle les nids-de-poule ?** Pas toujours. Un mauvais revêtement augmente la note là où OpenStreetMap l'enregistre ; une rue abîmée absente des données peut se retrouver sur un itinéraire.

Defensive Pedal calcule des itinéraires à vélo qui contournent les rues à risque élevé. Gratuit sur [iPhone et Android](https://smartlinkg.vercel.app/get).

## Questions liées

- [Les routes à fort trafic provoquent-elles plus d'accidents, ou des accidents plus graves ?](https://defensivepedal.tech/fr/guides/routes-a-fort-trafic-plus-d-accidents-ou-plus-graves/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Sources

- Rotariu V. (2026). Severity Without Frequency: A Multi-Country Validation of a Cycling Routing Risk Score. Zenodo. DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502)

- How Defensive Pedal scores street risk (en anglais) : defensivepedal.tech/methodology

- Teschke K, Harris MA, Reynolds CCO, et al. 'Route infrastructure and the risk of injuries to bicyclists: a case-crossover study', American Journal of Public Health 102(12):2336-2343, 2012. DOI [10.2105/AJPH.2012.300762](https://doi.org/10.2105/AJPH.2012.300762)

- Cartes des risques Defensive Pedal (map.defensivepedal.com) et description de l'application (defensivepedal.tech), consultées le 6 décembre 2026

- Test d'itinéraires Defensive Pedal : 10 149 trajets entre des points aléatoires dans des villes roumaines (defensivepedal.tech)

© 2026 Antifragil SRL · [Accueil](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guides](https://defensivepedal.tech/fr/guides/) · [Applications](https://defensivepedal.tech/fr/apps/) · [Méthodologie](https://defensivepedal.tech/methodology) · [À propos](https://defensivepedal.tech/about) · [Confidentialité](https://defensivepedal.tech/privacy) · [Conditions d’utilisation](https://defensivepedal.tech/terms) · [Actualités (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/guides/strassenbelag-und-steigungen-verletzungsrisiko/) · [English](https://defensivepedal.tech/guides/do-road-surface-and-hills-affect-cycling-risk/) · [Español](https://defensivepedal.tech/es/guides/firme-y-cuestas-riesgo-de-lesion-en-bici/) · [Română](https://defensivepedal.tech/ro/guides/suprafata-drumului-si-panta-risc-pe-bicicleta/)

Source: https://defensivepedal.tech/fr/guides/revetement-et-cotes-risque-de-blessure-a-velo/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/fr/guides/revetement-et-cotes-risque-de-blessure-a-velo/#article","headline":"Le revêtement de la route et les côtes influent-ils sur le risque de blessure à vélo ?","description":"À vélo, nos données ne permettent pas de le montrer. Defensive Pedal, notre application, note chaque rue selon plus de 100 facteurs ; les pentes raides et les mauvais revêtements augmentent la note. Vérifiés sur des données d'accidents officielles de cinq pays, ni l'un ni l'autre n'a montré de lien mesurable avec les blessures. Cela ne prouve pas l'absence d'effet.","inLanguage":"fr","mainEntityOfPage":"https://defensivepedal.tech/fr/guides/revetement-et-cotes-risque-de-blessure-a-velo/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-08","dateModified":"2026-12-08"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/fr/guides/revetement-et-cotes-risque-de-blessure-a-velo/#faq","mainEntity":[{"@type":"Question","name":"Le revêtement de la route et les côtes influent-ils sur le risque de blessure à vélo ?","acceptedAnswer":{"@type":"Answer","text":"À vélo, nos données ne permettent pas de le montrer. Defensive Pedal, notre application, note chaque rue selon plus de 100 facteurs ; les pentes raides et les mauvais revêtements augmentent la note. Vérifiés sur des données d'accidents officielles de cinq pays, ni l'un ni l'autre n'a montré de lien mesurable avec les blessures. Cela ne prouve pas l'absence d'effet."}},{"@type":"Question","name":"Qu'a trouvé la vérification sur les pentes et le revêtement ?","acceptedAnswer":{"@type":"Answer","text":"Nous avons vérifié le score de risque sur les données officielles d'accidents d'Allemagne, de Suisse, de Belgique, de France et d'Espagne. Sur les routes qu'il note le plus mal, les cyclistes étaient environ deux fois plus souvent gravement blessés par trajet que sur celles qu'il note le mieux. Le score prédit la gravité d'un accident, pas sa survenue. La pente et le revêtement font partie de ses entrées, et pour ces deux-là la vérification n'a trouvé aucun lien mesurable avec les blessures. Nous avons publié ce résultat avec le reste de l'analyse dans Severity Without Frequency (en anglais)."}},{"@type":"Question","name":"« Aucun lien mesurable », cela veut-il dire que les côtes et les routes abîmées ne comptent pas ?","acceptedAnswer":{"@type":"Answer","text":"Non. Cela veut dire que notre vérification n'a pas trouvé de lien dans ces données. Elle ne montre pas qu'il n'y en a aucun, et une vérification peut passer à côté d'un petit effet. D'autres travaux en ont trouvé un pour les pentes. L'étude de Teschke et ses collègues de 2012 à Toronto et Vancouver (American Journal of Public Health, en anglais) a comparé les lieux où 690 cyclistes ont été blessés à d'autres points des mêmes trajets. Les descentes allaient de pair avec une probabilité de blessure plus élevée (rapport de cotes de 2,3). C'est une étude observationnelle menée dans deux villes canadiennes : elle montre une association, pas une cause, et elle n'a pas testé notre score."}},{"@type":"Question","name":"Pourquoi la note en tient-elle encore compte ?","acceptedAnswer":{"@type":"Answer","text":"Ils font partie du modèle. Les montées et les descentes raides augmentent la note d'une rue, tout comme les nids-de-poule et les mauvais revêtements. Un itinéraire qui évite une forte montée suit donc les entrées du modèle, pas un résultat confirmé sur les blessures. La vitesse et le volume du trafic pèsent le plus dans la note. La liste complète des facteurs se trouve sur Comment fonctionne le score (en anglais)."}},{"@type":"Question","name":"En quoi est-ce différent de ce que nous avons trouvé pour le trafic ?","acceptedAnswer":{"@type":"Answer","text":"Le score dans son ensemble, où la vitesse et le volume du trafic pèsent le plus, a bien montré un lien avec les blessures graves. Notre vérification sur les données d'accidents a confirmé ce lien le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites). Le type de carrefour entre malgré tout dans chaque note. Notre guide les routes à fort trafic provoquent-elles plus d'accidents, ou des accidents plus graves ? traite la question du trafic."}},{"@type":"Question","name":"Que faire des côtes et des nids-de-poule sur mon trajet ?","acceptedAnswer":{"@type":"Answer","text":"Si les côtes vous gênent, réglez une fois l'application pour les éviter : chaque itinéraire suit ce réglage. Pour un nid-de-poule, un geste suffit à le signaler, et les autres cyclistes le voient. L'application affiche des alertes pendant le trajet. Le niveau de détail des notes dépend des données OpenStreetMap locales, qui s'améliorent à mesure que les cyclistes signalent des dangers. Pour 13 villes, une carte gratuite des risques, rue par rue, est sur map.defensivepedal.com."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/fr/guides/revetement-et-cotes-risque-de-blessure-a-velo/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Accueil","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Guides","item":"https://defensivepedal.tech/fr/guides/"},{"@type":"ListItem","position":3,"name":"Le revêtement de la route et les côtes influent-ils sur le risque de blessure à vélo ?","item":"https://defensivepedal.tech/fr/guides/revetement-et-cotes-risque-de-blessure-a-velo/"}]}]}
```
