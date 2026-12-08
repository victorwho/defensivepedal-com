---
title: "Une piste cyclable peut-elle être plus dangereuse que la route ?"
description: "Nos données ne le montrent pas. En Allemagne, les routes à piste latérale obligatoire avaient un taux de blessés graves 1,84 fois plus élevé, mais l'écart a disparu une fois le type de route pris en compte : ces pistes longent de grands axes chargés. Dans Defensive Pedal, notre application, aucun aménagement n'augmente la note d'une rue."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Une piste cyclable peut-elle être plus dangereuse que la route ?

Nos données ne le montrent pas. En Allemagne, les routes à piste latérale obligatoire avaient un taux de blessés graves 1,84 fois plus élevé, mais l'écart a disparu une fois le type de route pris en compte : ces pistes longent de grands axes chargés. Dans Defensive Pedal, notre application, aucun aménagement n'augmente la note d'une rue.

Mis à jour le 8 décembre 2026 · Victor Rotariu · [Comment le score est calculé](https://defensivepedal.tech/methodology) (en anglais)

## D'où vient le chiffre de 1,84 ?

En vérifiant notre score de risque sur les données officielles d'accidents de cinq pays, nous avons aussi testé des facteurs un par un. L'un d'eux était l'obligation, pour les cyclistes d'une route, d'emprunter la piste qui la longe plutôt que la chaussée. En Allemagne, les routes soumises à cette règle avaient un taux de blessés graves 1,84 fois plus élevé que les autres. En Belgique, le chiffre était de 2,07. Les deux figurent dans notre article publié, [Severity Without Frequency](https://doi.org/10.5281/zenodo.23051502) (en anglais).

## Qu'est-ce qui a changé une fois le type de route pris en compte ?

Dans les données allemandes, l'écart a disparu. Dès que les routes ont été comparées à des routes du même type, la règle de la piste obligatoire n'a plus fait de différence mesurable. L'accès des poids lourds et le volume du trafic ont suivi le même chemin : l'essentiel de leur effet apparent venait du type de route. La piste latérale signale donc surtout une route plus importante, et les données ne montrent pas que la piste elle-même fasse du tort.

L'article ne rapporte pas ce même contrôle pour la Belgique : le chiffre belge de 2,07 reste un chiffre brut. Ce sont des associations, pas des causes.

Un seul facteur allemand a résisté à ce contrôle : les aménagements cyclables de tout type, associés à un taux de blessés graves plus faible (rapport de taux de 0,64, tous types confondus, Allemagne seulement).

## Un aménagement augmente-t-il parfois la note d'une rue dans notre modèle ?

Non. Dans le modèle de risque de Defensive Pedal, une bande ou une piste abaisse la note d'une rue ou la laisse telle quelle. Notre guide sur [les bandes cyclables peintes](https://defensivepedal.tech/fr/guides/les-bandes-cyclables-peintes-sont-elles-plus-sures/) passe chaque type en revue.

## Que vaut la peinture quand le trafic va plus vite ?

De moins en moins à mesure que le trafic accélère. Dans notre modèle, une bande peinte abaisse le score de risque d'une rue et aide sur une rue à 30 ou 40 km/h. Son crédit diminue quand le trafic va plus vite, et à côté d'une circulation rapide elle ne compte plus guère. Une piste séparée par une bordure ou une barrière obtient le plus de crédit, et le trafic voisin ne compte plus. Sur un grand axe sans séparateur physique, le crédit d'une bande est réduit.

Ce sont des choix de conception de notre modèle. Nous n'avons pas pu caler sur les données d'accidents la baisse du crédit de la peinture avec la vitesse, et notre validation a testé le score dans son ensemble, pas chaque type d'aménagement séparément.

## Et les carrefours le long d'une piste latérale ?

C'est là que nous en savons le moins. Là où une piste séparée longe un grand axe, nous la notons à part, et elle ressort en général peu risquée même quand la chaussée ressort à risque élevé. Notre page sur [les routes longées par une piste séparée](https://defensivepedal.tech/fr/guides/route-risquee-avec-piste-separee/) montre ce que cela donne à Barcelone.

Le type de carrefour entre dans chaque note, celle de la piste comprise. Mais notre vérification sur les données d'accidents a confirmé le lien du score avec les blessures graves le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites).

## Ce que cette page ne dit pas

- Nous développons Defensive Pedal : lisez donc ce qui la concerne comme l'avis de son éditeur.

- Les crédits des aménagements décrivent la façon dont notre modèle les note. Ce ne sont pas des effets mesurés.

- Notre score de risque prédit la gravité d'un accident, pas sa survenue. Notre vérification sur les données d'accidents l'a confirmé le long des rues et n'a pas pu le confirmer aux carrefours.

- Notre test d'itinéraires, sur 10 149 trajets, a été mené dans des villes roumaines et face à Google Maps seulement. Rien sur cette page n'en vient.

- Nos résultats sont des associations, pas des causes.

- Le casque, l'éclairage et le code de la route, y compris l'obligation d'emprunter une piste, sont laissés de côté : les règles changent d'un pays à l'autre et nous n'avons pas de données propres à leur sujet.

## Questions fréquentes

**Le chiffre de 1,84 dit-il à quelle fréquence surviennent les accidents ?** Non. Il compare le taux de blessés graves. Notre score porte sur la gravité des accidents.

**Vaut-il mieux rouler sur la chaussée que sur la piste latérale ?** Nos données ne tranchent pas pour une route précise. Dans notre modèle, une piste séparée le long d'un axe rapide est mieux notée que la chaussée voisine.

Defensive Pedal calcule des itinéraires à vélo qui contournent les rues à risque élevé. Gratuit sur [iPhone et Android](https://smartlinkg.vercel.app/get).

## Questions liées

- [Les bandes cyclables peintes sont-elles plus sûres qu'une rue sans aménagement ?](https://defensivepedal.tech/fr/guides/les-bandes-cyclables-peintes-sont-elles-plus-sures/)

- [Une route est-elle risquée si une piste cyclable séparée la longe ?](https://defensivepedal.tech/fr/guides/route-risquee-avec-piste-separee/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Sources

- Severity Without Frequency: A Multi-Country Validation of a Cycling Routing Risk Score, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (§3.9, tableau 6)

- Comment Defensive Pedal évalue le risque des rues : defensivepedal.tech/methodology

- Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (validation dans cinq pays ; §3.8 sur les carrefours)

- Test d'itinéraires Defensive Pedal : 10 149 trajets entre des points aléatoires dans des villes roumaines (defensivepedal.tech)

© 2026 Antifragil SRL · [Accueil](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guides](https://defensivepedal.tech/fr/guides/) · [Applications](https://defensivepedal.tech/fr/apps/) · [Méthodologie](https://defensivepedal.tech/methodology) · [À propos](https://defensivepedal.tech/about) · [Confidentialité](https://defensivepedal.tech/privacy) · [Conditions d’utilisation](https://defensivepedal.tech/terms) · [Actualités (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/guides/radweg-gefaehrlicher-als-die-strasse/) · [English](https://defensivepedal.tech/guides/can-a-bike-lane-be-more-dangerous-than-the-road/) · [Español](https://defensivepedal.tech/es/guides/carril-bici-mas-peligroso-que-la-calzada/) · [Română](https://defensivepedal.tech/ro/guides/pista-de-biciclete-mai-periculoasa-decat-drumul/)

Source: https://defensivepedal.tech/fr/guides/piste-cyclable-plus-dangereuse-que-la-route/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/fr/guides/piste-cyclable-plus-dangereuse-que-la-route/#article","headline":"Une piste cyclable peut-elle être plus dangereuse que la route ?","description":"Nos données ne le montrent pas. En Allemagne, les routes à piste latérale obligatoire avaient un taux de blessés graves 1,84 fois plus élevé, mais l'écart a disparu une fois le type de route pris en compte : ces pistes longent de grands axes chargés. Dans Defensive Pedal, notre application, aucun aménagement n'augmente la note d'une rue.","inLanguage":"fr","mainEntityOfPage":"https://defensivepedal.tech/fr/guides/piste-cyclable-plus-dangereuse-que-la-route/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-08","dateModified":"2026-12-08"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/fr/guides/piste-cyclable-plus-dangereuse-que-la-route/#faq","mainEntity":[{"@type":"Question","name":"Une piste cyclable peut-elle être plus dangereuse que la route ?","acceptedAnswer":{"@type":"Answer","text":"Nos données ne le montrent pas. En Allemagne, les routes à piste latérale obligatoire avaient un taux de blessés graves 1,84 fois plus élevé, mais l'écart a disparu une fois le type de route pris en compte : ces pistes longent de grands axes chargés. Dans Defensive Pedal, notre application, aucun aménagement n'augmente la note d'une rue."}},{"@type":"Question","name":"D'où vient le chiffre de 1,84 ?","acceptedAnswer":{"@type":"Answer","text":"En vérifiant notre score de risque sur les données officielles d'accidents de cinq pays, nous avons aussi testé des facteurs un par un. L'un d'eux était l'obligation, pour les cyclistes d'une route, d'emprunter la piste qui la longe plutôt que la chaussée. En Allemagne, les routes soumises à cette règle avaient un taux de blessés graves 1,84 fois plus élevé que les autres. En Belgique, le chiffre était de 2,07. Les deux figurent dans notre article publié, Severity Without Frequency (en anglais)."}},{"@type":"Question","name":"Qu'est-ce qui a changé une fois le type de route pris en compte ?","acceptedAnswer":{"@type":"Answer","text":"Dans les données allemandes, l'écart a disparu. Dès que les routes ont été comparées à des routes du même type, la règle de la piste obligatoire n'a plus fait de différence mesurable. L'accès des poids lourds et le volume du trafic ont suivi le même chemin : l'essentiel de leur effet apparent venait du type de route. La piste latérale signale donc surtout une route plus importante, et les données ne montrent pas que la piste elle-même fasse du tort. L'article ne rapporte pas ce même contrôle pour la Belgique : le chiffre belge de 2,07 reste un chiffre brut. Ce sont des associations, pas des causes. Un seul facteur allemand a résisté à ce contrôle : les aménagements cyclables de tout type, associés à un taux de blessés graves plus faible (rapport de taux de 0,64, tous types confondus, Allemagne seulement)."}},{"@type":"Question","name":"Un aménagement augmente-t-il parfois la note d'une rue dans notre modèle ?","acceptedAnswer":{"@type":"Answer","text":"Non. Dans le modèle de risque de Defensive Pedal, une bande ou une piste abaisse la note d'une rue ou la laisse telle quelle. Notre guide sur les bandes cyclables peintes passe chaque type en revue."}},{"@type":"Question","name":"Que vaut la peinture quand le trafic va plus vite ?","acceptedAnswer":{"@type":"Answer","text":"De moins en moins à mesure que le trafic accélère. Dans notre modèle, une bande peinte abaisse le score de risque d'une rue et aide sur une rue à 30 ou 40 km/h. Son crédit diminue quand le trafic va plus vite, et à côté d'une circulation rapide elle ne compte plus guère. Une piste séparée par une bordure ou une barrière obtient le plus de crédit, et le trafic voisin ne compte plus. Sur un grand axe sans séparateur physique, le crédit d'une bande est réduit. Ce sont des choix de conception de notre modèle. Nous n'avons pas pu caler sur les données d'accidents la baisse du crédit de la peinture avec la vitesse, et notre validation a testé le score dans son ensemble, pas chaque type d'aménagement séparément."}},{"@type":"Question","name":"Et les carrefours le long d'une piste latérale ?","acceptedAnswer":{"@type":"Answer","text":"C'est là que nous en savons le moins. Là où une piste séparée longe un grand axe, nous la notons à part, et elle ressort en général peu risquée même quand la chaussée ressort à risque élevé. Notre page sur les routes longées par une piste séparée montre ce que cela donne à Barcelone. Le type de carrefour entre dans chaque note, celle de la piste comprise. Mais notre vérification sur les données d'accidents a confirmé le lien du score avec les blessures graves le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites)."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/fr/guides/piste-cyclable-plus-dangereuse-que-la-route/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Accueil","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Guides","item":"https://defensivepedal.tech/fr/guides/"},{"@type":"ListItem","position":3,"name":"Une piste cyclable peut-elle être plus dangereuse que la route ?","item":"https://defensivepedal.tech/fr/guides/piste-cyclable-plus-dangereuse-que-la-route/"}]}]}
```
