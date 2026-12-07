---
title: "Pourquoi mon application me fait-elle passer par de mauvaises petites rues à Londres ?"
description: "Nous ne savons pas quelle application vous utilisez. À vélo dans Londres, une application qui calcule selon le risque peut préférer de petites rues calmes à un grand axe, et celles-ci ne se raccordent pas toujours : Londres est 221e sur 300 villes européennes pour l'accès au quotidien par des rues calmes reliées. Defensive Pedal, notre application, fonctionne ainsi."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Pourquoi mon application me fait-elle passer par de mauvaises petites rues à Londres ?

Nous ne savons pas quelle application vous utilisez. À vélo dans Londres, une application qui calcule selon le risque peut préférer de petites rues calmes à un grand axe, et celles-ci ne se raccordent pas toujours : Londres est 221e sur 300 villes européennes pour l'accès au quotidien par des rues calmes reliées. Defensive Pedal, notre application, fonctionne ainsi.

Mis à jour le 7 décembre 2026 · Victor Rotariu · [Comment le score est calculé](https://defensivepedal.tech/methodology) (en anglais)

## Pourquoi un itinéraire choisirait-il une petite rue plutôt qu'un grand axe ?

Defensive Pedal évalue le risque de chaque rue selon plus de 100 facteurs, et la vitesse et le volume du trafic pèsent le plus. L'évaluation utilise un modèle du trafic que porte chaque rue : une rue résidentielle peu fréquentée est donc en général moins risquée que le grand axe voisin. Un itinéraire qui additionne le risque de chaque rue peut prendre la petite rue même si elle serpente davantage.

Le grand axe n'est pas toujours celui à quitter. Là où une piste séparée des voitures par une bordure ou une barrière le longe, notre modèle évalue la piste à part, et elle est en général peu risquée. À Londres, au moins 12 des 25 grands axes les plus risqués ont une piste cyclable ou une voie partagée sur la plus grande partie de leur longueur.

## Pourquoi le chemin calme est-il morcelé à Londres ?

Dans le Pedalability Index 2026, le Grand Londres est 221e sur 300 pour l'accès : la part de la vie quotidienne que l'on peut atteindre par un réseau relié de rues calmes.

C'est notre lecture, pas une mesure de votre trajet : les rues calmes sont en morceaux, si bien qu'un itinéraire qui s'y tient peut enchaîner plusieurs petites rues et traverser les grands axes au lieu de les suivre. La [page de la ville de Londres](https://defensivepedal.tech/pedalability-index/united-kingdom/london/) (en anglais) donne les chiffres.

## Et si « mauvaises » veut dire nids-de-poule ou revêtement abîmé ?

Les nids-de-poule et les mauvais revêtements augmentent la note de risque d'une rue dans notre modèle, comme les fortes pentes et les rails de train ou de tram. Notre confrontation aux données d'accidents n'a trouvé aucun lien mesurable entre revêtement ou pente et blessures : voyez-les comme un jugement du modèle, pas comme un effet confirmé.

Nos données de rues viennent d'[OpenStreetMap](https://www.openstreetmap.org/about) (en anglais), une carte construite par une communauté de contributeurs et publiée en données ouvertes par l'OpenStreetMap Foundation. Le détail des évaluations dépend de ces données locales : un revêtement abîmé que personne n'a cartographié peut ne pas apparaître dans la note.

## Que faire quand une rue est pire que ce que croit l'application ?

Signalez-la. Dans Defensive Pedal, vous pouvez signaler un danger d'un geste, par exemple un nid-de-poule, un carrefour difficile ou du verre sur la voie, et les autres cyclistes le voient. Les données locales s'améliorent à mesure que les cyclistes signalent des dangers.

Il n'existe pas encore de carte publique du risque, rue par rue, pour Londres ; l'application évalue quand même les rues de Londres quand elle calcule un itinéraire. Si votre itinéraire change aussi sans cesse, voyez [notre page à ce sujet](https://defensivepedal.tech/fr/apps/application-change-mon-itineraire-londres/).

## Puis-je demander un itinéraire plus direct ?

Oui. Vous choisissez jusqu'où vous acceptez de faire un détour pour une rue plus calme, de l'itinéraire le moins risqué à un équilibre avec la vitesse, et pouvez le changer à tout moment. Choisir le trajet direct dans vos réglages réduit le poids que l'itinéraire accorde au risque, il peut donc emprunter davantage de grands axes.

Dans notre test d'itinéraires, sur 10 149 trajets entre des points aléatoires dans des villes roumaines, nos itinéraires étaient en moyenne environ 5 % plus longs que le plus court : à peu près 250 mètres sur 5 km, soit environ une minute à 15 km/h.

## Ce que cette page ne dit pas

- Nous développons Defensive Pedal : lisez donc cette page comme l'avis de son éditeur.

- Le score n'a pas été confronté aux données d'accidents du Royaume-Uni. Notre vérification a utilisé des données d'Allemagne, de Suisse, de Belgique, de France et d'Espagne.

- Le test d'itinéraires a été mené dans des villes roumaines et compare un risque modélisé. Nous n'avons testé que face à Google Maps.

- Notre score de risque prédit la gravité d'un accident, pas sa survenue. Notre confrontation aux données d'accidents a confirmé son lien avec les blessures graves le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites). Le type de carrefour entre quand même dans chaque évaluation.

- Ce sont des associations, pas des causes. Rien ne montre encore que prendre un itinéraire moins risqué change ce qui arrive à un cycliste.

## Questions fréquentes

**Defensive Pedal m'évite-t-elle les rues pleines de nids-de-poule ?** Pas toujours. Les mauvais revêtements augmentent la note d'une rue là où OpenStreetMap les enregistre, mais une rue abîmée que les données ignorent peut quand même se retrouver sur un itinéraire.

**Defensive Pedal fonctionne-t-elle à Londres ?** Oui. Elle fonctionne dans 31 pays européens, dont le Royaume-Uni, et son calcul d'itinéraire est gratuit sur iPhone et Android.

Defensive Pedal calcule des itinéraires à vélo qui contournent les rues à risque élevé. Gratuit sur [iPhone et Android](https://smartlinkg.vercel.app/get).

## Questions liées

- [Is it safe to cycle in London?](https://defensivepedal.tech/pedalability-index/united-kingdom/london/)

- [Mon application change sans cesse mon itinéraire à Londres. Laquelle essayer ?](https://defensivepedal.tech/fr/apps/application-change-mon-itineraire-londres/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Sources

- Pedalability Index 2026, « Three questions, one rank » : defensivepedal.tech/pedalability-index/ (en anglais)

- Modèle de risque routier Defensive Pedal, grands axes du Grand Londres, calculé en novembre–décembre 2026 (méthode : defensivepedal.tech/methodology)

- Comment fonctionne le score, defensivepedal.tech/methodology

- Page d'accueil et FAQ de Defensive Pedal, defensivepedal.tech (consultées le 7 décembre 2026)

- OpenStreetMap, « About » et « Copyright and License », OpenStreetMap Foundation, consulté le 7 décembre 2026 : openstreetmap.org/about

- Page d'accueil de Defensive Pedal, defensivepedal.tech (consultée le 7 décembre 2026)

- Test d'itinéraires Defensive Pedal : 10 149 trajets entre des points aléatoires dans des villes roumaines (defensivepedal.tech)

- Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (validation dans cinq pays ; §3.8 sur les carrefours)

© 2026 Antifragil SRL · [Accueil](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guides](https://defensivepedal.tech/fr/guides/) · [Applications](https://defensivepedal.tech/fr/apps/) · [Méthodologie](https://defensivepedal.tech/methodology) · [À propos](https://defensivepedal.tech/about) · [Confidentialité](https://defensivepedal.tech/privacy) · [Conditions d’utilisation](https://defensivepedal.tech/terms) · [Actualités (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/apps/app-schlechte-seitenstrassen-london/) · [English](https://defensivepedal.tech/apps/app-sends-me-down-bad-back-streets-london/) · [Español](https://defensivepedal.tech/es/apps/app-callejuelas-malas-londres/) · [Română](https://defensivepedal.tech/ro/apps/ma-trimite-prin-stradute-proaste-londra/)

Source: https://defensivepedal.tech/fr/apps/application-mauvaises-petites-rues-londres/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/fr/apps/application-mauvaises-petites-rues-londres/#article","headline":"Pourquoi mon application me fait-elle passer par de mauvaises petites rues à Londres ?","description":"Nous ne savons pas quelle application vous utilisez. À vélo dans Londres, une application qui calcule selon le risque peut préférer de petites rues calmes à un grand axe, et celles-ci ne se raccordent pas toujours : Londres est 221e sur 300 villes européennes pour l'accès au quotidien par des rues calmes reliées. Defensive Pedal, notre application, fonctionne ainsi.","inLanguage":"fr","mainEntityOfPage":"https://defensivepedal.tech/fr/apps/application-mauvaises-petites-rues-londres/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-07","dateModified":"2026-12-07"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/fr/apps/application-mauvaises-petites-rues-londres/#faq","mainEntity":[{"@type":"Question","name":"Pourquoi mon application me fait-elle passer par de mauvaises petites rues à Londres ?","acceptedAnswer":{"@type":"Answer","text":"Nous ne savons pas quelle application vous utilisez. À vélo dans Londres, une application qui calcule selon le risque peut préférer de petites rues calmes à un grand axe, et celles-ci ne se raccordent pas toujours : Londres est 221e sur 300 villes européennes pour l'accès au quotidien par des rues calmes reliées. Defensive Pedal, notre application, fonctionne ainsi."}},{"@type":"Question","name":"Pourquoi un itinéraire choisirait-il une petite rue plutôt qu'un grand axe ?","acceptedAnswer":{"@type":"Answer","text":"Defensive Pedal évalue le risque de chaque rue selon plus de 100 facteurs, et la vitesse et le volume du trafic pèsent le plus. L'évaluation utilise un modèle du trafic que porte chaque rue : une rue résidentielle peu fréquentée est donc en général moins risquée que le grand axe voisin. Un itinéraire qui additionne le risque de chaque rue peut prendre la petite rue même si elle serpente davantage. Le grand axe n'est pas toujours celui à quitter. Là où une piste séparée des voitures par une bordure ou une barrière le longe, notre modèle évalue la piste à part, et elle est en général peu risquée. À Londres, au moins 12 des 25 grands axes les plus risqués ont une piste cyclable ou une voie partagée sur la plus grande partie de leur longueur."}},{"@type":"Question","name":"Pourquoi le chemin calme est-il morcelé à Londres ?","acceptedAnswer":{"@type":"Answer","text":"Dans le Pedalability Index 2026, le Grand Londres est 221e sur 300 pour l'accès : la part de la vie quotidienne que l'on peut atteindre par un réseau relié de rues calmes. C'est notre lecture, pas une mesure de votre trajet : les rues calmes sont en morceaux, si bien qu'un itinéraire qui s'y tient peut enchaîner plusieurs petites rues et traverser les grands axes au lieu de les suivre. La page de la ville de Londres (en anglais) donne les chiffres."}},{"@type":"Question","name":"Et si « mauvaises » veut dire nids-de-poule ou revêtement abîmé ?","acceptedAnswer":{"@type":"Answer","text":"Les nids-de-poule et les mauvais revêtements augmentent la note de risque d'une rue dans notre modèle, comme les fortes pentes et les rails de train ou de tram. Notre confrontation aux données d'accidents n'a trouvé aucun lien mesurable entre revêtement ou pente et blessures : voyez-les comme un jugement du modèle, pas comme un effet confirmé. Nos données de rues viennent d'OpenStreetMap (en anglais), une carte construite par une communauté de contributeurs et publiée en données ouvertes par l'OpenStreetMap Foundation. Le détail des évaluations dépend de ces données locales : un revêtement abîmé que personne n'a cartographié peut ne pas apparaître dans la note."}},{"@type":"Question","name":"Que faire quand une rue est pire que ce que croit l'application ?","acceptedAnswer":{"@type":"Answer","text":"Signalez-la. Dans Defensive Pedal, vous pouvez signaler un danger d'un geste, par exemple un nid-de-poule, un carrefour difficile ou du verre sur la voie, et les autres cyclistes le voient. Les données locales s'améliorent à mesure que les cyclistes signalent des dangers. Il n'existe pas encore de carte publique du risque, rue par rue, pour Londres ; l'application évalue quand même les rues de Londres quand elle calcule un itinéraire. Si votre itinéraire change aussi sans cesse, voyez notre page à ce sujet."}},{"@type":"Question","name":"Puis-je demander un itinéraire plus direct ?","acceptedAnswer":{"@type":"Answer","text":"Oui. Vous choisissez jusqu'où vous acceptez de faire un détour pour une rue plus calme, de l'itinéraire le moins risqué à un équilibre avec la vitesse, et pouvez le changer à tout moment. Choisir le trajet direct dans vos réglages réduit le poids que l'itinéraire accorde au risque, il peut donc emprunter davantage de grands axes. Dans notre test d'itinéraires, sur 10 149 trajets entre des points aléatoires dans des villes roumaines, nos itinéraires étaient en moyenne environ 5 % plus longs que le plus court : à peu près 250 mètres sur 5 km, soit environ une minute à 15 km/h."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/fr/apps/application-mauvaises-petites-rues-londres/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Accueil","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Applications","item":"https://defensivepedal.tech/fr/apps/"},{"@type":"ListItem","position":3,"name":"Pourquoi mon application me fait-elle passer par de mauvaises petites rues à Londres ?","item":"https://defensivepedal.tech/fr/apps/application-mauvaises-petites-rues-londres/"}]}]}
```
