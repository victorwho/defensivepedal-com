---
title: "Are bicycle streets lower risk for cyclists?"
description: "In the risk model behind Defensive Pedal, the app we make, which rates streets on more than 100 factors, they rate lower. A Dutch or Belgian fietsstraat gets as much base credit as a kerb-separated cycle track; a German Fahrradstraße gets less. These are design choices, not tested one by one against crash records."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Are bicycle streets lower risk for cyclists?

In the risk model behind Defensive Pedal, the app we make, which rates streets on more than 100 factors, they rate lower. A Dutch or Belgian fietsstraat gets as much base credit as a kerb-separated cycle track; a German Fahrradstraße gets less. These are design choices, not tested one by one against crash records.

Updated 8 December 2026 · Victor Rotariu · [How the score works](https://defensivepedal.tech/methodology)

## What does our model count as a bicycle street?

The German Fahrradstraße and the Dutch or Belgian fietsstraat, often called a cycle street in English. The model knows a street is one only when OpenStreetMap maps it that way.

What drivers may do on these streets is set by national rules, which differ and on which we have no data, so this page leaves them out.

## Why do the two get different credits?

A fietsstraat gets as much base credit as a track separated from cars by a kerb or barrier. A Fahrradstraße gets less.

These values are choices in our routing profile. Our check against crash records tested the score as a whole, not each street type, so the gap shows how our model scores them, not a measured difference.

## What changes when a bicycle street runs along a main road?

Where a Fahrradstraße is on a main road with no physical separator, its credit is reduced. The model does the same to bike lanes on such roads. A fietsstraat keeps its full credit on a main road.

## Does the rest of the street still count?

Yes. The credit is one input among more than 100, and traffic speed and volume weigh most, on a bicycle street as on any other. More lanes, lorry access and tram tracks push a rating up, and the type of junction changes it. A bicycle street that carries fast, heavy traffic is rated with that traffic.

In 2021, WHO's [Streets for Life campaign](https://www.who.int/news/item/17-05-2021-streets-for-life-campaign-calls-for-30-km-h-urban-streets-to-ensure-safe-healthy-green-and-liveable-cities) called for 30 km/h limits on streets where people walking and cycling mix with traffic. It is a campaign release, not a study.

## Is there evidence that bicycle streets lower injury risk?

Not for bicycle streets on their own. We checked the overall score against official crash records from five European countries: Germany, Switzerland, Belgium, France and Spain. On the roads it rates worst, cyclists were about twice as likely to be seriously injured per journey as on the roads it rates best.

The closest published finding is German. In our [validation paper](https://doi.org/10.5281/zenodo.23051502), streets with cycle infrastructure at German counting sites saw about a third fewer serious injuries per cyclist passage, and that held after accounting for road type. It covers infrastructure of any kind, not split by type, so it says nothing about Fahrradstraßen in particular. The Netherlands was not among the five countries: the score has not been checked against Dutch crash records.

## How can I see how a bicycle street rates?

For 13 cities, Amsterdam, Berlin, Hamburg and Munich among them, there is a free street-by-street risk map at [map.defensivepedal.com](https://map.defensivepedal.com/). Ratings come in three levels: lower, typical and high risk.

Elsewhere, plan the trip in the app, which works in 31 European countries and explains why a route rates lower-risk.

Our page on [advisory cycle lanes](https://defensivepedal.tech/guides/what-is-an-advisory-cycle-lane/) covers a dashed lane that drivers may use.

## What this doesn't tell you

- We make Defensive Pedal, so read the parts about it as the maker's view.

- The credit values describe how our model scores bicycle streets. They are design choices, not measured effects.

- Our risk score predicts how badly a crash ends, not whether one happens. Our check against crash records confirmed the score's link with serious injury along streets; at junctions it could not confirm it (1,320 sites).

- Our routing test, 10,149 trips, ran in Romanian cities and against Google Maps only. Nothing on this page comes from it.

- Our results are associations, not causes.

- The score has not been checked against crash records in the Netherlands.

- The rules for bicycle streets, helmets and lights differ by country, and we have no data of our own on them.

## Frequently asked questions

**Is a fietsstraat scored like a separated cycle track?** It gets the same base credit. The difference is the traffic. The speed and lanes of the road beside a separated track add no risk to the track, while a fietsstraat is rated with whatever traffic it carries itself.

**Does a bicycle street rate differently at rush hour?** No. Our traffic model does not take the time of day into account, so a street's rating is the same at any hour.

Defensive Pedal plans bike routes that steer around high-risk streets. Free on [iPhone and Android](https://smartlinkg.vercel.app/get).

## Related questions

- [What is an advisory cycle lane, and does it count?](https://defensivepedal.tech/guides/what-is-an-advisory-cycle-lane/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Sources

- How Defensive Pedal scores street risk: defensivepedal.tech/methodology

- Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (validation across five countries; §3.8 on junctions)

- Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502), §3.9

- World Health Organization, 'Streets for Life campaign calls for 30 km/h urban streets', news release, 17 May 2021. who.int/news/item/17-05-2021-streets-for-life-campaign-calls-for-30-km-h-urban-streets-to-ensure-safe-healthy-green-and-liveable-cities

- Defensive Pedal routing test: 10,149 trips between random points in Romanian cities (defensivepedal.tech)

- Defensive Pedal risk maps (map.defensivepedal.com) and app description (defensivepedal.tech), checked 7 December 2026

© 2026 Antifragil SRL · [Home](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guides](https://defensivepedal.tech/guides/) · [Apps](https://defensivepedal.tech/apps/) · [Methodology](https://defensivepedal.tech/methodology) · [About](https://defensivepedal.tech/about) · [Privacy](https://defensivepedal.tech/privacy) · [Terms](https://defensivepedal.tech/terms) · [Updates (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/guides/sind-fahrradstrassen-weniger-riskant/) · [Español](https://defensivepedal.tech/es/guides/son-menos-arriesgadas-las-calles-ciclistas/) · [Français](https://defensivepedal.tech/fr/guides/les-rues-cyclables-sont-elles-moins-risquees/) · [Română](https://defensivepedal.tech/ro/guides/sunt-strazile-pentru-biciclete-mai-putin-riscante/)

Source: https://defensivepedal.tech/guides/are-bicycle-streets-lower-risk/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/guides/are-bicycle-streets-lower-risk/#article","headline":"Are bicycle streets lower risk for cyclists?","description":"In the risk model behind Defensive Pedal, the app we make, which rates streets on more than 100 factors, they rate lower. A Dutch or Belgian fietsstraat gets as much base credit as a kerb-separated cycle track; a German Fahrradstraße gets less. These are design choices, not tested one by one against crash records.","inLanguage":"en","mainEntityOfPage":"https://defensivepedal.tech/guides/are-bicycle-streets-lower-risk/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-08","dateModified":"2026-12-08"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/guides/are-bicycle-streets-lower-risk/#faq","mainEntity":[{"@type":"Question","name":"Are bicycle streets lower risk for cyclists?","acceptedAnswer":{"@type":"Answer","text":"In the risk model behind Defensive Pedal, the app we make, which rates streets on more than 100 factors, they rate lower. A Dutch or Belgian fietsstraat gets as much base credit as a kerb-separated cycle track; a German Fahrradstraße gets less. These are design choices, not tested one by one against crash records."}},{"@type":"Question","name":"What does our model count as a bicycle street?","acceptedAnswer":{"@type":"Answer","text":"The German Fahrradstraße and the Dutch or Belgian fietsstraat, often called a cycle street in English. The model knows a street is one only when OpenStreetMap maps it that way. What drivers may do on these streets is set by national rules, which differ and on which we have no data, so this page leaves them out."}},{"@type":"Question","name":"Why do the two get different credits?","acceptedAnswer":{"@type":"Answer","text":"A fietsstraat gets as much base credit as a track separated from cars by a kerb or barrier. A Fahrradstraße gets less. These values are choices in our routing profile. Our check against crash records tested the score as a whole, not each street type, so the gap shows how our model scores them, not a measured difference."}},{"@type":"Question","name":"What changes when a bicycle street runs along a main road?","acceptedAnswer":{"@type":"Answer","text":"Where a Fahrradstraße is on a main road with no physical separator, its credit is reduced. The model does the same to bike lanes on such roads. A fietsstraat keeps its full credit on a main road."}},{"@type":"Question","name":"Does the rest of the street still count?","acceptedAnswer":{"@type":"Answer","text":"Yes. The credit is one input among more than 100, and traffic speed and volume weigh most, on a bicycle street as on any other. More lanes, lorry access and tram tracks push a rating up, and the type of junction changes it. A bicycle street that carries fast, heavy traffic is rated with that traffic. In 2021, WHO's Streets for Life campaign called for 30 km/h limits on streets where people walking and cycling mix with traffic. It is a campaign release, not a study."}},{"@type":"Question","name":"Is there evidence that bicycle streets lower injury risk?","acceptedAnswer":{"@type":"Answer","text":"Not for bicycle streets on their own. We checked the overall score against official crash records from five European countries: Germany, Switzerland, Belgium, France and Spain. On the roads it rates worst, cyclists were about twice as likely to be seriously injured per journey as on the roads it rates best. The closest published finding is German. In our validation paper, streets with cycle infrastructure at German counting sites saw about a third fewer serious injuries per cyclist passage, and that held after accounting for road type. It covers infrastructure of any kind, not split by type, so it says nothing about Fahrradstraßen in particular. The Netherlands was not among the five countries: the score has not been checked against Dutch crash records."}},{"@type":"Question","name":"How can I see how a bicycle street rates?","acceptedAnswer":{"@type":"Answer","text":"For 13 cities, Amsterdam, Berlin, Hamburg and Munich among them, there is a free street-by-street risk map at map.defensivepedal.com. Ratings come in three levels: lower, typical and high risk. Elsewhere, plan the trip in the app, which works in 31 European countries and explains why a route rates lower-risk. Our page on advisory cycle lanes covers a dashed lane that drivers may use."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/guides/are-bicycle-streets-lower-risk/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Guides","item":"https://defensivepedal.tech/guides/"},{"@type":"ListItem","position":3,"name":"Are bicycle streets lower risk for cyclists?","item":"https://defensivepedal.tech/guides/are-bicycle-streets-lower-risk/"}]}]}
```
