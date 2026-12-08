---
title: "Une application peut-elle me dire à quel point mon itinéraire à vélo est risqué ?"
description: "Oui, dans certaines limites. Defensive Pedal, notre application, évalue le risque de chaque rue selon plus de 100 facteurs, la classe dans l'un de trois niveaux (risque plus faible, habituel ou élevé) et explique pourquoi un itinéraire est moins risqué. La note indique la gravité qu'a tendance à avoir un accident dans une rue, pas la fréquence des accidents."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Une application peut-elle me dire à quel point mon itinéraire à vélo est risqué ?

Oui, dans certaines limites. Defensive Pedal, notre application, évalue le risque de chaque rue selon plus de 100 facteurs, la classe dans l'un de trois niveaux (risque plus faible, habituel ou élevé) et explique pourquoi un itinéraire est moins risqué. La note indique la gravité qu'a tendance à avoir un accident dans une rue, pas la fréquence des accidents.

Mis à jour le 8 décembre 2026 · Victor Rotariu · [Comment le score est calculé](https://defensivepedal.tech/methodology) (en anglais)

## Qu'est-ce que l'application regarde dans chaque rue ?

La rue elle-même : volume et vitesse du trafic, type de route, aménagements cyclables, géométrie et revêtement, accès légal, intersections et éléments particuliers. La vitesse et le volume du trafic pèsent le plus, et les chiffres de trafic viennent d'un modèle du trafic de chaque rue.

Plus de trafic, une vitesse plus élevée, plus de voies, l'accès des poids lourds et une catégorie de route plus grande font monter la note. Les pistes séparées, les bandes peintes et les routes sans voitures la font baisser, plus ou moins. Ces sens sont des choix de conception de notre modèle ; ils n'ont pas été prouvés un par un.

## Que me dit-elle sur mon itinéraire ?

La note de ses rues. Quand l'application calcule un itinéraire, chaque rue du parcours a l'un des trois niveaux, et l'application explique pourquoi l'itinéraire choisi est moins risqué.

Vous choisissez le détour que vous acceptez pour une rue plus calme, de l'itinéraire le moins risqué à un équilibre avec la vitesse, et vous pouvez le changer à tout moment.

## Puis-je regarder avant d'installer quoi que ce soit ?

Dans 13 villes, oui. Une carte gratuite du risque, rue par rue, s'ouvre dans un navigateur sur [map.defensivepedal.com](https://map.defensivepedal.com/) pour Amsterdam, Bari, Berlin, Brașov, Bucarest, Budapest, Hambourg, Madrid, Milan, Munich, Paris, Riga et Stockholm. Cherchez le trajet que vous faites déjà et regardez s'il emprunte une rue à risque élevé.

Ailleurs, l'application fait l'évaluation quand elle calcule un itinéraire, dans 31 pays européens. Notre guide sur [la façon dont le risque d'un itinéraire s'additionne rue après rue](https://defensivepedal.tech/fr/guides/itineraire-velo-le-plus-sur/) montre ce qui rend un itinéraire moins risqué qu'un autre.

## La note change-t-elle aux heures de pointe ?

Non. Le modèle de trafic ne tient pas compte de l'heure : une rue a la même note à huit heures du matin qu'à minuit. Si vous savez qu'une rue change au fil de la journée, vous savez quelque chose que la note ignore. Notre page sur [ce que ne mesure pas un score de risque pour les cyclistes](https://defensivepedal.tech/fr/guides/ce-que-ne-mesure-pas-un-score-de-risque-velo/) couvre les autres lacunes.

## Jusqu'où se fier à un niveau de risque élevé ?

Jusqu'où va la vérification qui le soutient. Nous avons comparé le score aux données officielles d'accidents de l'Allemagne, de la Suisse, de la Belgique, de la France et de l'Espagne. Sur les routes que le score note le plus mal, les cyclistes étaient environ deux fois plus souvent gravement blessés par trajet que sur celles qu'il note le mieux.

Un niveau de risque élevé dit donc qu'un accident y a tendance à finir plus gravement. Il ne dit pas que les accidents y sont fréquents. Notre vérification a confirmé le lien du score avec les blessures graves le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites). Le type de carrefour entre pourtant dans chaque évaluation.

En dehors de ces cinq pays, Roumanie et Royaume-Uni compris, le score n'a pas été confronté aux données d'accidents. Notre page sur [les preuves derrière nos itinéraires](https://defensivepedal.tech/fr/apps/preuves-itineraires-defensive-pedal-moins-risques/) détaille ce qui a été testé.

## Une note de risque plus faible est-elle une promesse ?

Non. Les niveaux comparent les rues entre elles, et aucune rue n'est sans risque. Rien ne montre encore que changer l'itinéraire d'un cycliste change ce qui lui arrive.

## Ce que cette page ne dit pas

- Nous développons Defensive Pedal : lisez donc cette page comme le point de vue de l'éditeur.

- Notre score de risque prédit la gravité d'un accident, pas sa survenue. Notre vérification sur les données d'accidents a confirmé son lien avec les blessures graves le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites).

- Le sens des facteurs décrit la façon dont notre modèle note les rues, pas des effets mesurés.

- Notre test d'itinéraires distinct (10 149 trajets) a été mené dans des villes roumaines et compare un risque modélisé. Nous n'avons testé que face à Google Maps.

- Ce sont des associations, pas des causes.

- Le casque, l'éclairage et le code de la route ne sont pas traités ici : les règles varient selon les pays, et nous n'avons pas de données propres.

## Questions fréquentes

**Une application peut-elle évaluer mon itinéraire au Royaume-Uni ?** Defensive Pedal note les rues du Royaume-Uni quand elle calcule un itinéraire, mais le score n'y a pas été confronté aux données d'accidents.

**Dois-je éviter toutes les rues à risque élevé ?** C'est à vous de décider. Un risque élevé signifie qu'un accident y a tendance à finir plus gravement que dans une rue moins bien notée. Dans l'application, vous choisissez le détour que vous acceptez pour une rue plus calme.

Defensive Pedal calcule des itinéraires à vélo qui contournent les rues à risque élevé. Gratuit sur [iPhone et Android](https://smartlinkg.vercel.app/get).

## Questions liées

- [Quel est l'itinéraire à vélo le plus sûr ?](https://defensivepedal.tech/fr/guides/itineraire-velo-le-plus-sur/)

- [Que ne mesure pas un score de risque pour les cyclistes ?](https://defensivepedal.tech/fr/guides/ce-que-ne-mesure-pas-un-score-de-risque-velo/)

- [Existe-t-il des preuves que les itinéraires de Defensive Pedal sont moins risqués ?](https://defensivepedal.tech/fr/apps/preuves-itineraires-defensive-pedal-moins-risques/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Sources

- Comment Defensive Pedal note le risque des rues : defensivepedal.tech/methodology (en anglais)

- Cartes du risque Defensive Pedal, map.defensivepedal.com (vérifié le 7 décembre 2026)

- Description de l'application Defensive Pedal (defensivepedal.tech), vérifiée le 6 décembre 2026

- Rotariu V. (2026). Severity Without Frequency: A Multi-Country Validation of a Cycling Routing Risk Score. Zenodo. DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502)

- Test d'itinéraires Defensive Pedal : 10 149 trajets entre des points aléatoires dans des villes roumaines (defensivepedal.tech)

© 2026 Antifragil SRL · [Accueil](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guides](https://defensivepedal.tech/fr/guides/) · [Applications](https://defensivepedal.tech/fr/apps/) · [Méthodologie](https://defensivepedal.tech/methodology) · [À propos](https://defensivepedal.tech/about) · [Confidentialité](https://defensivepedal.tech/privacy) · [Conditions d’utilisation](https://defensivepedal.tech/terms) · [Actualités (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/apps/app-risiko-fahrradroute/) · [English](https://defensivepedal.tech/apps/can-an-app-tell-me-how-risky-my-bike-route-is/) · [Español](https://defensivepedal.tech/es/apps/app-riesgo-ruta-bici/) · [Română](https://defensivepedal.tech/ro/apps/aplicatie-risc-traseu-bicicleta/)

Source: https://defensivepedal.tech/fr/apps/application-risque-itineraire-velo/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/fr/apps/application-risque-itineraire-velo/#article","headline":"Une application peut-elle me dire à quel point mon itinéraire à vélo est risqué ?","description":"Oui, dans certaines limites. Defensive Pedal, notre application, évalue le risque de chaque rue selon plus de 100 facteurs, la classe dans l'un de trois niveaux (risque plus faible, habituel ou élevé) et explique pourquoi un itinéraire est moins risqué. La note indique la gravité qu'a tendance à avoir un accident dans une rue, pas la fréquence des accidents.","inLanguage":"fr","mainEntityOfPage":"https://defensivepedal.tech/fr/apps/application-risque-itineraire-velo/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-08","dateModified":"2026-12-08"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/fr/apps/application-risque-itineraire-velo/#faq","mainEntity":[{"@type":"Question","name":"Une application peut-elle me dire à quel point mon itinéraire à vélo est risqué ?","acceptedAnswer":{"@type":"Answer","text":"Oui, dans certaines limites. Defensive Pedal, notre application, évalue le risque de chaque rue selon plus de 100 facteurs, la classe dans l'un de trois niveaux (risque plus faible, habituel ou élevé) et explique pourquoi un itinéraire est moins risqué. La note indique la gravité qu'a tendance à avoir un accident dans une rue, pas la fréquence des accidents."}},{"@type":"Question","name":"Qu'est-ce que l'application regarde dans chaque rue ?","acceptedAnswer":{"@type":"Answer","text":"La rue elle-même : volume et vitesse du trafic, type de route, aménagements cyclables, géométrie et revêtement, accès légal, intersections et éléments particuliers. La vitesse et le volume du trafic pèsent le plus, et les chiffres de trafic viennent d'un modèle du trafic de chaque rue. Plus de trafic, une vitesse plus élevée, plus de voies, l'accès des poids lourds et une catégorie de route plus grande font monter la note. Les pistes séparées, les bandes peintes et les routes sans voitures la font baisser, plus ou moins. Ces sens sont des choix de conception de notre modèle ; ils n'ont pas été prouvés un par un."}},{"@type":"Question","name":"Que me dit-elle sur mon itinéraire ?","acceptedAnswer":{"@type":"Answer","text":"La note de ses rues. Quand l'application calcule un itinéraire, chaque rue du parcours a l'un des trois niveaux, et l'application explique pourquoi l'itinéraire choisi est moins risqué. Vous choisissez le détour que vous acceptez pour une rue plus calme, de l'itinéraire le moins risqué à un équilibre avec la vitesse, et vous pouvez le changer à tout moment."}},{"@type":"Question","name":"Puis-je regarder avant d'installer quoi que ce soit ?","acceptedAnswer":{"@type":"Answer","text":"Dans 13 villes, oui. Une carte gratuite du risque, rue par rue, s'ouvre dans un navigateur sur map.defensivepedal.com pour Amsterdam, Bari, Berlin, Brașov, Bucarest, Budapest, Hambourg, Madrid, Milan, Munich, Paris, Riga et Stockholm. Cherchez le trajet que vous faites déjà et regardez s'il emprunte une rue à risque élevé. Ailleurs, l'application fait l'évaluation quand elle calcule un itinéraire, dans 31 pays européens. Notre guide sur la façon dont le risque d'un itinéraire s'additionne rue après rue montre ce qui rend un itinéraire moins risqué qu'un autre."}},{"@type":"Question","name":"La note change-t-elle aux heures de pointe ?","acceptedAnswer":{"@type":"Answer","text":"Non. Le modèle de trafic ne tient pas compte de l'heure : une rue a la même note à huit heures du matin qu'à minuit. Si vous savez qu'une rue change au fil de la journée, vous savez quelque chose que la note ignore. Notre page sur ce que ne mesure pas un score de risque pour les cyclistes couvre les autres lacunes."}},{"@type":"Question","name":"Jusqu'où se fier à un niveau de risque élevé ?","acceptedAnswer":{"@type":"Answer","text":"Jusqu'où va la vérification qui le soutient. Nous avons comparé le score aux données officielles d'accidents de l'Allemagne, de la Suisse, de la Belgique, de la France et de l'Espagne. Sur les routes que le score note le plus mal, les cyclistes étaient environ deux fois plus souvent gravement blessés par trajet que sur celles qu'il note le mieux. Un niveau de risque élevé dit donc qu'un accident y a tendance à finir plus gravement. Il ne dit pas que les accidents y sont fréquents. Notre vérification a confirmé le lien du score avec les blessures graves le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites). Le type de carrefour entre pourtant dans chaque évaluation. En dehors de ces cinq pays, Roumanie et Royaume-Uni compris, le score n'a pas été confronté aux données d'accidents. Notre page sur les preuves derrière nos itinéraires détaille ce qui a été testé."}},{"@type":"Question","name":"Une note de risque plus faible est-elle une promesse ?","acceptedAnswer":{"@type":"Answer","text":"Non. Les niveaux comparent les rues entre elles, et aucune rue n'est sans risque. Rien ne montre encore que changer l'itinéraire d'un cycliste change ce qui lui arrive."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/fr/apps/application-risque-itineraire-velo/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Accueil","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Applications","item":"https://defensivepedal.tech/fr/apps/"},{"@type":"ListItem","position":3,"name":"Une application peut-elle me dire à quel point mon itinéraire à vélo est risqué ?","item":"https://defensivepedal.tech/fr/apps/application-risque-itineraire-velo/"}]}]}
```
