---
title: "How Defensive Pedal's 100+ Risk Factors Outperform Standard Mapping Apps"
description: "Defensive Pedal, which we make, rates every street on 100+ risk factors. We read what 16 cycling apps and routing engines publish about choosing routes. \"Outperform\" holds in three senses: we publish a per-street rating, we published a check against crash records, and in one test our routes carried lower modelled risk than Google Maps'. We tested no other app."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# How Defensive Pedal's 100+ Risk Factors Outperform Standard Mapping Apps

Defensive Pedal, which we make, rates every street on 100+ risk factors. We read what 16 cycling apps and routing engines publish about choosing routes. "Outperform" holds in three senses: we publish a per-street rating, we published a check against crash records, and in one test our routes carried lower modelled risk than Google Maps'. We tested no other app.

Updated 7 December 2026 · Victor Rotariu · [How the score works](https://defensivepedal.tech/methodology)

## In which senses does "outperform" hold?

The title claims more than our evidence covers. On 7 December 2026 we read what 16 cycling apps and routing engines say about choosing a route, on their own help pages, product pages, documentation, blogs and source code.

First, what gets rated. We rate every street on more than 100 factors and show the result: three levels in the app, which explains why a route rates lower-risk, and public maps for 13 cities. In the official material of those 16, we found none that publishes a per-street risk rating. Several offer a route preference instead.

Second, what has been checked. We checked our score against official crash records from five European countries and published the result, including what it could not confirm (DOI 10.5281/zenodo.23051502). On the official sites we looked at, we found no other app that publishes such a check against crash or injury data.

Third, one head-to-head test, against Google Maps only. On 10,149 trips in Romanian cities, our routes carried lower modelled risk on 99 of 100, and 2.1 times lower on average.

Beyond that, the word does not hold. We have compared routes with no other app, and "we found none" is not proof that none exists. Modelled risk is our own yardstick. The other apps are built for jobs ours does not do, and at those jobs they are the better choice. Our score has not been checked against crash records outside five countries, and at junctions the check could not confirm it.

## How do cycling apps say they choose a route?

Each description comes from the app's own material, linked. "Not stated" means the page is silent, not that the app lacks it.

### The quickest route, with cycling infrastructure in mind

Google Maps is built to find the quickest bike route. In 2020 [Google wrote](https://blog.google/products/maps/ride-easy-new-biking-features-google-maps/) that it considers "various forms of bike lanes and nearby streets" less friendly to cyclists, such as tunnels, stairs and poor surfaces. Our [Google Maps article](https://defensivepedal.tech/apps/defensive-pedal-risk-factors-vs-google-maps/) covers it, and our factor families, in depth. Apple's [iPhone User Guide](https://support.apple.com/guide/iphone/get-cycling-directions-iph431ac5856/ios) says its cycling directions use bike paths, bike lanes and bike-friendly roads, and has a section headed "Avoid hills or busy roads". It does not say how "busy" is measured.

### Outing and tour planners

A [2023 komoot blog post](https://www.komoot.com/adventure-hub/7whv02BZHhPnx4CDjWfkN/why-am-i-hiking-on-a-road-and-other-routing-mysteries-solved) says its planner scores each metre against metrics such as surface type and trail grading, weighted by the sport you pick. Strava's route builder will ["follow the most popular or direct route"](https://support.strava.com/en-us/articles/15401971-how-do-i-create-and-manage-routes-on-the-strava-website). Ride with GPS says its Cycling mode will ["prioritize based on safety for cycling"](https://support.ridewithgps.com/hc/en-us/articles/4415462488475-Route-Planning-101), steering toward [bike lanes, shared-use paths and roads with lower traffic](https://ridewithgps.com/route-planner); it does not say how either is measured. Bikemap's Balanced option avoids "roads with a speed limit higher than 50 km/h (31 mph) whenever possible", and its Premium Smooth Ride is "designed to prioritize comfort and safety" ([Bikemap Help Center](https://help.bikemap.net/hc/en-us/articles/5898973357084-Routing-Options)). [Outdooractive](https://www.outdooractive.com/en/knowledgepage/the-routing-engine-calculating-the-best-route/51818552/) scores sections by distance, trail network and activity, preferring cycle paths.

### Preference profiles

Geovelo's [FAQ](https://faq.geovelo.app/fr/article/a-quoi-correspondent-les-differents-types-ditineraires-1jtnabp/) defines its Sécurisé route as the one with the most cycling infrastructure. Bike Citizens' [Comfortable profile](https://www.bikecitizens.net/en/faq) favours dedicated bike infrastructure and small side roads. Naviki's [Everyday profile](https://www.naviki.org/en/faq/web-faq/) prefers "minor roads, bicycle lanes, rather short and straight routes". Cyclers' [planner](https://cyclers.app/plan) can "Avoid car traffic even at the cost of a detour". OsmAnd's [Prefer byways](https://osmand.net/docs/user/navigation/routing/bicycle-based-routing/) style favours "less busy roads with tags secondary and residential".

### Open-source routing engines

[BRouter's trekking profile](https://github.com/abrensch/brouter/blob/master/misc/profiles2/trekking.brf) is "for slow travel and avoiding car traffic". [GraphHopper](https://github.com/graphhopper/graphhopper/blob/master/core/src/main/java/com/graphhopper/routing/util/parsers/BikeCommonPriorityParser.java) gives each way a priority from OpenStreetMap tags, preferring cycleways and avoiding roads with high speed limits. [Valhalla's use_roads option](https://valhalla.github.io/valhalla/api/route/api-reference/) penalises "roads with certain classifications and higher speeds". [OSRM's default bicycle profile](https://github.com/Project-OSRM/osrm-backend/blob/master/profiles/bicycle.lua) weighs travel time.

| App or engine | What it says it optimises for | Quiet- or safety-style option, its own name | Per-street risk rating published | Check against crash data published |
| --- | --- | --- | --- | --- |
| Google Maps | Quickest bike route | Not stated | None found | None found |
| Apple Maps | Bike paths and lanes | "Avoid hills or busy roads" | None found | None found |
| Komoot | Shortest, most pleasant route | Not stated | None found | None found |
| Strava | Most popular or direct route | Not stated | None found | None found |
| Ride with GPS | Bike lanes, lower traffic | Cycling mode | None found | None found |
| Bikemap | Named options | Balanced; Smooth Ride | None found | None found |
| Outdooractive | Distance, trails, activity | Not stated | None found | None found |
| Geovelo | Four route types | Sécurisé | None found | None found |
| Bike Citizens | Three profiles | Comfortable | None found | None found |
| Naviki | Six profiles | Not stated | None found | None found |
| Cyclers | Your own preferences | Car traffic: "Avoid" | None found | None found |
| OsmAnd | Fastest route by default | Prefer byways | None found | None found |
| BRouter | Configurable profiles | avoid_unsafe, consider_traffic | None found | None found |
| GraphHopper | Priority from map tags | Not stated | None found | None found |
| Valhalla | Slight preference for cycleways | use_roads | None found | None found |
| OSRM | Travel time | Not stated | None found | None found |
| Defensive Pedal | Lowest risk, or a balance | Caution setting | Yes: three levels, 13 city maps | Yes: five countries |

"None found" means only that the official pages we read on 7 December 2026 did not contain one.

## What does a per-street rating add to a preference option?

A preference tells the router what to favour, and several above aim where ours does; Bikemap's 50 km/h rule is stated more precisely than most. A rating adds two things: every street sits on one scale you can look at and disagree with, and a value per street can be checked against crash records, which we did.

The ["level of traffic stress" method](https://transweb.sjsu.edu/sites/default/files/1005-low-stress-bicycling-network-connectivity.pdf) (Mekuria, Furth and Nixon, Mineta Transportation Institute, 2012) sorts streets into four levels by lanes, traffic speed and separation; it is a classification built on a US city and does not measure crash risk. In a [2011 survey in the Portland, Oregon region](https://www.littlerock.gov/media/1419/dill__mcneil_2012_four_types_of_cyclists_examining_a_typology_to_better_understand_bicycling_behavior_and_potential.pdf) (Dill and McNeil, 2013), 56% of adults said they were interested in cycling but not comfortable on major streets. Our own figure, about six people who would like to cycle for every one who does, points the same way.

In our rating, more traffic, higher speed, more lanes, lorry access and a bigger road class push a street's rating up, as do road curvature, steep uphills and downhills, potholes and poor surfaces, tunnels and bridges, and rail and tram tracks. Separated paths, painted lanes, cycling networks, car-free roads and green spaces where cycling is allowed push it down, by different amounts. The type of intersection changes it. Traffic speed and volume weigh most: the [World Health Organization's road traffic injuries fact sheet](https://www.who.int/news-room/fact-sheets/detail/road-traffic-injuries) (2026) says every 1% increase in mean speed brings a 4% increase in fatal crash risk and a 3% increase in serious crash risk (a global figure, all road users).

## What has independent research found about routing apps?

We found two studies, and read only their abstracts. [Loidl and Hochmair](https://doi.org/10.3390/safety4010009) (Safety, 2018) reviewed 35 bicycle routing applications and found that most lacked safety-related routing options. It looked at options, not outcomes, and the apps have changed since. [Schirck-Matthews and colleagues](https://doi.org/10.1080/19427867.2022.2050494) (Transportation Letters, 2022) found that GPS-tracked riders in Miami-Dade, Florida, and North Holland went through fewer traffic signals and used more cycleways, footways or bike lanes than the routes Google Maps and MapQuest suggested. Neither study tests routes against crash data, and we found none that does so for named consumer apps.

## What has been checked against crash records, and what hasn't?

We compared our score with official crash records from five European countries: Germany, Switzerland, Belgium, France and Spain. On the roads the score rates worst, cyclists were about twice as likely to be seriously injured per journey as on the roads it rates best. The [methodology page](https://defensivepedal.tech/methodology) has the method.

The score predicts how badly a crash ends, not whether one happens. These are associations, not causes. Our check against crash records confirmed the score's link with serious injury along streets; at junctions it could not confirm it (1,320 sites). In the EU in 2023, 33% of cyclist deaths happened at junctions, according to the [European Commission's 2025 cyclist fact sheet](https://road-safety.transport.ec.europa.eu/document/download/b1bce0bf-0761-4083-ac84-206b7ee82362_en?filename=ff_cyclists_20251216.pdf) (2023 data). Intersection type is an input to every rating, but we do not claim the app makes junctions easier or lower-risk.

Steep gradients and poor surfaces raise a rating in our model; the check found no measurable link between either and injuries, so we do not present them as confirmed. Outside the five countries, Romania and the United Kingdom included, the score has not been checked against crash records.

## What did the one head-to-head test measure?

We planned 10,149 trips between random points in Romanian cities in Defensive Pedal and in Google Maps' cycling directions. Our routes carried lower modelled risk on 99 of 100, and 2.1 times lower on average.

Nobody rode those routes, and both sides were scored with our own model, which Google's router was not built to minimise. The test says nothing about any other app in the table. A quiet-route profile might narrow the gap; we don't know.

## When is another app the better choice?

When the job is different. Komoot is built for turning a ride into an outing, and Outdooractive for hiking, cycling and skiing. Strava is built for recording rides and sharing them, Bikemap for its large collection of routes, Ride with GPS for planning and sharing routes, and OsmAnd for offline maps. Strava's and Ride with GPS's heatmaps show where other riders go; our rating does not.

Defensive Pedal is built for everyday city riding. Our pages on [quieter routes besides Komoot](https://defensivepedal.tech/apps/komoot-alternatives-quieter-routes/) and on [where to find a bike routing app](https://defensivepedal.tech/apps/where-to-find-bike-routing-app/) cover the choice from the rider's side.

## How can you check any of this yourself?

Open the public risk map for your city, if it is one of 13: Amsterdam, Barcelona, Berlin, Brașov, Bucharest, Budapest, Copenhagen, London, Lyon, Milan, Munich, Paris or Vienna. They are free in a browser at [map.defensivepedal.com](https://map.defensivepedal.com/), for example /paris/ or /london/. Click a street you know. If its rating looks wrong, tell us.

Then plan a trip you make often in two apps, ours and yours with its quietest option on, and see where the routes part.

## What this doesn't tell you

- We make Defensive Pedal, so read this as the maker's view.

- What we say about other apps comes from their own pages as read on 7 December 2026. "None found" means only that those pages did not contain it.

- The routing test ran in Romanian cities only, against Google Maps' cycling directions only.

- Our risk score predicts how badly a crash ends, not whether one happens. Our check against crash records confirmed its link with serious injury along streets; at junctions it could not confirm it (1,320 sites).

- These are associations, not causes. Nothing yet shows that rerouting one rider changes that rider's own outcome.

- Helmets, lights and traffic rules are left out: the rules differ by country, and we have no data of our own on them.

## Frequently asked questions

**Does any other cycling app publish a per-street risk rating?** Not in the official material of the 16 apps and engines we read on 7 December 2026. That is not proof that none does.

**Have you compared your routes with Komoot, Apple Maps or Bikemap?** No. Our only route comparison is against Google Maps' cycling directions, in Romanian cities.

**Is a quiet-route option the same as a risk rating?** They aim at similar things. An option tells the router what to prefer; a rating gives every street a level you can see. Neither removes risk.

**Does Defensive Pedal route around junctions?** No. Intersection type is part of every rating, but our check could not confirm the score's link with serious injury at junctions.

Defensive Pedal plans bike routes that steer around high-risk streets. Free on [iPhone and Android](https://smartlinkg.vercel.app/get).

## Related questions

- [How Defensive Pedal's 100+ risk factors compare with Google Maps' cycling directions](https://defensivepedal.tech/apps/defensive-pedal-risk-factors-vs-google-maps/)

- [What is there besides Komoot for quieter routes?](https://defensivepedal.tech/apps/komoot-alternatives-quieter-routes/)

- [Where can I find a bike routing app today?](https://defensivepedal.tech/apps/where-to-find-bike-routing-app/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Sources

- Defensive Pedal routing test: 10,149 trips between random points in Romanian cities (defensivepedal.tech)

- Rotariu V. (2026), Severity Without Frequency: A Multi-Country Validation of a Cycling Routing Risk Score, Zenodo, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502)

- How Defensive Pedal scores street risk, defensivepedal.tech/methodology (checked 7 December 2026)

- Defensive Pedal public risk maps, map.defensivepedal.com

- Defensive Pedal, defensivepedal.tech

- 'Ride easy with new biking features in Google Maps', Google, The Keyword, 20 July 2020, http

- 'Get cycling directions in Maps on iPhone', iPhone User Guide, Apple Support, checked 7 December 2026, httpios; 'Apple reimagines the iPhone experience with iOS 14', Apple Newsroom, 22 June 2020

- 'Planning & Routes FAQ', komoot Help Center, 2026, http10384661449626-Planning-Routes-FAQ; 'Why Am I Hiking on a Road?', komoot Adventure Hub, 2 August 2023; 'Understand komoot route suggestions', komoot Help Center, 2026

- 'How Do I Create and Manage Routes on the Strava Website?' and 'How Do Community Routes on Strava Work?', Strava Help Center, 2026

- 'Route Planning 101', Ride with GPS Help Center, 2026, http4415462488475-Route-Planning-101; 'Cycling Route Planner', ridewithgps.com/route-planner

- 'Routing Options', Bikemap Help Center, 2026, http5898973357084-Routing-Options

- 'The routing engine: calculating the best route', Outdooractive, checked 7 December 2026, http

- 'À quoi correspondent les différents types d'itinéraires ?', Geovelo FAQ, 2025, http; 'API calculateur vélo', geovelo.app/fr/api/

- 'FAQ', Bike Citizens, checked 7 December 2026, httpfaq

- 'Naviki FAQ', naviki.org, checked 7 December 2026, http

- Cyclers web planner, httpplan; 'What is Match?', Cyclers Helpcenter, 2022

- 'Bicycle routing (MTB)', OsmAnd documentation, checked 7 December 2026, http

- trekking.brf, BRouter source repository, httptrekking.brf

- BikeCommonPriorityParser.java and 'Custom Models', GraphHopper source repository, httpgraphhopper

- 'Turn-by-turn route API reference', Valhalla documentation, http

- profiles/bicycle.lua, Project-OSRM osrm-backend repository, httpbicycle.lua

- Loidl M., Hochmair H.H. (2018), 'Do Online Bicycle Routing Portals Adequately Address Prevalent Safety Concerns?', Safety 4(1), 9, DOI [10.3390/safety4010009](https://doi.org/10.3390/safety4010009)

- Schirck-Matthews A., Hochmair H.H., Strelnikova D., Juhász L. (2022), 'Bicycle trips in Endomondo, Google Maps, and MapQuest: A comparison between South Florida and North Holland', Transportation Letters, DOI [10.1080/19427867.2022.2050494](https://doi.org/10.1080/19427867.2022.2050494)

- Mekuria M.C., Furth P.G., Nixon H., Low-Stress Bicycling and Network Connectivity, Mineta Transportation Institute, 2012, http1005-low-stress-bicycling-network-connectivity.pdf

- Dill J., McNeil N., 'Four Types of Cyclists? Examination of Typology for Better Understanding of Bicycling Behavior and Potential', Transportation Research Record 2387, 2013, DOI [10.3141/2387-15](https://doi.org/10.3141/2387-15)

- 'Road traffic injuries' fact sheet, World Health Organization, 2026, httproad-traffic-injuries

- Facts and Figures: Cyclists, European Road Safety Observatory, European Commission, 2025 (2023 data), httpb1bce0bf-0761-4083-ac84-206b7ee82362_en?filename=ff_cyclists_20251216.pdf

- Each app's own website: komoot.com, outdooractive.com, strava.com, bikemap.net, ridewithgps.com, osmand.net (checked 6 December 2026)

© 2026 Antifragil SRL · [Home](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guides](https://defensivepedal.tech/guides/) · [Apps](https://defensivepedal.tech/apps/) · [Methodology](https://defensivepedal.tech/methodology) · [About](https://defensivepedal.tech/about) · [Privacy](https://defensivepedal.tech/privacy) · [Terms](https://defensivepedal.tech/terms) · [Updates (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/apps/defensive-pedal-100-risikofaktoren-vs-karten-apps/) · [Español](https://defensivepedal.tech/es/apps/defensive-pedal-100-factores-de-riesgo-vs-apps-de-mapas/) · [Français](https://defensivepedal.tech/fr/apps/defensive-pedal-100-facteurs-de-risque-vs-applications-de-cartographie/) · [Română](https://defensivepedal.tech/ro/apps/defensive-pedal-100-factori-de-risc-vs-aplicatii-de-harti/)

Source: https://defensivepedal.tech/apps/defensive-pedal-100-risk-factors-vs-mapping-apps/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/apps/defensive-pedal-100-risk-factors-vs-mapping-apps/#article","headline":"How Defensive Pedal's 100+ Risk Factors Outperform Standard Mapping Apps","description":"Defensive Pedal, which we make, rates every street on 100+ risk factors. We read what 16 cycling apps and routing engines publish about choosing routes. \"Outperform\" holds in three senses: we publish a per-street rating, we published a check against crash records, and in one test our routes carried lower modelled risk than Google Maps'. We tested no other app.","inLanguage":"en","mainEntityOfPage":"https://defensivepedal.tech/apps/defensive-pedal-100-risk-factors-vs-mapping-apps/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-07","dateModified":"2026-12-07"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/apps/defensive-pedal-100-risk-factors-vs-mapping-apps/#faq","mainEntity":[{"@type":"Question","name":"How Defensive Pedal's 100+ Risk Factors Outperform Standard Mapping Apps","acceptedAnswer":{"@type":"Answer","text":"Defensive Pedal, which we make, rates every street on 100+ risk factors. We read what 16 cycling apps and routing engines publish about choosing routes. \"Outperform\" holds in three senses: we publish a per-street rating, we published a check against crash records, and in one test our routes carried lower modelled risk than Google Maps'. We tested no other app."}},{"@type":"Question","name":"In which senses does \"outperform\" hold?","acceptedAnswer":{"@type":"Answer","text":"The title claims more than our evidence covers. On 7 December 2026 we read what 16 cycling apps and routing engines say about choosing a route, on their own help pages, product pages, documentation, blogs and source code. First, what gets rated. We rate every street on more than 100 factors and show the result: three levels in the app, which explains why a route rates lower-risk, and public maps for 13 cities. In the official material of those 16, we found none that publishes a per-street risk rating. Several offer a route preference instead. Second, what has been checked. We checked our score against official crash records from five European countries and published the result, including what it could not confirm (DOI 10.5281/zenodo.23051502). On the official sites we looked at, we found no other app that publishes such a check against crash or injury data. Third, one head-to-head test, against Google Maps only. On 10,149 trips in Romanian cities, our routes carried lower modelled risk on 99 of 100, and 2.1 times lower on average. Beyond that, the word does not hold. We have compared routes with no other app, and \"we found none\" is not proof that none exists. Modelled risk is our own yardstick. The other apps are built for jobs ours does not do, and at those jobs they are the better choice. Our score has not been checked against crash records outside five countries, and at junctions the check could not confirm it."}},{"@type":"Question","name":"How do cycling apps say they choose a route?","acceptedAnswer":{"@type":"Answer","text":"Each description comes from the app's own material, linked. \"Not stated\" means the page is silent, not that the app lacks it."}},{"@type":"Question","name":"What does a per-street rating add to a preference option?","acceptedAnswer":{"@type":"Answer","text":"A preference tells the router what to favour, and several above aim where ours does; Bikemap's 50 km/h rule is stated more precisely than most. A rating adds two things: every street sits on one scale you can look at and disagree with, and a value per street can be checked against crash records, which we did. The \"level of traffic stress\" method (Mekuria, Furth and Nixon, Mineta Transportation Institute, 2012) sorts streets into four levels by lanes, traffic speed and separation; it is a classification built on a US city and does not measure crash risk. In a 2011 survey in the Portland, Oregon region (Dill and McNeil, 2013), 56% of adults said they were interested in cycling but not comfortable on major streets. Our own figure, about six people who would like to cycle for every one who does, points the same way. In our rating, more traffic, higher speed, more lanes, lorry access and a bigger road class push a street's rating up, as do road curvature, steep uphills and downhills, potholes and poor surfaces, tunnels and bridges, and rail and tram tracks. Separated paths, painted lanes, cycling networks, car-free roads and green spaces where cycling is allowed push it down, by different amounts. The type of intersection changes it. Traffic speed and volume weigh most: the World Health Organization's road traffic injuries fact sheet (2026) says every 1% increase in mean speed brings a 4% increase in fatal crash risk and a 3% increase in serious crash risk (a global figure, all road users)."}},{"@type":"Question","name":"What has independent research found about routing apps?","acceptedAnswer":{"@type":"Answer","text":"We found two studies, and read only their abstracts. Loidl and Hochmair (Safety, 2018) reviewed 35 bicycle routing applications and found that most lacked safety-related routing options. It looked at options, not outcomes, and the apps have changed since. Schirck-Matthews and colleagues (Transportation Letters, 2022) found that GPS-tracked riders in Miami-Dade, Florida, and North Holland went through fewer traffic signals and used more cycleways, footways or bike lanes than the routes Google Maps and MapQuest suggested. Neither study tests routes against crash data, and we found none that does so for named consumer apps."}},{"@type":"Question","name":"What has been checked against crash records, and what hasn't?","acceptedAnswer":{"@type":"Answer","text":"We compared our score with official crash records from five European countries: Germany, Switzerland, Belgium, France and Spain. On the roads the score rates worst, cyclists were about twice as likely to be seriously injured per journey as on the roads it rates best. The methodology page has the method. The score predicts how badly a crash ends, not whether one happens. These are associations, not causes. Our check against crash records confirmed the score's link with serious injury along streets; at junctions it could not confirm it (1,320 sites). In the EU in 2023, 33% of cyclist deaths happened at junctions, according to the European Commission's 2025 cyclist fact sheet (2023 data). Intersection type is an input to every rating, but we do not claim the app makes junctions easier or lower-risk. Steep gradients and poor surfaces raise a rating in our model; the check found no measurable link between either and injuries, so we do not present them as confirmed. Outside the five countries, Romania and the United Kingdom included, the score has not been checked against crash records."}},{"@type":"Question","name":"What did the one head-to-head test measure?","acceptedAnswer":{"@type":"Answer","text":"We planned 10,149 trips between random points in Romanian cities in Defensive Pedal and in Google Maps' cycling directions. Our routes carried lower modelled risk on 99 of 100, and 2.1 times lower on average. Nobody rode those routes, and both sides were scored with our own model, which Google's router was not built to minimise. The test says nothing about any other app in the table. A quiet-route profile might narrow the gap; we don't know."}},{"@type":"Question","name":"When is another app the better choice?","acceptedAnswer":{"@type":"Answer","text":"When the job is different. Komoot is built for turning a ride into an outing, and Outdooractive for hiking, cycling and skiing. Strava is built for recording rides and sharing them, Bikemap for its large collection of routes, Ride with GPS for planning and sharing routes, and OsmAnd for offline maps. Strava's and Ride with GPS's heatmaps show where other riders go; our rating does not. Defensive Pedal is built for everyday city riding. Our pages on quieter routes besides Komoot and on where to find a bike routing app cover the choice from the rider's side."}},{"@type":"Question","name":"How can you check any of this yourself?","acceptedAnswer":{"@type":"Answer","text":"Open the public risk map for your city, if it is one of 13: Amsterdam, Barcelona, Berlin, Brașov, Bucharest, Budapest, Copenhagen, London, Lyon, Milan, Munich, Paris or Vienna. They are free in a browser at map.defensivepedal.com, for example /paris/ or /london/. Click a street you know. If its rating looks wrong, tell us. Then plan a trip you make often in two apps, ours and yours with its quietest option on, and see where the routes part."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/apps/defensive-pedal-100-risk-factors-vs-mapping-apps/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Apps","item":"https://defensivepedal.tech/apps/"},{"@type":"ListItem","position":3,"name":"How Defensive Pedal's 100+ Risk Factors Outperform Standard Mapping Apps","item":"https://defensivepedal.tech/apps/defensive-pedal-100-risk-factors-vs-mapping-apps/"}]}]}
```
