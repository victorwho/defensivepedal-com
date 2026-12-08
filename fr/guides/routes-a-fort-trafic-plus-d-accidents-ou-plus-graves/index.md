---
title: "Les routes à fort trafic provoquent-elles plus d'accidents, ou des accidents plus graves ?"
description: "À vélo, nos données ne répondent qu'au second volet : la gravité des accidents. Defensive Pedal, notre application, classe les routes chargées et rapides parmi les plus risquées. Son score a été vérifié sur plus de 10 000 accidents officiellement enregistrés dans cinq pays européens, dont 1 169 graves ou mortels. Il prédit la gravité d'un accident, pas sa survenue."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Les routes à fort trafic provoquent-elles plus d'accidents, ou des accidents plus graves ?

À vélo, nos données ne répondent qu'au second volet : la gravité des accidents. Defensive Pedal, notre application, classe les routes chargées et rapides parmi les plus risquées. Son score a été vérifié sur plus de 10 000 accidents officiellement enregistrés dans cinq pays européens, dont 1 169 graves ou mortels. Il prédit la gravité d'un accident, pas sa survenue.

Mis à jour le 8 décembre 2026 · Victor Rotariu · [Comment le score est calculé](https://defensivepedal.tech/methodology) (en anglais)

## « Plus d'accidents » et « des accidents plus graves », est-ce la même question ?

Non. La première porte sur la fréquence : à quelle fréquence un accident survient sur une route, rapporté à chaque trajet qui y passe. La seconde porte sur la gravité : le cycliste se relève-t-il avec un bleu ou repart-il en ambulance ? Une route peut mal se classer sur l'une et bien sur l'autre.

Sur une route chargée, un simple décompte des accidents mêle aussi le nombre de cyclistes ; notre guide [pourquoi compter les accidents ne mesure pas le risque à vélo](https://defensivepedal.tech/fr/guides/pourquoi-compter-les-accidents-ne-mesure-pas-la-securite-a-velo/) traite ce point.

## À laquelle des deux notre score répond-il ?

À la seconde. Le score est conçu pour prédire la gravité d'un accident, pas sa survenue. Dans les données officielles d'accidents d'Allemagne, de Suisse, de Belgique, de France et d'Espagne, les cyclistes étaient environ deux fois plus souvent gravement blessés par trajet sur les routes que le score note le plus mal que sur celles qu'il note le mieux.

Sur le nombre d'accidents par trajet des routes chargées, notre vérification ne dit rien.

## Pourquoi la vitesse et le trafic pèseraient-ils sur la gravité d'un accident ?

La [fiche de l'OMS sur les traumatismes routiers](https://www.who.int/news-room/fact-sheets/detail/road-traffic-injuries) (2026, en anglais) relie la vitesse aux conséquences. Chaque hausse de 1 % de la vitesse moyenne entraîne une hausse de 4 % du risque d'accident mortel et de 3 % du risque d'accident grave. Pour les piétons heurtés par l'avant d'une voiture, le risque de décès est 4,5 fois plus élevé à 65 km/h qu'à 50 km/h. Ce sont des chiffres mondiaux ; le second concerne les piétons, et la fiche n'en donne aucun pour les cyclistes.

Notre modèle note chaque rue sur plus de 100 facteurs ; la vitesse et le trafic pèsent le plus. Les rues qu'il classe les plus risquées sont en général limitées à 50 km/h ou plus, avec plusieurs voies, un trafic dense et des poids lourds.

## Toute route chargée est-elle à risque élevé dans notre modèle ?

Non. Là où une piste séparée longe un grand axe, la piste est notée à part et ressort en général peu risquée, même si la chaussée voisine est à risque élevé. C'est la notation de notre modèle, pas un effet mesuré.

## Cela veut-il dire que les routes chargées causent des blessures graves ?

Nous ne pouvons pas le dire. Notre vérification montre que les notes de risque élevé et les blessures graves par trajet vont ensemble. Elle ne montre pas que le trafic en est la cause. Rien ne montre encore que changer l'itinéraire d'un cycliste change ce qui lui arrive.

Notre vérification sur les données d'accidents a confirmé le lien du score avec les blessures graves le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites). Le type de carrefour entre malgré tout dans chaque note. L'analyse complète est publiée sous le titre [Severity Without Frequency](https://doi.org/10.5281/zenodo.23051502) (en anglais).

## Que faire de cette différence ?

Si c'est l'issue d'un accident qui vous inquiète, regardez la vitesse et le trafic d'une rue avant son historique d'accidents. Pour 13 villes, il existe une carte gratuite des risques, rue par rue, sur [map.defensivepedal.com](https://map.defensivepedal.com/). Ailleurs, Defensive Pedal calcule les itinéraires selon le risque des rues dans 31 pays européens, et vous choisissez le détour que vous acceptez pour une rue plus calme.

## Ce que cette page ne dit pas

- Nous développons Defensive Pedal : lisez donc ce qui la concerne comme l'avis de son éditeur.

- Notre score de risque prédit la gravité d'un accident, pas sa survenue. Notre vérification sur les données d'accidents a confirmé son lien avec les blessures graves le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites).

- Ce sont des associations, pas des causes.

- En dehors de l'Allemagne, de la Suisse, de la Belgique, de la France et de l'Espagne, le score n'a pas été vérifié sur des données d'accidents.

- Notre test d'itinéraires, distinct, a été mené dans des villes roumaines et compare un risque modélisé. Nous n'avons testé que face à Google Maps.

- Le casque, l'éclairage, le code de la route et les priorités sont laissés de côté : les règles changent d'un pays à l'autre et nous n'avons pas de données propres à leur sujet.

## Questions fréquentes

**Une rue calme est-elle sans risque ?** Aucune rue n'est sans risque. Une rue calme ressort en général moins risquée dans notre modèle.

**La note d'une route change-t-elle aux heures de pointe ?** Non. La note s'appuie sur un modèle du trafic de chaque rue, qui ne tient pas compte de l'heure.

Defensive Pedal calcule des itinéraires à vélo qui contournent les rues à risque élevé. Gratuit sur [iPhone et Android](https://smartlinkg.vercel.app/get).

## Questions liées

- [Pourquoi ne peut-on pas mesurer la sécurité à vélo simplement en comptant les accidents ?](https://defensivepedal.tech/fr/guides/pourquoi-compter-les-accidents-ne-mesure-pas-la-securite-a-velo/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Sources

- Rotariu V. (2026). Severity Without Frequency: A Multi-Country Validation of a Cycling Routing Risk Score. Zenodo. DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502)

- How Defensive Pedal scores street risk (en anglais), tableau de validation : defensivepedal.tech/methodology

- How Defensive Pedal scores street risk (en anglais) : defensivepedal.tech/methodology

- Organisation mondiale de la santé, fiche 'Road traffic injuries', 2026. who.int/news-room/fact-sheets/detail/road-traffic-injuries

- Cartes des risques Defensive Pedal (map.defensivepedal.com) et description de l'application (defensivepedal.tech), consultées le 6 décembre 2026

- Test d'itinéraires Defensive Pedal : 10 149 trajets entre des points aléatoires dans des villes roumaines (defensivepedal.tech)

© 2026 Antifragil SRL · [Accueil](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guides](https://defensivepedal.tech/fr/guides/) · [Applications](https://defensivepedal.tech/fr/apps/) · [Méthodologie](https://defensivepedal.tech/methodology) · [À propos](https://defensivepedal.tech/about) · [Confidentialité](https://defensivepedal.tech/privacy) · [Conditions d’utilisation](https://defensivepedal.tech/terms) · [Actualités (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/guides/stark-befahrene-strassen-mehr-unfaelle-oder-schwerere/) · [English](https://defensivepedal.tech/guides/busy-roads-more-crashes-or-worse-ones/) · [Español](https://defensivepedal.tech/es/guides/calles-con-mucho-trafico-mas-accidentes-o-mas-graves/) · [Română](https://defensivepedal.tech/ro/guides/drumuri-aglomerate-mai-multe-accidente-sau-mai-grave/)

Source: https://defensivepedal.tech/fr/guides/routes-a-fort-trafic-plus-d-accidents-ou-plus-graves/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/fr/guides/routes-a-fort-trafic-plus-d-accidents-ou-plus-graves/#article","headline":"Les routes à fort trafic provoquent-elles plus d'accidents, ou des accidents plus graves ?","description":"À vélo, nos données ne répondent qu'au second volet : la gravité des accidents. Defensive Pedal, notre application, classe les routes chargées et rapides parmi les plus risquées. Son score a été vérifié sur plus de 10 000 accidents officiellement enregistrés dans cinq pays européens, dont 1 169 graves ou mortels. Il prédit la gravité d'un accident, pas sa survenue.","inLanguage":"fr","mainEntityOfPage":"https://defensivepedal.tech/fr/guides/routes-a-fort-trafic-plus-d-accidents-ou-plus-graves/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-08","dateModified":"2026-12-08"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/fr/guides/routes-a-fort-trafic-plus-d-accidents-ou-plus-graves/#faq","mainEntity":[{"@type":"Question","name":"Les routes à fort trafic provoquent-elles plus d'accidents, ou des accidents plus graves ?","acceptedAnswer":{"@type":"Answer","text":"À vélo, nos données ne répondent qu'au second volet : la gravité des accidents. Defensive Pedal, notre application, classe les routes chargées et rapides parmi les plus risquées. Son score a été vérifié sur plus de 10 000 accidents officiellement enregistrés dans cinq pays européens, dont 1 169 graves ou mortels. Il prédit la gravité d'un accident, pas sa survenue."}},{"@type":"Question","name":"« Plus d'accidents » et « des accidents plus graves », est-ce la même question ?","acceptedAnswer":{"@type":"Answer","text":"Non. La première porte sur la fréquence : à quelle fréquence un accident survient sur une route, rapporté à chaque trajet qui y passe. La seconde porte sur la gravité : le cycliste se relève-t-il avec un bleu ou repart-il en ambulance ? Une route peut mal se classer sur l'une et bien sur l'autre. Sur une route chargée, un simple décompte des accidents mêle aussi le nombre de cyclistes ; notre guide pourquoi compter les accidents ne mesure pas le risque à vélo traite ce point."}},{"@type":"Question","name":"À laquelle des deux notre score répond-il ?","acceptedAnswer":{"@type":"Answer","text":"À la seconde. Le score est conçu pour prédire la gravité d'un accident, pas sa survenue. Dans les données officielles d'accidents d'Allemagne, de Suisse, de Belgique, de France et d'Espagne, les cyclistes étaient environ deux fois plus souvent gravement blessés par trajet sur les routes que le score note le plus mal que sur celles qu'il note le mieux. Sur le nombre d'accidents par trajet des routes chargées, notre vérification ne dit rien."}},{"@type":"Question","name":"Pourquoi la vitesse et le trafic pèseraient-ils sur la gravité d'un accident ?","acceptedAnswer":{"@type":"Answer","text":"La fiche de l'OMS sur les traumatismes routiers (2026, en anglais) relie la vitesse aux conséquences. Chaque hausse de 1 % de la vitesse moyenne entraîne une hausse de 4 % du risque d'accident mortel et de 3 % du risque d'accident grave. Pour les piétons heurtés par l'avant d'une voiture, le risque de décès est 4,5 fois plus élevé à 65 km/h qu'à 50 km/h. Ce sont des chiffres mondiaux ; le second concerne les piétons, et la fiche n'en donne aucun pour les cyclistes. Notre modèle note chaque rue sur plus de 100 facteurs ; la vitesse et le trafic pèsent le plus. Les rues qu'il classe les plus risquées sont en général limitées à 50 km/h ou plus, avec plusieurs voies, un trafic dense et des poids lourds."}},{"@type":"Question","name":"Toute route chargée est-elle à risque élevé dans notre modèle ?","acceptedAnswer":{"@type":"Answer","text":"Non. Là où une piste séparée longe un grand axe, la piste est notée à part et ressort en général peu risquée, même si la chaussée voisine est à risque élevé. C'est la notation de notre modèle, pas un effet mesuré."}},{"@type":"Question","name":"Cela veut-il dire que les routes chargées causent des blessures graves ?","acceptedAnswer":{"@type":"Answer","text":"Nous ne pouvons pas le dire. Notre vérification montre que les notes de risque élevé et les blessures graves par trajet vont ensemble. Elle ne montre pas que le trafic en est la cause. Rien ne montre encore que changer l'itinéraire d'un cycliste change ce qui lui arrive. Notre vérification sur les données d'accidents a confirmé le lien du score avec les blessures graves le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites). Le type de carrefour entre malgré tout dans chaque note. L'analyse complète est publiée sous le titre Severity Without Frequency (en anglais)."}},{"@type":"Question","name":"Que faire de cette différence ?","acceptedAnswer":{"@type":"Answer","text":"Si c'est l'issue d'un accident qui vous inquiète, regardez la vitesse et le trafic d'une rue avant son historique d'accidents. Pour 13 villes, il existe une carte gratuite des risques, rue par rue, sur map.defensivepedal.com. Ailleurs, Defensive Pedal calcule les itinéraires selon le risque des rues dans 31 pays européens, et vous choisissez le détour que vous acceptez pour une rue plus calme."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/fr/guides/routes-a-fort-trafic-plus-d-accidents-ou-plus-graves/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Accueil","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Guides","item":"https://defensivepedal.tech/fr/guides/"},{"@type":"ListItem","position":3,"name":"Les routes à fort trafic provoquent-elles plus d'accidents, ou des accidents plus graves ?","item":"https://defensivepedal.tech/fr/guides/routes-a-fort-trafic-plus-d-accidents-ou-plus-graves/"}]}]}
```
