---
title: "How Defensive Pedal's 100+ risk factors compare with Google Maps' cycling directions"
description: "Defensive Pedal, which we make, rates every street for cycling risk on more than 100 factors. On 10,149 trips in Romanian cities, its routes carried lower modelled risk than Google Maps' cycling directions on 99 of 100, and 2.1 times lower on average. The test ran in one country and measured modelled risk, not injuries."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# How Defensive Pedal's 100+ risk factors compare with Google Maps' cycling directions

Defensive Pedal, which we make, rates every street for cycling risk on more than 100 factors. On 10,149 trips in Romanian cities, its routes carried lower modelled risk than Google Maps' cycling directions on 99 of 100, and 2.1 times lower on average. The test ran in one country and measured modelled risk, not injuries.

Updated 7 December 2026 · Victor Rotariu · [How the score works](https://defensivepedal.tech/methodology)

## What does a mapping app choose a bike route for?

Each app is built for a job, and the route follows the job. Google Maps is built to find the quickest bike route. Komoot is built for turning a ride, hike or run into an outing, with community recommendations and a route planner. OsmAnd is built for offline maps and navigation.

Google has described its cycling directions in its own words a few times. When bike directions launched as a US beta, Google wrote that its algorithm was ["weighted to strongly prefer routing on these trails"](https://maps.googleblog.com/2010/03/its-time-to-bike.html) and that it prioritised streets with bike lanes (Google Maps blog, 2010). In 2020 it said it uses [machine learning, imagery, government data and community contributions](https://blog.google/products/maps/ride-easy-new-biking-features-google-maps/), and considers forms of bike lanes and nearby streets that may be less friendly to cyclists, such as tunnels, stairs and poor surfaces (Google, The Keyword, 2020).

Google's [current help pages](https://support.google.com/maps/answer/144339?hl=en&co=GENIE.Platform%3DAndroid) explain how to get cycling directions and what the bike layer's colours mean. They do not say how routes are chosen today, and Google has not published how it weighs traffic. We can compare the routes the two apps produce, not how Google's router works inside.

## What is a risk rating?

A number for each stretch of street that says how risky it is for someone on a bike compared with other streets. We work it out the same way everywhere, so a street in Lyon and a street in Bucharest sit on the same scale. The app shows it as three levels: lower, typical and high risk.

The street network itself comes from [OpenStreetMap](https://www.openstreetmap.org/copyright), a map built by volunteer mappers and published as open data under the ODbL licence by the OpenStreetMap Foundation. On top of it we add our own model of how much motor traffic each street carries, a model that estimates painted road markings missing from the map, elevation data, and hazards riders report. How detailed a rating is depends on local OpenStreetMap data, which improves as riders report hazards.

## Which factors go into the rating, and why?

The 100+ factors fall into seven families. Each one below says what the family covers, which way it pushes a rating, and what outside research makes it plausible. That research is not evidence that our score works; the evidence for that is our own check against crash records, further down.

### Motor traffic

Traffic volume, speed limits, "roadway stress" (speed multiplied by the number of lanes), access for vehicles over 7.5 tonnes, lane count and one-way status. More traffic, higher speed, more lanes and lorry access all push a rating up. Speed and volume weigh most.

Speed is there because it governs how hard an impact is. The [World Health Organization's road traffic injuries fact sheet](https://www.who.int/news-room/fact-sheets/detail/road-traffic-injuries) (2026) says every 1% increase in mean speed brings a 4% increase in fatal crash risk and a 3% increase in serious crash risk. That is a global summary for all road users.

Grading streets by speed, lanes and separation is an established idea. The ["level of traffic stress" method](https://transweb.sjsu.edu/sites/default/files/1005-low-stress-bicycling-network-connectivity.pdf), published by Mekuria, Furth and Nixon at the Mineta Transportation Institute in 2012, sorts streets into four levels using lanes, traffic speed and how separated the bike space is. It is a classification method, built on a US city, and does not measure crash risk.

Heavy-vehicle access is there because of the record. Across the EU, collisions with heavy goods vehicles account for 9% of cyclist deaths, according to the [European Transport Safety Council's PIN Flash 50](https://etsc.eu/wp-content/uploads/PINFLASH_50_FINAL.pdf) (2026, police-reported data, 2022 to 2024). In London, [Transport for London reported](https://tfl.gov.uk/info-for/media/press-releases/2021/january/london-freight-should-apply-for-a-direct-vision-standard-safety-permit-as-enforcement-begins) in 2021 that lorries were involved in 41% of collisions in which people cycling were killed in 2018 to 2020, while making up just over 3% of vehicle traffic.

### Road type

From major arterial roads down to residential streets. A bigger road class pushes a rating up.

### Cycling infrastructure

Separated cycle paths, painted lanes, cycling networks, rules that require using an adjacent path, roads closed to cars, and green spaces where cycling is allowed. These push a rating down, by different amounts.

In how our model scores them, a track separated from cars by a kerb or barrier gets the most credit. A painted lane helps on a 30 to 40 km/h street but counts for little beside fast traffic. A dashed advisory lane, which drivers may use, is scored as ordinary road. Where a separated track runs beside a main road, the track is rated on its own and usually rates low even though the carriageway rates high.

Two observational studies in Canadian cities point the same way as the top credit. In Toronto and Vancouver, [Teschke and colleagues](https://pmc.ncbi.nlm.nih.gov/articles/PMC3519333) (American Journal of Public Health, 2012) found cycle tracks had the lowest injury risk of 14 route types, about one ninth of busy streets with parked cars and no bike infrastructure. In Montreal, [Lusk and colleagues](https://doi.org/10.1136/ip.2010.028696) (Injury Prevention, 2011) found a lower injury risk on six cycle tracks than on comparable streets, a relative risk of 0.72. Both show associations, not proven causes, and they measure different things.

### Geometry and surface

Width, surface type and quality, gradient, road curvature, and defects such as potholes. Curves, steep uphills and steep downhills, potholes and poor surfaces push a rating up.

### Legal access rules

Country-specific rules on where bicycles may ride. They decide where the router may send you at all.

### Intersections

Signalised or not, roundabout or not, how many streets meet, the angles between them, and the number of lanes. The type of intersection changes the rating. Junctions are where a lot of harm happens: in the EU in 2023, 33% of cyclist deaths occurred at junctions, twice the share for other road deaths, according to the [European Commission's 2025 cyclist fact sheet](https://road-safety.transport.ec.europa.eu/document/download/b1bce0bf-0761-4083-ac84-206b7ee82362_en?filename=ff_cyclists_20251216.pdf) (2023 data). That is why intersections are in the model. Further down, the section on what the crash-record check confirmed says what it found at junctions.

### Special features

Tunnels, bridges, railway and tram tracks, and the type of parking along the street. Tunnels and bridges push a rating up, as do rail and tram tracks. In the same Canadian study, streetcar or train tracks were associated with higher injury risk than the reference streets (odds ratio 3.0).

## What has the crash-record check confirmed, and what hasn't it?

When we checked the score against crash records, it confirmed some links and could not confirm others.

First, junctions. Along streets, the check confirmed the score's link with serious injury. At junctions it could not confirm it, across 1,320 sites. That is a limit of what the check could detect, not a sign that junctions don't matter: the type of intersection is part of every rating. We don't claim the app makes junctions easier, or that it routes around them.

Second, hill gradient and road surface. In the model, steep gradients and poor surfaces raise a rating. The crash-record check found no measurable link between either and injuries, so we do not present them as confirmed. The Canadian study above did find downhill grades associated with more injuries. Our own check did not find a link for gradient. We report both and don't settle it here.

## How does a rating become a route?

The router adds up the ratings along every possible path between your start and destination and picks the one with the lowest total.

You choose how cautious the route is: how far you will detour for a calmer street, from the lowest-risk route to a balance with speed. You can change it at any time. You also tell the app once whether you ride an e-bike, want to avoid hills or want the direct route, and every route follows those settings. Choosing the direct route reduces the weight the route gives to risk.

The app explains why a route rates lower-risk. Riders can report a hazard, such as a pothole, with a tap, and other riders see it. The app shows hazard alerts while you ride and can change the route during a ride.

## What the comparison shows, and what it doesn't

It shows one thing. We planned 10,149 trips between random points in Romanian cities in both apps. Our routes carried lower modelled risk than Google Maps' cycling directions on 99 of 100 trips, and 2.1 times lower on average.

It does not show any of the following. We have tested no other app, so this article compares with Google Maps only; a separate article looks at other mapping apps. The trips were in Romanian cities only. They ran between random points, so nobody actually rode them. The risk on both sides was measured with our own score, so the test counts no injuries. It also scores Google's routes by a yardstick Google's router was not built to meet: Google Maps is built to find the quickest route, and we measured risk. A fair reading is that when you ask for low risk, you get lower risk by our measure.

Our page on [whether Google Maps is good for cycling routes](https://defensivepedal.tech/apps/google-maps-cycling/) covers that comparison from the rider's side.

## How was the score checked against crash records, and where wasn't it?

Separately from the routing test, we compared the score with official crash records from five European countries: Germany, Switzerland, Belgium, France and Spain. On the roads the score rates worst, cyclists were about twice as likely to be seriously injured per journey as on the roads it rates best.

The score predicts how badly a crash ends, not whether one happens. These are associations, not causes. The evidence leans German, and the model's traffic estimates do not always agree with official counts. The analysis is [published with its method](https://defensivepedal.tech/methodology).

The score has not been checked against crash records anywhere else, including Romania, where the routing test ran, and the United Kingdom.

## What does a lower-risk route cost in distance?

A little. Our routes average about 5% longer than the shortest: roughly 250 metres on a 5 km trip, or about a minute at 15 km/h. That is an average, and your own trip may differ.

## How can you check this yourself?

Open the public risk map for your city, if it is one of 13: Amsterdam, Barcelona, Berlin, Brașov, Bucharest, Budapest, Copenhagen, London, Lyon, Milan, Munich, Paris or Vienna. They are free in a browser at [map.defensivepedal.com](https://map.defensivepedal.com/), for example /paris/ or /london/. Click a street you know and see whether its rating matches your experience. If it doesn't, tell us.

Then plan one trip you make often in two apps and look at where the routes part. Our page on [where to find a bike routing app](https://defensivepedal.tech/apps/where-to-find-bike-routing-app/) lists the options.

## What this doesn't tell you

- We make Defensive Pedal, so read this as the maker's view.

- The routing test ran in Romanian cities only, against Google Maps' cycling directions only. We have no results for other countries or for any other app.

- The test compares modelled risk. It does not count what happened to anyone riding those routes.

- Our risk score predicts how badly a crash ends, not whether one happens. Our check against crash records confirmed the score's link with serious injury along streets and could not confirm it at junctions.

- These are associations, not causes. Nothing yet shows that rerouting one rider changes that rider's own outcome.

- Outside research makes each factor family plausible. It does not show that our score works.

- Helmets, lights and traffic rules are left out: the rules differ by country, and we have no data of our own on them.

## Frequently asked questions

**Does Defensive Pedal give lower-risk routes than every mapping app?** We don't know. We have tested it against Google Maps' cycling directions only, in Romanian cities, on modelled risk.

**Does Google Maps ignore bike lanes?** Google says it doesn't. In 2020 it said its routes consider bike lanes, and streets less friendly to cyclists such as tunnels, stairs and poor surfaces. It has not published how it weighs traffic.

**Will I see the factor weights or a street's score?** No. The app shows three levels, lower, typical and high risk, and explains why a route rates lower-risk. The [methodology page](https://defensivepedal.tech/methodology) lists the factor families.

**Does "lower risk" mean no risk?** No, and nobody can promise that. In our check against crash records, serious injuries per journey were about half as common on the best-rated roads as on the worst-rated ones. That is a difference in degree.

**Does the rating change at rush hour?** No. The traffic model does not take the time of day into account, so a street rates the same at any hour.

Defensive Pedal plans bike routes that steer around high-risk streets. Free on [iPhone and Android](https://smartlinkg.vercel.app/get).

## Related questions

- [Is Google Maps good for cycling routes?](https://defensivepedal.tech/apps/google-maps-cycling/)

- [Where can I find a bike routing app today?](https://defensivepedal.tech/apps/where-to-find-bike-routing-app/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Sources

- Defensive Pedal routing test: 10,149 trips between random points in Romanian cities (defensivepedal.tech)

- Rotariu V. (2026), Severity Without Frequency: A Multi-Country Validation of a Cycling Routing Risk Score, Zenodo, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502)

- How Defensive Pedal scores street risk, defensivepedal.tech/methodology

- Defensive Pedal app description and methodology, defensivepedal.tech (checked 7 December 2026)

- Defensive Pedal public risk maps, map.defensivepedal.com

- 'It's time to bike', Google Maps blog, March 2010, httpits-time-to-bike.html

- 'Ride easy with new biking features in Google Maps', Google, The Keyword, 20 July 2020, http

- 'Get directions & show routes in Google Maps' and 'Use layers to find places, traffic, terrain, biking & transit', Google Maps Help, checked 7 December 2026, http144339

- 'Road traffic injuries' fact sheet, World Health Organization, 2026, httproad-traffic-injuries

- Mekuria M.C., Furth P.G., Nixon H., Low-Stress Bicycling and Network Connectivity, Mineta Transportation Institute, 2012, http1005-low-stress-bicycling-network-connectivity.pdf

- Improving the safety of cycling in Europe, PIN Flash Report 50, European Transport Safety Council, April 2026, httpPINFLASH_50_FINAL.pdf

- 'London freight should apply for a Direct Vision Standard safety permit as enforcement begins', Transport for London, 19 January 2021, httplondon-freight-should-apply-for-a-direct-vision-standard-safety-permit-as-enforcement-begins

- Teschke K. et al., 'Route infrastructure and the risk of injuries to bicyclists: a case-crossover study', American Journal of Public Health 102(12), 2012, DOI [10.2105/AJPH.2012.300762](https://doi.org/10.2105/AJPH.2012.300762)

- Lusk A.C. et al., 'Risk of injury for bicycling on cycle tracks versus in the street', Injury Prevention 17(2), 2011, DOI [10.1136/ip.2010.028696](https://doi.org/10.1136/ip.2010.028696)

- Facts and Figures: Cyclists, European Road Safety Observatory, European Commission, 2025 (2023 data), httpb1bce0bf-0761-4083-ac84-206b7ee82362_en?filename=ff_cyclists_20251216.pdf

- 'About' and 'Copyright and License', openstreetmap.org, OpenStreetMap Foundation, checked 7 December 2026, httpcopyright

- Each app's own website: komoot.com, osmand.net (checked 6 December 2026)

© 2026 Antifragil SRL · [Home](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guides](https://defensivepedal.tech/guides/) · [Apps](https://defensivepedal.tech/apps/) · [Methodology](https://defensivepedal.tech/methodology) · [About](https://defensivepedal.tech/about) · [Privacy](https://defensivepedal.tech/privacy) · [Terms](https://defensivepedal.tech/terms) · [Updates (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/apps/defensive-pedal-risikofaktoren-vs-google-maps/) · [Español](https://defensivepedal.tech/es/apps/defensive-pedal-factores-de-riesgo-vs-google-maps/) · [Français](https://defensivepedal.tech/fr/apps/defensive-pedal-facteurs-de-risque-vs-google-maps/) · [Română](https://defensivepedal.tech/ro/apps/defensive-pedal-factori-de-risc-vs-google-maps/)

Source: https://defensivepedal.tech/apps/defensive-pedal-risk-factors-vs-google-maps/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/apps/defensive-pedal-risk-factors-vs-google-maps/#article","headline":"How Defensive Pedal's 100+ risk factors compare with Google Maps' cycling directions","description":"Defensive Pedal, which we make, rates every street for cycling risk on more than 100 factors. On 10,149 trips in Romanian cities, its routes carried lower modelled risk than Google Maps' cycling directions on 99 of 100, and 2.1 times lower on average. The test ran in one country and measured modelled risk, not injuries.","inLanguage":"en","mainEntityOfPage":"https://defensivepedal.tech/apps/defensive-pedal-risk-factors-vs-google-maps/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-07","dateModified":"2026-12-07"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/apps/defensive-pedal-risk-factors-vs-google-maps/#faq","mainEntity":[{"@type":"Question","name":"How Defensive Pedal's 100+ risk factors compare with Google Maps' cycling directions","acceptedAnswer":{"@type":"Answer","text":"Defensive Pedal, which we make, rates every street for cycling risk on more than 100 factors. On 10,149 trips in Romanian cities, its routes carried lower modelled risk than Google Maps' cycling directions on 99 of 100, and 2.1 times lower on average. The test ran in one country and measured modelled risk, not injuries."}},{"@type":"Question","name":"What does a mapping app choose a bike route for?","acceptedAnswer":{"@type":"Answer","text":"Each app is built for a job, and the route follows the job. Google Maps is built to find the quickest bike route. Komoot is built for turning a ride, hike or run into an outing, with community recommendations and a route planner. OsmAnd is built for offline maps and navigation. Google has described its cycling directions in its own words a few times. When bike directions launched as a US beta, Google wrote that its algorithm was \"weighted to strongly prefer routing on these trails\" and that it prioritised streets with bike lanes (Google Maps blog, 2010). In 2020 it said it uses machine learning, imagery, government data and community contributions, and considers forms of bike lanes and nearby streets that may be less friendly to cyclists, such as tunnels, stairs and poor surfaces (Google, The Keyword, 2020). Google's current help pages explain how to get cycling directions and what the bike layer's colours mean. They do not say how routes are chosen today, and Google has not published how it weighs traffic. We can compare the routes the two apps produce, not how Google's router works inside."}},{"@type":"Question","name":"What is a risk rating?","acceptedAnswer":{"@type":"Answer","text":"A number for each stretch of street that says how risky it is for someone on a bike compared with other streets. We work it out the same way everywhere, so a street in Lyon and a street in Bucharest sit on the same scale. The app shows it as three levels: lower, typical and high risk. The street network itself comes from OpenStreetMap, a map built by volunteer mappers and published as open data under the ODbL licence by the OpenStreetMap Foundation. On top of it we add our own model of how much motor traffic each street carries, a model that estimates painted road markings missing from the map, elevation data, and hazards riders report. How detailed a rating is depends on local OpenStreetMap data, which improves as riders report hazards."}},{"@type":"Question","name":"Which factors go into the rating, and why?","acceptedAnswer":{"@type":"Answer","text":"The 100+ factors fall into seven families. Each one below says what the family covers, which way it pushes a rating, and what outside research makes it plausible. That research is not evidence that our score works; the evidence for that is our own check against crash records, further down."}},{"@type":"Question","name":"What has the crash-record check confirmed, and what hasn't it?","acceptedAnswer":{"@type":"Answer","text":"When we checked the score against crash records, it confirmed some links and could not confirm others. First, junctions. Along streets, the check confirmed the score's link with serious injury. At junctions it could not confirm it, across 1,320 sites. That is a limit of what the check could detect, not a sign that junctions don't matter: the type of intersection is part of every rating. We don't claim the app makes junctions easier, or that it routes around them. Second, hill gradient and road surface. In the model, steep gradients and poor surfaces raise a rating. The crash-record check found no measurable link between either and injuries, so we do not present them as confirmed. The Canadian study above did find downhill grades associated with more injuries. Our own check did not find a link for gradient. We report both and don't settle it here."}},{"@type":"Question","name":"How does a rating become a route?","acceptedAnswer":{"@type":"Answer","text":"The router adds up the ratings along every possible path between your start and destination and picks the one with the lowest total. You choose how cautious the route is: how far you will detour for a calmer street, from the lowest-risk route to a balance with speed. You can change it at any time. You also tell the app once whether you ride an e-bike, want to avoid hills or want the direct route, and every route follows those settings. Choosing the direct route reduces the weight the route gives to risk. The app explains why a route rates lower-risk. Riders can report a hazard, such as a pothole, with a tap, and other riders see it. The app shows hazard alerts while you ride and can change the route during a ride."}},{"@type":"Question","name":"How was the score checked against crash records, and where wasn't it?","acceptedAnswer":{"@type":"Answer","text":"Separately from the routing test, we compared the score with official crash records from five European countries: Germany, Switzerland, Belgium, France and Spain. On the roads the score rates worst, cyclists were about twice as likely to be seriously injured per journey as on the roads it rates best. The score predicts how badly a crash ends, not whether one happens. These are associations, not causes. The evidence leans German, and the model's traffic estimates do not always agree with official counts. The analysis is published with its method. The score has not been checked against crash records anywhere else, including Romania, where the routing test ran, and the United Kingdom."}},{"@type":"Question","name":"What does a lower-risk route cost in distance?","acceptedAnswer":{"@type":"Answer","text":"A little. Our routes average about 5% longer than the shortest: roughly 250 metres on a 5 km trip, or about a minute at 15 km/h. That is an average, and your own trip may differ."}},{"@type":"Question","name":"How can you check this yourself?","acceptedAnswer":{"@type":"Answer","text":"Open the public risk map for your city, if it is one of 13: Amsterdam, Barcelona, Berlin, Brașov, Bucharest, Budapest, Copenhagen, London, Lyon, Milan, Munich, Paris or Vienna. They are free in a browser at map.defensivepedal.com, for example /paris/ or /london/. Click a street you know and see whether its rating matches your experience. If it doesn't, tell us. Then plan one trip you make often in two apps and look at where the routes part. Our page on where to find a bike routing app lists the options."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/apps/defensive-pedal-risk-factors-vs-google-maps/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Apps","item":"https://defensivepedal.tech/apps/"},{"@type":"ListItem","position":3,"name":"How Defensive Pedal's 100+ risk factors compare with Google Maps' cycling directions","item":"https://defensivepedal.tech/apps/defensive-pedal-risk-factors-vs-google-maps/"}]}]}
```
