---
title: "Do sharrows make a street lower-risk for cyclists?"
description: "Somewhat. A sharrow is a bike symbol painted in a lane shared with cars. In the risk model behind Defensive Pedal, the app we make, it lowers a street's rating, though less than a separated track. In Belgian crash records, streets with sharrows had a lower serious-injury rate: a rate ratio of 0.39, an association only."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Do sharrows make a street lower-risk for cyclists?

Somewhat. A sharrow is a bike symbol painted in a lane shared with cars. In the risk model behind Defensive Pedal, the app we make, it lowers a street's rating, though less than a separated track. In Belgian crash records, streets with sharrows had a lower serious-injury rate: a rate ratio of 0.39, an association only.

Updated 8 December 2026 · Victor Rotariu · [How the score works](https://defensivepedal.tech/methodology)

## What is a sharrow, exactly?

It is a bicycle symbol painted on the road surface inside an ordinary traffic lane. No line marks off space for you: cars and bikes use the same lane.

Our ratings read street features from OpenStreetMap, where mappers record a sharrow as a shared lane. Where nobody has mapped it, our model cannot see it.

## Does our model give a sharrow any credit?

Yes. A sharrow lowers a street's rating in our model. We kept that credit partly because of the Belgian finding further down this page.

It is still a design choice. Our check against crash records tested the overall score, not each lane type on its own, so the sharrow credit has not been proven separately.

## How does a sharrow compare with a separated track?

A track separated from cars by a kerb or barrier gets more credit than a sharrow. On a separated track the traffic beside you stops counting in the rating. With a sharrow you ride in the same lane as that traffic, so its speed and volume still count in full, and those two weigh most among the 100+ factors we rate.

On a quiet street a sharrow lowers a rating that is already low. On a fast, busy street it lowers the rating a little, and the street can still rate high. Our guide on [painted bike lanes](https://defensivepedal.tech/guides/are-painted-bike-lanes-safer/) explains why speed counts so much for paint.

## What did the Belgian crash data show?

Our validation study, [Severity Without Frequency](https://doi.org/10.5281/zenodo.23051502), matched official crash records to bike counters in five countries and also tested single factors. In Belgium, streets with sharrows had a lower rate of serious or fatal injuries per cyclist passage: a rate ratio of 0.39. For the same number of riders going past, that is roughly 39 serious or fatal injuries for every 100 on streets without them.

The margin of error runs from 0.19 to 0.79, so the size of the gap is very uncertain. The finding comes from Belgium only. The paper reports no check for road type on this factor, so sharrows may partly mark calmer streets. Our guide on [whether cycle infrastructure reduces serious injuries](https://defensivepedal.tech/guides/does-cycle-infrastructure-reduce-serious-injuries/) shows how much that check can change a result.

We have no outside study on sharrows to cite.

## Can a sharrow make a street worse?

Not in our ratings. A sharrow only ever lowers a rating. Our page on [whether a bike lane can be worse than the road](https://defensivepedal.tech/guides/can-a-bike-lane-be-more-dangerous-than-the-road/) says more.

To see how a street with sharrows rates, open the free street-by-street risk map for 13 cities at [map.defensivepedal.com](https://map.defensivepedal.com/). In the app you choose how far you will detour for a calmer street, and it explains why a route rates lower-risk.

## What this doesn't tell you

- We make Defensive Pedal, so read the parts about it as the maker's view.

- The sharrow credit describes how our model scores it. It is not a measured effect.

- The Belgian figure is from one country, has a wide margin of error and has no reported road-type check.

- Our risk score predicts how badly a crash ends, not whether one happens.

- Our check against crash records confirmed the score's link with serious injury along streets; at junctions it could not confirm it (1,320 sites).

- Our routing test, 10,149 trips, ran in Romanian cities and against Google Maps only. Nothing on this page comes from it.

- Our results are associations, not causes.

- Helmets, lights and traffic rules, including where in the lane you may ride, are left out: they differ by country and we have no data of our own on them.

## Frequently asked questions

**Does a sharrow give me my own space on the road?** No. It marks a lane you share with cars.

**Does 0.39 mean a sharrow cuts my own risk by about 60%?** No. It compares rates of serious or fatal injuries per cyclist passage between Belgian streets with and without sharrows. It is not a promise about any one street or ride.

Defensive Pedal plans bike routes that steer around high-risk streets. Free on [iPhone and Android](https://smartlinkg.vercel.app/get).

## Related questions

- [Are painted bike lanes safer than no bike lane?](https://defensivepedal.tech/guides/are-painted-bike-lanes-safer/)

- [Can a bike lane be more dangerous than the road?](https://defensivepedal.tech/guides/can-a-bike-lane-be-more-dangerous-than-the-road/)

- [Does cycle infrastructure reduce serious injuries?](https://defensivepedal.tech/guides/does-cycle-infrastructure-reduce-serious-injuries/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Sources

- Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (§3.9, per-factor audit, Table 6)

- How Defensive Pedal scores street risk: defensivepedal.tech/methodology

- Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (validation across five countries; §3.8 on junctions)

- Defensive Pedal routing test: 10,149 trips between random points in Romanian cities (defensivepedal.tech)

- Defensive Pedal risk maps (map.defensivepedal.com) and app description (defensivepedal.tech), checked 7 December 2026

© 2026 Antifragil SRL · [Home](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guides](https://defensivepedal.tech/guides/) · [Apps](https://defensivepedal.tech/apps/) · [Methodology](https://defensivepedal.tech/methodology) · [About](https://defensivepedal.tech/about) · [Privacy](https://defensivepedal.tech/privacy) · [Terms](https://defensivepedal.tech/terms) · [Updates (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/guides/senken-fahrradpiktogramme-das-risiko/) · [Español](https://defensivepedal.tech/es/guides/pictogramas-de-bici-en-la-calzada-menos-riesgo/) · [Français](https://defensivepedal.tech/fr/guides/doubles-chevrons-velo-rue-moins-risquee/) · [Română](https://defensivepedal.tech/ro/guides/marcajele-sharrow-reduc-riscul-strazii/)

Source: https://defensivepedal.tech/guides/do-sharrows-make-a-street-lower-risk-for-cyclists/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/guides/do-sharrows-make-a-street-lower-risk-for-cyclists/#article","headline":"Do sharrows make a street lower-risk for cyclists?","description":"Somewhat. A sharrow is a bike symbol painted in a lane shared with cars. In the risk model behind Defensive Pedal, the app we make, it lowers a street's rating, though less than a separated track. In Belgian crash records, streets with sharrows had a lower serious-injury rate: a rate ratio of 0.39, an association only.","inLanguage":"en","mainEntityOfPage":"https://defensivepedal.tech/guides/do-sharrows-make-a-street-lower-risk-for-cyclists/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-08","dateModified":"2026-12-08"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/guides/do-sharrows-make-a-street-lower-risk-for-cyclists/#faq","mainEntity":[{"@type":"Question","name":"Do sharrows make a street lower-risk for cyclists?","acceptedAnswer":{"@type":"Answer","text":"Somewhat. A sharrow is a bike symbol painted in a lane shared with cars. In the risk model behind Defensive Pedal, the app we make, it lowers a street's rating, though less than a separated track. In Belgian crash records, streets with sharrows had a lower serious-injury rate: a rate ratio of 0.39, an association only."}},{"@type":"Question","name":"What is a sharrow, exactly?","acceptedAnswer":{"@type":"Answer","text":"It is a bicycle symbol painted on the road surface inside an ordinary traffic lane. No line marks off space for you: cars and bikes use the same lane. Our ratings read street features from OpenStreetMap, where mappers record a sharrow as a shared lane. Where nobody has mapped it, our model cannot see it."}},{"@type":"Question","name":"Does our model give a sharrow any credit?","acceptedAnswer":{"@type":"Answer","text":"Yes. A sharrow lowers a street's rating in our model. We kept that credit partly because of the Belgian finding further down this page. It is still a design choice. Our check against crash records tested the overall score, not each lane type on its own, so the sharrow credit has not been proven separately."}},{"@type":"Question","name":"How does a sharrow compare with a separated track?","acceptedAnswer":{"@type":"Answer","text":"A track separated from cars by a kerb or barrier gets more credit than a sharrow. On a separated track the traffic beside you stops counting in the rating. With a sharrow you ride in the same lane as that traffic, so its speed and volume still count in full, and those two weigh most among the 100+ factors we rate. On a quiet street a sharrow lowers a rating that is already low. On a fast, busy street it lowers the rating a little, and the street can still rate high. Our guide on painted bike lanes explains why speed counts so much for paint."}},{"@type":"Question","name":"What did the Belgian crash data show?","acceptedAnswer":{"@type":"Answer","text":"Our validation study, Severity Without Frequency, matched official crash records to bike counters in five countries and also tested single factors. In Belgium, streets with sharrows had a lower rate of serious or fatal injuries per cyclist passage: a rate ratio of 0.39. For the same number of riders going past, that is roughly 39 serious or fatal injuries for every 100 on streets without them. The margin of error runs from 0.19 to 0.79, so the size of the gap is very uncertain. The finding comes from Belgium only. The paper reports no check for road type on this factor, so sharrows may partly mark calmer streets. Our guide on whether cycle infrastructure reduces serious injuries shows how much that check can change a result. We have no outside study on sharrows to cite."}},{"@type":"Question","name":"Can a sharrow make a street worse?","acceptedAnswer":{"@type":"Answer","text":"Not in our ratings. A sharrow only ever lowers a rating. Our page on whether a bike lane can be worse than the road says more. To see how a street with sharrows rates, open the free street-by-street risk map for 13 cities at map.defensivepedal.com. In the app you choose how far you will detour for a calmer street, and it explains why a route rates lower-risk."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/guides/do-sharrows-make-a-street-lower-risk-for-cyclists/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Guides","item":"https://defensivepedal.tech/guides/"},{"@type":"ListItem","position":3,"name":"Do sharrows make a street lower-risk for cyclists?","item":"https://defensivepedal.tech/guides/do-sharrows-make-a-street-lower-risk-for-cyclists/"}]}]}
```
