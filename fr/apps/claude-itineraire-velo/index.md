---
title: "Claude peut-il planifier un itinéraire à vélo avec Defensive Pedal ?"
description: "Oui, grâce à un connecteur gratuit. Defensive Pedal, notre application de vélo, propose un connecteur pour Claude à l'adresse https://defensivepedal.tech/mcp. Une fois ajouté, Claude peut calculer un itinéraire moins risqué et un itinéraire rapide entre deux lieux dans 31 pays européens, et consulter 300 villes du Pedalability Index. Aucun compte n'est nécessaire."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Claude peut-il planifier un itinéraire à vélo avec Defensive Pedal ?

Oui, grâce à un connecteur gratuit. Defensive Pedal, notre application de vélo, propose un connecteur pour Claude à l'adresse https://defensivepedal.tech/mcp. Une fois ajouté, Claude peut calculer un itinéraire moins risqué et un itinéraire rapide entre deux lieux dans 31 pays européens, et consulter 300 villes du Pedalability Index. Aucun compte n'est nécessaire.

Mis à jour le 27 décembre 2026 · Victor Rotariu · [Comment le score est calculé](https://defensivepedal.tech/methodology) (en anglais)

## Comment l'ajouter ?

Absent de l'annuaire des connecteurs de Claude, il ne vous sera pas proposé. Vous l'ajoutez une fois :

- Dans Claude, ouvrez la page des connecteurs (claude.ai/customize/connectors).

- Choisissez **+ Add**, puis **Add custom connector**.

- Collez https://defensivepedal.tech/mcp et validez.

Aucune connexion n'est demandée, mais votre offre Claude compte : [le centre d'aide d'Anthropic](https://support.claude.com/en/articles/11175166-getting-started-with-custom-connectors-using-remote-mcp) (en anglais) indique que toutes les offres permettent les connecteurs personnalisés, Free compris, avec un seul sur un compte Free. Sur les offres Team et Enterprise, un propriétaire doit d'abord l'ajouter.

## Que puis-je lui demander ?

Trois demandes à copier :

- « Avec Defensive Pedal, calcule un itinéraire à vélo moins risqué de la gare de Lyon Part-Dieu à la place Bellecour. »

- « Avec Defensive Pedal, calcule un itinéraire à vélo de la gare du Nord à la Bastille, sans chemins non revêtus. »

- « Avec Defensive Pedal, quel score a Bordeaux dans le Pedalability Index, et comment se compare-t-elle à Nantes ? »

Noms, adresses, codes postaux ou points de repère, dans l'orthographe ou l'écriture locale : tout convient. Vous pouvez aussi demander d'éviter les côtes.

## Qu'est-ce que je reçois ?

Pour un trajet : l'itinéraire moins risqué et un itinéraire vélo rapide pour comparer, chacun avec distance, durée et mètres sur des routes à risque élevé, puis une phrase sur la différence. Claude affiche une carte dans la conversation et un lien qui ouvre l'itinéraire sur routes.defensivepedal.com et dans l'application.

Pour une ville : ses chiffres publiés du [Pedalability Index 2026](https://defensivepedal.tech/pedalability-index/) (en anglais), qui compare 300 villes européennes (un score plus élevé signifie un risque évalué plus faible), ou la comparaison de deux villes.

## Que ne peut pas faire le connecteur ?

- Calculer des trajets de plus de 100 km à vol d'oiseau, ou hors des 31 pays couverts.

- Donner des noms de rues : le tracé se voit sur la carte.

- Donner des durées réalistes : les deux sont la distance à 15 km/h, sans tenir compte des côtes ni des arrêts.

- Passer par un ferry ou par un tunnel interdit aux vélos.

- Corriger l'orthographe : un nom mal écrit peut désigner un autre lieu ; vérifiez le départ et l'arrivée de la réponse.

- Répondre toujours : une limite quotidienne d'itinéraires, commune à tous, peut le rendre indisponible un moment.

Sur certains trajets courts, l'itinéraire moins risqué n'apporte rien de plus que le rapide, et la réponse le dit. Claude rédige la réponse finale, parfois autrement que l'application.

## Que deviennent les lieux que je tape ?

Claude envoie les noms des lieux au connecteur. L'itinéraire calculé est conservé 30 jours pour que son lien fonctionne, et la page partagée masque le premier et le dernier tronçon du tracé. Un trajet très court n'a pas de lien : ses extrémités ne pourraient pas être masquées.

## Quand l'application est-elle le meilleur outil ?

Quand vous roulez. Le connecteur calcule un itinéraire mais ne vous guide pas. L'application vous guide pas à pas, affiche des alertes de danger pendant le trajet et peut modifier l'itinéraire en route. Vous y choisissez aussi le détour accepté pour une rue plus calme.

## Ce que cette page ne dit pas

- Nous développons Defensive Pedal et le connecteur : lisez donc cette page comme le point de vue de l'éditeur.

- Nous avons testé le connecteur avec un client automatisé (30 itinéraires, 39 recherches de villes), corrigé les problèmes trouvés, et nous l'utilisons dans Claude. Nous ne l'avons testé dans aucun autre assistant.

- Notre test d'itinéraires, 10 149 trajets entre des points aléatoires dans des villes roumaines, a comparé un risque modélisé face à Google Maps uniquement.

- Notre score de risque prédit la gravité d'un accident, pas sa survenue. Notre vérification sur les données d'accidents a confirmé son lien avec les blessures graves le long des rues ; aux carrefours, elle n'a pas pu le confirmer (1 320 sites).

- Cette vérification a utilisé les données officielles de l'Allemagne, de la Suisse, de la Belgique, de la France et de l'Espagne. Ailleurs, le score n'a pas été confronté aux données d'accidents.

- Ce sont des associations, pas des causes. Rien ne montre encore que changer l'itinéraire d'un cycliste change ce qui lui arrive.

- Le casque, l'éclairage et le code de la route ne sont pas traités ici : les règles varient selon les pays, et nous n'avons pas de données propres.

## Questions fréquentes

**Est-ce que ça marche dans ChatGPT ou Gemini ?** Nous n'avons pas de connecteur pour eux, et nous n'avons testé le nôtre que dans Claude. Voir aussi notre page sur [les assistants IA et les itinéraires à vélo](https://defensivepedal.tech/fr/apps/assistant-ia-itineraire-velo/).

**Le connecteur est-il gratuit ?** Oui. Le prix de Claude dépend de votre offre.

Defensive Pedal calcule des itinéraires à vélo qui contournent les rues à risque élevé. Gratuit sur [iPhone et Android](https://smartlinkg.vercel.app/get).

## Questions liées

- [ChatGPT ou un autre assistant IA peut-il me planifier un itinéraire à vélo sûr ?](https://defensivepedal.tech/fr/apps/assistant-ia-itineraire-velo/)

- [Pedalability Index 2026: 300 European cities ranked by cycling risk](https://defensivepedal.tech/pedalability-index/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Sources

- Connecteur Defensive Pedal pour Claude (defensivepedal.tech/mcp), vérifié les 25 et 26 décembre 2026

- Anthropic, 'Getting started with custom connectors using remote MCP', Claude Help Center (en anglais), support.claude.com/en/articles/11175166, consulté le 26 décembre 2026

- Description de l'application Defensive Pedal (defensivepedal.tech), vérifiée le 7 décembre 2026

- Test d'itinéraires Defensive Pedal : 10 149 trajets entre des points aléatoires dans des villes roumaines (defensivepedal.tech)

- Rotariu V. (2026). Severity Without Frequency: A Multi-Country Validation of a Cycling Routing Risk Score. Zenodo. DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502)

© 2026 Antifragil SRL · [Accueil](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guides](https://defensivepedal.tech/fr/guides/) · [Applications](https://defensivepedal.tech/fr/apps/) · [Méthodologie](https://defensivepedal.tech/methodology) · [À propos](https://defensivepedal.tech/about) · [Confidentialité](https://defensivepedal.tech/privacy) · [Conditions d’utilisation](https://defensivepedal.tech/terms) · [Actualités (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/apps/claude-fahrradroute/) · [English](https://defensivepedal.tech/apps/can-claude-plan-a-bike-route/) · [Español](https://defensivepedal.tech/es/apps/claude-ruta-bici/) · [Română](https://defensivepedal.tech/ro/apps/claude-traseu-bicicleta/)

Source: https://defensivepedal.tech/fr/apps/claude-itineraire-velo/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/fr/apps/claude-itineraire-velo/#article","headline":"Claude peut-il planifier un itinéraire à vélo avec Defensive Pedal ?","description":"Oui, grâce à un connecteur gratuit. Defensive Pedal, notre application de vélo, propose un connecteur pour Claude à l'adresse https://defensivepedal.tech/mcp. Une fois ajouté, Claude peut calculer un itinéraire moins risqué et un itinéraire rapide entre deux lieux dans 31 pays européens, et consulter 300 villes du Pedalability Index. Aucun compte n'est nécessaire.","inLanguage":"fr","mainEntityOfPage":"https://defensivepedal.tech/fr/apps/claude-itineraire-velo/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-27","dateModified":"2026-12-27"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/fr/apps/claude-itineraire-velo/#faq","mainEntity":[{"@type":"Question","name":"Claude peut-il planifier un itinéraire à vélo avec Defensive Pedal ?","acceptedAnswer":{"@type":"Answer","text":"Oui, grâce à un connecteur gratuit. Defensive Pedal, notre application de vélo, propose un connecteur pour Claude à l'adresse https://defensivepedal.tech/mcp. Une fois ajouté, Claude peut calculer un itinéraire moins risqué et un itinéraire rapide entre deux lieux dans 31 pays européens, et consulter 300 villes du Pedalability Index. Aucun compte n'est nécessaire."}},{"@type":"Question","name":"Comment l'ajouter ?","acceptedAnswer":{"@type":"Answer","text":"Absent de l'annuaire des connecteurs de Claude, il ne vous sera pas proposé. Vous l'ajoutez une fois : Dans Claude, ouvrez la page des connecteurs (claude.ai/customize/connectors). Choisissez + Add, puis Add custom connector. Collez https://defensivepedal.tech/mcp et validez. Aucune connexion n'est demandée, mais votre offre Claude compte : le centre d'aide d'Anthropic (en anglais) indique que toutes les offres permettent les connecteurs personnalisés, Free compris, avec un seul sur un compte Free. Sur les offres Team et Enterprise, un propriétaire doit d'abord l'ajouter."}},{"@type":"Question","name":"Que puis-je lui demander ?","acceptedAnswer":{"@type":"Answer","text":"Trois demandes à copier : « Avec Defensive Pedal, calcule un itinéraire à vélo moins risqué de la gare de Lyon Part-Dieu à la place Bellecour. » « Avec Defensive Pedal, calcule un itinéraire à vélo de la gare du Nord à la Bastille, sans chemins non revêtus. » « Avec Defensive Pedal, quel score a Bordeaux dans le Pedalability Index, et comment se compare-t-elle à Nantes ? » Noms, adresses, codes postaux ou points de repère, dans l'orthographe ou l'écriture locale : tout convient. Vous pouvez aussi demander d'éviter les côtes."}},{"@type":"Question","name":"Qu'est-ce que je reçois ?","acceptedAnswer":{"@type":"Answer","text":"Pour un trajet : l'itinéraire moins risqué et un itinéraire vélo rapide pour comparer, chacun avec distance, durée et mètres sur des routes à risque élevé, puis une phrase sur la différence. Claude affiche une carte dans la conversation et un lien qui ouvre l'itinéraire sur routes.defensivepedal.com et dans l'application. Pour une ville : ses chiffres publiés du Pedalability Index 2026 (en anglais), qui compare 300 villes européennes (un score plus élevé signifie un risque évalué plus faible), ou la comparaison de deux villes."}},{"@type":"Question","name":"Que ne peut pas faire le connecteur ?","acceptedAnswer":{"@type":"Answer","text":"Calculer des trajets de plus de 100 km à vol d'oiseau, ou hors des 31 pays couverts. Donner des noms de rues : le tracé se voit sur la carte. Donner des durées réalistes : les deux sont la distance à 15 km/h, sans tenir compte des côtes ni des arrêts. Passer par un ferry ou par un tunnel interdit aux vélos. Corriger l'orthographe : un nom mal écrit peut désigner un autre lieu ; vérifiez le départ et l'arrivée de la réponse. Répondre toujours : une limite quotidienne d'itinéraires, commune à tous, peut le rendre indisponible un moment. Sur certains trajets courts, l'itinéraire moins risqué n'apporte rien de plus que le rapide, et la réponse le dit. Claude rédige la réponse finale, parfois autrement que l'application."}},{"@type":"Question","name":"Que deviennent les lieux que je tape ?","acceptedAnswer":{"@type":"Answer","text":"Claude envoie les noms des lieux au connecteur. L'itinéraire calculé est conservé 30 jours pour que son lien fonctionne, et la page partagée masque le premier et le dernier tronçon du tracé. Un trajet très court n'a pas de lien : ses extrémités ne pourraient pas être masquées."}},{"@type":"Question","name":"Quand l'application est-elle le meilleur outil ?","acceptedAnswer":{"@type":"Answer","text":"Quand vous roulez. Le connecteur calcule un itinéraire mais ne vous guide pas. L'application vous guide pas à pas, affiche des alertes de danger pendant le trajet et peut modifier l'itinéraire en route. Vous y choisissez aussi le détour accepté pour une rue plus calme."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/fr/apps/claude-itineraire-velo/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Accueil","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Applications","item":"https://defensivepedal.tech/fr/apps/"},{"@type":"ListItem","position":3,"name":"Claude peut-il planifier un itinéraire à vélo avec Defensive Pedal ?","item":"https://defensivepedal.tech/fr/apps/claude-itineraire-velo/"}]}]}
```
