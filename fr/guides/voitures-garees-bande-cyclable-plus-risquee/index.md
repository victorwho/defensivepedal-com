---
title: "Les voitures garées rendent-elles une bande cyclable plus risquée ?"
description: "Dans le modèle de risque de Defensive Pedal, notre application, oui. Le stationnement figure parmi les plus de 100 facteurs de la note d'une rue, car une portière peut s'ouvrir devant un cycliste. À côté d'une bande peinte, le modèle compte encore le stationnement, mais moins ; à côté d'une piste séparée ou d'une bande avec zone tampon, il l'écarte."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Les voitures garées rendent-elles une bande cyclable plus risquée ?

Dans le modèle de risque de Defensive Pedal, notre application, oui. Le stationnement figure parmi les plus de 100 facteurs de la note d'une rue, car une portière peut s'ouvrir devant un cycliste. À côté d'une bande peinte, le modèle compte encore le stationnement, mais moins ; à côté d'une piste séparée ou d'une bande avec zone tampon, il l'écarte.

Mis à jour le 8 décembre 2026 · Victor Rotariu · [Comment le score est calculé](https://defensivepedal.tech/methodology) (en anglais)

## Que compte le modèle quand des voitures sont garées le long d'une rue ?

Le stationnement longitudinal alourdit la note d'une rue de chaque côté où il est cartographié. Depuis la version mise en service en octobre 2026, il pèse plus qu'avant.

Le modèle repère aussi le stationnement sur la carte à plus d'endroits. Le stationnement dessiné comme une bande à part le long de la chaussée compte, et là où une rue n'a aucune information de stationnement, une couche de données supplémentaire comble le vide. Ce sont des choix de conception de notre modèle. Notre vérification sur les données d'accidents a testé le score dans son ensemble, pas la pénalité de stationnement isolément.

## Pourquoi une piste séparée annule-t-elle la pénalité de stationnement ?

La pénalité de stationnement existe à cause des portières, le risque d'emportiérage. Une piste derrière une bordure, ou une bande avec zone tampon, tient le cycliste hors de portée d'une portière qui s'ouvre : le modèle y supprime donc la pénalité.

Une bande peinte longe souvent les voitures garées de très près, à portée de portière. Le modèle y garde la pénalité, mais réduite. Dans une rue avec stationnement, la même bande peinte ressort donc plus risquée que dans une rue sans.

Pour l'aménagement lui-même, la piste séparée obtient toujours une meilleure note que la bande avec zone tampon. C'est là que les deux diffèrent.

## Que disent les études extérieures sur les voitures garées ?

[L'étude de Teschke et ses collègues de 2012 à Toronto et Vancouver](https://pmc.ncbi.nlm.nih.gov/articles/PMC3519333) (American Journal of Public Health) a comparé 14 types de trajet à une seule référence : les grands axes avec stationnement et sans aménagement cyclable. Les grands axes sans voitures garées ressortaient plus bas, avec un rapport de cotes de 0,63. Les pistes séparées avaient le risque le plus faible, environ un neuvième de cette référence.

C'est une étude observationnelle canadienne. Elle montre une association et ne peut pas prouver que l'absence de stationnement a causé l'écart ; elle n'a pas non plus étudié les portières en particulier.

## Cela change-t-il ce que vaut une bande peinte ?

En partie. Notre page [Les bandes cyclables peintes sont-elles plus sûres qu'une rue sans aménagement ?](https://defensivepedal.tech/fr/guides/les-bandes-cyclables-peintes-sont-elles-plus-sures/) couvre l'essentiel : dans notre modèle, une bande peinte est utile sur une rue à 30 ou 40 km/h et ne compte plus guère à côté d'une circulation rapide. Le stationnement ajoute une deuxième question. Une bande peinte coincée entre des voitures garées et la circulation porte encore une partie de la pénalité de stationnement, en plus de ce que coûte la vitesse du trafic.

## Comment vérifier les rues de mon trajet ?

Pour 13 villes, dont Paris, une carte gratuite des risques rue par rue est disponible sur [map.defensivepedal.com](https://map.defensivepedal.com/). Ses notes intègrent le stationnement que le modèle connaît.

Cette connaissance a ses limites. Le détail d'une note dépend des données OpenStreetMap locales : dans certaines rues, le stationnement peut manquer ou ne plus être à jour. La note est aussi la même à toute heure : une file de places compte pareil, pleine à l'heure de pointe ou vide la nuit.

## Ce que cette page ne dit pas

- Nous développons Defensive Pedal : lisez donc ce qui la concerne comme l'avis de son éditeur.

- Les remarques sur le stationnement et les types d'aménagement décrivent la façon dont notre modèle les note. Ce ne sont pas des effets mesurés.

- Notre score de risque prédit la gravité d'un accident, pas sa survenue.

- Notre vérification sur les données d'accidents a confirmé le lien du score avec les blessures graves le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites).

- Notre test d'itinéraires, sur 10 149 trajets, a été mené dans des villes roumaines et face à Google Maps seulement. Rien sur cette page n'en vient.

- Nos résultats sont des associations, pas des causes, comme l'étude canadienne, qui vient d'Amérique du Nord.

- Le casque, l'éclairage et le code de la route, y compris les règles sur l'ouverture des portières, sont laissés de côté : les règles changent d'un pays à l'autre et nous n'avons pas de données propres à leur sujet.

## Questions fréquentes

**Une bande avec zone tampon compte-t-elle comme une piste séparée ?** Pour les voitures garées, oui : à côté des deux, le modèle laisse le stationnement de côté. Pour l'aménagement lui-même, la piste séparée obtient une meilleure note.

**Une rue ressort-elle moins risquée la nuit, quand les places sont vides ?** Non. Notre modèle de trafic ne tient pas compte de l'heure : la note d'une rue est la même à toute heure.

Defensive Pedal calcule des itinéraires à vélo qui contournent les rues à risque élevé. Gratuit sur [iPhone et Android](https://smartlinkg.vercel.app/get).

## Questions liées

- [Les bandes cyclables peintes sont-elles plus sûres qu'une rue sans aménagement ?](https://defensivepedal.tech/fr/guides/les-bandes-cyclables-peintes-sont-elles-plus-sures/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Sources

- Comment Defensive Pedal évalue le risque des rues : defensivepedal.tech/methodology

- Teschke K, et al. 'Route infrastructure and the risk of injuries to bicyclists: a case-crossover study', American Journal of Public Health 102(12): 2336-2343, 2012. DOI [10.2105/AJPH.2012.300762](https://doi.org/10.2105/AJPH.2012.300762)

- Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (validation dans cinq pays ; §3.8 sur les carrefours)

- Test d'itinéraires Defensive Pedal : 10 149 trajets entre des points aléatoires dans des villes roumaines (defensivepedal.tech)

- Cartes des risques Defensive Pedal (map.defensivepedal.com), vérifiées le 7 décembre 2026

© 2026 Antifragil SRL · [Accueil](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guides](https://defensivepedal.tech/fr/guides/) · [Applications](https://defensivepedal.tech/fr/apps/) · [Méthodologie](https://defensivepedal.tech/methodology) · [À propos](https://defensivepedal.tech/about) · [Confidentialité](https://defensivepedal.tech/privacy) · [Conditions d’utilisation](https://defensivepedal.tech/terms) · [Actualités (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/guides/parkende-autos-radweg-riskanter/) · [English](https://defensivepedal.tech/guides/do-parked-cars-make-a-bike-lane-riskier/) · [Español](https://defensivepedal.tech/es/guides/coches-aparcados-carril-bici-mas-riesgo/) · [Română](https://defensivepedal.tech/ro/guides/masinile-parcate-pista-de-biciclete-mai-riscanta/)

Source: https://defensivepedal.tech/fr/guides/voitures-garees-bande-cyclable-plus-risquee/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/fr/guides/voitures-garees-bande-cyclable-plus-risquee/#article","headline":"Les voitures garées rendent-elles une bande cyclable plus risquée ?","description":"Dans le modèle de risque de Defensive Pedal, notre application, oui. Le stationnement figure parmi les plus de 100 facteurs de la note d'une rue, car une portière peut s'ouvrir devant un cycliste. À côté d'une bande peinte, le modèle compte encore le stationnement, mais moins ; à côté d'une piste séparée ou d'une bande avec zone tampon, il l'écarte.","inLanguage":"fr","mainEntityOfPage":"https://defensivepedal.tech/fr/guides/voitures-garees-bande-cyclable-plus-risquee/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-08","dateModified":"2026-12-08"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/fr/guides/voitures-garees-bande-cyclable-plus-risquee/#faq","mainEntity":[{"@type":"Question","name":"Les voitures garées rendent-elles une bande cyclable plus risquée ?","acceptedAnswer":{"@type":"Answer","text":"Dans le modèle de risque de Defensive Pedal, notre application, oui. Le stationnement figure parmi les plus de 100 facteurs de la note d'une rue, car une portière peut s'ouvrir devant un cycliste. À côté d'une bande peinte, le modèle compte encore le stationnement, mais moins ; à côté d'une piste séparée ou d'une bande avec zone tampon, il l'écarte."}},{"@type":"Question","name":"Que compte le modèle quand des voitures sont garées le long d'une rue ?","acceptedAnswer":{"@type":"Answer","text":"Le stationnement longitudinal alourdit la note d'une rue de chaque côté où il est cartographié. Depuis la version mise en service en octobre 2026, il pèse plus qu'avant. Le modèle repère aussi le stationnement sur la carte à plus d'endroits. Le stationnement dessiné comme une bande à part le long de la chaussée compte, et là où une rue n'a aucune information de stationnement, une couche de données supplémentaire comble le vide. Ce sont des choix de conception de notre modèle. Notre vérification sur les données d'accidents a testé le score dans son ensemble, pas la pénalité de stationnement isolément."}},{"@type":"Question","name":"Pourquoi une piste séparée annule-t-elle la pénalité de stationnement ?","acceptedAnswer":{"@type":"Answer","text":"La pénalité de stationnement existe à cause des portières, le risque d'emportiérage. Une piste derrière une bordure, ou une bande avec zone tampon, tient le cycliste hors de portée d'une portière qui s'ouvre : le modèle y supprime donc la pénalité. Une bande peinte longe souvent les voitures garées de très près, à portée de portière. Le modèle y garde la pénalité, mais réduite. Dans une rue avec stationnement, la même bande peinte ressort donc plus risquée que dans une rue sans. Pour l'aménagement lui-même, la piste séparée obtient toujours une meilleure note que la bande avec zone tampon. C'est là que les deux diffèrent."}},{"@type":"Question","name":"Que disent les études extérieures sur les voitures garées ?","acceptedAnswer":{"@type":"Answer","text":"L'étude de Teschke et ses collègues de 2012 à Toronto et Vancouver (American Journal of Public Health) a comparé 14 types de trajet à une seule référence : les grands axes avec stationnement et sans aménagement cyclable. Les grands axes sans voitures garées ressortaient plus bas, avec un rapport de cotes de 0,63. Les pistes séparées avaient le risque le plus faible, environ un neuvième de cette référence. C'est une étude observationnelle canadienne. Elle montre une association et ne peut pas prouver que l'absence de stationnement a causé l'écart ; elle n'a pas non plus étudié les portières en particulier."}},{"@type":"Question","name":"Cela change-t-il ce que vaut une bande peinte ?","acceptedAnswer":{"@type":"Answer","text":"En partie. Notre page Les bandes cyclables peintes sont-elles plus sûres qu'une rue sans aménagement ? couvre l'essentiel : dans notre modèle, une bande peinte est utile sur une rue à 30 ou 40 km/h et ne compte plus guère à côté d'une circulation rapide. Le stationnement ajoute une deuxième question. Une bande peinte coincée entre des voitures garées et la circulation porte encore une partie de la pénalité de stationnement, en plus de ce que coûte la vitesse du trafic."}},{"@type":"Question","name":"Comment vérifier les rues de mon trajet ?","acceptedAnswer":{"@type":"Answer","text":"Pour 13 villes, dont Paris, une carte gratuite des risques rue par rue est disponible sur map.defensivepedal.com. Ses notes intègrent le stationnement que le modèle connaît. Cette connaissance a ses limites. Le détail d'une note dépend des données OpenStreetMap locales : dans certaines rues, le stationnement peut manquer ou ne plus être à jour. La note est aussi la même à toute heure : une file de places compte pareil, pleine à l'heure de pointe ou vide la nuit."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/fr/guides/voitures-garees-bande-cyclable-plus-risquee/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Accueil","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Guides","item":"https://defensivepedal.tech/fr/guides/"},{"@type":"ListItem","position":3,"name":"Les voitures garées rendent-elles une bande cyclable plus risquée ?","item":"https://defensivepedal.tech/fr/guides/voitures-garees-bande-cyclable-plus-risquee/"}]}]}
```
