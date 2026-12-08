---
title: "Comment une ville peut-elle repérer ses rues les plus dangereuses pour les cyclistes sans attendre les données d'accidents ?"
description: "En notant chaque rue d'après sa conception et son trafic, plutôt que d'après les accidents déjà enregistrés. Defensive Pedal, notre application, note chaque rue pour le vélo selon plus de 100 facteurs, la vitesse et le volume du trafic pesant le plus : une ville obtient une note de risque même pour les rues sans accident enregistré."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Comment une ville peut-elle repérer ses rues les plus dangereuses pour les cyclistes sans attendre les données d'accidents ?

En notant chaque rue d'après sa conception et son trafic, plutôt que d'après les accidents déjà enregistrés. Defensive Pedal, notre application, note chaque rue pour le vélo selon plus de 100 facteurs, la vitesse et le volume du trafic pesant le plus : une ville obtient une note de risque même pour les rues sans accident enregistré.

Mis à jour le 8 décembre 2026 · Victor Rotariu · [Comment le score est calculé](https://defensivepedal.tech/methodology) (en anglais)

## Pourquoi les données d'accidents sont-elles lentes pour repérer les rues à risque élevé ?

Une rue n'entre dans les fichiers d'accidents qu'une fois que quelqu'un y a été blessé, et les chiffres arrivent tard. Pour une seule rue, les nombres sont faibles. Dans les données ayant servi à vérifier notre score, 1 169 accidents graves ou mortels ont été enregistrés autour de 2 034 sites de comptage vélo répartis dans 13 régions : moins d'un par site en moyenne.

Une rue vide sur une carte des accidents en dit donc peu : peu de gens y roulent peut-être, ou ses accidents n'ont pas été déclarés. Notre guide [pourquoi compter les accidents ne mesure pas la sécurité à vélo](https://defensivepedal.tech/fr/guides/pourquoi-compter-les-accidents-ne-mesure-pas-la-securite-a-velo/) traite l'autre problème des décomptes.

## Que peut mesurer une ville à la place ?

La rue elle-même, connue avant tout blessé. Notre modèle note chaque rue d'après ses caractéristiques ; la vitesse et le volume du trafic pèsent le plus. Plus de trafic, une vitesse plus élevée, plus de voies, l'accès des poids lourds et une catégorie de route plus importante augmentent la note. Les pistes séparées, les bandes peintes et les voies sans voitures la baissent, dans des proportions différentes. Le type de carrefour la modifie.

## Une rue sans accident enregistré reçoit-elle aussi une note ?

Oui. Le modèle a besoin de la route, pas de son historique : il note aussi les rues évitées aujourd'hui à vélo. Un axe rapide à plusieurs voies, avec peu de cyclistes et peu d'accidents enregistrés, ressort quand même à risque élevé.

Le détail des notes dépend des données OpenStreetMap locales, qui s'améliorent avec les signalements des cyclistes.

## Comment savoir si la note veut dire quelque chose ?

Nous l'avons vérifiée sur les données officielles d'accidents de cinq pays : Allemagne, Suisse, Belgique, France et Espagne. Sur les routes que le score note le plus mal, les cyclistes étaient environ deux fois plus souvent gravement blessés par trajet que sur celles qu'il note le mieux ([Severity Without Frequency](https://doi.org/10.5281/zenodo.23051502), en anglais).

Le score prédit la gravité d'un accident, pas sa survenue : il montre où les conséquences seraient les plus graves, pas où les accidents sont les plus fréquents. Notre vérification sur les données d'accidents a confirmé le lien du score avec les blessures graves le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites). Le type de carrefour entre malgré tout dans chaque note.

## Que propose Defensive Pedal aux villes ?

Notre [page pour les villes](https://defensivepedal.tech/cities) (en anglais) présente quatre offres. Un briefing gratuit de 20 minutes donne le rang de votre ville, ce qui la freine et trois rues à examiner. Une Street Risk Review ajoute une carte des risques rue par rue, un projet d'aménagement passé dans un simulateur de planification et un court rapport pour le conseil municipal. Un Pilot passe un plan entier dans le simulateur ; la Planning Platform donne à votre équipe le simulateur et une notation annuelle. Hors briefing, les prix sont sur demande.

Des cartes gratuites des risques, rue par rue, couvrent 13 villes sur [map.defensivepedal.com](https://map.defensivepedal.com/). Le [Pedalability Index](https://defensivepedal.tech/pedalability-index/) (en anglais) applique le même modèle à 300 villes européennes ; un score plus élevé signifie un risque évalué plus faible.

## Ce que cette page ne dit pas

- Nous développons Defensive Pedal et vendons ce travail aux villes : lisez ce qui la concerne comme l'avis de son éditeur.

- Le score prédit la gravité d'un accident, pas sa survenue. Notre vérification sur les données d'accidents a confirmé son lien avec les blessures graves le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites).

- Ce sont des associations, pas des causes. Rien ne montre encore que changer l'itinéraire d'un cycliste, ou réaménager une rue, change ce qui arrive.

- La vérification a porté sur cinq pays. Ailleurs, y compris au Royaume-Uni et en Roumanie, le score n'a pas été vérifié sur des données d'accidents.

- Le test d'itinéraires de l'application a été mené dans des villes roumaines et compare un risque modélisé. Nous n'avons testé que face à Google Maps.

- Le casque, l'éclairage, le code de la route et les priorités sont laissés de côté : les règles changent d'un pays à l'autre et nous n'avons pas de données propres à leur sujet.

## Questions fréquentes

**Une ville doit-elle cesser de collecter les données d'accidents ?** Non. Elles montrent où des personnes ont été blessées, et nous vérifions le score sur elles. Le score couvre les rues dont elles ne disent rien.

**Le score peut-il dire où aura lieu le prochain accident ?** Non. Il prédit la gravité d'un accident, pas sa survenue.

Defensive Pedal calcule des itinéraires à vélo qui contournent les rues à risque élevé. Gratuit sur [iPhone et Android](https://smartlinkg.vercel.app/get).

## Questions liées

- [Pourquoi ne peut-on pas mesurer la sécurité à vélo simplement en comptant les accidents ?](https://defensivepedal.tech/fr/guides/pourquoi-compter-les-accidents-ne-mesure-pas-la-securite-a-velo/)

- [Street-level cycling risk and planning simulator for cities](https://defensivepedal.tech/cities)

- [Pedalability Index 2026: 300 European cities ranked by cycling risk](https://defensivepedal.tech/pedalability-index/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Sources

- Comment Defensive Pedal note le risque des rues : defensivepedal.tech/methodology (en anglais)

- Defensive Pedal pour les villes : defensivepedal.tech/cities (en anglais), consulté le 8 décembre 2026

- Comment Defensive Pedal note le risque des rues, tableau de validation : defensivepedal.tech/methodology (en anglais)

- Rotariu V. (2026). Severity Without Frequency: A Multi-Country Validation of a Cycling Routing Risk Score. Zenodo. DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502)

- Cartes des risques Defensive Pedal (map.defensivepedal.com) et Pedalability Index (defensivepedal.tech/pedalability-index/), consultés le 8 décembre 2026

© 2026 Antifragil SRL · [Accueil](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guides](https://defensivepedal.tech/fr/guides/) · [Applications](https://defensivepedal.tech/fr/apps/) · [Méthodologie](https://defensivepedal.tech/methodology) · [À propos](https://defensivepedal.tech/about) · [Confidentialité](https://defensivepedal.tech/privacy) · [Conditions d’utilisation](https://defensivepedal.tech/terms) · [Actualités (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/guides/gefaehrliche-strassen-radverkehr-ohne-unfalldaten/) · [English](https://defensivepedal.tech/guides/find-dangerous-streets-for-cyclists-without-crash-data/) · [Español](https://defensivepedal.tech/es/guides/calles-peligrosas-bici-sin-datos-de-accidentes/) · [Română](https://defensivepedal.tech/ro/guides/strazi-riscante-fara-date-despre-accidente/)

Source: https://defensivepedal.tech/fr/guides/rues-dangereuses-velo-sans-donnees-accidents/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/fr/guides/rues-dangereuses-velo-sans-donnees-accidents/#article","headline":"Comment une ville peut-elle repérer ses rues les plus dangereuses pour les cyclistes sans attendre les données d'accidents ?","description":"En notant chaque rue d'après sa conception et son trafic, plutôt que d'après les accidents déjà enregistrés. Defensive Pedal, notre application, note chaque rue pour le vélo selon plus de 100 facteurs, la vitesse et le volume du trafic pesant le plus : une ville obtient une note de risque même pour les rues sans accident enregistré.","inLanguage":"fr","mainEntityOfPage":"https://defensivepedal.tech/fr/guides/rues-dangereuses-velo-sans-donnees-accidents/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-08","dateModified":"2026-12-08"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/fr/guides/rues-dangereuses-velo-sans-donnees-accidents/#faq","mainEntity":[{"@type":"Question","name":"Comment une ville peut-elle repérer ses rues les plus dangereuses pour les cyclistes sans attendre les données d'accidents ?","acceptedAnswer":{"@type":"Answer","text":"En notant chaque rue d'après sa conception et son trafic, plutôt que d'après les accidents déjà enregistrés. Defensive Pedal, notre application, note chaque rue pour le vélo selon plus de 100 facteurs, la vitesse et le volume du trafic pesant le plus : une ville obtient une note de risque même pour les rues sans accident enregistré."}},{"@type":"Question","name":"Pourquoi les données d'accidents sont-elles lentes pour repérer les rues à risque élevé ?","acceptedAnswer":{"@type":"Answer","text":"Une rue n'entre dans les fichiers d'accidents qu'une fois que quelqu'un y a été blessé, et les chiffres arrivent tard. Pour une seule rue, les nombres sont faibles. Dans les données ayant servi à vérifier notre score, 1 169 accidents graves ou mortels ont été enregistrés autour de 2 034 sites de comptage vélo répartis dans 13 régions : moins d'un par site en moyenne. Une rue vide sur une carte des accidents en dit donc peu : peu de gens y roulent peut-être, ou ses accidents n'ont pas été déclarés. Notre guide pourquoi compter les accidents ne mesure pas la sécurité à vélo traite l'autre problème des décomptes."}},{"@type":"Question","name":"Que peut mesurer une ville à la place ?","acceptedAnswer":{"@type":"Answer","text":"La rue elle-même, connue avant tout blessé. Notre modèle note chaque rue d'après ses caractéristiques ; la vitesse et le volume du trafic pèsent le plus. Plus de trafic, une vitesse plus élevée, plus de voies, l'accès des poids lourds et une catégorie de route plus importante augmentent la note. Les pistes séparées, les bandes peintes et les voies sans voitures la baissent, dans des proportions différentes. Le type de carrefour la modifie."}},{"@type":"Question","name":"Une rue sans accident enregistré reçoit-elle aussi une note ?","acceptedAnswer":{"@type":"Answer","text":"Oui. Le modèle a besoin de la route, pas de son historique : il note aussi les rues évitées aujourd'hui à vélo. Un axe rapide à plusieurs voies, avec peu de cyclistes et peu d'accidents enregistrés, ressort quand même à risque élevé. Le détail des notes dépend des données OpenStreetMap locales, qui s'améliorent avec les signalements des cyclistes."}},{"@type":"Question","name":"Comment savoir si la note veut dire quelque chose ?","acceptedAnswer":{"@type":"Answer","text":"Nous l'avons vérifiée sur les données officielles d'accidents de cinq pays : Allemagne, Suisse, Belgique, France et Espagne. Sur les routes que le score note le plus mal, les cyclistes étaient environ deux fois plus souvent gravement blessés par trajet que sur celles qu'il note le mieux (Severity Without Frequency, en anglais). Le score prédit la gravité d'un accident, pas sa survenue : il montre où les conséquences seraient les plus graves, pas où les accidents sont les plus fréquents. Notre vérification sur les données d'accidents a confirmé le lien du score avec les blessures graves le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites). Le type de carrefour entre malgré tout dans chaque note."}},{"@type":"Question","name":"Que propose Defensive Pedal aux villes ?","acceptedAnswer":{"@type":"Answer","text":"Notre page pour les villes (en anglais) présente quatre offres. Un briefing gratuit de 20 minutes donne le rang de votre ville, ce qui la freine et trois rues à examiner. Une Street Risk Review ajoute une carte des risques rue par rue, un projet d'aménagement passé dans un simulateur de planification et un court rapport pour le conseil municipal. Un Pilot passe un plan entier dans le simulateur ; la Planning Platform donne à votre équipe le simulateur et une notation annuelle. Hors briefing, les prix sont sur demande. Des cartes gratuites des risques, rue par rue, couvrent 13 villes sur map.defensivepedal.com. Le Pedalability Index (en anglais) applique le même modèle à 300 villes européennes ; un score plus élevé signifie un risque évalué plus faible."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/fr/guides/rues-dangereuses-velo-sans-donnees-accidents/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Accueil","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Guides","item":"https://defensivepedal.tech/fr/guides/"},{"@type":"ListItem","position":3,"name":"Comment une ville peut-elle repérer ses rues les plus dangereuses pour les cyclistes sans attendre les données d'accidents ?","item":"https://defensivepedal.tech/fr/guides/rues-dangereuses-velo-sans-donnees-accidents/"}]}]}
```
