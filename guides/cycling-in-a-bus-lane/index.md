---
title: "Is it safe to cycle in a bus lane?"
description: "Nobody can promise that, and whether you may ride there depends on local rules and signs. In the risk model behind Defensive Pedal, the app we make, which rates streets on 100+ factors, a bus lane shared with cyclists lowers a street's rating about as much as a painted lane on a slower street, and less than a kerb-separated track."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Is it safe to cycle in a bus lane?

Nobody can promise that, and whether you may ride there depends on local rules and signs. In the risk model behind Defensive Pedal, the app we make, which rates streets on 100+ factors, a bus lane shared with cyclists lowers a street's rating about as much as a painted lane on a slower street, and less than a kerb-separated track.

Updated 8 December 2026 · Victor Rotariu · [How the score works](https://defensivepedal.tech/methodology)

## How does our model score a bus lane?

These are our scoring choices, not measured effects of each lane. The model reads OpenStreetMap data and knows two cases.

Where the map marks a bus lane as shared with cyclists, the bus lane lowers the street's rating. Where the map shows a bus lane on the street without saying cyclists may use it, the bus lane lowers the rating less. A street gets one of the two, never both.

## How does that compare with a painted lane and a separated track?

A painted lane helps on a 30 to 40 km/h street but counts for little beside fast traffic. A track separated from cars by a kerb or barrier gets the most credit, and the speed and number of lanes of the traffic beside it add no risk at all.

So in our model a shared bus lane sits about level with a painted lane on a slower street, above paint beside fast traffic, and below a kerb-separated track. Our page on [painted bike lanes](https://defensivepedal.tech/guides/are-painted-bike-lanes-safer/) covers the painted case in more detail.

## Does the rest of the street still count?

Yes. Every street is rated on more than 100 factors, and the bus lane is one of them. Traffic speed and volume weigh most. More traffic lanes, lorry access and a bigger road class push a rating up, and the type of junction changes it. Two streets with the same bus lane can rate very differently.

## May I ride in a bus lane at all?

That depends on where you are. Whether cyclists may use a bus lane is set by local rules and shown by the signs on the street, and it can change from one street to the next. We have no data of our own on those rules, so this page leaves them out. Check the signs, and your national road authority for the rules.

## What do outside figures say about buses?

Across the EU, collisions with buses accounted for 2% of cyclist deaths, against 44% for collisions with cars, according to the [European Transport Safety Council's 2026 report on cycling safety](https://etsc.eu/wp-content/uploads/PINFLASH_50_FINAL.pdf) (averages for 2022 to 2024). The figures are police-reported, and ETSC says real numbers are higher. They cover every collision with a bus and say nothing about bus lanes in particular.

## How can I see how a street with a bus lane rates?

For 13 cities there is a free street-by-street risk map at [map.defensivepedal.com](https://map.defensivepedal.com/). Ratings come in three levels: lower, typical and high risk. Our page on [choosing a bike map](https://defensivepedal.tech/apps/bike-map-for-stressful-traffic/) explains how to read it.

Elsewhere, plan the trip in the app, which works in 31 European countries and explains why a route rates lower-risk. How detailed the ratings are depends on local OpenStreetMap data.

## What this doesn't tell you

- We make Defensive Pedal, so read the parts about it as the maker's view.

- The lane credits are design choices of our model. We checked the score as a whole against official crash records from five European countries, not bus lanes or any other lane type on its own.

- Our risk score predicts how badly a crash ends, not whether one happens. Our check against crash records confirmed the score's link with serious injury along streets; at junctions it could not confirm it (1,320 sites).

- Our routing test, 10,149 trips, ran in Romanian cities and against Google Maps only. Nothing on this page comes from it.

- Our results are associations, not causes.

- Helmets, lights and traffic rules are left out: they differ by country and we have no data of our own on them.

## Frequently asked questions

**What if the map does not say cyclists may use the bus lane?** The bus lane still lowers the street's rating, by less than a shared one would. Whether you may ride in it is for the signs to say.

**Does a bus lane rate differently at rush hour?** No. Our traffic model does not take the time of day into account, so a street's rating is the same at any hour.

Defensive Pedal plans bike routes that steer around high-risk streets. Free on [iPhone and Android](https://smartlinkg.vercel.app/get).

## Related questions

- [Are painted bike lanes safer than no bike lane?](https://defensivepedal.tech/guides/are-painted-bike-lanes-safer/)

- [Traffic stresses me out. Which bike map should I choose?](https://defensivepedal.tech/apps/bike-map-for-stressful-traffic/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Sources

- How Defensive Pedal scores street risk: defensivepedal.tech/methodology

- Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (validation across five countries; §3.8 on junctions)

- Defensive Pedal routing test: 10,149 trips between random points in Romanian cities (defensivepedal.tech)

- Defensive Pedal risk maps (map.defensivepedal.com) and app description (defensivepedal.tech), checked 7 December 2026

- European Transport Safety Council, 'Improving the safety of cycling in Europe', PIN Flash Report 50, April 2026. etsc.eu/wp-content/uploads/PINFLASH_50_FINAL.pdf

© 2026 Antifragil SRL · [Home](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guides](https://defensivepedal.tech/guides/) · [Apps](https://defensivepedal.tech/apps/) · [Methodology](https://defensivepedal.tech/methodology) · [About](https://defensivepedal.tech/about) · [Privacy](https://defensivepedal.tech/privacy) · [Terms](https://defensivepedal.tech/terms) · [Updates (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/guides/radfahren-auf-der-busspur/) · [Español](https://defensivepedal.tech/es/guides/bici-en-el-carril-bus/) · [Français](https://defensivepedal.tech/fr/guides/velo-dans-un-couloir-de-bus/) · [Română](https://defensivepedal.tech/ro/guides/bicicleta-pe-banda-de-autobuz/)

Source: https://defensivepedal.tech/guides/cycling-in-a-bus-lane/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/guides/cycling-in-a-bus-lane/#article","headline":"Is it safe to cycle in a bus lane?","description":"Nobody can promise that, and whether you may ride there depends on local rules and signs. In the risk model behind Defensive Pedal, the app we make, which rates streets on 100+ factors, a bus lane shared with cyclists lowers a street's rating about as much as a painted lane on a slower street, and less than a kerb-separated track.","inLanguage":"en","mainEntityOfPage":"https://defensivepedal.tech/guides/cycling-in-a-bus-lane/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-08","dateModified":"2026-12-08"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/guides/cycling-in-a-bus-lane/#faq","mainEntity":[{"@type":"Question","name":"Is it safe to cycle in a bus lane?","acceptedAnswer":{"@type":"Answer","text":"Nobody can promise that, and whether you may ride there depends on local rules and signs. In the risk model behind Defensive Pedal, the app we make, which rates streets on 100+ factors, a bus lane shared with cyclists lowers a street's rating about as much as a painted lane on a slower street, and less than a kerb-separated track."}},{"@type":"Question","name":"How does our model score a bus lane?","acceptedAnswer":{"@type":"Answer","text":"These are our scoring choices, not measured effects of each lane. The model reads OpenStreetMap data and knows two cases. Where the map marks a bus lane as shared with cyclists, the bus lane lowers the street's rating. Where the map shows a bus lane on the street without saying cyclists may use it, the bus lane lowers the rating less. A street gets one of the two, never both."}},{"@type":"Question","name":"How does that compare with a painted lane and a separated track?","acceptedAnswer":{"@type":"Answer","text":"A painted lane helps on a 30 to 40 km/h street but counts for little beside fast traffic. A track separated from cars by a kerb or barrier gets the most credit, and the speed and number of lanes of the traffic beside it add no risk at all. So in our model a shared bus lane sits about level with a painted lane on a slower street, above paint beside fast traffic, and below a kerb-separated track. Our page on painted bike lanes covers the painted case in more detail."}},{"@type":"Question","name":"Does the rest of the street still count?","acceptedAnswer":{"@type":"Answer","text":"Yes. Every street is rated on more than 100 factors, and the bus lane is one of them. Traffic speed and volume weigh most. More traffic lanes, lorry access and a bigger road class push a rating up, and the type of junction changes it. Two streets with the same bus lane can rate very differently."}},{"@type":"Question","name":"May I ride in a bus lane at all?","acceptedAnswer":{"@type":"Answer","text":"That depends on where you are. Whether cyclists may use a bus lane is set by local rules and shown by the signs on the street, and it can change from one street to the next. We have no data of our own on those rules, so this page leaves them out. Check the signs, and your national road authority for the rules."}},{"@type":"Question","name":"What do outside figures say about buses?","acceptedAnswer":{"@type":"Answer","text":"Across the EU, collisions with buses accounted for 2% of cyclist deaths, against 44% for collisions with cars, according to the European Transport Safety Council's 2026 report on cycling safety (averages for 2022 to 2024). The figures are police-reported, and ETSC says real numbers are higher. They cover every collision with a bus and say nothing about bus lanes in particular."}},{"@type":"Question","name":"How can I see how a street with a bus lane rates?","acceptedAnswer":{"@type":"Answer","text":"For 13 cities there is a free street-by-street risk map at map.defensivepedal.com. Ratings come in three levels: lower, typical and high risk. Our page on choosing a bike map explains how to read it. Elsewhere, plan the trip in the app, which works in 31 European countries and explains why a route rates lower-risk. How detailed the ratings are depends on local OpenStreetMap data."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/guides/cycling-in-a-bus-lane/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Guides","item":"https://defensivepedal.tech/guides/"},{"@type":"ListItem","position":3,"name":"Is it safe to cycle in a bus lane?","item":"https://defensivepedal.tech/guides/cycling-in-a-bus-lane/"}]}]}
```
