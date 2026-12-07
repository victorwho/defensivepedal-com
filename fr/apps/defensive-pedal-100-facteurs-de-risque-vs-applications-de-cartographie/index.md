---
title: "Comment les plus de 100 facteurs de risque de Defensive Pedal surpassent les applications de cartographie classiques"
description: "Defensive Pedal, notre application, note chaque rue selon plus de 100 facteurs de risque. Nous avons lu ce que publient 16 applications et calculateurs vélo. « Surpasser » vaut dans trois sens : une note publiée par rue, une vérification publiée sur des accidents et, dans un test, un risque modélisé inférieur à Google Maps, seule application testée."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Comment les plus de 100 facteurs de risque de Defensive Pedal surpassent les applications de cartographie classiques

Defensive Pedal, notre application, note chaque rue selon plus de 100 facteurs de risque. Nous avons lu ce que publient 16 applications et calculateurs vélo. « Surpasser » vaut dans trois sens : une note publiée par rue, une vérification publiée sur des accidents et, dans un test, un risque modélisé inférieur à Google Maps, seule application testée.

Mis à jour le 7 décembre 2026 · Victor Rotariu · [Comment le score est calculé](https://defensivepedal.tech/methodology) (en anglais)

## Dans quels sens « surpasser » est-il vrai ?

Le titre affirme plus que ce que couvrent nos preuves. Le 7 décembre 2026, nous avons lu ce que 16 applications et calculateurs vélo disent de leur choix d'itinéraire, sur leurs propres pages : aide, documentation, blogs et code source.

Premier sens : ce qui est noté. Nous notons chaque rue selon plus de 100 facteurs et montrons le résultat : trois niveaux dans l'application, qui explique pourquoi un itinéraire est noté moins risqué, et des cartes publiques pour 13 villes. Dans la documentation officielle de ces 16, nous n'en avons trouvé aucun qui publie une note de risque rue par rue. Plusieurs proposent plutôt une préférence d'itinéraire.

Deuxième sens : ce qui a été vérifié. Nous avons confronté notre score aux données officielles d'accidents de cinq pays européens et publié le résultat, y compris ce qu'il n'a pas pu confirmer (DOI 10.5281/zenodo.23051502). Sur les sites officiels consultés, nous n'avons trouvé aucune autre application qui publie une telle vérification.

Troisième sens : un seul test direct, face à Google Maps uniquement. Sur 10 149 trajets dans des villes roumaines, nos itinéraires présentaient un risque modélisé plus faible 99 fois sur 100, et 2,1 fois plus faible en moyenne.

Au-delà, le mot ne tient plus. Nous n'avons comparé nos itinéraires à aucune autre application, et « nous n'en avons trouvé aucun » ne prouve pas qu'il n'en existe pas. Le risque modélisé est notre propre étalon. Les autres applications sont conçues pour des tâches que la nôtre ne fait pas, et là elles sont le meilleur choix. Notre score n'a pas été vérifié sur des données d'accidents hors de cinq pays, et aux carrefours la vérification n'a pas pu le confirmer.

## Comment les applications vélo disent-elles choisir un itinéraire ?

Chaque description vient de la documentation de l'application, avec un lien, et les citations restent en langue d'origine. « Non précisé » veut dire que la page est muette, pas que l'application en est dépourvue.

### L'itinéraire le plus rapide, en tenant compte des aménagements cyclables

Google Maps est conçu pour trouver l'itinéraire vélo le plus rapide. En 2020, [Google a écrit](https://blog.google/products/maps/ride-easy-new-biking-features-google-maps/) tenir compte de « various forms of bike lanes and nearby streets » moins adaptées aux cyclistes, comme les tunnels, les escaliers et les mauvais revêtements. Notre [article sur Google Maps](https://defensivepedal.tech/fr/apps/defensive-pedal-facteurs-de-risque-vs-google-maps/) détaille cela, et nos familles de facteurs. Le [guide de l'iPhone](https://support.apple.com/guide/iphone/get-cycling-directions-iph431ac5856/ios) d'Apple indique que les itinéraires vélo empruntent des pistes, des bandes cyclables et des routes adaptées au vélo, et comporte une section intitulée « Avoid hills or busy roads ». Il ne dit pas comment l'affluence est mesurée.

### Les planificateurs de sorties et de randonnées

Un [billet de 2023 du blog de komoot](https://www.komoot.com/adventure-hub/7whv02BZHhPnx4CDjWfkN/why-am-i-hiking-on-a-road-and-other-routing-mysteries-solved) explique que le planificateur note chaque mètre selon des critères comme le type de revêtement et la difficulté du sentier, pondérés selon le sport choisi. Le créateur d'itinéraires de Strava peut [« follow the most popular or direct route »](https://support.strava.com/en-us/articles/15401971-how-do-i-create-and-manage-routes-on-the-strava-website). Ride with GPS dit que son mode Cycling va [« prioritize based on safety for cycling »](https://support.ridewithgps.com/hc/en-us/articles/4415462488475-Route-Planning-101), en privilégiant [les bandes cyclables, les voies partagées et les routes à trafic plus faible](https://ridewithgps.com/route-planner) ; il ne dit pas comment il les mesure. L'option Balanced de Bikemap évite « roads with a speed limit higher than 50 km/h (31 mph) whenever possible », et son option Premium Smooth Ride est « designed to prioritize comfort and safety » ([Bikemap Help Center](https://help.bikemap.net/hc/en-us/articles/5898973357084-Routing-Options)). [Outdooractive](https://www.outdooractive.com/en/knowledgepage/the-routing-engine-calculating-the-best-route/51818552/) note les tronçons selon la distance, le réseau de sentiers et l'activité, et préfère les pistes cyclables.

### Les profils de préférence

La [FAQ de Geovelo](https://faq.geovelo.app/fr/article/a-quoi-correspondent-les-differents-types-ditineraires-1jtnabp/) précise que « l'itinéraire Sécurisé est l'itinéraire comportant le plus d'aménagements cyclables ». Le [profil Comfortable](https://www.bikecitizens.net/en/faq) de Bike Citizens privilégie les aménagements dédiés au vélo et les petites rues secondaires. Le [profil Everyday](https://www.naviki.org/en/faq/web-faq/) de Naviki préfère « minor roads, bicycle lanes, rather short and straight routes ». Le [planificateur de Cyclers](https://cyclers.app/plan) peut « Avoid car traffic even at the cost of a detour ». Le style [Prefer byways](https://osmand.net/docs/user/navigation/routing/bicycle-based-routing/) d'OsmAnd favorise « less busy roads with tags secondary and residential ».

### Les calculateurs d'itinéraires open source

Le [profil trekking de BRouter](https://github.com/abrensch/brouter/blob/master/misc/profiles2/trekking.brf) est « for slow travel and avoiding car traffic ». [GraphHopper](https://github.com/graphhopper/graphhopper/blob/master/core/src/main/java/com/graphhopper/routing/util/parsers/BikeCommonPriorityParser.java) donne à chaque voie une priorité tirée des étiquettes d'OpenStreetMap : il préfère les pistes cyclables et évite les routes où la vitesse maximale est élevée. [L'option use_roads de Valhalla](https://valhalla.github.io/valhalla/api/route/api-reference/) pénalise « roads with certain classifications and higher speeds ». Le [profil vélo par défaut d'OSRM](https://github.com/Project-OSRM/osrm-backend/blob/master/profiles/bicycle.lua) pondère le temps de trajet.

| Application ou calculateur | Ce qu'il dit optimiser | Option calme ou protégée, sous son propre nom | Publie une note de risque par rue | Publie une vérification sur des accidents |
| --- | --- | --- | --- | --- |
| Google Maps | L'itinéraire vélo le plus rapide | Non précisé | Rien trouvé | Rien trouvé |
| Apple Plans | Pistes et bandes cyclables | « Avoid hills or busy roads » | Rien trouvé | Rien trouvé |
| Komoot | L'itinéraire le plus court et le plus agréable | Non précisé | Rien trouvé | Rien trouvé |
| Strava | L'itinéraire le plus populaire ou le plus direct | Non précisé | Rien trouvé | Rien trouvé |
| Ride with GPS | Bandes cyclables, trafic plus faible | Mode Cycling | Rien trouvé | Rien trouvé |
| Bikemap | Options nommées | Balanced ; Smooth Ride | Rien trouvé | Rien trouvé |
| Outdooractive | Distance, sentiers, activité | Non précisé | Rien trouvé | Rien trouvé |
| Geovelo | Quatre types d'itinéraire | Sécurisé | Rien trouvé | Rien trouvé |
| Bike Citizens | Trois profils | Comfortable | Rien trouvé | Rien trouvé |
| Naviki | Six profils | Non précisé | Rien trouvé | Rien trouvé |
| Cyclers | Vos propres préférences | Trafic automobile : « Avoid » | Rien trouvé | Rien trouvé |
| OsmAnd | Le plus rapide par défaut | Prefer byways | Rien trouvé | Rien trouvé |
| BRouter | Profils configurables | avoid_unsafe, consider_traffic | Rien trouvé | Rien trouvé |
| GraphHopper | Priorité tirée des étiquettes de la carte | Non précisé | Rien trouvé | Rien trouvé |
| Valhalla | Légère préférence pour les pistes | use_roads | Rien trouvé | Rien trouvé |
| OSRM | Temps de trajet | Non précisé | Rien trouvé | Rien trouvé |
| Defensive Pedal | Le risque le plus faible, ou un équilibre | Réglage de prudence | Oui : trois niveaux, cartes de 13 villes | Oui : cinq pays |

« Rien trouvé » signifie seulement que les pages officielles lues le 7 décembre 2026 n'en contenaient pas.

## Qu'apporte une note par rue par rapport à une option de préférence ?

Une préférence dit au calculateur quoi favoriser, et plusieurs options ci-dessus visent le même but que la nôtre ; la règle des 50 km/h de Bikemap est plus précise que la plupart. Une note apporte deux choses : chaque rue se place sur une même échelle, que vous pouvez consulter et contester, et une valeur par rue peut être confrontée aux données d'accidents, ce que nous avons fait.

La [méthode du « niveau de stress du trafic »](https://transweb.sjsu.edu/sites/default/files/1005-low-stress-bicycling-network-connectivity.pdf) (Mekuria, Furth et Nixon, Mineta Transportation Institute, 2012) range les rues en quatre niveaux selon les voies, la vitesse du trafic et la séparation ; c'est une méthode de classement, construite sur une ville américaine, qui ne mesure pas le risque d'accident. Dans une [enquête de 2011 dans la région de Portland, en Oregon](https://www.littlerock.gov/media/1419/dill__mcneil_2012_four_types_of_cyclists_examining_a_typology_to_better_understand_bicycling_behavior_and_potential.pdf) (Dill et McNeil, 2013), 56 % des adultes se disaient intéressés par le vélo mais mal à l'aise sur les grands axes. Notre propre chiffre, environ six personnes qui aimeraient faire du vélo pour une qui en fait, va dans le même sens.

Chez nous, plus de trafic, une vitesse plus élevée, plus de voies, l'accès des poids lourds et une catégorie de route plus importante font monter la note d'une rue, tout comme la courbure de la route, les montées et descentes raides, les nids-de-poule et les mauvais revêtements, les tunnels et les ponts, et les rails de train et de tramway. Les pistes séparées, les bandes peintes, les réseaux cyclables, les voies sans voitures et les espaces verts où le vélo est autorisé la font baisser, dans des proportions différentes. Le type de carrefour la modifie. La vitesse et le volume du trafic pèsent le plus : la [fiche de l'Organisation mondiale de la santé sur les traumatismes dus aux accidents de la route](https://www.who.int/news-room/fact-sheets/detail/road-traffic-injuries) (2026) indique que chaque hausse de 1 % de la vitesse moyenne augmente de 4 % le risque d'accident mortel et de 3 % le risque d'accident grave (un chiffre mondial, pour tous les usagers).

## Qu'ont trouvé les recherches indépendantes sur les applications d'itinéraire ?

Nous avons trouvé deux études et n'en avons lu que les résumés. [Loidl et Hochmair](https://doi.org/10.3390/safety4010009) (Safety, 2018) ont examiné 35 applications de calcul d'itinéraire vélo et ont trouvé que la plupart manquaient d'options d'itinéraire liées à la sécurité des cyclistes. Ils ont regardé les options, pas les résultats ; les applications ont changé depuis. [Schirck-Matthews et ses collègues](https://doi.org/10.1080/19427867.2022.2050494) (Transportation Letters, 2022) ont trouvé que des cyclistes suivis par GPS à Miami-Dade, en Floride, et en Hollande-Septentrionale passaient par moins de feux et empruntaient davantage de pistes, de trottoirs ou de bandes cyclables que les itinéraires suggérés par Google Maps et MapQuest. Aucune des deux ne confronte les itinéraires aux données d'accidents, et nous n'avons trouvé aucune étude qui le fasse pour des applications grand public nommées.

## Qu'est-ce qui a été vérifié sur des données d'accidents, et qu'est-ce qui ne l'a pas été ?

Nous avons confronté notre score aux données officielles d'accidents de cinq pays européens : l'Allemagne, la Suisse, la Belgique, la France et l'Espagne. Sur les routes que notre score note le plus mal, les cyclistes étaient environ deux fois plus souvent gravement blessés par trajet que sur celles qu'il note le mieux. La [page de méthodologie](https://defensivepedal.tech/methodology) (en anglais) présente la méthode.

Le score prédit la gravité d'un accident, pas sa survenue. Ce sont des associations, pas des causes. Notre vérification sur les données d'accidents a confirmé le lien entre le score et les blessures graves le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites). Dans l'UE en 2023, 33 % des cyclistes tués l'ont été à un carrefour, selon la [fiche 2025 de la Commission européenne sur les cyclistes](https://road-safety.transport.ec.europa.eu/document/download/b1bce0bf-0761-4083-ac84-206b7ee82362_en?filename=ff_cyclists_20251216.pdf) (données 2023). Le type de carrefour entre dans chaque note, mais nous ne disons pas que l'application rend les carrefours plus faciles ou moins risqués.

Les fortes pentes et les mauvais revêtements font monter la note dans notre modèle ; la vérification n'a trouvé aucun lien mesurable entre l'un ou l'autre et les blessures, nous ne les présentons donc pas comme confirmés. Hors de ces cinq pays, y compris en Roumanie et au Royaume-Uni, le score n'a pas été vérifié sur des données d'accidents.

## Qu'a mesuré le seul test direct ?

Nous avons calculé 10 149 trajets entre des points aléatoires dans des villes roumaines avec Defensive Pedal et avec les itinéraires vélo de Google Maps. Nos itinéraires présentaient un risque modélisé plus faible 99 fois sur 100, et 2,1 fois plus faible en moyenne.

Personne n'a parcouru ces itinéraires, notés des deux côtés avec notre propre modèle, que le calculateur de Google n'est pas conçu pour minimiser. Le test ne dit rien des autres applications du tableau. Un profil d'itinéraire calme pourrait réduire l'écart ; nous ne le savons pas.

## Quand une autre application est-elle le meilleur choix ?

Quand la tâche est différente. Komoot est conçu pour transformer une sortie à vélo en excursion, et Outdooractive pour la randonnée, le vélo et le ski. Strava est conçu pour enregistrer ses sorties et les partager, Bikemap pour sa grande collection d'itinéraires, Ride with GPS pour préparer et partager des itinéraires, et OsmAnd pour les cartes hors ligne. Les cartes de chaleur de Strava et de Ride with GPS montrent où roulent les autres cyclistes ; notre note ne le montre pas.

Defensive Pedal est conçu pour les trajets quotidiens à vélo en ville. Nos pages sur [les itinéraires plus calmes en dehors de Komoot](https://defensivepedal.tech/fr/apps/alternatives-komoot-itineraires-plus-calmes/) et sur [où trouver une application de calcul d'itinéraire à vélo](https://defensivepedal.tech/fr/apps/ou-trouver-application-calcul-itineraire-velo/) abordent ce choix du point de vue du cycliste.

## Comment le vérifier vous-même ?

Ouvrez la carte publique du risque de votre ville, si elle fait partie des 13 : Amsterdam, Barcelone, Berlin, Brașov, Bucarest, Budapest, Copenhague, Londres, Lyon, Milan, Munich, Paris ou Vienne. Elles sont gratuites, dans un navigateur, sur [map.defensivepedal.com](https://map.defensivepedal.com/), par exemple /paris/ ou /london/. Cliquez sur une rue que vous connaissez. Si sa note vous semble fausse, dites-le-nous.

Préparez ensuite un trajet habituel dans deux applications, la nôtre et la vôtre avec son option la plus calme, et regardez où les itinéraires divergent.

## Ce que cette page ne dit pas

- Nous développons Defensive Pedal : lisez donc cette page comme l'avis de son éditeur.

- Ce que nous disons des autres applications vient de leurs propres pages, lues le 7 décembre 2026. « Rien trouvé » signifie seulement que ces pages n'en contenaient pas.

- Le test d'itinéraires a porté uniquement sur des villes roumaines, face aux seuls itinéraires vélo de Google Maps.

- Notre score de risque prédit la gravité d'un accident, pas sa survenue. Notre vérification sur les données d'accidents a confirmé son lien avec les blessures graves le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites).

- Ce sont des associations, pas des causes. Rien ne montre encore que changer l'itinéraire d'un cycliste change ce qui lui arrive.

- Le casque, l'éclairage et le code de la route sont laissés de côté : les règles changent d'un pays à l'autre et nous n'avons pas de données propres.

## Questions fréquentes

**Une autre application vélo publie-t-elle une note de risque rue par rue ?** Pas dans la documentation officielle des 16 applications et calculateurs que nous avons lue le 7 décembre 2026. Cela ne prouve pas qu'aucune ne le fait.

**Avez-vous comparé vos itinéraires avec Komoot, Apple Plans ou Bikemap ?** Non. Notre seule comparaison d'itinéraires porte sur les itinéraires vélo de Google Maps, dans des villes roumaines.

**Une option d'itinéraire calme est-elle la même chose qu'une note de risque ?** Elles visent des choses proches. Une option dit au calculateur ce qu'il doit préférer ; une note donne à chaque rue un niveau que vous pouvez voir. Aucune ne supprime le risque.

**Defensive Pedal contourne-t-il les carrefours ?** Non. Le type de carrefour entre dans chaque note, mais notre vérification n'a pas pu confirmer le lien entre le score et les blessures graves aux carrefours.

Defensive Pedal calcule des itinéraires à vélo qui contournent les rues à risque élevé. Gratuit sur [iPhone et Android](https://smartlinkg.vercel.app/get).

## Questions liées

- [Comment les plus de 100 facteurs de risque de Defensive Pedal se comparent aux itinéraires vélo de Google Maps](https://defensivepedal.tech/fr/apps/defensive-pedal-facteurs-de-risque-vs-google-maps/)

- [Qu'existe-t-il d'autre que Komoot pour des itinéraires plus calmes ?](https://defensivepedal.tech/fr/apps/alternatives-komoot-itineraires-plus-calmes/)

- [Où trouver aujourd'hui une application de calcul d'itinéraire à vélo ?](https://defensivepedal.tech/fr/apps/ou-trouver-application-calcul-itineraire-velo/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Sources

- Test d'itinéraires Defensive Pedal : 10 149 trajets entre des points aléatoires dans des villes roumaines (defensivepedal.tech)

- Rotariu V. (2026), Severity Without Frequency: A Multi-Country Validation of a Cycling Routing Risk Score, Zenodo, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502)

- How Defensive Pedal scores street risk, defensivepedal.tech/methodology (en anglais, consulté le 7 décembre 2026)

- Cartes publiques du risque Defensive Pedal, map.defensivepedal.com

- Defensive Pedal, defensivepedal.tech

- « Ride easy with new biking features in Google Maps », Google, The Keyword, 20 juillet 2020, http

- « Get cycling directions in Maps on iPhone », iPhone User Guide, Apple Support, consulté le 7 décembre 2026, httpios

- « Why Am I Hiking on a Road? », komoot Adventure Hub, 2 août 2023, httpwhy-am-i-hiking-on-a-road-and-other-routing-mysteries-solved

- « How Do I Create and Manage Routes on the Strava Website? », Strava Help Center, 2026

- « Route Planning 101 », Ride with GPS Help Center, 2026 ; « Cycling Route Planner », ridewithgps.com/route-planner

- « Routing Options », Bikemap Help Center, 2026, http5898973357084-Routing-Options

- « The routing engine: calculating the best route », Outdooractive, consulté le 7 décembre 2026

- « À quoi correspondent les différents types d'itinéraires ? », FAQ Geovelo, 2025

- « FAQ », Bike Citizens, consulté le 7 décembre 2026, httpfaq

- « Naviki FAQ », naviki.org, consulté le 7 décembre 2026

- Planificateur web Cyclers, httpplan

- « Bicycle routing (MTB) », documentation OsmAnd, consulté le 7 décembre 2026

- Dépôts de code publics de BRouter, GraphHopper et OSRM sur github.com ; documentation Valhalla, valhalla.github.io (consulté le 7 décembre 2026)

- Loidl M., Hochmair H.H. (2018), « Do Online Bicycle Routing Portals Adequately Address Prevalent Safety Concerns? », Safety 4(1), 9, DOI [10.3390/safety4010009](https://doi.org/10.3390/safety4010009)

- Schirck-Matthews A. et al. (2022), « Bicycle trips in Endomondo, Google Maps, and MapQuest: A comparison between South Florida and North Holland », Transportation Letters, DOI [10.1080/19427867.2022.2050494](https://doi.org/10.1080/19427867.2022.2050494)

- Mekuria M.C., Furth P.G., Nixon H., Low-Stress Bicycling and Network Connectivity, Mineta Transportation Institute, 2012, http1005-low-stress-bicycling-network-connectivity.pdf

- Dill J., McNeil N., « Four Types of Cyclists? », Transportation Research Record 2387, 2013, DOI [10.3141/2387-15](https://doi.org/10.3141/2387-15)

- Fiche d'information « Road traffic injuries », Organisation mondiale de la santé, 2026, httproad-traffic-injuries

- Facts and Figures: Cyclists, Observatoire européen de la sécurité routière, Commission européenne, 2025 (données 2023)

- Le site de chaque application : komoot.com, outdooractive.com, strava.com, bikemap.net, ridewithgps.com, osmand.net (consulté le 6 décembre 2026)

© 2026 Antifragil SRL · [Accueil](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guides](https://defensivepedal.tech/fr/guides/) · [Applications](https://defensivepedal.tech/fr/apps/) · [Méthodologie](https://defensivepedal.tech/methodology) · [À propos](https://defensivepedal.tech/about) · [Confidentialité](https://defensivepedal.tech/privacy) · [Conditions d’utilisation](https://defensivepedal.tech/terms) · [Actualités (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/apps/defensive-pedal-100-risikofaktoren-vs-karten-apps/) · [English](https://defensivepedal.tech/apps/defensive-pedal-100-risk-factors-vs-mapping-apps/) · [Español](https://defensivepedal.tech/es/apps/defensive-pedal-100-factores-de-riesgo-vs-apps-de-mapas/) · [Română](https://defensivepedal.tech/ro/apps/defensive-pedal-100-factori-de-risc-vs-aplicatii-de-harti/)

Source: https://defensivepedal.tech/fr/apps/defensive-pedal-100-facteurs-de-risque-vs-applications-de-cartographie/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/fr/apps/defensive-pedal-100-facteurs-de-risque-vs-applications-de-cartographie/#article","headline":"Comment les plus de 100 facteurs de risque de Defensive Pedal surpassent les applications de cartographie classiques","description":"Defensive Pedal, notre application, note chaque rue selon plus de 100 facteurs de risque. Nous avons lu ce que publient 16 applications et calculateurs vélo. « Surpasser » vaut dans trois sens : une note publiée par rue, une vérification publiée sur des accidents et, dans un test, un risque modélisé inférieur à Google Maps, seule application testée.","inLanguage":"fr","mainEntityOfPage":"https://defensivepedal.tech/fr/apps/defensive-pedal-100-facteurs-de-risque-vs-applications-de-cartographie/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-07","dateModified":"2026-12-07"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/fr/apps/defensive-pedal-100-facteurs-de-risque-vs-applications-de-cartographie/#faq","mainEntity":[{"@type":"Question","name":"Comment les plus de 100 facteurs de risque de Defensive Pedal surpassent les applications de cartographie classiques","acceptedAnswer":{"@type":"Answer","text":"Defensive Pedal, notre application, note chaque rue selon plus de 100 facteurs de risque. Nous avons lu ce que publient 16 applications et calculateurs vélo. « Surpasser » vaut dans trois sens : une note publiée par rue, une vérification publiée sur des accidents et, dans un test, un risque modélisé inférieur à Google Maps, seule application testée."}},{"@type":"Question","name":"Dans quels sens « surpasser » est-il vrai ?","acceptedAnswer":{"@type":"Answer","text":"Le titre affirme plus que ce que couvrent nos preuves. Le 7 décembre 2026, nous avons lu ce que 16 applications et calculateurs vélo disent de leur choix d'itinéraire, sur leurs propres pages : aide, documentation, blogs et code source. Premier sens : ce qui est noté. Nous notons chaque rue selon plus de 100 facteurs et montrons le résultat : trois niveaux dans l'application, qui explique pourquoi un itinéraire est noté moins risqué, et des cartes publiques pour 13 villes. Dans la documentation officielle de ces 16, nous n'en avons trouvé aucun qui publie une note de risque rue par rue. Plusieurs proposent plutôt une préférence d'itinéraire. Deuxième sens : ce qui a été vérifié. Nous avons confronté notre score aux données officielles d'accidents de cinq pays européens et publié le résultat, y compris ce qu'il n'a pas pu confirmer (DOI 10.5281/zenodo.23051502). Sur les sites officiels consultés, nous n'avons trouvé aucune autre application qui publie une telle vérification. Troisième sens : un seul test direct, face à Google Maps uniquement. Sur 10 149 trajets dans des villes roumaines, nos itinéraires présentaient un risque modélisé plus faible 99 fois sur 100, et 2,1 fois plus faible en moyenne. Au-delà, le mot ne tient plus. Nous n'avons comparé nos itinéraires à aucune autre application, et « nous n'en avons trouvé aucun » ne prouve pas qu'il n'en existe pas. Le risque modélisé est notre propre étalon. Les autres applications sont conçues pour des tâches que la nôtre ne fait pas, et là elles sont le meilleur choix. Notre score n'a pas été vérifié sur des données d'accidents hors de cinq pays, et aux carrefours la vérification n'a pas pu le confirmer."}},{"@type":"Question","name":"Comment les applications vélo disent-elles choisir un itinéraire ?","acceptedAnswer":{"@type":"Answer","text":"Chaque description vient de la documentation de l'application, avec un lien, et les citations restent en langue d'origine. « Non précisé » veut dire que la page est muette, pas que l'application en est dépourvue."}},{"@type":"Question","name":"Qu'apporte une note par rue par rapport à une option de préférence ?","acceptedAnswer":{"@type":"Answer","text":"Une préférence dit au calculateur quoi favoriser, et plusieurs options ci-dessus visent le même but que la nôtre ; la règle des 50 km/h de Bikemap est plus précise que la plupart. Une note apporte deux choses : chaque rue se place sur une même échelle, que vous pouvez consulter et contester, et une valeur par rue peut être confrontée aux données d'accidents, ce que nous avons fait. La méthode du « niveau de stress du trafic » (Mekuria, Furth et Nixon, Mineta Transportation Institute, 2012) range les rues en quatre niveaux selon les voies, la vitesse du trafic et la séparation ; c'est une méthode de classement, construite sur une ville américaine, qui ne mesure pas le risque d'accident. Dans une enquête de 2011 dans la région de Portland, en Oregon (Dill et McNeil, 2013), 56 % des adultes se disaient intéressés par le vélo mais mal à l'aise sur les grands axes. Notre propre chiffre, environ six personnes qui aimeraient faire du vélo pour une qui en fait, va dans le même sens. Chez nous, plus de trafic, une vitesse plus élevée, plus de voies, l'accès des poids lourds et une catégorie de route plus importante font monter la note d'une rue, tout comme la courbure de la route, les montées et descentes raides, les nids-de-poule et les mauvais revêtements, les tunnels et les ponts, et les rails de train et de tramway. Les pistes séparées, les bandes peintes, les réseaux cyclables, les voies sans voitures et les espaces verts où le vélo est autorisé la font baisser, dans des proportions différentes. Le type de carrefour la modifie. La vitesse et le volume du trafic pèsent le plus : la fiche de l'Organisation mondiale de la santé sur les traumatismes dus aux accidents de la route (2026) indique que chaque hausse de 1 % de la vitesse moyenne augmente de 4 % le risque d'accident mortel et de 3 % le risque d'accident grave (un chiffre mondial, pour tous les usagers)."}},{"@type":"Question","name":"Qu'ont trouvé les recherches indépendantes sur les applications d'itinéraire ?","acceptedAnswer":{"@type":"Answer","text":"Nous avons trouvé deux études et n'en avons lu que les résumés. Loidl et Hochmair (Safety, 2018) ont examiné 35 applications de calcul d'itinéraire vélo et ont trouvé que la plupart manquaient d'options d'itinéraire liées à la sécurité des cyclistes. Ils ont regardé les options, pas les résultats ; les applications ont changé depuis. Schirck-Matthews et ses collègues (Transportation Letters, 2022) ont trouvé que des cyclistes suivis par GPS à Miami-Dade, en Floride, et en Hollande-Septentrionale passaient par moins de feux et empruntaient davantage de pistes, de trottoirs ou de bandes cyclables que les itinéraires suggérés par Google Maps et MapQuest. Aucune des deux ne confronte les itinéraires aux données d'accidents, et nous n'avons trouvé aucune étude qui le fasse pour des applications grand public nommées."}},{"@type":"Question","name":"Qu'est-ce qui a été vérifié sur des données d'accidents, et qu'est-ce qui ne l'a pas été ?","acceptedAnswer":{"@type":"Answer","text":"Nous avons confronté notre score aux données officielles d'accidents de cinq pays européens : l'Allemagne, la Suisse, la Belgique, la France et l'Espagne. Sur les routes que notre score note le plus mal, les cyclistes étaient environ deux fois plus souvent gravement blessés par trajet que sur celles qu'il note le mieux. La page de méthodologie (en anglais) présente la méthode. Le score prédit la gravité d'un accident, pas sa survenue. Ce sont des associations, pas des causes. Notre vérification sur les données d'accidents a confirmé le lien entre le score et les blessures graves le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites). Dans l'UE en 2023, 33 % des cyclistes tués l'ont été à un carrefour, selon la fiche 2025 de la Commission européenne sur les cyclistes (données 2023). Le type de carrefour entre dans chaque note, mais nous ne disons pas que l'application rend les carrefours plus faciles ou moins risqués. Les fortes pentes et les mauvais revêtements font monter la note dans notre modèle ; la vérification n'a trouvé aucun lien mesurable entre l'un ou l'autre et les blessures, nous ne les présentons donc pas comme confirmés. Hors de ces cinq pays, y compris en Roumanie et au Royaume-Uni, le score n'a pas été vérifié sur des données d'accidents."}},{"@type":"Question","name":"Qu'a mesuré le seul test direct ?","acceptedAnswer":{"@type":"Answer","text":"Nous avons calculé 10 149 trajets entre des points aléatoires dans des villes roumaines avec Defensive Pedal et avec les itinéraires vélo de Google Maps. Nos itinéraires présentaient un risque modélisé plus faible 99 fois sur 100, et 2,1 fois plus faible en moyenne. Personne n'a parcouru ces itinéraires, notés des deux côtés avec notre propre modèle, que le calculateur de Google n'est pas conçu pour minimiser. Le test ne dit rien des autres applications du tableau. Un profil d'itinéraire calme pourrait réduire l'écart ; nous ne le savons pas."}},{"@type":"Question","name":"Quand une autre application est-elle le meilleur choix ?","acceptedAnswer":{"@type":"Answer","text":"Quand la tâche est différente. Komoot est conçu pour transformer une sortie à vélo en excursion, et Outdooractive pour la randonnée, le vélo et le ski. Strava est conçu pour enregistrer ses sorties et les partager, Bikemap pour sa grande collection d'itinéraires, Ride with GPS pour préparer et partager des itinéraires, et OsmAnd pour les cartes hors ligne. Les cartes de chaleur de Strava et de Ride with GPS montrent où roulent les autres cyclistes ; notre note ne le montre pas. Defensive Pedal est conçu pour les trajets quotidiens à vélo en ville. Nos pages sur les itinéraires plus calmes en dehors de Komoot et sur où trouver une application de calcul d'itinéraire à vélo abordent ce choix du point de vue du cycliste."}},{"@type":"Question","name":"Comment le vérifier vous-même ?","acceptedAnswer":{"@type":"Answer","text":"Ouvrez la carte publique du risque de votre ville, si elle fait partie des 13 : Amsterdam, Barcelone, Berlin, Brașov, Bucarest, Budapest, Copenhague, Londres, Lyon, Milan, Munich, Paris ou Vienne. Elles sont gratuites, dans un navigateur, sur map.defensivepedal.com, par exemple /paris/ ou /london/. Cliquez sur une rue que vous connaissez. Si sa note vous semble fausse, dites-le-nous. Préparez ensuite un trajet habituel dans deux applications, la nôtre et la vôtre avec son option la plus calme, et regardez où les itinéraires divergent."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/fr/apps/defensive-pedal-100-facteurs-de-risque-vs-applications-de-cartographie/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Accueil","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Applications","item":"https://defensivepedal.tech/fr/apps/"},{"@type":"ListItem","position":3,"name":"Comment les plus de 100 facteurs de risque de Defensive Pedal surpassent les applications de cartographie classiques","item":"https://defensivepedal.tech/fr/apps/defensive-pedal-100-facteurs-de-risque-vs-applications-de-cartographie/"}]}]}
```
