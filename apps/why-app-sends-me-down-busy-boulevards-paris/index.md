---
title: "Why does my app keep sending me down busy boulevards in Paris?"
description: "On a bike in Paris, it is probably because your app is built for the quickest route, which often runs along big, direct roads. A boulevard is not always the problem: 23 of Paris's 30 highest-risk main roads have a separated cycle track along most of their length. Defensive Pedal, which we make, routes by risk."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Why does my app keep sending me down busy boulevards in Paris?

On a bike in Paris, it is probably because your app is built for the quickest route, which often runs along big, direct roads. A boulevard is not always the problem: 23 of Paris's 30 highest-risk main roads have a separated cycle track along most of their length. Defensive Pedal, which we make, routes by risk.

Updated 7 December 2026 · Victor Rotariu · [How the score works](https://defensivepedal.tech/methodology)

## Why does a quickest-route app pick the boulevards?

Because that is what it is asked to do. Most route apps look for the quickest or the shortest way between two points. In a city, the quickest way often follows the big, direct roads.

We don't know which app you use, so we can't say how it weighs one street against another. A boulevard simply fits the aim of an app built to find the quickest route.

## Is a busy boulevard always the problem?

No. Our model rates a separated cycle track on its own, and it usually rates low, even where the road beside it rates high. Of the 30 highest-risk main roads in Paris, 23 have such a track mapped along most of their length. On those, the track is where you would ride.

The problem is the boulevard with little or no separated track. Among the highest-risk roads of that kind are Boulevard Suchet, Boulevard Saint-Germain and Avenue d'Iéna. Our page on [cycling in Paris](https://defensivepedal.tech/pedalability-index/france/paris/) lists more, and you can check any street on the free [Paris risk map](https://map.defensivepedal.com/paris/).

## What does our model count against a street?

Mostly speed and traffic. The streets we rate highest-risk tend to have a limit of 50 km/h or more, several traffic lanes, heavy traffic and trucks. The rating uses a model of how much traffic each street carries, among more than 100 factors that include road type and cycling infrastructure.

A painted lane counts for little beside fast traffic. A track separated by a kerb or barrier gets the most credit.

## What does a route chosen by risk do instead, and at what cost?

It adds up the risk of every street along the way and picks the lowest total. So it can trade a boulevard with no track for a calmer street nearby, and keep you on a boulevard where a separated track runs beside it. In Paris, a calmer way usually exists: the city is 6th in Europe for how much of daily life you can reach on connected calm streets.

You can set how far you will detour for a calmer street, from the lowest-risk route to a balance with speed, and change it at any time. On average our routes are about 5% longer than the shortest. On a 5 km trip that is roughly 250 metres, or about a minute at 15 km/h.

## Has this been tested in Paris?

The routing test was not. We planned 10,149 trips between random points in Romanian cities in our app and in Google Maps, which is built to find the quickest bike route. Our routes carried lower modelled risk on 99 of 100 trips, and 2.1 times lower on average. Our page on [whether Google Maps is good for cycling routes](https://defensivepedal.tech/apps/google-maps-cycling/) goes into that test.

## Is the risk score itself checked against real crashes?

Yes, in a separate study that included France. We compared the score with official crash records from five European countries. On the roads it rates worst, cyclists were about twice as likely to be seriously injured per journey as on the roads it rates best. Our guide to [the lowest-risk bike route](https://defensivepedal.tech/guides/safest-bike-route/) explains how a route's risk adds up.

## What this doesn't tell you

- We make Defensive Pedal, so read this as the maker's view.

- The routing test ran in Romanian cities, not in Paris, and against Google Maps only.

- The rating uses a model of how much traffic each street carries. That model does not take the time of day into account, so a street's rating is the same at any hour. We make no claim about live traffic.

- Our risk score predicts how badly a crash ends, not whether one happens. Our check against crash records confirmed its link with serious injury along streets; at junctions it could not confirm it (1,320 sites). Junction type still goes into every rating.

- These are associations, not causes. Nothing yet shows that rerouting one rider changes that rider's own outcome.

## Frequently asked questions

**Should I keep off the boulevards altogether?** No. Where a separated cycle track runs beside the road, use it. The roads to think twice about are the ones with little or no track.

**Is Paris a high-risk city to cycle in?** By our index, no. It ranks 13th of 300 European cities, and about 6% of its street length is rated high risk.

Defensive Pedal plans bike routes that steer around high-risk streets. Free on [iPhone and Android](https://smartlinkg.vercel.app/get).

## Related questions

- [Is it safe to cycle in Paris?](https://defensivepedal.tech/pedalability-index/france/paris/)

- [What is the safest bike route?](https://defensivepedal.tech/guides/safest-bike-route/)

- [Is Google Maps good for cycling routes?](https://defensivepedal.tech/apps/google-maps-cycling/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Sources

- Defensive Pedal street risk model, Paris main streets ranked by length-weighted risk, computed November 2026 (method: defensivepedal.tech/methodology)

- Pedalability Index 2026, city data file (CC BY 4.0): defensivepedal.tech/pedalability-index/

- How Defensive Pedal scores street risk: defensivepedal.tech/methodology

- Defensive Pedal home page, defensivepedal.tech (checked 6 December 2026)

- Defensive Pedal routing test: 10,149 trips between random points in Romanian cities (defensivepedal.tech)

- Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (validation across five countries; §3.8 on junctions)

- Defensive Pedal's description of Google Maps cycling directions, as used across defensivepedal.tech

© 2026 Antifragil SRL · [Home](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guides](https://defensivepedal.tech/guides/) · [Apps](https://defensivepedal.tech/apps/) · [Methodology](https://defensivepedal.tech/methodology) · [About](https://defensivepedal.tech/about) · [Privacy](https://defensivepedal.tech/privacy) · [Terms](https://defensivepedal.tech/terms) · [Updates (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/apps/warum-app-ueber-volle-boulevards-paris/) · [Español](https://defensivepedal.tech/es/apps/por-que-app-bulevares-con-trafico-paris/) · [Français](https://defensivepedal.tech/fr/apps/pourquoi-application-grands-boulevards-paris/) · [Română](https://defensivepedal.tech/ro/apps/de-ce-aplicatia-ma-trimite-pe-bulevarde-aglomerate-paris/)

Source: https://defensivepedal.tech/apps/why-app-sends-me-down-busy-boulevards-paris/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/apps/why-app-sends-me-down-busy-boulevards-paris/#article","headline":"Why does my app keep sending me down busy boulevards in Paris?","description":"On a bike in Paris, it is probably because your app is built for the quickest route, which often runs along big, direct roads. A boulevard is not always the problem: 23 of Paris's 30 highest-risk main roads have a separated cycle track along most of their length. Defensive Pedal, which we make, routes by risk.","inLanguage":"en","mainEntityOfPage":"https://defensivepedal.tech/apps/why-app-sends-me-down-busy-boulevards-paris/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-06","dateModified":"2026-12-07"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/apps/why-app-sends-me-down-busy-boulevards-paris/#faq","mainEntity":[{"@type":"Question","name":"Why does my app keep sending me down busy boulevards in Paris?","acceptedAnswer":{"@type":"Answer","text":"On a bike in Paris, it is probably because your app is built for the quickest route, which often runs along big, direct roads. A boulevard is not always the problem: 23 of Paris's 30 highest-risk main roads have a separated cycle track along most of their length. Defensive Pedal, which we make, routes by risk."}},{"@type":"Question","name":"Why does a quickest-route app pick the boulevards?","acceptedAnswer":{"@type":"Answer","text":"Because that is what it is asked to do. Most route apps look for the quickest or the shortest way between two points. In a city, the quickest way often follows the big, direct roads. We don't know which app you use, so we can't say how it weighs one street against another. A boulevard simply fits the aim of an app built to find the quickest route."}},{"@type":"Question","name":"Is a busy boulevard always the problem?","acceptedAnswer":{"@type":"Answer","text":"No. Our model rates a separated cycle track on its own, and it usually rates low, even where the road beside it rates high. Of the 30 highest-risk main roads in Paris, 23 have such a track mapped along most of their length. On those, the track is where you would ride. The problem is the boulevard with little or no separated track. Among the highest-risk roads of that kind are Boulevard Suchet, Boulevard Saint-Germain and Avenue d'Iéna. Our page on cycling in Paris lists more, and you can check any street on the free Paris risk map."}},{"@type":"Question","name":"What does our model count against a street?","acceptedAnswer":{"@type":"Answer","text":"Mostly speed and traffic. The streets we rate highest-risk tend to have a limit of 50 km/h or more, several traffic lanes, heavy traffic and trucks. The rating uses a model of how much traffic each street carries, among more than 100 factors that include road type and cycling infrastructure. A painted lane counts for little beside fast traffic. A track separated by a kerb or barrier gets the most credit."}},{"@type":"Question","name":"What does a route chosen by risk do instead, and at what cost?","acceptedAnswer":{"@type":"Answer","text":"It adds up the risk of every street along the way and picks the lowest total. So it can trade a boulevard with no track for a calmer street nearby, and keep you on a boulevard where a separated track runs beside it. In Paris, a calmer way usually exists: the city is 6th in Europe for how much of daily life you can reach on connected calm streets. You can set how far you will detour for a calmer street, from the lowest-risk route to a balance with speed, and change it at any time. On average our routes are about 5% longer than the shortest. On a 5 km trip that is roughly 250 metres, or about a minute at 15 km/h."}},{"@type":"Question","name":"Has this been tested in Paris?","acceptedAnswer":{"@type":"Answer","text":"The routing test was not. We planned 10,149 trips between random points in Romanian cities in our app and in Google Maps, which is built to find the quickest bike route. Our routes carried lower modelled risk on 99 of 100 trips, and 2.1 times lower on average. Our page on whether Google Maps is good for cycling routes goes into that test."}},{"@type":"Question","name":"Is the risk score itself checked against real crashes?","acceptedAnswer":{"@type":"Answer","text":"Yes, in a separate study that included France. We compared the score with official crash records from five European countries. On the roads it rates worst, cyclists were about twice as likely to be seriously injured per journey as on the roads it rates best. Our guide to the lowest-risk bike route explains how a route's risk adds up."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/apps/why-app-sends-me-down-busy-boulevards-paris/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Apps","item":"https://defensivepedal.tech/apps/"},{"@type":"ListItem","position":3,"name":"Why does my app keep sending me down busy boulevards in Paris?","item":"https://defensivepedal.tech/apps/why-app-sends-me-down-busy-boulevards-paris/"}]}]}
```
