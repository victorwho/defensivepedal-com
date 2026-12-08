---
title: "Une ville est-elle bien classée simplement parce que personne n'y fait de vélo ?"
description: "Non. Le Pedalability Index, de Defensive Pedal, notre application, classe 300 villes européennes sur leurs seules rues, et chaque rue est notée selon plus de 100 facteurs routiers et de circulation. Le nombre de cyclistes n'en fait pas partie, et l'indice ne compte pas les accidents : peu de cyclistes ne donne aucune avance."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Une ville est-elle bien classée simplement parce que personne n'y fait de vélo ?

Non. Le Pedalability Index, de Defensive Pedal, notre application, classe 300 villes européennes sur leurs seules rues, et chaque rue est notée selon plus de 100 facteurs routiers et de circulation. Le nombre de cyclistes n'en fait pas partie, et l'indice ne compte pas les accidents : peu de cyclistes ne donne aucune avance.

Mis à jour le 8 décembre 2026 · Victor Rotariu · [Comment le score est calculé](https://defensivepedal.tech/methodology) (en anglais)

## Par où le nombre de cyclistes pourrait-il entrer ?

Pour un classement fondé sur le nombre d'accidents, la crainte serait juste : peu de cyclistes, peu d'accidents enregistrés. Le [Pedalability Index](https://defensivepedal.tech/pedalability-index/) (en anglais) pose plutôt les trois mêmes questions aux 300 villes, pondérées 40/30/30 :

- Quel est le risque de ses rues, en moyenne sur chaque kilomètre ?

- Quel est le risque d'un trajet ordinaire ? Nous simulons 210 trajets du quotidien par ville, depuis les lieux où vivent les gens jusqu'aux commerces, aux écoles et au travail.

- Quelle part des habitants peut rejoindre ses destinations quotidiennes par un réseau continu de rues calmes ?

Aucune ne demande qui roule déjà. La page de l'indice le dit clairement : elle ne note ni la culture, ni la part modale du vélo, ni l'ambition. Notre guide sur [les classements des villes cyclables qui divergent](https://defensivepedal.tech/fr/guides/pourquoi-les-classements-des-villes-cyclables-ne-sont-pas-d-accord/) compare ceux qui comptent les cyclistes.

## L'indice compte-t-il les accidents ?

Non. La note d'une rue vient de la façon dont elle est construite et utilisée : sa limite de vitesse, la circulation motorisée qu'elle porte, ses voies, l'accès des poids lourds, une piste protégée ou seulement de la peinture, son revêtement et ses carrefours. La vitesse et le volume de circulation pèsent le plus.

Les données d'accidents ont été mises de côté pour construire le modèle et servent seulement à le tester. Ce test a rapporté les blessures au nombre de cyclistes mesuré à des points de comptage. Notre guide [sur le comptage des accidents](https://defensivepedal.tech/fr/guides/pourquoi-compter-les-accidents-ne-mesure-pas-la-securite-a-velo/) explique pourquoi un simple total induit en erreur.

## Les villes en tête ont-elles peu de cyclistes ?

Les chiffres publiés vont plutôt dans l'autre sens. Sur 223 villes, la page de l'indice indique une corrélation de rang de 0,55 entre l'indice d'une ville et la part mesurée des personnes qui vont travailler à vélo, d'après les données d'Eurostat. Les villes mieux classées tendent à compter plus de cyclistes du quotidien.

C'est une corrélation. Elle ne dit pas si de bonnes rues attirent des cyclistes ou si les cyclistes obtiennent de bonnes rues.

## Alors pourquoi Stockholm est-elle première ?

Aucun classement connu ne place Stockholm sur le podium, d'où la question. Nous avons vérifié pourquoi. La majeure partie de son réseau est limitée à 30 km/h, presque toutes ses limites de vitesse figurent dans les données cartographiques, et elle possède l'un des plus grands réseaux de pistes cyclables séparées parmi les villes comparables.

Elle obtient 98,9, avec un rang probable entre la 1re et la 9e place sur 2 000 recalculs de la méthode : la première place désigne donc le haut d'un groupe de tête.

## Une ville peut-elle monter en faisant pédaler plus de monde ?

Pas par les données de l'indice : une ville ne peut pas gagner de places par le lobbying, et le score bouge quand les rues changent. Dans le modèle, les pistes séparées, les bandes peintes et les routes fermées aux voitures abaissent la note de risque d'une rue, et une vitesse plus élevée l'augmente.

## Ce que cette page ne dit pas

- Nous développons Defensive Pedal et publions l'indice : lisez donc cette page comme l'avis de son éditeur.

- Notre score de risque prédit la gravité d'un accident, pas sa survenue. Notre vérification sur les données d'accidents a confirmé le lien du score avec les blessures graves le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites). Le type de carrefour entre malgré tout dans chaque note.

- Ce sont des associations, pas des causes.

- La vérification a utilisé des données d'accidents d'Allemagne, de Suisse, de Belgique, de France et d'Espagne. Ailleurs, Royaume-Uni compris, le score n'a pas été vérifié sur des données d'accidents.

- Les dangers signalés par les cyclistes, et le fait qu'ils suivent ou non les itinéraires proposés, affinent aussi la note des rues, selon notre [page de méthodologie](https://defensivepedal.tech/methodology) (en anglais) ; leur effet sur le score d'une ville n'est pas publié.

- Le test d'itinéraires de l'application a été mené dans des villes roumaines, face à Google Maps seulement.

- Le casque, l'éclairage et le code de la route sont laissés de côté : les règles changent d'un pays à l'autre et nous n'avons pas de données propres.

## Questions fréquentes

**L'indice utilise-t-il le nombre d'accidents de chaque ville ?** Non. Il est construit à partir des rues ; les données d'accidents ont seulement servi à tester la note des rues.

**Une ville aux bonnes rues mais presque sans cyclistes serait-elle quand même bien classée ?** Oui, vu la façon dont l'indice est construit : le nombre de cyclistes n'est pas une donnée d'entrée. Sur 223 villes, toutefois, les mieux classées tendent à compter plus de cyclistes du quotidien.

Defensive Pedal calcule des itinéraires à vélo qui contournent les rues à risque élevé. Gratuit sur [iPhone et Android](https://smartlinkg.vercel.app/get).

## Questions liées

- [Pedalability Index 2026: 300 European cities ranked by cycling risk](https://defensivepedal.tech/pedalability-index/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

- [Pourquoi ne peut-on pas mesurer la sécurité à vélo simplement en comptant les accidents ?](https://defensivepedal.tech/fr/guides/pourquoi-compter-les-accidents-ne-mesure-pas-la-securite-a-velo/)

- [Pourquoi les classements des villes cyclables ne sont-ils pas d'accord ?](https://defensivepedal.tech/fr/guides/pourquoi-les-classements-des-villes-cyclables-ne-sont-pas-d-accord/)

## Sources

- Pedalability Index 2026, defensivepedal.tech/pedalability-index/, consulté le 8 décembre 2026

- Pedalability Index 2026, 'Why you can trust it', defensivepedal.tech/pedalability-index/, consulté le 8 décembre 2026

- How Defensive Pedal scores street risk : defensivepedal.tech/methodology, consulté le 8 décembre 2026

- Rotariu V. (2026). Severity Without Frequency: A Multi-Country Validation of a Cycling Routing Risk Score. Zenodo. DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502)

- How Defensive Pedal scores street risk : defensivepedal.tech/methodology

- Cartes des risques Defensive Pedal (map.defensivepedal.com) et description de l'application (defensivepedal.tech), consultées le 8 décembre 2026

© 2026 Antifragil SRL · [Accueil](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guides](https://defensivepedal.tech/fr/guides/) · [Applications](https://defensivepedal.tech/fr/apps/) · [Méthodologie](https://defensivepedal.tech/methodology) · [À propos](https://defensivepedal.tech/about) · [Confidentialité](https://defensivepedal.tech/privacy) · [Conditions d’utilisation](https://defensivepedal.tech/terms) · [Actualités (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/guides/stadt-weit-oben-weil-niemand-rad-faehrt/) · [English](https://defensivepedal.tech/guides/does-a-city-rank-high-because-nobody-cycles/) · [Español](https://defensivepedal.tech/es/guides/ciudad-arriba-en-el-ranking-porque-nadie-va-en-bici/) · [Română](https://defensivepedal.tech/ro/guides/oras-sus-in-clasament-fiindca-nu-pedaleaza-nimeni/)

Source: https://defensivepedal.tech/fr/guides/ville-bien-classee-parce-que-personne-ne-pedale/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/fr/guides/ville-bien-classee-parce-que-personne-ne-pedale/#article","headline":"Une ville est-elle bien classée simplement parce que personne n'y fait de vélo ?","description":"Non. Le Pedalability Index, de Defensive Pedal, notre application, classe 300 villes européennes sur leurs seules rues, et chaque rue est notée selon plus de 100 facteurs routiers et de circulation. Le nombre de cyclistes n'en fait pas partie, et l'indice ne compte pas les accidents : peu de cyclistes ne donne aucune avance.","inLanguage":"fr","mainEntityOfPage":"https://defensivepedal.tech/fr/guides/ville-bien-classee-parce-que-personne-ne-pedale/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-08","dateModified":"2026-12-08"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/fr/guides/ville-bien-classee-parce-que-personne-ne-pedale/#faq","mainEntity":[{"@type":"Question","name":"Une ville est-elle bien classée simplement parce que personne n'y fait de vélo ?","acceptedAnswer":{"@type":"Answer","text":"Non. Le Pedalability Index, de Defensive Pedal, notre application, classe 300 villes européennes sur leurs seules rues, et chaque rue est notée selon plus de 100 facteurs routiers et de circulation. Le nombre de cyclistes n'en fait pas partie, et l'indice ne compte pas les accidents : peu de cyclistes ne donne aucune avance."}},{"@type":"Question","name":"Par où le nombre de cyclistes pourrait-il entrer ?","acceptedAnswer":{"@type":"Answer","text":"Pour un classement fondé sur le nombre d'accidents, la crainte serait juste : peu de cyclistes, peu d'accidents enregistrés. Le Pedalability Index (en anglais) pose plutôt les trois mêmes questions aux 300 villes, pondérées 40/30/30 : Quel est le risque de ses rues, en moyenne sur chaque kilomètre ? Quel est le risque d'un trajet ordinaire ? Nous simulons 210 trajets du quotidien par ville, depuis les lieux où vivent les gens jusqu'aux commerces, aux écoles et au travail. Quelle part des habitants peut rejoindre ses destinations quotidiennes par un réseau continu de rues calmes ? Aucune ne demande qui roule déjà. La page de l'indice le dit clairement : elle ne note ni la culture, ni la part modale du vélo, ni l'ambition. Notre guide sur les classements des villes cyclables qui divergent compare ceux qui comptent les cyclistes."}},{"@type":"Question","name":"L'indice compte-t-il les accidents ?","acceptedAnswer":{"@type":"Answer","text":"Non. La note d'une rue vient de la façon dont elle est construite et utilisée : sa limite de vitesse, la circulation motorisée qu'elle porte, ses voies, l'accès des poids lourds, une piste protégée ou seulement de la peinture, son revêtement et ses carrefours. La vitesse et le volume de circulation pèsent le plus. Les données d'accidents ont été mises de côté pour construire le modèle et servent seulement à le tester. Ce test a rapporté les blessures au nombre de cyclistes mesuré à des points de comptage. Notre guide sur le comptage des accidents explique pourquoi un simple total induit en erreur."}},{"@type":"Question","name":"Les villes en tête ont-elles peu de cyclistes ?","acceptedAnswer":{"@type":"Answer","text":"Les chiffres publiés vont plutôt dans l'autre sens. Sur 223 villes, la page de l'indice indique une corrélation de rang de 0,55 entre l'indice d'une ville et la part mesurée des personnes qui vont travailler à vélo, d'après les données d'Eurostat. Les villes mieux classées tendent à compter plus de cyclistes du quotidien. C'est une corrélation. Elle ne dit pas si de bonnes rues attirent des cyclistes ou si les cyclistes obtiennent de bonnes rues."}},{"@type":"Question","name":"Alors pourquoi Stockholm est-elle première ?","acceptedAnswer":{"@type":"Answer","text":"Aucun classement connu ne place Stockholm sur le podium, d'où la question. Nous avons vérifié pourquoi. La majeure partie de son réseau est limitée à 30 km/h, presque toutes ses limites de vitesse figurent dans les données cartographiques, et elle possède l'un des plus grands réseaux de pistes cyclables séparées parmi les villes comparables. Elle obtient 98,9, avec un rang probable entre la 1re et la 9e place sur 2 000 recalculs de la méthode : la première place désigne donc le haut d'un groupe de tête."}},{"@type":"Question","name":"Une ville peut-elle monter en faisant pédaler plus de monde ?","acceptedAnswer":{"@type":"Answer","text":"Pas par les données de l'indice : une ville ne peut pas gagner de places par le lobbying, et le score bouge quand les rues changent. Dans le modèle, les pistes séparées, les bandes peintes et les routes fermées aux voitures abaissent la note de risque d'une rue, et une vitesse plus élevée l'augmente."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/fr/guides/ville-bien-classee-parce-que-personne-ne-pedale/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Accueil","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Guides","item":"https://defensivepedal.tech/fr/guides/"},{"@type":"ListItem","position":3,"name":"Une ville est-elle bien classée simplement parce que personne n'y fait de vélo ?","item":"https://defensivepedal.tech/fr/guides/ville-bien-classee-parce-que-personne-ne-pedale/"}]}]}
```
