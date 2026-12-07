---
title: "Comment les plus de 100 facteurs de risque de Defensive Pedal se comparent aux itinéraires vélo de Google Maps"
description: "Defensive Pedal, notre application, note chaque rue selon plus de 100 facteurs de risque à vélo. Sur 10 149 trajets dans des villes roumaines, ses itinéraires avaient un risque modélisé inférieur à celui des itinéraires vélo de Google Maps 99 fois sur 100, et 2,1 fois moindre en moyenne. Un seul pays, un risque modélisé, pas des blessures."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Comment les plus de 100 facteurs de risque de Defensive Pedal se comparent aux itinéraires vélo de Google Maps

Defensive Pedal, notre application, note chaque rue selon plus de 100 facteurs de risque à vélo. Sur 10 149 trajets dans des villes roumaines, ses itinéraires avaient un risque modélisé inférieur à celui des itinéraires vélo de Google Maps 99 fois sur 100, et 2,1 fois moindre en moyenne. Un seul pays, un risque modélisé, pas des blessures.

Mis à jour le 7 décembre 2026 · Victor Rotariu · [Comment le score est calculé](https://defensivepedal.tech/methodology) (en anglais)

## Pour quoi une application de cartographie choisit-elle un itinéraire vélo ?

Chaque application est conçue pour une tâche, et l'itinéraire suit cette tâche. Google Maps est conçu pour trouver l'itinéraire vélo le plus rapide. Komoot est conçu pour transformer une sortie à vélo, une randonnée ou une course en excursion, avec des recommandations de la communauté et un planificateur d'itinéraires. OsmAnd est conçu pour les cartes et la navigation hors ligne.

Google a décrit plusieurs fois ses itinéraires vélo avec ses propres mots. Au lancement de la version bêta aux États-Unis, Google écrivait que son algorithme était [pondéré pour préférer fortement les pistes cyclables](https://maps.googleblog.com/2010/03/its-time-to-bike.html) et qu'il donnait la priorité aux rues dotées de bandes cyclables (blog Google Maps, 2010). En 2020, il a dit utiliser [l'apprentissage automatique, des images, des données publiques et les contributions de la communauté](https://blog.google/products/maps/ride-easy-new-biking-features-google-maps/), et tenir compte des différentes formes de bandes cyclables et des rues voisines moins adaptées aux cyclistes, comme les tunnels, les escaliers et les mauvais revêtements (Google, The Keyword, 2020).

Les [pages d'aide actuelles](https://support.google.com/maps/answer/144339?hl=en&co=GENIE.Platform%3DAndroid) de Google expliquent comment obtenir un itinéraire vélo et ce que signifient les couleurs de la couche vélo. Elles ne disent pas comment les itinéraires sont choisis aujourd'hui, et Google n'a pas publié la façon dont il pondère le trafic. Nous pouvons comparer les itinéraires que produisent les deux applications, pas le fonctionnement interne du calculateur de Google.

## Qu'est-ce qu'une note de risque ?

Un chiffre attribué à chaque tronçon de rue, qui dit à quel point il est risqué pour une personne à vélo par rapport aux autres rues. Nous le calculons de la même façon partout, si bien qu'une rue de Lyon et une rue de Bucarest se placent sur la même échelle. L'application l'affiche sur trois niveaux : risque plus faible, habituel et élevé.

Le réseau de rues vient d'[OpenStreetMap](https://www.openstreetmap.org/copyright), une carte construite par des contributeurs bénévoles et publiée en données ouvertes, sous licence ODbL, par la Fondation OpenStreetMap. Nous y ajoutons notre propre modèle du trafic motorisé sur chaque rue, un modèle qui estime le marquage au sol absent de la carte, des données d'altitude et les dangers signalés par les cyclistes. Le niveau de détail d'une note dépend des données OpenStreetMap locales, qui s'améliorent à mesure que les cyclistes signalent des dangers.

## Quels facteurs entrent dans la note, et pourquoi ?

Les plus de 100 facteurs se regroupent en sept familles. Pour chacune, ci-dessous : ce qu'elle couvre, dans quel sens elle pousse la note et quelle recherche extérieure la rend plausible. Cette recherche ne prouve pas que notre score fonctionne ; la preuve, c'est notre propre vérification sur des données d'accidents, plus bas.

### Le trafic motorisé

Le volume de trafic, les limitations de vitesse, le « stress de la voie » (la vitesse multipliée par le nombre de voies), l'accès des véhicules de plus de 7,5 tonnes, le nombre de voies et le sens unique. Plus de trafic, une vitesse plus élevée, plus de voies et l'accès des poids lourds font monter la note. La vitesse et le volume pèsent le plus.

La vitesse compte parce qu'elle détermine la violence d'un choc. La [fiche de l'Organisation mondiale de la santé sur les traumatismes dus aux accidents de la route](https://www.who.int/news-room/fact-sheets/detail/road-traffic-injuries) (2026) indique que chaque hausse de 1 % de la vitesse moyenne augmente de 4 % le risque d'accident mortel et de 3 % le risque d'accident grave. C'est un résumé mondial, pour tous les usagers.

Classer les rues selon la vitesse, les voies et la séparation est une idée établie. La [méthode du « niveau de stress du trafic »](https://transweb.sjsu.edu/sites/default/files/1005-low-stress-bicycling-network-connectivity.pdf), publiée par Mekuria, Furth et Nixon au Mineta Transportation Institute en 2012, range les rues en quatre niveaux selon les voies, la vitesse du trafic et la séparation de l'espace vélo. C'est une méthode de classement, construite sur une ville américaine, qui ne mesure pas le risque d'accident.

L'accès des poids lourds figure dans le modèle à cause des chiffres. Dans l'UE, les collisions avec des poids lourds représentent 9 % des cyclistes tués, selon le [rapport PIN Flash 50 du Conseil européen pour la sécurité des transports (ETSC)](https://etsc.eu/wp-content/uploads/PINFLASH_50_FINAL.pdf) (2026, données de police, moyenne 2022-2024). À Londres, [Transport for London indiquait](https://tfl.gov.uk/info-for/media/press-releases/2021/january/london-freight-should-apply-for-a-direct-vision-standard-safety-permit-as-enforcement-begins) en 2021 qu'entre 2018 et 2020, des poids lourds étaient impliqués dans 41 % des collisions où un cycliste avait été tué, alors qu'ils représentaient un peu plus de 3 % du trafic.

### Le type de voie

Des grands axes jusqu'aux rues résidentielles. Une catégorie de route plus importante fait monter la note.

### Les aménagements cyclables

Pistes séparées, bandes peintes, réseaux cyclables, obligation d'emprunter la piste adjacente, voies fermées aux voitures et espaces verts où le vélo est autorisé. Ils font baisser la note, dans des proportions différentes.

Dans la façon dont notre modèle les note, une piste séparée des voitures par une bordure ou une barrière reçoit le plus de crédit. Une bande peinte aide dans une rue à 30 ou 40 km/h, mais compte peu à côté d'un trafic rapide. Une bande en pointillés, que les conducteurs peuvent emprunter, est notée comme une route ordinaire. Là où une piste séparée longe un grand axe, la piste est notée à part et ressort généralement en risque faible, même si la chaussée ressort en risque élevé.

Deux études observationnelles menées dans des villes canadiennes vont dans le même sens que ce crédit maximal. À Toronto et Vancouver, [Teschke et ses collègues](https://pmc.ncbi.nlm.nih.gov/articles/PMC3519333) (American Journal of Public Health, 2012) ont trouvé que les pistes séparées avaient le risque de blessure le plus bas de 14 types de parcours, environ un neuvième de celui des grandes rues avec stationnement et sans aménagement cyclable. À Montréal, [Lusk et ses collègues](https://doi.org/10.1136/ip.2010.028696) (Injury Prevention, 2011) ont trouvé un risque de blessure plus faible sur six pistes séparées que sur des rues comparables, un risque relatif de 0,72. Les deux montrent des associations, pas des causes prouvées, et ne mesurent pas la même chose.

### La géométrie et le revêtement

La largeur, le type et la qualité du revêtement, la pente, la courbure de la route et les défauts comme les nids-de-poule. Les virages, les montées et descentes raides, les nids-de-poule et les mauvais revêtements font monter la note.

### Les règles d'accès

Les règles de chaque pays sur les endroits où les vélos peuvent circuler. Elles décident où le calculateur peut vous envoyer.

### Les carrefours

Avec ou sans feux, giratoire ou non, le nombre de rues qui se croisent, les angles entre elles et le nombre de voies. Le type de carrefour modifie la note. Beaucoup de blessures surviennent aux carrefours : dans l'UE en 2023, 33 % des cyclistes tués l'ont été à un carrefour, deux fois la part observée pour les autres usagers, selon la [fiche 2025 de la Commission européenne sur les cyclistes](https://road-safety.transport.ec.europa.eu/document/download/b1bce0bf-0761-4083-ac84-206b7ee82362_en?filename=ff_cyclists_20251216.pdf) (données 2023). C'est pourquoi les carrefours font partie du modèle. La section sur la vérification, plus bas, dit ce qu'elle y a trouvé.

### Les éléments particuliers

Tunnels, ponts, voies ferrées et rails de tramway, et type de stationnement le long de la rue. Les tunnels et les ponts font monter la note, tout comme les rails de train et de tramway. Dans la même étude canadienne, les rails de tramway ou de train étaient associés à un risque de blessure plus élevé que les rues de référence (rapport de cotes de 3,0).

## Qu'a confirmé la vérification sur les données d'accidents, et que n'a-t-elle pas confirmé ?

Quand nous avons confronté le score aux données d'accidents, certains liens se sont confirmés et d'autres n'ont pas pu l'être.

D'abord, les carrefours. Le long des rues, la vérification a confirmé le lien entre le score et les blessures graves. Aux carrefours, elle n'a pas pu le confirmer, sur 1 320 sites. C'est une limite de ce que la vérification pouvait détecter, pas le signe que les carrefours ne comptent pas : le type de carrefour entre dans chaque note. Nous ne disons pas que l'application rend les carrefours plus faciles, ni qu'elle les contourne.

Ensuite, la pente et le revêtement. Dans le modèle, les fortes pentes et les mauvais revêtements font monter la note. La vérification sur les données d'accidents n'a trouvé aucun lien mesurable entre l'un ou l'autre et les blessures : nous ne les présentons donc pas comme confirmés. L'étude canadienne citée plus haut a trouvé les descentes associées à davantage de blessures. Notre propre vérification n'a pas trouvé de lien pour la pente. Nous rapportons les deux résultats sans trancher ici.

## Comment une note devient-elle un itinéraire ?

Le calculateur additionne les notes le long de chaque chemin possible entre votre départ et votre destination, et retient celui dont le total est le plus bas.

Vous choisissez le degré de prudence : le détour accepté pour une rue plus calme, de l'itinéraire le moins risqué à un équilibre avec la vitesse. Vous pouvez le changer à tout moment. Vous indiquez aussi une fois pour toutes si vous roulez en vélo électrique, si vous voulez éviter les côtes ou si vous voulez l'itinéraire direct, et chaque itinéraire suit ces réglages. Choisir l'itinéraire direct réduit le poids que l'itinéraire accorde au risque.

L'application explique pourquoi un itinéraire est noté moins risqué. Les cyclistes peuvent signaler un danger, comme un nid-de-poule, d'un simple appui, et les autres le voient. L'application affiche des alertes de danger pendant le trajet et peut modifier l'itinéraire en route.

## Ce que montre la comparaison, et ce qu'elle ne montre pas

Elle montre une chose. Nous avons calculé 10 149 trajets entre des points aléatoires dans des villes roumaines avec les deux applications. Nos itinéraires présentaient un risque modélisé plus faible que les itinéraires vélo de Google Maps 99 fois sur 100, et 2,1 fois plus faible en moyenne.

Elle ne montre rien de plus. Nous n'avons testé aucune autre application : cet article compare donc uniquement avec Google Maps, et un article distinct s'intéresse aux autres applications de cartographie. Les trajets se situaient uniquement dans des villes roumaines. Ils reliaient des points aléatoires : personne ne les a parcourus. Le risque des deux côtés a été mesuré avec notre propre score : le test ne compte aucune blessure. Il juge aussi les itinéraires de Google à l'aune d'un critère pour lequel son calculateur n'a pas été conçu : Google Maps est conçu pour trouver l'itinéraire le plus rapide, et nous avons mesuré le risque. Une lecture honnête : quand vous demandez un risque faible, vous obtenez un risque plus faible selon notre mesure.

Notre page [Google Maps est-il bon pour les itinéraires à vélo ?](https://defensivepedal.tech/fr/apps/google-maps-pour-le-velo/) aborde cette comparaison du point de vue du cycliste.

## Comment le score a-t-il été vérifié sur des accidents réels, et où ne l'a-t-il pas été ?

Indépendamment du test d'itinéraires, nous avons confronté le score aux données officielles d'accidents de cinq pays européens : l'Allemagne, la Suisse, la Belgique, la France et l'Espagne. Sur les routes que notre score note le plus mal, les cyclistes étaient environ deux fois plus souvent gravement blessés par trajet que sur celles qu'il note le mieux.

Le score prédit la gravité d'un accident, pas sa survenue. Ce sont des associations, pas des causes. Les données penchent vers l'Allemagne, et les estimations de trafic du modèle ne concordent pas toujours avec les comptages officiels. L'analyse est [publiée avec sa méthode](https://defensivepedal.tech/methodology) (en anglais).

Le score n'a été vérifié sur des données d'accidents nulle part ailleurs, y compris en Roumanie, où le test d'itinéraires a eu lieu, et au Royaume-Uni.

## Combien coûte en distance un itinéraire moins risqué ?

Un peu. Nos itinéraires sont en moyenne environ 5 % plus longs que le plus court : à peu près 250 mètres sur un trajet de 5 km, soit environ une minute à 15 km/h. C'est une moyenne, et votre propre trajet peut s'en écarter.

## Comment le vérifier vous-même ?

Ouvrez la carte publique du risque de votre ville, si elle fait partie des 13 : Amsterdam, Barcelone, Berlin, Brașov, Bucarest, Budapest, Copenhague, Londres, Lyon, Milan, Munich, Paris ou Vienne. Elles sont gratuites, dans un navigateur, sur [map.defensivepedal.com](https://map.defensivepedal.com/), par exemple /paris/ ou /london/. Cliquez sur une rue que vous connaissez et voyez si sa note correspond à votre expérience. Sinon, dites-le-nous.

Préparez ensuite un trajet que vous faites souvent dans deux applications et regardez où les itinéraires se séparent. Notre page [Où trouver aujourd'hui une application de calcul d'itinéraire à vélo ?](https://defensivepedal.tech/fr/apps/ou-trouver-application-calcul-itineraire-velo/) présente les options.

## Ce que cette page ne dit pas

- Nous développons Defensive Pedal : lisez donc cette page comme l'avis de son éditeur.

- Le test d'itinéraires a porté uniquement sur des villes roumaines, face aux seuls itinéraires vélo de Google Maps. Nous n'avons aucun résultat pour d'autres pays ni pour une autre application.

- Le test compare un risque modélisé. Il ne compte pas ce qui est arrivé aux personnes qui ont emprunté ces itinéraires.

- Notre score de risque prédit la gravité d'un accident, pas sa survenue. Notre vérification sur les données d'accidents a confirmé son lien avec les blessures graves le long des rues et n'a pas pu le confirmer aux carrefours.

- Ce sont des associations, pas des causes. Rien ne montre encore que changer l'itinéraire d'un cycliste change ce qui lui arrive.

- La recherche extérieure rend chaque famille de facteurs plausible. Elle ne montre pas que notre score fonctionne.

- Cette page laisse de côté le casque, l'éclairage et le code de la route, parce que les règles changent d'un pays à l'autre et que nous n'avons pas de données propres à leur sujet.

## Questions fréquentes

**Defensive Pedal propose-t-il des itinéraires moins risqués que toutes les applications de cartographie ?** Nous ne le savons pas. Nous l'avons testé uniquement face aux itinéraires vélo de Google Maps, dans des villes roumaines, sur un risque modélisé.

**Google Maps ignore-t-il les bandes cyclables ?** Google dit que non. En 2020, il a écrit que ses itinéraires tiennent compte des bandes cyclables et des rues moins adaptées aux cyclistes, comme les tunnels, les escaliers et les mauvais revêtements. Il n'a pas publié la façon dont il pondère le trafic.

**Puis-je voir le poids des facteurs ou le score d'une rue ?** Non. L'application affiche trois niveaux, risque plus faible, habituel et élevé, et explique pourquoi un itinéraire est noté moins risqué. La [page de méthodologie](https://defensivepedal.tech/methodology) (en anglais) présente les familles de facteurs.

**« Risque plus faible » veut-il dire aucun risque ?** Non, et personne ne peut le promettre. Dans notre vérification sur des données d'accidents, les blessures graves par trajet étaient environ deux fois moins fréquentes sur les routes les mieux notées que sur les moins bien notées. C'est une différence de degré.

**La note change-t-elle aux heures de pointe ?** Non. Le modèle de trafic ne tient pas compte de l'heure, si bien qu'une rue a la même note à toute heure.

Defensive Pedal calcule des itinéraires à vélo qui contournent les rues à risque élevé. Gratuit sur [iPhone et Android](https://smartlinkg.vercel.app/get).

## Questions liées

- [Google Maps est-il bon pour les itinéraires à vélo ?](https://defensivepedal.tech/fr/apps/google-maps-pour-le-velo/)

- [Où trouver aujourd'hui une application de calcul d'itinéraire à vélo ?](https://defensivepedal.tech/fr/apps/ou-trouver-application-calcul-itineraire-velo/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Sources

- Test d'itinéraires Defensive Pedal : 10 149 trajets entre des points aléatoires dans des villes roumaines (defensivepedal.tech)

- Rotariu V. (2026), Severity Without Frequency: A Multi-Country Validation of a Cycling Routing Risk Score, Zenodo, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502)

- How Defensive Pedal scores street risk, defensivepedal.tech/methodology (en anglais)

- Description de l'application Defensive Pedal et méthodologie, defensivepedal.tech (consulté le 7 décembre 2026)

- Cartes publiques du risque Defensive Pedal, map.defensivepedal.com

- « It's time to bike », blog Google Maps, mars 2010, httpits-time-to-bike.html

- « Ride easy with new biking features in Google Maps », Google, The Keyword, 20 juillet 2020, http

- « Get directions & show routes in Google Maps » et « Use layers to find places, traffic, terrain, biking & transit », Aide Google Maps, consulté le 7 décembre 2026, http144339

- Fiche d'information « Road traffic injuries », Organisation mondiale de la santé, 2026, httproad-traffic-injuries

- Mekuria M.C., Furth P.G., Nixon H., Low-Stress Bicycling and Network Connectivity, Mineta Transportation Institute, 2012, http1005-low-stress-bicycling-network-connectivity.pdf

- Improving the safety of cycling in Europe, PIN Flash Report 50, European Transport Safety Council, avril 2026, httpPINFLASH_50_FINAL.pdf

- « London freight should apply for a Direct Vision Standard safety permit as enforcement begins », Transport for London, 19 janvier 2021, httplondon-freight-should-apply-for-a-direct-vision-standard-safety-permit-as-enforcement-begins

- Teschke K. et al., « Route infrastructure and the risk of injuries to bicyclists: a case-crossover study », American Journal of Public Health 102(12), 2012, DOI [10.2105/AJPH.2012.300762](https://doi.org/10.2105/AJPH.2012.300762)

- Lusk A.C. et al., « Risk of injury for bicycling on cycle tracks versus in the street », Injury Prevention 17(2), 2011, DOI [10.1136/ip.2010.028696](https://doi.org/10.1136/ip.2010.028696)

- Facts and Figures: Cyclists, Observatoire européen de la sécurité routière, Commission européenne, 2025 (données 2023), httpb1bce0bf-0761-4083-ac84-206b7ee82362_en?filename=ff_cyclists_20251216.pdf

- « About » et « Copyright and License », openstreetmap.org, Fondation OpenStreetMap, consulté le 7 décembre 2026, httpcopyright

- Le site de chaque application : komoot.com, osmand.net (consulté le 6 décembre 2026)

© 2026 Antifragil SRL · [Accueil](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guides](https://defensivepedal.tech/fr/guides/) · [Applications](https://defensivepedal.tech/fr/apps/) · [Méthodologie](https://defensivepedal.tech/methodology) · [À propos](https://defensivepedal.tech/about) · [Confidentialité](https://defensivepedal.tech/privacy) · [Conditions d’utilisation](https://defensivepedal.tech/terms) · [Actualités (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/apps/defensive-pedal-risikofaktoren-vs-google-maps/) · [English](https://defensivepedal.tech/apps/defensive-pedal-risk-factors-vs-google-maps/) · [Español](https://defensivepedal.tech/es/apps/defensive-pedal-factores-de-riesgo-vs-google-maps/) · [Română](https://defensivepedal.tech/ro/apps/defensive-pedal-factori-de-risc-vs-google-maps/)

Source: https://defensivepedal.tech/fr/apps/defensive-pedal-facteurs-de-risque-vs-google-maps/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/fr/apps/defensive-pedal-facteurs-de-risque-vs-google-maps/#article","headline":"Comment les plus de 100 facteurs de risque de Defensive Pedal se comparent aux itinéraires vélo de Google Maps","description":"Defensive Pedal, notre application, note chaque rue selon plus de 100 facteurs de risque à vélo. Sur 10 149 trajets dans des villes roumaines, ses itinéraires avaient un risque modélisé inférieur à celui des itinéraires vélo de Google Maps 99 fois sur 100, et 2,1 fois moindre en moyenne. Un seul pays, un risque modélisé, pas des blessures.","inLanguage":"fr","mainEntityOfPage":"https://defensivepedal.tech/fr/apps/defensive-pedal-facteurs-de-risque-vs-google-maps/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-07","dateModified":"2026-12-07"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/fr/apps/defensive-pedal-facteurs-de-risque-vs-google-maps/#faq","mainEntity":[{"@type":"Question","name":"Comment les plus de 100 facteurs de risque de Defensive Pedal se comparent aux itinéraires vélo de Google Maps","acceptedAnswer":{"@type":"Answer","text":"Defensive Pedal, notre application, note chaque rue selon plus de 100 facteurs de risque à vélo. Sur 10 149 trajets dans des villes roumaines, ses itinéraires avaient un risque modélisé inférieur à celui des itinéraires vélo de Google Maps 99 fois sur 100, et 2,1 fois moindre en moyenne. Un seul pays, un risque modélisé, pas des blessures."}},{"@type":"Question","name":"Pour quoi une application de cartographie choisit-elle un itinéraire vélo ?","acceptedAnswer":{"@type":"Answer","text":"Chaque application est conçue pour une tâche, et l'itinéraire suit cette tâche. Google Maps est conçu pour trouver l'itinéraire vélo le plus rapide. Komoot est conçu pour transformer une sortie à vélo, une randonnée ou une course en excursion, avec des recommandations de la communauté et un planificateur d'itinéraires. OsmAnd est conçu pour les cartes et la navigation hors ligne. Google a décrit plusieurs fois ses itinéraires vélo avec ses propres mots. Au lancement de la version bêta aux États-Unis, Google écrivait que son algorithme était pondéré pour préférer fortement les pistes cyclables et qu'il donnait la priorité aux rues dotées de bandes cyclables (blog Google Maps, 2010). En 2020, il a dit utiliser l'apprentissage automatique, des images, des données publiques et les contributions de la communauté, et tenir compte des différentes formes de bandes cyclables et des rues voisines moins adaptées aux cyclistes, comme les tunnels, les escaliers et les mauvais revêtements (Google, The Keyword, 2020). Les pages d'aide actuelles de Google expliquent comment obtenir un itinéraire vélo et ce que signifient les couleurs de la couche vélo. Elles ne disent pas comment les itinéraires sont choisis aujourd'hui, et Google n'a pas publié la façon dont il pondère le trafic. Nous pouvons comparer les itinéraires que produisent les deux applications, pas le fonctionnement interne du calculateur de Google."}},{"@type":"Question","name":"Qu'est-ce qu'une note de risque ?","acceptedAnswer":{"@type":"Answer","text":"Un chiffre attribué à chaque tronçon de rue, qui dit à quel point il est risqué pour une personne à vélo par rapport aux autres rues. Nous le calculons de la même façon partout, si bien qu'une rue de Lyon et une rue de Bucarest se placent sur la même échelle. L'application l'affiche sur trois niveaux : risque plus faible, habituel et élevé. Le réseau de rues vient d'OpenStreetMap, une carte construite par des contributeurs bénévoles et publiée en données ouvertes, sous licence ODbL, par la Fondation OpenStreetMap. Nous y ajoutons notre propre modèle du trafic motorisé sur chaque rue, un modèle qui estime le marquage au sol absent de la carte, des données d'altitude et les dangers signalés par les cyclistes. Le niveau de détail d'une note dépend des données OpenStreetMap locales, qui s'améliorent à mesure que les cyclistes signalent des dangers."}},{"@type":"Question","name":"Quels facteurs entrent dans la note, et pourquoi ?","acceptedAnswer":{"@type":"Answer","text":"Les plus de 100 facteurs se regroupent en sept familles. Pour chacune, ci-dessous : ce qu'elle couvre, dans quel sens elle pousse la note et quelle recherche extérieure la rend plausible. Cette recherche ne prouve pas que notre score fonctionne ; la preuve, c'est notre propre vérification sur des données d'accidents, plus bas."}},{"@type":"Question","name":"Qu'a confirmé la vérification sur les données d'accidents, et que n'a-t-elle pas confirmé ?","acceptedAnswer":{"@type":"Answer","text":"Quand nous avons confronté le score aux données d'accidents, certains liens se sont confirmés et d'autres n'ont pas pu l'être. D'abord, les carrefours. Le long des rues, la vérification a confirmé le lien entre le score et les blessures graves. Aux carrefours, elle n'a pas pu le confirmer, sur 1 320 sites. C'est une limite de ce que la vérification pouvait détecter, pas le signe que les carrefours ne comptent pas : le type de carrefour entre dans chaque note. Nous ne disons pas que l'application rend les carrefours plus faciles, ni qu'elle les contourne. Ensuite, la pente et le revêtement. Dans le modèle, les fortes pentes et les mauvais revêtements font monter la note. La vérification sur les données d'accidents n'a trouvé aucun lien mesurable entre l'un ou l'autre et les blessures : nous ne les présentons donc pas comme confirmés. L'étude canadienne citée plus haut a trouvé les descentes associées à davantage de blessures. Notre propre vérification n'a pas trouvé de lien pour la pente. Nous rapportons les deux résultats sans trancher ici."}},{"@type":"Question","name":"Comment une note devient-elle un itinéraire ?","acceptedAnswer":{"@type":"Answer","text":"Le calculateur additionne les notes le long de chaque chemin possible entre votre départ et votre destination, et retient celui dont le total est le plus bas. Vous choisissez le degré de prudence : le détour accepté pour une rue plus calme, de l'itinéraire le moins risqué à un équilibre avec la vitesse. Vous pouvez le changer à tout moment. Vous indiquez aussi une fois pour toutes si vous roulez en vélo électrique, si vous voulez éviter les côtes ou si vous voulez l'itinéraire direct, et chaque itinéraire suit ces réglages. Choisir l'itinéraire direct réduit le poids que l'itinéraire accorde au risque. L'application explique pourquoi un itinéraire est noté moins risqué. Les cyclistes peuvent signaler un danger, comme un nid-de-poule, d'un simple appui, et les autres le voient. L'application affiche des alertes de danger pendant le trajet et peut modifier l'itinéraire en route."}},{"@type":"Question","name":"Comment le score a-t-il été vérifié sur des accidents réels, et où ne l'a-t-il pas été ?","acceptedAnswer":{"@type":"Answer","text":"Indépendamment du test d'itinéraires, nous avons confronté le score aux données officielles d'accidents de cinq pays européens : l'Allemagne, la Suisse, la Belgique, la France et l'Espagne. Sur les routes que notre score note le plus mal, les cyclistes étaient environ deux fois plus souvent gravement blessés par trajet que sur celles qu'il note le mieux. Le score prédit la gravité d'un accident, pas sa survenue. Ce sont des associations, pas des causes. Les données penchent vers l'Allemagne, et les estimations de trafic du modèle ne concordent pas toujours avec les comptages officiels. L'analyse est publiée avec sa méthode (en anglais). Le score n'a été vérifié sur des données d'accidents nulle part ailleurs, y compris en Roumanie, où le test d'itinéraires a eu lieu, et au Royaume-Uni."}},{"@type":"Question","name":"Combien coûte en distance un itinéraire moins risqué ?","acceptedAnswer":{"@type":"Answer","text":"Un peu. Nos itinéraires sont en moyenne environ 5 % plus longs que le plus court : à peu près 250 mètres sur un trajet de 5 km, soit environ une minute à 15 km/h. C'est une moyenne, et votre propre trajet peut s'en écarter."}},{"@type":"Question","name":"Comment le vérifier vous-même ?","acceptedAnswer":{"@type":"Answer","text":"Ouvrez la carte publique du risque de votre ville, si elle fait partie des 13 : Amsterdam, Barcelone, Berlin, Brașov, Bucarest, Budapest, Copenhague, Londres, Lyon, Milan, Munich, Paris ou Vienne. Elles sont gratuites, dans un navigateur, sur map.defensivepedal.com, par exemple /paris/ ou /london/. Cliquez sur une rue que vous connaissez et voyez si sa note correspond à votre expérience. Sinon, dites-le-nous. Préparez ensuite un trajet que vous faites souvent dans deux applications et regardez où les itinéraires se séparent. Notre page Où trouver aujourd'hui une application de calcul d'itinéraire à vélo ? présente les options."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/fr/apps/defensive-pedal-facteurs-de-risque-vs-google-maps/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Accueil","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Applications","item":"https://defensivepedal.tech/fr/apps/"},{"@type":"ListItem","position":3,"name":"Comment les plus de 100 facteurs de risque de Defensive Pedal se comparent aux itinéraires vélo de Google Maps","item":"https://defensivepedal.tech/fr/apps/defensive-pedal-facteurs-de-risque-vs-google-maps/"}]}]}
```
