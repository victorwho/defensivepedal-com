---
title: "Les potelets ou les bordures rendent-ils une piste cyclable moins risquée ?"
description: "Dans le modèle de Defensive Pedal, notre application, oui : bordures, potelets et murets en béton valent un crédit supplémentaire à une piste, les balises flexibles moins, la ligne peinte rien. À Toronto et Vancouver, une étude de 2012 a trouvé sur les pistes séparées environ un neuvième du risque de blessure des grands axes avec stationnement sans aménagement cyclable."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Les potelets ou les bordures rendent-ils une piste cyclable moins risquée ?

Dans le modèle de Defensive Pedal, notre application, oui : bordures, potelets et murets en béton valent un crédit supplémentaire à une piste, les balises flexibles moins, la ligne peinte rien. À Toronto et Vancouver, une étude de 2012 a trouvé sur les pistes séparées environ un neuvième du risque de blessure des grands axes avec stationnement sans aménagement cyclable.

Mis à jour le 8 décembre 2026 · Victor Rotariu · [Comment le score est calculé](https://defensivepedal.tech/methodology) (en anglais)

## Qu'est-ce qui compte comme séparation physique dans notre modèle ?

Dans notre modèle, une bande ou une piste obtient un crédit du seul fait d'exister, et ce qui la sépare des voitures peut en ajouter :

- une bordure, une rangée de potelets ou un muret en béton apportent le crédit supplémentaire ;

- des balises flexibles en plastique en apportent moins ;

- une simple ligne peinte n'apporte rien de plus.

Le modèle lit la séparation dans OpenStreetMap : des potelets que personne n'a cartographiés ne comptent donc pas. Ce sont des choix de conception de notre modèle ; notre vérification sur les données d'accidents a testé le score dans son ensemble, pas chaque type de séparation.

## Pourquoi la séparation compte-t-elle surtout sur un grand axe ?

Sur un grand axe sans séparation physique, notre modèle réduit le crédit d'une bande ou d'une piste. Les balises flexibles ne comptent pas comme séparation physique pour cette règle : une bande balisée sur un grand axe garde donc un crédit réduit.

La vitesse change aussi ce que vaut la peinture : notre page sur [les bandes cyclables peintes](https://defensivepedal.tech/fr/guides/les-bandes-cyclables-peintes-sont-elles-plus-sures/) explique pourquoi.

## Que disent les études extérieures sur les pistes séparées ?

[L'étude de Teschke et ses collègues de 2012](https://pmc.ncbi.nlm.nih.gov/articles/PMC3519333) (American Journal of Public Health) a comparé 14 types de trajet à Toronto et Vancouver. Les pistes séparées avaient le risque le plus faible, environ un neuvième de celui des grands axes avec stationnement et sans aménagement cyclable. Peu de blessures ont eu lieu sur les pistes, donc la marge d'erreur est large (un rapport de cotes entre 0,02 et 0,54).

À Montréal, [Lusk et ses collègues (2011)](https://doi.org/10.1136/ip.2010.028696) ont trouvé un risque relatif de blessure de 0,72 sur six pistes séparées, face à des rues comparables. Les deux études mesurent des choses différentes, nous ne les combinons donc pas. Toutes deux sont observationnelles et canadiennes, et aucune ne compare un type de séparation à un autre.

[La méthode du « niveau de stress de la circulation »](https://transweb.sjsu.edu/sites/default/files/1005-low-stress-bicycling-network-connectivity.pdf) (Mekuria, Furth et Nixon, 2012) va dans le même sens : plus une rue a de voies, de vitesse et de trafic, plus elle demande de protection pour rester peu stressante, jusqu'à la séparation physique. Elle note le confort, pas le risque d'accident, à partir d'une étude de cas dans une ville américaine.

## La bordure aide-t-elle là où la piste arrive à un carrefour ?

Le type de carrefour entre dans chaque note, mais notre vérification sur les données d'accidents a confirmé le lien du score avec les blessures graves le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites). Notre page sur [les pistes le long des grands axes](https://defensivepedal.tech/fr/guides/piste-cyclable-plus-dangereuse-que-la-route/) montre ce que disent les données d'accidents à ce sujet.

## Comment vérifier les séparations sur mon trajet ?

Pour 13 villes, dont Paris, une carte gratuite des risques rue par rue est disponible sur [map.defensivepedal.com](https://map.defensivepedal.com/) ; une piste séparée le long d'un grand axe y a [sa propre note](https://defensivepedal.tech/fr/guides/route-risquee-avec-piste-separee/). Les [voitures garées](https://defensivepedal.tech/fr/guides/voitures-garees-bande-cyclable-plus-risquee/) changent aussi la note d'une piste. Si une bordure ou un muret de votre rue manque dans les données de la carte, écrivez à contact@defensivepedal.com.

## Ce que cette page ne dit pas

- Nous développons Defensive Pedal : lisez donc ce qui la concerne comme l'avis de son éditeur.

- Les remarques sur les séparations et les types d'aménagement décrivent la façon dont notre modèle les note. Ce ne sont pas des effets mesurés.

- Notre score de risque prédit la gravité d'un accident, pas sa survenue.

- Notre vérification sur les données d'accidents a confirmé le lien du score avec les blessures graves le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites).

- Notre test d'itinéraires, sur 10 149 trajets, a été mené dans des villes roumaines et face à Google Maps seulement. Rien sur cette page n'en vient.

- Nos résultats sont des associations, pas des causes, comme les études canadiennes.

- Le casque, l'éclairage et le code de la route sont laissés de côté : les règles changent d'un pays à l'autre et nous n'avons pas de données propres à leur sujet.

## Questions fréquentes

**Les balises flexibles comptent-elles autant qu'une bordure ?** Non. Elles apportent moins de crédit supplémentaire, et sur un grand axe elles ne comptent pas comme séparation physique.

**Une piste derrière une bordure rend-elle la route voisine moins risquée ?** Non. Quand une piste séparée longe un grand axe, la piste est notée à part et la chaussée garde sa propre note.

Defensive Pedal calcule des itinéraires à vélo qui contournent les rues à risque élevé. Gratuit sur [iPhone et Android](https://smartlinkg.vercel.app/get).

## Questions liées

- [Les bandes cyclables peintes sont-elles plus sûres qu'une rue sans aménagement ?](https://defensivepedal.tech/fr/guides/les-bandes-cyclables-peintes-sont-elles-plus-sures/)

- [Une piste cyclable peut-elle être plus dangereuse que la route ?](https://defensivepedal.tech/fr/guides/piste-cyclable-plus-dangereuse-que-la-route/)

- [Les voitures garées rendent-elles une bande cyclable plus risquée ?](https://defensivepedal.tech/fr/guides/voitures-garees-bande-cyclable-plus-risquee/)

- [Une route est-elle risquée si une piste cyclable séparée la longe ?](https://defensivepedal.tech/fr/guides/route-risquee-avec-piste-separee/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Sources

- Comment Defensive Pedal évalue le risque des rues : defensivepedal.tech/methodology

- Teschke K, et al. 'Route infrastructure and the risk of injuries to bicyclists: a case-crossover study', American Journal of Public Health 102(12): 2336-2343, 2012. DOI [10.2105/AJPH.2012.300762](https://doi.org/10.2105/AJPH.2012.300762)

- Lusk AC, et al. 'Risk of injury for bicycling on cycle tracks versus in the street', Injury Prevention 17(2): 131-135, 2011. DOI [10.1136/ip.2010.028696](https://doi.org/10.1136/ip.2010.028696)

- Mekuria MC, Furth PG, Nixon H. 'Low-Stress Bicycling and Network Connectivity', MTI Report 11-19, Mineta Transportation Institute, 2012. transweb.sjsu.edu/sites/default/files/1005-low-stress-bicycling-network-connectivity.pdf

- Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (validation dans cinq pays ; §3.8 sur les carrefours)

- Test d'itinéraires Defensive Pedal : 10 149 trajets entre des points aléatoires dans des villes roumaines (defensivepedal.tech)

- Cartes des risques Defensive Pedal (map.defensivepedal.com), vérifiées le 7 décembre 2026

© 2026 Antifragil SRL · [Accueil](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guides](https://defensivepedal.tech/fr/guides/) · [Applications](https://defensivepedal.tech/fr/apps/) · [Méthodologie](https://defensivepedal.tech/methodology) · [À propos](https://defensivepedal.tech/about) · [Confidentialité](https://defensivepedal.tech/privacy) · [Conditions d’utilisation](https://defensivepedal.tech/terms) · [Actualités (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/guides/poller-bordsteine-radweg-weniger-riskant/) · [English](https://defensivepedal.tech/guides/do-bollards-or-kerbs-make-a-bike-lane-lower-risk/) · [Español](https://defensivepedal.tech/es/guides/bolardos-bordillos-carril-bici-menos-riesgo/) · [Română](https://defensivepedal.tech/ro/guides/stalpisori-borduri-pista-mai-putin-riscanta/)

Source: https://defensivepedal.tech/fr/guides/potelets-bordures-piste-cyclable-moins-risquee/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/fr/guides/potelets-bordures-piste-cyclable-moins-risquee/#article","headline":"Les potelets ou les bordures rendent-ils une piste cyclable moins risquée ?","description":"Dans le modèle de Defensive Pedal, notre application, oui : bordures, potelets et murets en béton valent un crédit supplémentaire à une piste, les balises flexibles moins, la ligne peinte rien. À Toronto et Vancouver, une étude de 2012 a trouvé sur les pistes séparées environ un neuvième du risque de blessure des grands axes avec stationnement sans aménagement cyclable.","inLanguage":"fr","mainEntityOfPage":"https://defensivepedal.tech/fr/guides/potelets-bordures-piste-cyclable-moins-risquee/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-08","dateModified":"2026-12-08"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/fr/guides/potelets-bordures-piste-cyclable-moins-risquee/#faq","mainEntity":[{"@type":"Question","name":"Les potelets ou les bordures rendent-ils une piste cyclable moins risquée ?","acceptedAnswer":{"@type":"Answer","text":"Dans le modèle de Defensive Pedal, notre application, oui : bordures, potelets et murets en béton valent un crédit supplémentaire à une piste, les balises flexibles moins, la ligne peinte rien. À Toronto et Vancouver, une étude de 2012 a trouvé sur les pistes séparées environ un neuvième du risque de blessure des grands axes avec stationnement sans aménagement cyclable."}},{"@type":"Question","name":"Qu'est-ce qui compte comme séparation physique dans notre modèle ?","acceptedAnswer":{"@type":"Answer","text":"Dans notre modèle, une bande ou une piste obtient un crédit du seul fait d'exister, et ce qui la sépare des voitures peut en ajouter : une bordure, une rangée de potelets ou un muret en béton apportent le crédit supplémentaire ; des balises flexibles en plastique en apportent moins ; une simple ligne peinte n'apporte rien de plus. Le modèle lit la séparation dans OpenStreetMap : des potelets que personne n'a cartographiés ne comptent donc pas. Ce sont des choix de conception de notre modèle ; notre vérification sur les données d'accidents a testé le score dans son ensemble, pas chaque type de séparation."}},{"@type":"Question","name":"Pourquoi la séparation compte-t-elle surtout sur un grand axe ?","acceptedAnswer":{"@type":"Answer","text":"Sur un grand axe sans séparation physique, notre modèle réduit le crédit d'une bande ou d'une piste. Les balises flexibles ne comptent pas comme séparation physique pour cette règle : une bande balisée sur un grand axe garde donc un crédit réduit. La vitesse change aussi ce que vaut la peinture : notre page sur les bandes cyclables peintes explique pourquoi."}},{"@type":"Question","name":"Que disent les études extérieures sur les pistes séparées ?","acceptedAnswer":{"@type":"Answer","text":"L'étude de Teschke et ses collègues de 2012 (American Journal of Public Health) a comparé 14 types de trajet à Toronto et Vancouver. Les pistes séparées avaient le risque le plus faible, environ un neuvième de celui des grands axes avec stationnement et sans aménagement cyclable. Peu de blessures ont eu lieu sur les pistes, donc la marge d'erreur est large (un rapport de cotes entre 0,02 et 0,54). À Montréal, Lusk et ses collègues (2011) ont trouvé un risque relatif de blessure de 0,72 sur six pistes séparées, face à des rues comparables. Les deux études mesurent des choses différentes, nous ne les combinons donc pas. Toutes deux sont observationnelles et canadiennes, et aucune ne compare un type de séparation à un autre. La méthode du « niveau de stress de la circulation » (Mekuria, Furth et Nixon, 2012) va dans le même sens : plus une rue a de voies, de vitesse et de trafic, plus elle demande de protection pour rester peu stressante, jusqu'à la séparation physique. Elle note le confort, pas le risque d'accident, à partir d'une étude de cas dans une ville américaine."}},{"@type":"Question","name":"La bordure aide-t-elle là où la piste arrive à un carrefour ?","acceptedAnswer":{"@type":"Answer","text":"Le type de carrefour entre dans chaque note, mais notre vérification sur les données d'accidents a confirmé le lien du score avec les blessures graves le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites). Notre page sur les pistes le long des grands axes montre ce que disent les données d'accidents à ce sujet."}},{"@type":"Question","name":"Comment vérifier les séparations sur mon trajet ?","acceptedAnswer":{"@type":"Answer","text":"Pour 13 villes, dont Paris, une carte gratuite des risques rue par rue est disponible sur map.defensivepedal.com ; une piste séparée le long d'un grand axe y a sa propre note. Les voitures garées changent aussi la note d'une piste. Si une bordure ou un muret de votre rue manque dans les données de la carte, écrivez à contact@defensivepedal.com."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/fr/guides/potelets-bordures-piste-cyclable-moins-risquee/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Accueil","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Guides","item":"https://defensivepedal.tech/fr/guides/"},{"@type":"ListItem","position":3,"name":"Les potelets ou les bordures rendent-ils une piste cyclable moins risquée ?","item":"https://defensivepedal.tech/fr/guides/potelets-bordures-piste-cyclable-moins-risquee/"}]}]}
```
