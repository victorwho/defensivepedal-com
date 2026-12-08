---
title: "Can a bike lane be more dangerous than the road?"
description: "Our data don't show that. In German crash records, roads where cyclists must use the side path had 1.84 times the serious-injury rate of other roads, but the gap disappeared once road type was taken into account: those paths run beside big, busy roads. In Defensive Pedal, which we make, no lane type raises a street's rating."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Can a bike lane be more dangerous than the road?

Our data don't show that. In German crash records, roads where cyclists must use the side path had 1.84 times the serious-injury rate of other roads, but the gap disappeared once road type was taken into account: those paths run beside big, busy roads. In Defensive Pedal, which we make, no lane type raises a street's rating.

Updated 8 December 2026 · Victor Rotariu · [How the score works](https://defensivepedal.tech/methodology)

## Where does the 1.84 come from?

We checked our risk score against official crash records from five countries, and we also tested single factors on their own. One factor was whether cyclists on a road are required to use the path beside it instead of the carriageway. In Germany, roads with that rule had 1.84 times the rate of serious injuries of roads without it. In Belgium the figure was 2.07. Both are in our published paper, [Severity Without Frequency](https://doi.org/10.5281/zenodo.23051502).

## What changed when road type was taken into account?

In the German data the gap disappeared. Once roads were compared with roads of the same type, the side-path rule no longer made a measurable difference. Lorry access and traffic volume went the same way: most of their apparent effect came from the type of road. So the side path mostly marks a bigger road, and the data do not show the path itself doing harm.

The paper does not report the same road-type check for Belgium, so the Belgian 2.07 stands as a raw figure. All of these are associations, not causes.

One German factor did hold after road type was accounted for. Roads with cycle infrastructure of any kind had a lower serious-injury rate, a rate ratio of 0.64. That figure covers every type together, in Germany only.

## Does any lane raise a street's rating in our model?

No. In the risk model behind Defensive Pedal, a lane or track lowers a street's rating or leaves it where it was. Our guide on [painted bike lanes](https://defensivepedal.tech/guides/are-painted-bike-lanes-safer/) goes through each type.

## How much does paint count as traffic gets faster?

Less as the traffic gets faster. A painted lane lowers a street's risk score in our model, and it helps on a 30 to 40 km/h street. Its credit shrinks as traffic speeds up, and beside fast traffic it counts for little. A track separated by a kerb or barrier gets the most credit, and the traffic beside it stops counting. On a main road with no physical separator, a lane's credit is reduced.

These are design choices of our model. We could not fit the way paint loses credit with speed to crash records, and our validation tested the overall score, not each lane type on its own.

## What about the junctions along a side path?

That is where we can say least. Where a separated track runs beside a main road, we rate the track on its own, and it usually rates low even when the carriageway rates high. Our page on [roads with a separate bike lane next to them](https://defensivepedal.tech/guides/road-with-separate-bike-lane-next-to-it/) shows how that plays out in Barcelona.

Junction type is an input to every rating, the track's included. But our check against crash records confirmed the score's link with serious injury along streets; at junctions it could not confirm it (1,320 sites).

## What this doesn't tell you

- We make Defensive Pedal, so read the parts about it as the maker's view.

- The lane credits describe how our model scores each type. They are not measured effects.

- Our risk score predicts how badly a crash ends, not whether one happens. Our check against crash records confirmed it along streets and could not confirm it at junctions.

- Our routing test, 10,149 trips, ran in Romanian cities and against Google Maps only. Nothing on this page comes from it.

- Our results are associations, not causes.

- Helmets, lights and traffic rules, including whether a side path is compulsory, are left out: they differ by country and we have no data of our own on them.

## Frequently asked questions

**Is the 1.84 about how often crashes happen?** No. It compares the rate of serious injuries. Our score, and this check, are about how badly crashes end.

**Should I ride on the carriageway instead of the side path?** Our data can't settle that for a single road. In our model a separated track beside a fast road rates lower than the carriageway next to it.

Defensive Pedal plans bike routes that steer around high-risk streets. Free on [iPhone and Android](https://smartlinkg.vercel.app/get).

## Related questions

- [Are painted bike lanes safer than no bike lane?](https://defensivepedal.tech/guides/are-painted-bike-lanes-safer/)

- [Is a road risky if it has a separate bike lane next to it?](https://defensivepedal.tech/guides/road-with-separate-bike-lane-next-to-it/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Sources

- Severity Without Frequency: A Multi-Country Validation of a Cycling Routing Risk Score, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (§3.9, Table 6)

- How Defensive Pedal scores street risk: defensivepedal.tech/methodology

- Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (validation across five countries; §3.8 on junctions)

- Defensive Pedal routing test: 10,149 trips between random points in Romanian cities (defensivepedal.tech)

© 2026 Antifragil SRL · [Home](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guides](https://defensivepedal.tech/guides/) · [Apps](https://defensivepedal.tech/apps/) · [Methodology](https://defensivepedal.tech/methodology) · [About](https://defensivepedal.tech/about) · [Privacy](https://defensivepedal.tech/privacy) · [Terms](https://defensivepedal.tech/terms) · [Updates (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/guides/radweg-gefaehrlicher-als-die-strasse/) · [Español](https://defensivepedal.tech/es/guides/carril-bici-mas-peligroso-que-la-calzada/) · [Français](https://defensivepedal.tech/fr/guides/piste-cyclable-plus-dangereuse-que-la-route/) · [Română](https://defensivepedal.tech/ro/guides/pista-de-biciclete-mai-periculoasa-decat-drumul/)

Source: https://defensivepedal.tech/guides/can-a-bike-lane-be-more-dangerous-than-the-road/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/guides/can-a-bike-lane-be-more-dangerous-than-the-road/#article","headline":"Can a bike lane be more dangerous than the road?","description":"Our data don't show that. In German crash records, roads where cyclists must use the side path had 1.84 times the serious-injury rate of other roads, but the gap disappeared once road type was taken into account: those paths run beside big, busy roads. In Defensive Pedal, which we make, no lane type raises a street's rating.","inLanguage":"en","mainEntityOfPage":"https://defensivepedal.tech/guides/can-a-bike-lane-be-more-dangerous-than-the-road/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-08","dateModified":"2026-12-08"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/guides/can-a-bike-lane-be-more-dangerous-than-the-road/#faq","mainEntity":[{"@type":"Question","name":"Can a bike lane be more dangerous than the road?","acceptedAnswer":{"@type":"Answer","text":"Our data don't show that. In German crash records, roads where cyclists must use the side path had 1.84 times the serious-injury rate of other roads, but the gap disappeared once road type was taken into account: those paths run beside big, busy roads. In Defensive Pedal, which we make, no lane type raises a street's rating."}},{"@type":"Question","name":"Where does the 1.84 come from?","acceptedAnswer":{"@type":"Answer","text":"We checked our risk score against official crash records from five countries, and we also tested single factors on their own. One factor was whether cyclists on a road are required to use the path beside it instead of the carriageway. In Germany, roads with that rule had 1.84 times the rate of serious injuries of roads without it. In Belgium the figure was 2.07. Both are in our published paper, Severity Without Frequency."}},{"@type":"Question","name":"What changed when road type was taken into account?","acceptedAnswer":{"@type":"Answer","text":"In the German data the gap disappeared. Once roads were compared with roads of the same type, the side-path rule no longer made a measurable difference. Lorry access and traffic volume went the same way: most of their apparent effect came from the type of road. So the side path mostly marks a bigger road, and the data do not show the path itself doing harm. The paper does not report the same road-type check for Belgium, so the Belgian 2.07 stands as a raw figure. All of these are associations, not causes. One German factor did hold after road type was accounted for. Roads with cycle infrastructure of any kind had a lower serious-injury rate, a rate ratio of 0.64. That figure covers every type together, in Germany only."}},{"@type":"Question","name":"Does any lane raise a street's rating in our model?","acceptedAnswer":{"@type":"Answer","text":"No. In the risk model behind Defensive Pedal, a lane or track lowers a street's rating or leaves it where it was. Our guide on painted bike lanes goes through each type."}},{"@type":"Question","name":"How much does paint count as traffic gets faster?","acceptedAnswer":{"@type":"Answer","text":"Less as the traffic gets faster. A painted lane lowers a street's risk score in our model, and it helps on a 30 to 40 km/h street. Its credit shrinks as traffic speeds up, and beside fast traffic it counts for little. A track separated by a kerb or barrier gets the most credit, and the traffic beside it stops counting. On a main road with no physical separator, a lane's credit is reduced. These are design choices of our model. We could not fit the way paint loses credit with speed to crash records, and our validation tested the overall score, not each lane type on its own."}},{"@type":"Question","name":"What about the junctions along a side path?","acceptedAnswer":{"@type":"Answer","text":"That is where we can say least. Where a separated track runs beside a main road, we rate the track on its own, and it usually rates low even when the carriageway rates high. Our page on roads with a separate bike lane next to them shows how that plays out in Barcelona. Junction type is an input to every rating, the track's included. But our check against crash records confirmed the score's link with serious injury along streets; at junctions it could not confirm it (1,320 sites)."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/guides/can-a-bike-lane-be-more-dangerous-than-the-road/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Guides","item":"https://defensivepedal.tech/guides/"},{"@type":"ListItem","position":3,"name":"Can a bike lane be more dangerous than the road?","item":"https://defensivepedal.tech/guides/can-a-bike-lane-be-more-dangerous-than-the-road/"}]}]}
```
