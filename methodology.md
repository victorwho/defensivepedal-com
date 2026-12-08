---
title: "How Defensive Pedal scores street risk — Defensive Pedal"
description: "The Defensive Pedal risk score rates every street segment for cyclists from 100+ traffic, infrastructure and road factors, and was validated against crash records at 2,034 sites in five countries. Here is how it works and what it can and cannot tell you."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# How Defensive Pedal scores street risk

By [Victor Rotariu](https://defensivepedal.tech/methodology#author), founder · Published 12 October 2026 · Describes the risk model used in the Defensive Pedal app

The Defensive Pedal risk score is a rating of how risky each street segment is for a cyclist. It is built from more than 100 road and traffic factors and shown in the app as Safer, Typical or High risk. This page explains what goes into the score, where the data comes from, how we checked it against crash records in five countries, and what it can and cannot tell you about a single ride.

## What is the risk score?

Every segment of the street network in the 31 countries the app covers gets a score. The score is calculated across the whole network from the same factors everywhere, so two streets in different cities can be compared. The routing engine then favours lower-scoring segments when it plans a ride, and the app explains which factors made a street safer or riskier so you can judge the suggestion yourself. On a test of 10,149 trips between random points in Romanian cities, the routes it produced carried lower modelled risk than Google Maps cycling directions on 99 of every 100 trips, and were on average 5% longer than the shortest route.

## Which factors go into the score?

The factors fall into seven families. The table lists the main inputs in each.

| Factor family | What we measure |
| --- | --- |
| **Motor traffic** | Traffic volume from our own model, calibrated on congestion data; speed limits; roadway stress, which is speed multiplied by the number of lanes; access for vehicles over 7.5 tonnes; number of lanes; one-way status |
| **Road type** | Classification from major arterial roads down to residential streets |
| **Cycling infrastructure** | Separated cycle paths, cycle lanes, cycling networks, rules that require using an adjacent cycle path, roads closed to motor vehicles, and green spaces where cycling is allowed |
| **Geometry and surface** | Width, surface type and quality, gradient, and defects such as potholes |
| **Legal access rules** | Country-specific rules on where bicycles may ride |
| **Intersections** | Signalised or unsignalised, roundabout or not, number of intersecting streets, the angles between them, and the number of lanes |
| **Special features** | Tunnels, bridges, railway and tram tracks, and the type of parking along the street |

## Where does the data come from?

- **OpenStreetMap** supplies the street network and most of its attributes, under the Open Database Licence.

- **Our traffic model** estimates motor traffic volume on every segment and is calibrated against congestion data.

- **Our road-marking model** estimates painted markings, such as cycle lanes, that are not recorded digitally.

- **Elevation data** comes from LiDAR where it is available and from the GEDTM30 bare-earth model elsewhere.

- **Crash data** is not part of the model. Official crash records were used only to test how well the score predicts serious injury.

- **Riders** refine the score through reported hazards, how risky they say a street feels, and whether they follow or leave the suggested route.

## How is the score validated?

We tested the score against independent crash and bicycle-traffic data that was never used to build the model. The test panel pairs each counting site with the crashes recorded around it, so injuries are weighed against how many people actually ride there.

| Validation panel | Figure |
| --- | --- |
| Countries | 5: Germany, France, Belgium, Spain and Switzerland |
| Regions | 13 |
| Bicycle counting sites | 2,034 |
| Bicycle passages counted | About 4 billion |
| Crashes in the panel | More than 10,000 |
| Serious or fatal injuries | 1,169 |

Three results matter most:

- The rate of serious or fatal injuries per passage rises with each risk level, a trend significant at p < 10 −5 .

- A cyclist is 2.19 times as likely to be seriously injured or killed per passage on the streets with the highest scores as on the safest ones.

- The score predicts how severe crashes are, and only weakly how many crashes happen. Its relationship to raw crash frequency was weak and inconsistent, while its relationship to severity held at every cut-point tested, survived controlling for road class, and was strongest between junctions rather than at them.

The analysis is published with open access as [Rotariu, V. (2026). Severity Without Frequency: A Multi-Country Validation of a Cycling Routing Risk Score. Zenodo](https://doi.org/10.5281/zenodo.23051502), under a CC BY 4.0 licence, and a manuscript for peer review is in preparation. To our knowledge this is the only cycling risk score that has been validated against independent crash data in this way.

## What can the score not tell you?

- It compares streets with each other. It says nothing certain about any single trip, and a Safer street can still be dangerous on a given day.

- Serious or fatal injuries are rare on every street in the panel; the score tells you where they are rarer still.

- Hazards reported by riders are shown before we verify them, and map, traffic and surface data can be out of date.

- The score rates roads, not people. It makes no judgement about you and is the same for everyone with the same settings.

## Questions about the methodology

### Does a Safer rating mean a street is safe?

It means the street scores lower on risk than most streets around it. In the validation panel, Safer streets had roughly half the rate of serious or fatal injuries per passage of High risk streets, which is a difference in degree rather than a guarantee.

### Was crash data used to build the model?

No. The model was built from road, traffic and infrastructure factors. Crash records were held back and used only to test it, so the validation is independent of the training.

### Can I see why a route was chosen?

Yes. The app explains which factors made the chosen streets safer than the alternatives, so you can decide whether to follow it.

### Is the validation data public?

The full analysis, including the method and the figures above, is published on Zenodo under an open licence at [doi.org/10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502).

## About the author

Victor Rotariu founded Defensive Pedal, built its routing engine and both apps, and wrote the validation study. He is a lifelong cyclist and previously shipped Romania’s largest chatbot. More on the team and the company: [About Defensive Pedal](https://defensivepedal.tech/about). Contact: [contact@defensivepedal.com](mailto:contact@defensivepedal.com).

See also: [Home](https://defensivepedal.tech/) · [Methodology](https://defensivepedal.tech/methodology) · [Privacy Policy](https://defensivepedal.tech/privacy) · [Terms of Use](https://defensivepedal.tech/terms) · [Updates feed](https://defensivepedal.tech/feed.xml) · In Romanian: [Acasă](https://defensivepedal.tech/ro/) · [Metodologie](https://defensivepedal.tech/ro/methodology) · [Confidențialitate](https://defensivepedal.tech/ro/privacy) · [Termeni](https://defensivepedal.tech/ro/terms)

Source: https://defensivepedal.tech/methodology

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"WebSite","@id":"https://defensivepedal.tech/#website","url":"https://defensivepedal.tech/","name":"Defensive Pedal","inLanguage":"en","publisher":{"@id":"https://defensivepedal.tech/#organization"}},{"@type":"WebPage","@id":"https://defensivepedal.tech/methodology#webpage","url":"https://defensivepedal.tech/methodology","name":"How Defensive Pedal scores street risk — Defensive Pedal","description":"The Defensive Pedal risk score rates every street segment for cyclists from 100+ traffic, infrastructure and road factors, and was validated against crash records at 2,034 sites in five countries. Here is how it works and what it can and cannot tell you.","inLanguage":"en","isPartOf":{"@id":"https://defensivepedal.tech/#website"},"datePublished":"2026-10-12","dateModified":"2026-12-08","author":{"@id":"https://defensivepedal.tech/#founder"}},{"@type":"Article","@id":"https://defensivepedal.tech/methodology#article","headline":"How Defensive Pedal scores street risk","description":"The Defensive Pedal risk score rates every street segment for cyclists from 100+ traffic, infrastructure and road factors, and was validated against crash records at 2,034 sites in five countries. Here is how it works and what it can and cannot tell you.","inLanguage":"en","mainEntityOfPage":{"@id":"https://defensivepedal.tech/methodology#webpage"},"author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","jobTitle":"Founder","worksFor":{"@id":"https://defensivepedal.tech/#organization"}},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-10-12","dateModified":"2026-12-08","citation":{"@type":"ScholarlyArticle","name":"Severity Without Frequency: A Multi-Country Validation of a Cycling Routing Risk Score","author":{"@type":"Person","name":"Victor Rotariu"},"datePublished":"2026-09-30","url":"https://doi.org/10.5281/zenodo.23051502","identifier":"https://doi.org/10.5281/zenodo.23051502","license":"https://creativecommons.org/licenses/by/4.0/"}}]}
```
