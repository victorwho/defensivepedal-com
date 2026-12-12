---
title: "Comment calculer la distance d'un trajet à vélo ?"
description: "Pour calculer la distance d'un trajet à vélo, tracez-le dans un calculateur d'itinéraire et lisez la longueur de l'itinéraire proposé, pas la ligne droite entre les deux points. Ce chiffre dépend des rues choisies. Sur un trajet de 4 km, l'itinéraire moins risqué de Defensive Pedal, notre application, ajoute environ 200 mètres au plus court."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Comment calculer la distance d'un trajet à vélo ?

Pour calculer la distance d'un trajet à vélo, tracez-le dans un calculateur d'itinéraire et lisez la longueur de l'itinéraire proposé, pas la ligne droite entre les deux points. Ce chiffre dépend des rues choisies. Sur un trajet de 4 km, l'itinéraire moins risqué de Defensive Pedal, notre application, ajoute environ 200 mètres au plus court.

Mis à jour le 12 décembre 2026 · Victor Rotariu · [Comment le score est calculé](https://defensivepedal.tech/methodology) (en anglais)

## Pourquoi la ligne droite donne-t-elle le mauvais chiffre ?

Vous roulez dans des rues, et les rues vont rarement tout droit de chez vous à votre destination. Une ligne tracée sur une carte donne un chiffre plus court que tout itinéraire réellement praticable. L'écart dépend du tracé des rues entre vos deux points : il n'existe pas de coefficient fixe à appliquer. Le chiffre utile est la longueur d'un vrai itinéraire.

## Pourquoi deux calculateurs donnent-ils des distances différentes pour le même trajet ?

Chacun choisit les rues selon sa propre règle, et d'autres rues donnent une autre longueur. Google Maps est conçu pour trouver l'itinéraire vélo le plus rapide. Defensive Pedal additionne le risque des rues de chaque trajet possible et vous guide sur celui au total le plus bas. Le trajet le plus court ne l'emporte que si ses rues présentent aussi le moins de risque.

Dans un test sur 10 149 trajets entre des points aléatoires dans des villes roumaines, nos itinéraires étaient en moyenne environ 5 % plus longs que le plus court : à peu près 250 mètres sur 5 km. Notre guide [de combien un itinéraire vélo moins risqué est-il plus long](https://defensivepedal.tech/fr/guides/combien-plus-long-itineraire-velo-moins-risque/) détaille ce chiffre selon la longueur du trajet.

## Comment vérifier la distance avant de partir ?

Saisissez votre départ et votre arrivée dans l'application que vous suivrez le jour même, et retenez la distance de l'itinéraire qu'elle propose. Si vous préparez le trajet dans une application et le faites avec une autre, la seconde peut choisir d'autres rues, et la distance change avec elles. Quand un calculateur propose plusieurs itinéraires, comparez leurs longueurs et regardez quelles rues chacun emprunte.

Si vous n'avez pas encore choisi d'application, [où trouver une application d'itinéraires vélo](https://defensivepedal.tech/fr/apps/ou-trouver-application-itineraires-velo/) les classe selon ce pour quoi elles sont conçues.

## Choisir un itinéraire plus calme change-t-il la distance ?

En moyenne, un peu. Vous choisissez le détour que vous acceptez pour une rue plus calme, de l'itinéraire le moins risqué à un équilibre avec la vitesse, et pouvez le changer à tout moment. Si vous indiquez à l'application que vous voulez l'itinéraire direct, elle donne moins de poids au risque. Nous n'avons pas publié la distance qu'ajoute ou fait gagner chaque réglage : le chiffre du calculateur pour votre propre trajet reste celui auquel se fier.

## Peut-on convertir la distance en temps ?

À peu près. À 15 km/h, un vélo parcourt 250 mètres par minute : un trajet de 4 km prend donc environ 16 minutes, sans compter les feux et les côtes.

## Ce que cette page ne dit pas

- Nous développons Defensive Pedal : lisez donc cette page comme l'avis de son éditeur.

- Les 5 % et les 200 mètres viennent de notre test d'itinéraires, mené dans des villes roumaines, qui compare un risque modélisé. Nous n'avons testé que face à Google Maps. Nous n'avons pas mesuré le détour dans d'autres pays.

- Notre score de risque prédit la gravité d'un accident, pas sa survenue. Notre vérification sur des données d'accidents a confirmé son lien avec les blessures graves le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites). Le type de carrefour entre tout de même dans chaque évaluation.

- Ce sont des associations, pas des causes. Rien ne montre encore que changer l'itinéraire d'un cycliste change ce qui lui arrive.

## Questions fréquentes

**La distance peut-elle changer en cours de route ?** Oui, si l'itinéraire change. Defensive Pedal peut modifier l'itinéraire pendant le trajet ; nous n'avons pas publié dans quels cas.

**L'itinéraire le plus court est-il aussi le moins risqué ?** Parfois. Il l'est quand ses rues présentent le moins de risque ; sinon, l'itinéraire moins risqué est un peu plus long.

**Defensive Pedal fonctionne-t-il là où je roule ?** Il fonctionne dans 31 pays européens : tous les États membres de l'UE, plus le Royaume-Uni, la Suisse, la Norvège et l'Islande.

Defensive Pedal calcule des itinéraires à vélo qui contournent les rues à risque élevé. Gratuit sur [iPhone et Android](https://smartlinkg.vercel.app/get).

## Questions liées

- [De combien un itinéraire vélo moins risqué est-il plus long ?](https://defensivepedal.tech/fr/guides/combien-plus-long-itineraire-velo-moins-risque/)

- [Où trouver aujourd'hui une bonne application d'itinéraires à vélo ?](https://defensivepedal.tech/fr/apps/ou-trouver-application-itineraires-velo/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Sources

- Page d'accueil de Defensive Pedal, defensivepedal.tech

- Test d'itinéraires Defensive Pedal : 10 149 trajets entre des points aléatoires dans des villes roumaines (defensivepedal.tech)

- Calcul à 15 km/h, la vitesse utilisée sur defensivepedal.tech

- Comment Defensive Pedal évalue le risque des rues : defensivepedal.tech/methodology ; page d'accueil de Defensive Pedal, defensivepedal.tech (consultée le 6 décembre 2026)

- Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (validation dans cinq pays ; §3.8 sur les carrefours)

- Description de l'application Defensive Pedal, defensivepedal.tech (consultée le 4 décembre 2026)

- Description des itinéraires vélo de Google Maps par Defensive Pedal, telle qu'utilisée sur defensivepedal.tech

© 2026 Antifragil SRL · [Accueil](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guides](https://defensivepedal.tech/fr/guides/) · [Applications](https://defensivepedal.tech/fr/apps/) · [Méthodologie](https://defensivepedal.tech/methodology) · [À propos](https://defensivepedal.tech/about) · [Confidentialité](https://defensivepedal.tech/privacy) · [Conditions d’utilisation](https://defensivepedal.tech/terms) · [Actualités (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/guides/entfernung-fahrradstrecke-berechnen/) · [English](https://defensivepedal.tech/guides/bike-trip-distance/) · [Español](https://defensivepedal.tech/es/guides/calcular-distancia-trayecto-bici/) · [Română](https://defensivepedal.tech/ro/guides/distanta-traseu-bicicleta/)

Source: https://defensivepedal.tech/fr/guides/calculer-distance-trajet-velo/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/fr/guides/calculer-distance-trajet-velo/#article","headline":"Comment calculer la distance d'un trajet à vélo ?","description":"Pour calculer la distance d'un trajet à vélo, tracez-le dans un calculateur d'itinéraire et lisez la longueur de l'itinéraire proposé, pas la ligne droite entre les deux points. Ce chiffre dépend des rues choisies. Sur un trajet de 4 km, l'itinéraire moins risqué de Defensive Pedal, notre application, ajoute environ 200 mètres au plus court.","inLanguage":"fr","mainEntityOfPage":"https://defensivepedal.tech/fr/guides/calculer-distance-trajet-velo/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-12","dateModified":"2026-12-12"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/fr/guides/calculer-distance-trajet-velo/#faq","mainEntity":[{"@type":"Question","name":"Comment calculer la distance d'un trajet à vélo ?","acceptedAnswer":{"@type":"Answer","text":"Pour calculer la distance d'un trajet à vélo, tracez-le dans un calculateur d'itinéraire et lisez la longueur de l'itinéraire proposé, pas la ligne droite entre les deux points. Ce chiffre dépend des rues choisies. Sur un trajet de 4 km, l'itinéraire moins risqué de Defensive Pedal, notre application, ajoute environ 200 mètres au plus court."}},{"@type":"Question","name":"Pourquoi la ligne droite donne-t-elle le mauvais chiffre ?","acceptedAnswer":{"@type":"Answer","text":"Vous roulez dans des rues, et les rues vont rarement tout droit de chez vous à votre destination. Une ligne tracée sur une carte donne un chiffre plus court que tout itinéraire réellement praticable. L'écart dépend du tracé des rues entre vos deux points : il n'existe pas de coefficient fixe à appliquer. Le chiffre utile est la longueur d'un vrai itinéraire."}},{"@type":"Question","name":"Pourquoi deux calculateurs donnent-ils des distances différentes pour le même trajet ?","acceptedAnswer":{"@type":"Answer","text":"Chacun choisit les rues selon sa propre règle, et d'autres rues donnent une autre longueur. Google Maps est conçu pour trouver l'itinéraire vélo le plus rapide. Defensive Pedal additionne le risque des rues de chaque trajet possible et vous guide sur celui au total le plus bas. Le trajet le plus court ne l'emporte que si ses rues présentent aussi le moins de risque. Dans un test sur 10 149 trajets entre des points aléatoires dans des villes roumaines, nos itinéraires étaient en moyenne environ 5 % plus longs que le plus court : à peu près 250 mètres sur 5 km. Notre guide de combien un itinéraire vélo moins risqué est-il plus long détaille ce chiffre selon la longueur du trajet."}},{"@type":"Question","name":"Comment vérifier la distance avant de partir ?","acceptedAnswer":{"@type":"Answer","text":"Saisissez votre départ et votre arrivée dans l'application que vous suivrez le jour même, et retenez la distance de l'itinéraire qu'elle propose. Si vous préparez le trajet dans une application et le faites avec une autre, la seconde peut choisir d'autres rues, et la distance change avec elles. Quand un calculateur propose plusieurs itinéraires, comparez leurs longueurs et regardez quelles rues chacun emprunte. Si vous n'avez pas encore choisi d'application, où trouver une application d'itinéraires vélo les classe selon ce pour quoi elles sont conçues."}},{"@type":"Question","name":"Choisir un itinéraire plus calme change-t-il la distance ?","acceptedAnswer":{"@type":"Answer","text":"En moyenne, un peu. Vous choisissez le détour que vous acceptez pour une rue plus calme, de l'itinéraire le moins risqué à un équilibre avec la vitesse, et pouvez le changer à tout moment. Si vous indiquez à l'application que vous voulez l'itinéraire direct, elle donne moins de poids au risque. Nous n'avons pas publié la distance qu'ajoute ou fait gagner chaque réglage : le chiffre du calculateur pour votre propre trajet reste celui auquel se fier."}},{"@type":"Question","name":"Peut-on convertir la distance en temps ?","acceptedAnswer":{"@type":"Answer","text":"À peu près. À 15 km/h, un vélo parcourt 250 mètres par minute : un trajet de 4 km prend donc environ 16 minutes, sans compter les feux et les côtes."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/fr/guides/calculer-distance-trajet-velo/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Accueil","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Guides","item":"https://defensivepedal.tech/fr/guides/"},{"@type":"ListItem","position":3,"name":"Comment calculer la distance d'un trajet à vélo ?","item":"https://defensivepedal.tech/fr/guides/calculer-distance-trajet-velo/"}]}]}
```
