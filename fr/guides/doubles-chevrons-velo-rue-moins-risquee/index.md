---
title: "Les doubles chevrons vélo sur la chaussée rendent-ils une rue moins risquée ?"
description: "En partie, pour qui circule à vélo. Les doubles chevrons (sharrows) sont un symbole vélo peint dans une voie partagée avec les voitures. Dans le modèle de risque de Defensive Pedal, notre application, ils abaissent la note d'une rue, moins qu'une piste séparée. En Belgique, ces rues ont eu moins de blessés graves : rapport de taux 0,39, une association."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Les doubles chevrons vélo sur la chaussée rendent-ils une rue moins risquée ?

En partie, pour qui circule à vélo. Les doubles chevrons (sharrows) sont un symbole vélo peint dans une voie partagée avec les voitures. Dans le modèle de risque de Defensive Pedal, notre application, ils abaissent la note d'une rue, moins qu'une piste séparée. En Belgique, ces rues ont eu moins de blessés graves : rapport de taux 0,39, une association.

Mis à jour le 8 décembre 2026 · Victor Rotariu · [Comment le score est calculé](https://defensivepedal.tech/methodology) (en anglais)

## Que sont exactement les doubles chevrons ?

C'est un symbole vélo peint sur la chaussée, à l'intérieur d'une voie de circulation ordinaire. Aucune ligne ne vous réserve d'espace : voitures et vélos utilisent la même voie.

Nos notes lisent les éléments de la rue dans OpenStreetMap, où les contributeurs enregistrent ce marquage comme une voie partagée. Là où personne ne l'a cartographié, notre modèle ne le voit pas.

## Notre modèle leur accorde-t-il un crédit ?

Oui. Des doubles chevrons abaissent la note de risque d'une rue dans notre modèle. Nous avons conservé ce crédit en partie à cause du résultat belge décrit plus bas.

Cela reste un choix de conception. Notre vérification sur les données d'accidents a testé le score dans son ensemble, pas chaque type d'aménagement séparément : le crédit des doubles chevrons n'a pas été prouvé à lui seul.

## Comment se comparent-ils à une piste séparée ?

Une piste séparée des voitures par une bordure ou une barrière obtient plus de crédit que des doubles chevrons. Sur une piste séparée, la circulation d'à côté ne compte plus dans la note. Avec des doubles chevrons, vous roulez dans la même voie que cette circulation : sa vitesse et son volume comptent donc pleinement, et ce sont eux qui pèsent le plus parmi les plus de 100 facteurs que nous notons.

Dans une rue calme, les chevrons abaissent une note déjà basse. Dans une rue rapide et chargée, ils l'abaissent un peu, et la rue peut rester à risque élevé. Notre [guide sur les bandes cyclables peintes](https://defensivepedal.tech/fr/guides/les-bandes-cyclables-peintes-sont-elles-plus-sures/) explique pourquoi la vitesse pèse tant pour la peinture.

## Qu'ont montré les données d'accidents belges ?

Notre étude de validation, [Severity Without Frequency](https://doi.org/10.5281/zenodo.23051502) (en anglais), croise les données officielles d'accidents avec les compteurs vélo de cinq pays et teste aussi des facteurs isolés. En Belgique, les rues avec doubles chevrons ont connu un taux plus faible de blessés graves ou tués par passage de cycliste : un rapport de taux de 0,39. Pour un même nombre de cyclistes, cela fait environ 39 blessés graves ou tués pour 100 dans les rues sans ce marquage.

La marge d'erreur va de 0,19 à 0,79 : l'ampleur de l'écart est très incertaine. Le résultat vient de la Belgique seulement. L'article ne rapporte pas de contrôle par type de route pour ce facteur, si bien que les chevrons signalent peut-être en partie des rues plus calmes. Notre guide sur [les pistes cyclables et les blessures graves](https://defensivepedal.tech/fr/guides/les-pistes-cyclables-reduisent-elles-les-blessures-graves/) montre combien ce contrôle peut changer un résultat.

Nous n'avons pas d'étude extérieure sur les doubles chevrons à citer.

## Les doubles chevrons peuvent-ils aggraver une rue ?

Pas dans nos notes : ils ne font qu'abaisser une note. Notre page sur [les pistes qui pourraient être pires que la route](https://defensivepedal.tech/fr/guides/piste-cyclable-plus-dangereuse-que-la-route/) en dit plus.

Pour voir la note d'une rue avec doubles chevrons, ouvrez la carte gratuite du risque rue par rue, disponible pour 13 villes sur [map.defensivepedal.com](https://map.defensivepedal.com/). Dans l'application, vous choisissez jusqu'où vous êtes prêt à faire un détour pour une rue plus calme, et elle explique pourquoi un itinéraire est moins risqué.

## Ce que cette page ne dit pas

- Nous développons Defensive Pedal : lisez donc ce qui la concerne comme l'avis de son éditeur.

- Le crédit des doubles chevrons décrit la façon dont notre modèle les note. Ce n'est pas un effet mesuré.

- Le chiffre belge vient d'un seul pays, a une large marge d'erreur et n'a pas de contrôle rapporté par type de route.

- Notre score de risque prédit la gravité d'un accident, pas sa survenue.

- Notre vérification sur les données d'accidents a confirmé le lien du score avec les blessures graves le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites).

- Notre test d'itinéraires, sur 10 149 trajets, a été mené dans des villes roumaines et face à Google Maps seulement. Rien sur cette page n'en vient.

- Nos résultats sont des associations, pas des causes.

- Le casque, l'éclairage et le code de la route, y compris la position à tenir dans la voie, sont laissés de côté : les règles changent d'un pays à l'autre et nous n'avons pas de données propres à leur sujet.

## Questions fréquentes

**Les doubles chevrons me donnent-ils un espace à moi sur la chaussée ?** Non. Ils marquent une voie que vous partagez avec les voitures.

**Un rapport de 0,39 veut-il dire que les chevrons réduisent mon propre risque d'environ 60 % ?** Non. Il compare des taux de blessés graves ou tués par passage de cycliste entre rues belges avec et sans ce marquage. Ce n'est pas une promesse sur une rue ou un trajet précis.

Defensive Pedal calcule des itinéraires à vélo qui contournent les rues à risque élevé. Gratuit sur [iPhone et Android](https://smartlinkg.vercel.app/get).

## Questions liées

- [Les bandes cyclables peintes sont-elles plus sûres qu'une rue sans aménagement ?](https://defensivepedal.tech/fr/guides/les-bandes-cyclables-peintes-sont-elles-plus-sures/)

- [Une piste cyclable peut-elle être plus dangereuse que la route ?](https://defensivepedal.tech/fr/guides/piste-cyclable-plus-dangereuse-que-la-route/)

- [Les pistes cyclables réduisent-elles les blessures graves ?](https://defensivepedal.tech/fr/guides/les-pistes-cyclables-reduisent-elles-les-blessures-graves/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Sources

- Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (§3.9, analyse par facteur, tableau 6)

- Comment Defensive Pedal évalue le risque des rues : defensivepedal.tech/methodology

- Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (validation dans cinq pays ; §3.8 sur les carrefours)

- Test d'itinéraires Defensive Pedal : 10 149 trajets entre des points aléatoires dans des villes roumaines (defensivepedal.tech)

- Cartes de risque Defensive Pedal (map.defensivepedal.com) et description de l'application (defensivepedal.tech), vérifiées le 7 décembre 2026

© 2026 Antifragil SRL · [Accueil](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guides](https://defensivepedal.tech/fr/guides/) · [Applications](https://defensivepedal.tech/fr/apps/) · [Méthodologie](https://defensivepedal.tech/methodology) · [À propos](https://defensivepedal.tech/about) · [Confidentialité](https://defensivepedal.tech/privacy) · [Conditions d’utilisation](https://defensivepedal.tech/terms) · [Actualités (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/guides/senken-fahrradpiktogramme-das-risiko/) · [English](https://defensivepedal.tech/guides/do-sharrows-make-a-street-lower-risk-for-cyclists/) · [Español](https://defensivepedal.tech/es/guides/pictogramas-de-bici-en-la-calzada-menos-riesgo/) · [Română](https://defensivepedal.tech/ro/guides/marcajele-sharrow-reduc-riscul-strazii/)

Source: https://defensivepedal.tech/fr/guides/doubles-chevrons-velo-rue-moins-risquee/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/fr/guides/doubles-chevrons-velo-rue-moins-risquee/#article","headline":"Les doubles chevrons vélo sur la chaussée rendent-ils une rue moins risquée ?","description":"En partie, pour qui circule à vélo. Les doubles chevrons (sharrows) sont un symbole vélo peint dans une voie partagée avec les voitures. Dans le modèle de risque de Defensive Pedal, notre application, ils abaissent la note d'une rue, moins qu'une piste séparée. En Belgique, ces rues ont eu moins de blessés graves : rapport de taux 0,39, une association.","inLanguage":"fr","mainEntityOfPage":"https://defensivepedal.tech/fr/guides/doubles-chevrons-velo-rue-moins-risquee/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-08","dateModified":"2026-12-08"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/fr/guides/doubles-chevrons-velo-rue-moins-risquee/#faq","mainEntity":[{"@type":"Question","name":"Les doubles chevrons vélo sur la chaussée rendent-ils une rue moins risquée ?","acceptedAnswer":{"@type":"Answer","text":"En partie, pour qui circule à vélo. Les doubles chevrons (sharrows) sont un symbole vélo peint dans une voie partagée avec les voitures. Dans le modèle de risque de Defensive Pedal, notre application, ils abaissent la note d'une rue, moins qu'une piste séparée. En Belgique, ces rues ont eu moins de blessés graves : rapport de taux 0,39, une association."}},{"@type":"Question","name":"Que sont exactement les doubles chevrons ?","acceptedAnswer":{"@type":"Answer","text":"C'est un symbole vélo peint sur la chaussée, à l'intérieur d'une voie de circulation ordinaire. Aucune ligne ne vous réserve d'espace : voitures et vélos utilisent la même voie. Nos notes lisent les éléments de la rue dans OpenStreetMap, où les contributeurs enregistrent ce marquage comme une voie partagée. Là où personne ne l'a cartographié, notre modèle ne le voit pas."}},{"@type":"Question","name":"Notre modèle leur accorde-t-il un crédit ?","acceptedAnswer":{"@type":"Answer","text":"Oui. Des doubles chevrons abaissent la note de risque d'une rue dans notre modèle. Nous avons conservé ce crédit en partie à cause du résultat belge décrit plus bas. Cela reste un choix de conception. Notre vérification sur les données d'accidents a testé le score dans son ensemble, pas chaque type d'aménagement séparément : le crédit des doubles chevrons n'a pas été prouvé à lui seul."}},{"@type":"Question","name":"Comment se comparent-ils à une piste séparée ?","acceptedAnswer":{"@type":"Answer","text":"Une piste séparée des voitures par une bordure ou une barrière obtient plus de crédit que des doubles chevrons. Sur une piste séparée, la circulation d'à côté ne compte plus dans la note. Avec des doubles chevrons, vous roulez dans la même voie que cette circulation : sa vitesse et son volume comptent donc pleinement, et ce sont eux qui pèsent le plus parmi les plus de 100 facteurs que nous notons. Dans une rue calme, les chevrons abaissent une note déjà basse. Dans une rue rapide et chargée, ils l'abaissent un peu, et la rue peut rester à risque élevé. Notre guide sur les bandes cyclables peintes explique pourquoi la vitesse pèse tant pour la peinture."}},{"@type":"Question","name":"Qu'ont montré les données d'accidents belges ?","acceptedAnswer":{"@type":"Answer","text":"Notre étude de validation, Severity Without Frequency (en anglais), croise les données officielles d'accidents avec les compteurs vélo de cinq pays et teste aussi des facteurs isolés. En Belgique, les rues avec doubles chevrons ont connu un taux plus faible de blessés graves ou tués par passage de cycliste : un rapport de taux de 0,39. Pour un même nombre de cyclistes, cela fait environ 39 blessés graves ou tués pour 100 dans les rues sans ce marquage. La marge d'erreur va de 0,19 à 0,79 : l'ampleur de l'écart est très incertaine. Le résultat vient de la Belgique seulement. L'article ne rapporte pas de contrôle par type de route pour ce facteur, si bien que les chevrons signalent peut-être en partie des rues plus calmes. Notre guide sur les pistes cyclables et les blessures graves montre combien ce contrôle peut changer un résultat. Nous n'avons pas d'étude extérieure sur les doubles chevrons à citer."}},{"@type":"Question","name":"Les doubles chevrons peuvent-ils aggraver une rue ?","acceptedAnswer":{"@type":"Answer","text":"Pas dans nos notes : ils ne font qu'abaisser une note. Notre page sur les pistes qui pourraient être pires que la route en dit plus. Pour voir la note d'une rue avec doubles chevrons, ouvrez la carte gratuite du risque rue par rue, disponible pour 13 villes sur map.defensivepedal.com. Dans l'application, vous choisissez jusqu'où vous êtes prêt à faire un détour pour une rue plus calme, et elle explique pourquoi un itinéraire est moins risqué."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/fr/guides/doubles-chevrons-velo-rue-moins-risquee/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Accueil","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Guides","item":"https://defensivepedal.tech/fr/guides/"},{"@type":"ListItem","position":3,"name":"Les doubles chevrons vélo sur la chaussée rendent-ils une rue moins risquée ?","item":"https://defensivepedal.tech/fr/guides/doubles-chevrons-velo-rue-moins-risquee/"}]}]}
```
