---
title: "Pourquoi ne peut-on pas mesurer la sécurité à vélo simplement en comptant les accidents ?"
description: "Un nombre d'accidents confond une rue très fréquentée avec une rue risquée et met sur le même plan accidents légers et graves. Mesurés par trajet dans les données officielles de 5 pays européens, les cyclistes étaient environ deux fois plus souvent gravement blessés sur les routes les moins bien notées par Defensive Pedal, notre application, que sur les mieux notées."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Pourquoi ne peut-on pas mesurer la sécurité à vélo simplement en comptant les accidents ?

Un nombre d'accidents confond une rue très fréquentée avec une rue risquée et met sur le même plan accidents légers et graves. Mesurés par trajet dans les données officielles de 5 pays européens, les cyclistes étaient environ deux fois plus souvent gravement blessés sur les routes les moins bien notées par Defensive Pedal, notre application, que sur les mieux notées.

Mis à jour le 7 décembre 2026 · Victor Rotariu · [Comment le score est calculé](https://defensivepedal.tech/methodology) (en anglais)

## Pourquoi une rue fréquentée compte-t-elle plus d'accidents ?

Parce qu'on y fait plus de trajets. Prenez deux rues où chaque trajet présente le même risque, l'une bien plus fréquentée. La plus fréquentée enregistrera plus d'accidents, simplement parce que plus de gens y passent, et un classement au nombre d'accidents la jugera pire.

L'inverse existe aussi. Un axe rapide où peu de gens roulent à vélo peut enregistrer peu d'accidents et paraître calme sur une carte des accidents, alors que chaque trajet y présente plus de risque.

## Que change une mesure par trajet ?

Elle divise les blessures survenues dans une rue par le nombre de trajets à vélo qui y passent. Il faut pour cela une seconde série de données : combien de personnes y roulent vraiment.

Pour vérifier notre score, nous avons associé 2 034 sites de comptage vélo, répartis dans 13 régions, aux accidents enregistrés autour d'eux ; ces sites ont compté environ 4 milliards de passages à vélo.

## Pourquoi la gravité d'un accident compte-t-elle ?

Un décompte ajoute chaque accident comme un seul : une chute qui finit par un bleu pèse autant qu'une collision qui finit à l'hôpital.

La vitesse explique une grande part de cet écart. Selon la [fiche de l'OMS sur les traumatismes routiers](https://www.who.int/news-room/fact-sheets/detail/road-traffic-injuries) (2026), chaque hausse de 1 % de la vitesse moyenne entraîne une hausse de 4 % du risque d'accident mortel et de 3 % du risque d'accident grave. Les rues que notre modèle classe les plus risquées sont en général limitées à 50 km/h ou plus, avec plusieurs voies, un trafic dense et des poids lourds.

## Qu'a montré la vérification sur les données d'accidents ?

Nous avons testé le score sur les données officielles d'accidents de cinq pays : Allemagne, Suisse, Belgique, France et Espagne. Elles comptent plus de 10 000 accidents, dont 1 169 graves ou mortels. Sur les routes que le score note le plus mal, les cyclistes étaient environ deux fois plus souvent gravement blessés par trajet que sur celles qu'il note le mieux.

Le score prédit la gravité d'un accident, pas sa survenue. Notre vérification sur les données d'accidents a confirmé le lien du score avec les blessures graves le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites). Le type de carrefour entre malgré tout dans chaque note. L'analyse complète est publiée sous le titre [Severity Without Frequency](https://doi.org/10.5281/zenodo.23051502) (en anglais).

## Les données d'accidents sont-elles complètes ?

Non. Le [rapport de l'ETSC sur le vélo en Europe](https://etsc.eu/wp-content/uploads/PINFLASH_50_FINAL.pdf) (avril 2026, en anglais) s'appuie sur des données policières et indique que les chiffres réels sont plus élevés, car les accidents sont sous-déclarés, surtout ceux sans véhicule motorisé.

Notre score ne remplace pas les données d'accidents : elles servent à le vérifier.

## Comment m'en servir pour préparer un trajet ?

Regardez la rue plutôt que les accidents marqués dessus : sa vitesse et sa circulation en disent plus sur la façon dont un accident y finirait. Notre guide [pour rouler à vélo avec moins de risque](https://defensivepedal.tech/fr/guides/comment-rouler-a-velo-en-securite/) indique quelles rues chercher.

Pour 13 villes, il existe une carte gratuite des risques, rue par rue, sur [map.defensivepedal.com](https://map.defensivepedal.com/). Ailleurs, Defensive Pedal calcule les itinéraires selon le risque des rues dans 31 pays européens. Lors d'un test distinct sur 10 149 trajets dans des villes roumaines, ses itinéraires présentaient un risque modélisé plus faible que les itinéraires vélo de Google Maps 99 fois sur 100.

## Ce que cette page ne dit pas

- Nous développons Defensive Pedal : lisez donc ce qui la concerne comme l'avis de son éditeur.

- Notre score de risque prédit la gravité d'un accident, pas sa survenue. Notre vérification sur les données d'accidents a confirmé son lien avec les blessures graves le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites).

- Ce sont des associations, pas des causes. Rien ne montre encore que changer l'itinéraire d'un cycliste change ce qui lui arrive.

- Le score ne remplace pas les données d'accidents, et aucune rue n'est sans risque.

- Le test d'itinéraires a été mené dans des villes roumaines et compare un risque modélisé. Nous n'avons testé que face à Google Maps.

- Le casque, l'éclairage, le code de la route et les priorités sont laissés de côté : les règles changent d'un pays à l'autre et nous n'avons pas de données propres à leur sujet.

## Questions fréquentes

**Une rue sans accident enregistré est-elle peu risquée ?** Pas forcément. Peu de gens y roulent peut-être, ou ses accidents n'ont pas été déclarés.

**Le score peut-il me dire où un accident va se produire ?** Non. Il prédit la gravité d'un accident, pas sa survenue.

Defensive Pedal calcule des itinéraires à vélo qui contournent les rues à risque élevé. Gratuit sur [iPhone et Android](https://smartlinkg.vercel.app/get).

## Questions liées

- [Comment rouler à vélo en sécurité ?](https://defensivepedal.tech/fr/guides/comment-rouler-a-velo-en-securite/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Sources

- Rotariu V. (2026). Severity Without Frequency: A Multi-Country Validation of a Cycling Routing Risk Score. Zenodo. DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502)

- How Defensive Pedal scores street risk (en anglais), tableau de validation : defensivepedal.tech/methodology

- How Defensive Pedal scores street risk (en anglais) : defensivepedal.tech/methodology

- Organisation mondiale de la santé, fiche 'Road traffic injuries', 2026. who.int/news-room/fact-sheets/detail/road-traffic-injuries

- European Transport Safety Council, 'Improving the safety of cycling in Europe', PIN Flash Report 50, avril 2026. etsc.eu/wp-content/uploads/PINFLASH_50_FINAL.pdf

- Test d'itinéraires Defensive Pedal : 10 149 trajets entre des points aléatoires dans des villes roumaines (defensivepedal.tech)

- Cartes des risques Defensive Pedal (map.defensivepedal.com) et description de l'application (defensivepedal.tech), consultées le 6 décembre 2026

© 2026 Antifragil SRL · [Accueil](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guides](https://defensivepedal.tech/fr/guides/) · [Applications](https://defensivepedal.tech/fr/apps/) · [Méthodologie](https://defensivepedal.tech/methodology) · [À propos](https://defensivepedal.tech/about) · [Confidentialité](https://defensivepedal.tech/privacy) · [Conditions d’utilisation](https://defensivepedal.tech/terms) · [Actualités (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/guides/warum-unfallzahlen-die-sicherheit-beim-radfahren-nicht-messen/) · [English](https://defensivepedal.tech/guides/why-counting-crashes-doesnt-measure-cycling-safety/) · [Español](https://defensivepedal.tech/es/guides/por-que-contar-accidentes-no-mide-la-seguridad-en-bici/) · [Română](https://defensivepedal.tech/ro/guides/de-ce-numararea-accidentelor-nu-masoara-siguranta/)

Source: https://defensivepedal.tech/fr/guides/pourquoi-compter-les-accidents-ne-mesure-pas-la-securite-a-velo/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/fr/guides/pourquoi-compter-les-accidents-ne-mesure-pas-la-securite-a-velo/#article","headline":"Pourquoi ne peut-on pas mesurer la sécurité à vélo simplement en comptant les accidents ?","description":"Un nombre d'accidents confond une rue très fréquentée avec une rue risquée et met sur le même plan accidents légers et graves. Mesurés par trajet dans les données officielles de 5 pays européens, les cyclistes étaient environ deux fois plus souvent gravement blessés sur les routes les moins bien notées par Defensive Pedal, notre application, que sur les mieux notées.","inLanguage":"fr","mainEntityOfPage":"https://defensivepedal.tech/fr/guides/pourquoi-compter-les-accidents-ne-mesure-pas-la-securite-a-velo/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-07","dateModified":"2026-12-07"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/fr/guides/pourquoi-compter-les-accidents-ne-mesure-pas-la-securite-a-velo/#faq","mainEntity":[{"@type":"Question","name":"Pourquoi ne peut-on pas mesurer la sécurité à vélo simplement en comptant les accidents ?","acceptedAnswer":{"@type":"Answer","text":"Un nombre d'accidents confond une rue très fréquentée avec une rue risquée et met sur le même plan accidents légers et graves. Mesurés par trajet dans les données officielles de 5 pays européens, les cyclistes étaient environ deux fois plus souvent gravement blessés sur les routes les moins bien notées par Defensive Pedal, notre application, que sur les mieux notées."}},{"@type":"Question","name":"Pourquoi une rue fréquentée compte-t-elle plus d'accidents ?","acceptedAnswer":{"@type":"Answer","text":"Parce qu'on y fait plus de trajets. Prenez deux rues où chaque trajet présente le même risque, l'une bien plus fréquentée. La plus fréquentée enregistrera plus d'accidents, simplement parce que plus de gens y passent, et un classement au nombre d'accidents la jugera pire. L'inverse existe aussi. Un axe rapide où peu de gens roulent à vélo peut enregistrer peu d'accidents et paraître calme sur une carte des accidents, alors que chaque trajet y présente plus de risque."}},{"@type":"Question","name":"Que change une mesure par trajet ?","acceptedAnswer":{"@type":"Answer","text":"Elle divise les blessures survenues dans une rue par le nombre de trajets à vélo qui y passent. Il faut pour cela une seconde série de données : combien de personnes y roulent vraiment. Pour vérifier notre score, nous avons associé 2 034 sites de comptage vélo, répartis dans 13 régions, aux accidents enregistrés autour d'eux ; ces sites ont compté environ 4 milliards de passages à vélo."}},{"@type":"Question","name":"Pourquoi la gravité d'un accident compte-t-elle ?","acceptedAnswer":{"@type":"Answer","text":"Un décompte ajoute chaque accident comme un seul : une chute qui finit par un bleu pèse autant qu'une collision qui finit à l'hôpital. La vitesse explique une grande part de cet écart. Selon la fiche de l'OMS sur les traumatismes routiers (2026), chaque hausse de 1 % de la vitesse moyenne entraîne une hausse de 4 % du risque d'accident mortel et de 3 % du risque d'accident grave. Les rues que notre modèle classe les plus risquées sont en général limitées à 50 km/h ou plus, avec plusieurs voies, un trafic dense et des poids lourds."}},{"@type":"Question","name":"Qu'a montré la vérification sur les données d'accidents ?","acceptedAnswer":{"@type":"Answer","text":"Nous avons testé le score sur les données officielles d'accidents de cinq pays : Allemagne, Suisse, Belgique, France et Espagne. Elles comptent plus de 10 000 accidents, dont 1 169 graves ou mortels. Sur les routes que le score note le plus mal, les cyclistes étaient environ deux fois plus souvent gravement blessés par trajet que sur celles qu'il note le mieux. Le score prédit la gravité d'un accident, pas sa survenue. Notre vérification sur les données d'accidents a confirmé le lien du score avec les blessures graves le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites). Le type de carrefour entre malgré tout dans chaque note. L'analyse complète est publiée sous le titre Severity Without Frequency (en anglais)."}},{"@type":"Question","name":"Les données d'accidents sont-elles complètes ?","acceptedAnswer":{"@type":"Answer","text":"Non. Le rapport de l'ETSC sur le vélo en Europe (avril 2026, en anglais) s'appuie sur des données policières et indique que les chiffres réels sont plus élevés, car les accidents sont sous-déclarés, surtout ceux sans véhicule motorisé. Notre score ne remplace pas les données d'accidents : elles servent à le vérifier."}},{"@type":"Question","name":"Comment m'en servir pour préparer un trajet ?","acceptedAnswer":{"@type":"Answer","text":"Regardez la rue plutôt que les accidents marqués dessus : sa vitesse et sa circulation en disent plus sur la façon dont un accident y finirait. Notre guide pour rouler à vélo avec moins de risque indique quelles rues chercher. Pour 13 villes, il existe une carte gratuite des risques, rue par rue, sur map.defensivepedal.com. Ailleurs, Defensive Pedal calcule les itinéraires selon le risque des rues dans 31 pays européens. Lors d'un test distinct sur 10 149 trajets dans des villes roumaines, ses itinéraires présentaient un risque modélisé plus faible que les itinéraires vélo de Google Maps 99 fois sur 100."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/fr/guides/pourquoi-compter-les-accidents-ne-mesure-pas-la-securite-a-velo/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Accueil","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Guides","item":"https://defensivepedal.tech/fr/guides/"},{"@type":"ListItem","position":3,"name":"Pourquoi ne peut-on pas mesurer la sécurité à vélo simplement en comptant les accidents ?","item":"https://defensivepedal.tech/fr/guides/pourquoi-compter-les-accidents-ne-mesure-pas-la-securite-a-velo/"}]}]}
```
