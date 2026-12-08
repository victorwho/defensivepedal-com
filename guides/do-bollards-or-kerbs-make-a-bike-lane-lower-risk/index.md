---
title: "Do bollards or kerbs make a bike lane lower-risk?"
description: "In the model behind Defensive Pedal, which we make, yes: a kerb, bollard or concrete barrier earns a lane extra credit, flexible posts earn less and a painted line none. A 2012 study in Toronto and Vancouver found injury risk on separated cycle tracks was about one ninth of that on busy streets with parked cars and no bike infrastructure."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Do bollards or kerbs make a bike lane lower-risk?

In the model behind Defensive Pedal, which we make, yes: a kerb, bollard or concrete barrier earns a lane extra credit, flexible posts earn less and a painted line none. A 2012 study in Toronto and Vancouver found injury risk on separated cycle tracks was about one ninth of that on busy streets with parked cars and no bike infrastructure.

Updated 8 December 2026 · Victor Rotariu · [How the score works](https://defensivepedal.tech/methodology)

## What counts as a physical separator in our model?

In our model a lane or track earns credit for being there, and what divides it from the cars can add more:

- a kerb, a row of bollards or a concrete barrier earns the extra credit;

- flexible plastic posts earn a smaller amount;

- a painted line on its own earns nothing extra.

The model reads the separator from OpenStreetMap, so bollards nobody has mapped do not count. These are design choices of our model; our check against crash records tested the overall score, not each kind of separator.

## Why does a separator matter most on a main road?

On a main road with no physical separator, our model reduces the credit a lane or track gets. Flexible posts do not count as a physical separator for this rule, so a posted lane on a main road still has its credit reduced.

Speed also changes what paint is worth: our page on [painted bike lanes](https://defensivepedal.tech/guides/are-painted-bike-lanes-safer/) explains why.

## What do outside studies say about separated tracks?

[Teschke and colleagues' 2012 study](https://pmc.ncbi.nlm.nih.gov/articles/PMC3519333) (American Journal of Public Health) compared 14 kinds of route in Toronto and Vancouver. Cycle tracks had the lowest risk, about one ninth of major streets with parked cars and no bike infrastructure. Few injuries happened on tracks, so the margin of error is wide (an odds ratio between 0.02 and 0.54).

In Montreal, [Lusk and colleagues (2011)](https://doi.org/10.1136/ip.2010.028696) found a relative risk of injury of 0.72 on six cycle tracks against similar streets. The two studies measure different things, so we keep them apart. Both are observational and Canadian, and neither compares one kind of separator with another.

The [level of traffic stress method](https://transweb.sjsu.edu/sites/default/files/1005-low-stress-bicycling-network-connectivity.pdf) (Mekuria, Furth and Nixon, 2012) points the same way: the more lanes, speed and traffic, the more protection a street needs to stay low-stress, up to physical separation. It grades comfort, not crash risk, from a US case study.

## Does a kerb help where the lane meets a junction?

Intersection type is an input to every rating, but our check against crash records confirmed the score's link with serious injury along streets; at junctions it could not confirm it (1,320 sites). Our page on [side paths along big roads](https://defensivepedal.tech/guides/can-a-bike-lane-be-more-dangerous-than-the-road/) covers what the crash records show there.

## How do I check the separators on my route?

For 13 cities there is a free street-by-street risk map at [map.defensivepedal.com](https://map.defensivepedal.com/), where a separated track beside a main road has [its own rating](https://defensivepedal.tech/guides/road-with-separate-bike-lane-next-to-it/). [Parked cars](https://defensivepedal.tech/guides/do-parked-cars-make-a-bike-lane-riskier/) change a lane's rating too. If a kerb or barrier on your street is missing from the map data, write to contact@defensivepedal.com.

## What this doesn't tell you

- We make Defensive Pedal, so read the parts about it as the maker's view.

- The separator and lane notes describe how our model scores them. They are not measured effects.

- Our risk score predicts how badly a crash ends, not whether one happens.

- Our check against crash records confirmed the score's link with serious injury along streets; at junctions it could not confirm it (1,320 sites).

- Our routing test, 10,149 trips, ran in Romanian cities and against Google Maps only. Nothing on this page comes from it.

- Our results are associations, not causes, and so are the Canadian studies.

- Helmets, lights and traffic rules are left out: they differ by country and we have no data of our own on them.

## Frequently asked questions

**Do flexible posts count as much as a kerb?** No. They earn less extra credit, and on a main road they do not count as a physical separator.

**Does a kerbed track make the road beside it lower-risk?** No. Where a separated track runs beside a main road, the track is rated on its own and the carriageway keeps its own rating.

Defensive Pedal plans bike routes that steer around high-risk streets. Free on [iPhone and Android](https://smartlinkg.vercel.app/get).

## Related questions

- [Are painted bike lanes safer than no bike lane?](https://defensivepedal.tech/guides/are-painted-bike-lanes-safer/)

- [Can a bike lane be more dangerous than the road?](https://defensivepedal.tech/guides/can-a-bike-lane-be-more-dangerous-than-the-road/)

- [Do parked cars make a bike lane riskier?](https://defensivepedal.tech/guides/do-parked-cars-make-a-bike-lane-riskier/)

- [Is a road risky if it has a separate bike lane next to it?](https://defensivepedal.tech/guides/road-with-separate-bike-lane-next-to-it/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Sources

- How Defensive Pedal scores street risk: defensivepedal.tech/methodology

- Teschke K, et al. 'Route infrastructure and the risk of injuries to bicyclists: a case-crossover study', American Journal of Public Health 102(12): 2336-2343, 2012. DOI [10.2105/AJPH.2012.300762](https://doi.org/10.2105/AJPH.2012.300762)

- Lusk AC, et al. 'Risk of injury for bicycling on cycle tracks versus in the street', Injury Prevention 17(2): 131-135, 2011. DOI [10.1136/ip.2010.028696](https://doi.org/10.1136/ip.2010.028696)

- Mekuria MC, Furth PG, Nixon H. 'Low-Stress Bicycling and Network Connectivity', MTI Report 11-19, Mineta Transportation Institute, 2012. transweb.sjsu.edu/sites/default/files/1005-low-stress-bicycling-network-connectivity.pdf

- Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (validation across five countries; §3.8 on junctions)

- Defensive Pedal routing test: 10,149 trips between random points in Romanian cities (defensivepedal.tech)

- Defensive Pedal risk maps (map.defensivepedal.com) and app description (defensivepedal.tech), checked 7 December 2026

© 2026 Antifragil SRL · [Home](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guides](https://defensivepedal.tech/guides/) · [Apps](https://defensivepedal.tech/apps/) · [Methodology](https://defensivepedal.tech/methodology) · [About](https://defensivepedal.tech/about) · [Privacy](https://defensivepedal.tech/privacy) · [Terms](https://defensivepedal.tech/terms) · [Updates (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/guides/poller-bordsteine-radweg-weniger-riskant/) · [Español](https://defensivepedal.tech/es/guides/bolardos-bordillos-carril-bici-menos-riesgo/) · [Français](https://defensivepedal.tech/fr/guides/potelets-bordures-piste-cyclable-moins-risquee/) · [Română](https://defensivepedal.tech/ro/guides/stalpisori-borduri-pista-mai-putin-riscanta/)

Source: https://defensivepedal.tech/guides/do-bollards-or-kerbs-make-a-bike-lane-lower-risk/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/guides/do-bollards-or-kerbs-make-a-bike-lane-lower-risk/#article","headline":"Do bollards or kerbs make a bike lane lower-risk?","description":"In the model behind Defensive Pedal, which we make, yes: a kerb, bollard or concrete barrier earns a lane extra credit, flexible posts earn less and a painted line none. A 2012 study in Toronto and Vancouver found injury risk on separated cycle tracks was about one ninth of that on busy streets with parked cars and no bike infrastructure.","inLanguage":"en","mainEntityOfPage":"https://defensivepedal.tech/guides/do-bollards-or-kerbs-make-a-bike-lane-lower-risk/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-08","dateModified":"2026-12-08"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/guides/do-bollards-or-kerbs-make-a-bike-lane-lower-risk/#faq","mainEntity":[{"@type":"Question","name":"Do bollards or kerbs make a bike lane lower-risk?","acceptedAnswer":{"@type":"Answer","text":"In the model behind Defensive Pedal, which we make, yes: a kerb, bollard or concrete barrier earns a lane extra credit, flexible posts earn less and a painted line none. A 2012 study in Toronto and Vancouver found injury risk on separated cycle tracks was about one ninth of that on busy streets with parked cars and no bike infrastructure."}},{"@type":"Question","name":"What counts as a physical separator in our model?","acceptedAnswer":{"@type":"Answer","text":"In our model a lane or track earns credit for being there, and what divides it from the cars can add more: a kerb, a row of bollards or a concrete barrier earns the extra credit; flexible plastic posts earn a smaller amount; a painted line on its own earns nothing extra. The model reads the separator from OpenStreetMap, so bollards nobody has mapped do not count. These are design choices of our model; our check against crash records tested the overall score, not each kind of separator."}},{"@type":"Question","name":"Why does a separator matter most on a main road?","acceptedAnswer":{"@type":"Answer","text":"On a main road with no physical separator, our model reduces the credit a lane or track gets. Flexible posts do not count as a physical separator for this rule, so a posted lane on a main road still has its credit reduced. Speed also changes what paint is worth: our page on painted bike lanes explains why."}},{"@type":"Question","name":"What do outside studies say about separated tracks?","acceptedAnswer":{"@type":"Answer","text":"Teschke and colleagues' 2012 study (American Journal of Public Health) compared 14 kinds of route in Toronto and Vancouver. Cycle tracks had the lowest risk, about one ninth of major streets with parked cars and no bike infrastructure. Few injuries happened on tracks, so the margin of error is wide (an odds ratio between 0.02 and 0.54). In Montreal, Lusk and colleagues (2011) found a relative risk of injury of 0.72 on six cycle tracks against similar streets. The two studies measure different things, so we keep them apart. Both are observational and Canadian, and neither compares one kind of separator with another. The level of traffic stress method (Mekuria, Furth and Nixon, 2012) points the same way: the more lanes, speed and traffic, the more protection a street needs to stay low-stress, up to physical separation. It grades comfort, not crash risk, from a US case study."}},{"@type":"Question","name":"Does a kerb help where the lane meets a junction?","acceptedAnswer":{"@type":"Answer","text":"Intersection type is an input to every rating, but our check against crash records confirmed the score's link with serious injury along streets; at junctions it could not confirm it (1,320 sites). Our page on side paths along big roads covers what the crash records show there."}},{"@type":"Question","name":"How do I check the separators on my route?","acceptedAnswer":{"@type":"Answer","text":"For 13 cities there is a free street-by-street risk map at map.defensivepedal.com, where a separated track beside a main road has its own rating. Parked cars change a lane's rating too. If a kerb or barrier on your street is missing from the map data, write to contact@defensivepedal.com."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/guides/do-bollards-or-kerbs-make-a-bike-lane-lower-risk/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Guides","item":"https://defensivepedal.tech/guides/"},{"@type":"ListItem","position":3,"name":"Do bollards or kerbs make a bike lane lower-risk?","item":"https://defensivepedal.tech/guides/do-bollards-or-kerbs-make-a-bike-lane-lower-risk/"}]}]}
```
