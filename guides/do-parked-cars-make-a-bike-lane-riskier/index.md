---
title: "Do parked cars make a bike lane riskier?"
description: "In the risk model behind Defensive Pedal, the app we make, they do. Parked cars count among the more than 100 factors in a street's rating, because a door can open into a rider's path. Beside a painted lane the model still counts the parking, but for less; beside a separated track or a buffered lane, it drops it."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Do parked cars make a bike lane riskier?

In the risk model behind Defensive Pedal, the app we make, they do. Parked cars count among the more than 100 factors in a street's rating, because a door can open into a rider's path. Beside a painted lane the model still counts the parking, but for less; beside a separated track or a buffered lane, it drops it.

Updated 8 December 2026 · Victor Rotariu · [How the score works](https://defensivepedal.tech/methodology)

## What does the model count when cars park along a street?

Parallel parking adds to a street's rating on each side where it is mapped. Since the version that went live in October 2026, it counts for more than it did before.

The model also reads parking from the map in more places now. Parking drawn as its own strip beside the road counts, and where a street has no parking information at all, an extra parking layer fills the gap. These are design choices of our model. Our check against crash records tested the overall score, not the parking penalty on its own.

## Why does a separated track cancel the parking penalty?

The parking penalty is there for the doors. A track behind a kerb, or a lane with a buffer, keeps the rider out of reach of an opening door, so the model drops the parking penalty there.

A painted lane often runs right beside the parked cars, inside the reach of a door. The model still counts the penalty there, but for less. On a street with parking, the same painted lane therefore rates as higher risk than it would on a street without.

For the lane itself, the separated track still gets more credit than the buffered lane. That is where the two differ.

## What do outside studies say about parked cars?

[Teschke and colleagues' 2012 study in Toronto and Vancouver](https://pmc.ncbi.nlm.nih.gov/articles/PMC3519333) (American Journal of Public Health) compared 14 kinds of route against one reference: major streets with parked cars and no bike infrastructure. Major streets without parked cars came out lower, with an odds ratio of 0.63. Separated cycle tracks had the lowest risk, about one ninth of the reference.

It is an observational study from Canada. It shows an association and cannot prove that removing the parking caused the difference, and it did not look at doors in particular.

## Does this change what a painted lane is worth?

Partly. Our page [Are painted bike lanes safer than no bike lane?](https://defensivepedal.tech/guides/are-painted-bike-lanes-safer/) covers the main point: in our model a painted lane helps on a 30 to 40 km/h street and counts for little beside fast traffic. Parking adds a second question. A painted lane squeezed between parked cars and moving traffic still carries part of the parking penalty, on top of whatever the traffic speed costs.

## How can I check the streets on my route?

For 13 cities there is a free street-by-street risk map at [map.defensivepedal.com](https://map.defensivepedal.com/). Its ratings include the parking the model knows about.

That knowledge has limits. How detailed a rating is depends on local OpenStreetMap data, so parking can be missing or out of date on some streets. The rating is also the same at any hour: a row of spaces counts the same whether it is full at rush hour or empty at night.

## What this doesn't tell you

- We make Defensive Pedal, so read the parts about it as the maker's view.

- The parking and lane notes describe how our model scores them. They are not measured effects.

- Our risk score predicts how badly a crash ends, not whether one happens.

- Our check against crash records confirmed the score's link with serious injury along streets; at junctions it could not confirm it (1,320 sites).

- Our routing test, 10,149 trips, ran in Romanian cities and against Google Maps only. Nothing on this page comes from it.

- Our results are associations, not causes, and so is the Canadian study, which comes from North America.

- Helmets, lights and traffic rules, including the rules on opening a car door, are left out: they differ by country and we have no data of our own on them.

## Frequently asked questions

**Does a buffered lane count the same as a separated track?** For parked cars, yes: beside both, the model leaves the parking out. For the lane itself, the separated track gets more credit.

**Does a street rate lower at night, when the parking is empty?** No. Our traffic model does not take the time of day into account, so a street's rating is the same at any hour.

Defensive Pedal plans bike routes that steer around high-risk streets. Free on [iPhone and Android](https://smartlinkg.vercel.app/get).

## Related questions

- [Are painted bike lanes safer than no bike lane?](https://defensivepedal.tech/guides/are-painted-bike-lanes-safer/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Sources

- How Defensive Pedal scores street risk: defensivepedal.tech/methodology

- Teschke K, et al. 'Route infrastructure and the risk of injuries to bicyclists: a case-crossover study', American Journal of Public Health 102(12): 2336-2343, 2012. DOI [10.2105/AJPH.2012.300762](https://doi.org/10.2105/AJPH.2012.300762)

- Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (validation across five countries; §3.8 on junctions)

- Defensive Pedal routing test: 10,149 trips between random points in Romanian cities (defensivepedal.tech)

- Defensive Pedal risk maps (map.defensivepedal.com) and app description (defensivepedal.tech), checked 7 December 2026

© 2026 Antifragil SRL · [Home](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guides](https://defensivepedal.tech/guides/) · [Apps](https://defensivepedal.tech/apps/) · [Methodology](https://defensivepedal.tech/methodology) · [About](https://defensivepedal.tech/about) · [Privacy](https://defensivepedal.tech/privacy) · [Terms](https://defensivepedal.tech/terms) · [Updates (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/guides/parkende-autos-radweg-riskanter/) · [Español](https://defensivepedal.tech/es/guides/coches-aparcados-carril-bici-mas-riesgo/) · [Français](https://defensivepedal.tech/fr/guides/voitures-garees-bande-cyclable-plus-risquee/) · [Română](https://defensivepedal.tech/ro/guides/masinile-parcate-pista-de-biciclete-mai-riscanta/)

Source: https://defensivepedal.tech/guides/do-parked-cars-make-a-bike-lane-riskier/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/guides/do-parked-cars-make-a-bike-lane-riskier/#article","headline":"Do parked cars make a bike lane riskier?","description":"In the risk model behind Defensive Pedal, the app we make, they do. Parked cars count among the more than 100 factors in a street's rating, because a door can open into a rider's path. Beside a painted lane the model still counts the parking, but for less; beside a separated track or a buffered lane, it drops it.","inLanguage":"en","mainEntityOfPage":"https://defensivepedal.tech/guides/do-parked-cars-make-a-bike-lane-riskier/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-08","dateModified":"2026-12-08"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/guides/do-parked-cars-make-a-bike-lane-riskier/#faq","mainEntity":[{"@type":"Question","name":"Do parked cars make a bike lane riskier?","acceptedAnswer":{"@type":"Answer","text":"In the risk model behind Defensive Pedal, the app we make, they do. Parked cars count among the more than 100 factors in a street's rating, because a door can open into a rider's path. Beside a painted lane the model still counts the parking, but for less; beside a separated track or a buffered lane, it drops it."}},{"@type":"Question","name":"What does the model count when cars park along a street?","acceptedAnswer":{"@type":"Answer","text":"Parallel parking adds to a street's rating on each side where it is mapped. Since the version that went live in October 2026, it counts for more than it did before. The model also reads parking from the map in more places now. Parking drawn as its own strip beside the road counts, and where a street has no parking information at all, an extra parking layer fills the gap. These are design choices of our model. Our check against crash records tested the overall score, not the parking penalty on its own."}},{"@type":"Question","name":"Why does a separated track cancel the parking penalty?","acceptedAnswer":{"@type":"Answer","text":"The parking penalty is there for the doors. A track behind a kerb, or a lane with a buffer, keeps the rider out of reach of an opening door, so the model drops the parking penalty there. A painted lane often runs right beside the parked cars, inside the reach of a door. The model still counts the penalty there, but for less. On a street with parking, the same painted lane therefore rates as higher risk than it would on a street without. For the lane itself, the separated track still gets more credit than the buffered lane. That is where the two differ."}},{"@type":"Question","name":"What do outside studies say about parked cars?","acceptedAnswer":{"@type":"Answer","text":"Teschke and colleagues' 2012 study in Toronto and Vancouver (American Journal of Public Health) compared 14 kinds of route against one reference: major streets with parked cars and no bike infrastructure. Major streets without parked cars came out lower, with an odds ratio of 0.63. Separated cycle tracks had the lowest risk, about one ninth of the reference. It is an observational study from Canada. It shows an association and cannot prove that removing the parking caused the difference, and it did not look at doors in particular."}},{"@type":"Question","name":"Does this change what a painted lane is worth?","acceptedAnswer":{"@type":"Answer","text":"Partly. Our page Are painted bike lanes safer than no bike lane? covers the main point: in our model a painted lane helps on a 30 to 40 km/h street and counts for little beside fast traffic. Parking adds a second question. A painted lane squeezed between parked cars and moving traffic still carries part of the parking penalty, on top of whatever the traffic speed costs."}},{"@type":"Question","name":"How can I check the streets on my route?","acceptedAnswer":{"@type":"Answer","text":"For 13 cities there is a free street-by-street risk map at map.defensivepedal.com. Its ratings include the parking the model knows about. That knowledge has limits. How detailed a rating is depends on local OpenStreetMap data, so parking can be missing or out of date on some streets. The rating is also the same at any hour: a row of spaces counts the same whether it is full at rush hour or empty at night."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/guides/do-parked-cars-make-a-bike-lane-riskier/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Guides","item":"https://defensivepedal.tech/guides/"},{"@type":"ListItem","position":3,"name":"Do parked cars make a bike lane riskier?","item":"https://defensivepedal.tech/guides/do-parked-cars-make-a-bike-lane-riskier/"}]}]}
```
