---
title: "How can a city check whether a cycling risk score is any good?"
description: "Test it against serious injuries per journey, not crash counts per street: that needs official crash records and bicycle counts on the same streets. We did this for the score in Defensive Pedal, which we make, with about 4 billion cyclist journeys past 2,034 counting sites in five countries, and published what failed as well."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# How can a city check whether a cycling risk score is any good?

Test it against serious injuries per journey, not crash counts per street: that needs official crash records and bicycle counts on the same streets. We did this for the score in Defensive Pedal, which we make, with about 4 billion cyclist journeys past 2,034 counting sites in five countries, and published what failed as well.

Updated 23 December 2026 · Victor Rotariu · [How the score works](https://defensivepedal.tech/methodology)

## Why not compare the score with a crash map?

A count per street mixes risk with how many people ride there. The numbers are also small: in the records we used, 1,169 serious or fatal crashes were recorded around 2,034 counting sites, fewer than one per site on average.

So divide by exposure. With bicycle counts on the same streets, you can compare serious injuries per journey on streets a score rates high with those it rates low. Our guide on [why counting crashes doesn't measure cycling safety](https://defensivepedal.tech/guides/why-counting-crashes-doesnt-measure-cycling-safety/) explains the problem with raw counts.

## Which outcome should the check use?

Test how often crashes happen and how badly they end as two questions, because a score can pass one and fail the other.

We tested both for our own score. It predicts how badly a crash ends, not whether one happens. In official crash records from Germany, Switzerland, Belgium, France and Spain, cyclists on the roads it rates worst were about twice as likely to be seriously injured per journey as on the roads it rates best ([Severity Without Frequency](https://doi.org/10.5281/zenodo.23051502)).

## Should streets and junctions be checked separately?

Yes. In the EU in 2023, 33% of cyclist deaths happened at junctions, against 17% of other road deaths, according to the [European Commission's 2025 cyclist fact sheet](https://road-safety.transport.ec.europa.eu/document/download/b1bce0bf-0761-4083-ac84-206b7ee82362_en?filename=ff_cyclists_20251216.pdf). A score tested on one kind of location tells you little about the other.

Our check against crash records confirmed the score's link with serious injury along streets; at junctions it could not confirm it (1,320 sites). Junction type is still an input to every rating, so the limit is in the check.

## Is the score more than a measure of road size?

Check it after accounting for road type, because big roads carry fast traffic and any score that ranks them high will look good. Our study shows why. In German and Belgian records, roads where cyclists must use the side path saw more serious injuries (rate ratios 1.84 and 2.07), and the difference disappeared once road type was taken into account. German streets with cycle infrastructure of any kind saw about a third fewer serious or fatal injuries per cyclist passage (0.64), and that held after the same control.

Then go factor by factor. In our model, steep gradients and poor surfaces raise a rating, but the check found no measurable link between either and injuries, so we do not present them as confirmed.

## What should a city ask before relying on a score?

- Which outcome was tested: how often crashes happen, how badly they end, or both?

- Were results per journey, using bicycle counts?

- Were streets and junctions tested separately?

- Did the result hold after accounting for road type?

- In which countries, and from which records?

- Are the results that failed published alongside those that held?

Ours: five countries, 13 regions, published with a DOI (10.5281/zenodo.23051502) and summarised on our [methodology page](https://defensivepedal.tech/methodology). Crash records are not part of our model, so they work as an independent test.

## What this doesn't tell you

- We make Defensive Pedal and sell this work to cities, so read the parts about our score as the maker's view.

- Our risk score predicts how badly a crash ends, not whether one happens. Our check against crash records confirmed its link with serious injury along streets; at junctions it could not confirm it (1,320 sites).

- These are associations, not causes. Nothing yet shows that rerouting one rider, or rebuilding one street, changes the outcome.

- Outside the five countries, the UK and Romania included, the score has not been checked against crash records.

- Our separate routing test ran in Romanian cities, against Google Maps only.

- Helmets, lights, traffic law and right of way are left out: the rules differ by country and we have no data of our own on them.

## Frequently asked questions

**What does a city need to run this kind of check?** Two things on the same streets: official crash records that note how serious each injury was, and bicycle counts.

**Does a validated score show that building a lane will help?** No. A check like ours shows associations, not causes.

Defensive Pedal plans bike routes that steer around high-risk streets. Free on [iPhone and Android](https://smartlinkg.vercel.app/get).

## Related questions

- [Why can't you measure cycling safety just by counting crashes?](https://defensivepedal.tech/guides/why-counting-crashes-doesnt-measure-cycling-safety/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Sources

- Rotariu V. (2026). Severity Without Frequency: A Multi-Country Validation of a Cycling Routing Risk Score. Zenodo. DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502); validation panel table at defensivepedal.tech/methodology

- Rotariu V. (2026). Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (§3.8 on junctions)

- Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (§3.9, per-factor audit)

- Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502); How Defensive Pedal scores street risk: defensivepedal.tech/methodology

- European Commission, European Road Safety Observatory, 'Facts and Figures: Cyclists', 2025 edition (2023 data). road-safety.transport.ec.europa.eu

- How Defensive Pedal scores street risk: defensivepedal.tech/methodology

© 2026 Antifragil SRL · [Home](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guides](https://defensivepedal.tech/guides/) · [Apps](https://defensivepedal.tech/apps/) · [Methodology](https://defensivepedal.tech/methodology) · [About](https://defensivepedal.tech/about) · [Privacy](https://defensivepedal.tech/privacy) · [Terms](https://defensivepedal.tech/terms) · [Updates (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/guides/risikoscore-radverkehr-pruefen/) · [Español](https://defensivepedal.tech/es/guides/comprobar-una-puntuacion-de-riesgo-ciclista/) · [Français](https://defensivepedal.tech/fr/guides/verifier-un-score-de-risque-velo/) · [Română](https://defensivepedal.tech/ro/guides/cum-verifici-un-scor-de-risc-pentru-biciclisti/)

Source: https://defensivepedal.tech/guides/how-to-check-a-cycling-risk-score/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/guides/how-to-check-a-cycling-risk-score/#article","headline":"How can a city check whether a cycling risk score is any good?","description":"Test it against serious injuries per journey, not crash counts per street: that needs official crash records and bicycle counts on the same streets. We did this for the score in Defensive Pedal, which we make, with about 4 billion cyclist journeys past 2,034 counting sites in five countries, and published what failed as well.","inLanguage":"en","mainEntityOfPage":"https://defensivepedal.tech/guides/how-to-check-a-cycling-risk-score/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-23","dateModified":"2026-12-23"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/guides/how-to-check-a-cycling-risk-score/#faq","mainEntity":[{"@type":"Question","name":"How can a city check whether a cycling risk score is any good?","acceptedAnswer":{"@type":"Answer","text":"Test it against serious injuries per journey, not crash counts per street: that needs official crash records and bicycle counts on the same streets. We did this for the score in Defensive Pedal, which we make, with about 4 billion cyclist journeys past 2,034 counting sites in five countries, and published what failed as well."}},{"@type":"Question","name":"Why not compare the score with a crash map?","acceptedAnswer":{"@type":"Answer","text":"A count per street mixes risk with how many people ride there. The numbers are also small: in the records we used, 1,169 serious or fatal crashes were recorded around 2,034 counting sites, fewer than one per site on average. So divide by exposure. With bicycle counts on the same streets, you can compare serious injuries per journey on streets a score rates high with those it rates low. Our guide on why counting crashes doesn't measure cycling safety explains the problem with raw counts."}},{"@type":"Question","name":"Which outcome should the check use?","acceptedAnswer":{"@type":"Answer","text":"Test how often crashes happen and how badly they end as two questions, because a score can pass one and fail the other. We tested both for our own score. It predicts how badly a crash ends, not whether one happens. In official crash records from Germany, Switzerland, Belgium, France and Spain, cyclists on the roads it rates worst were about twice as likely to be seriously injured per journey as on the roads it rates best (Severity Without Frequency)."}},{"@type":"Question","name":"Should streets and junctions be checked separately?","acceptedAnswer":{"@type":"Answer","text":"Yes. In the EU in 2023, 33% of cyclist deaths happened at junctions, against 17% of other road deaths, according to the European Commission's 2025 cyclist fact sheet. A score tested on one kind of location tells you little about the other. Our check against crash records confirmed the score's link with serious injury along streets; at junctions it could not confirm it (1,320 sites). Junction type is still an input to every rating, so the limit is in the check."}},{"@type":"Question","name":"Is the score more than a measure of road size?","acceptedAnswer":{"@type":"Answer","text":"Check it after accounting for road type, because big roads carry fast traffic and any score that ranks them high will look good. Our study shows why. In German and Belgian records, roads where cyclists must use the side path saw more serious injuries (rate ratios 1.84 and 2.07), and the difference disappeared once road type was taken into account. German streets with cycle infrastructure of any kind saw about a third fewer serious or fatal injuries per cyclist passage (0.64), and that held after the same control. Then go factor by factor. In our model, steep gradients and poor surfaces raise a rating, but the check found no measurable link between either and injuries, so we do not present them as confirmed."}},{"@type":"Question","name":"What should a city ask before relying on a score?","acceptedAnswer":{"@type":"Answer","text":"Which outcome was tested: how often crashes happen, how badly they end, or both? Were results per journey, using bicycle counts? Were streets and junctions tested separately? Did the result hold after accounting for road type? In which countries, and from which records? Are the results that failed published alongside those that held? Ours: five countries, 13 regions, published with a DOI (10.5281/zenodo.23051502) and summarised on our methodology page. Crash records are not part of our model, so they work as an independent test."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/guides/how-to-check-a-cycling-risk-score/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Guides","item":"https://defensivepedal.tech/guides/"},{"@type":"ListItem","position":3,"name":"How can a city check whether a cycling risk score is any good?","item":"https://defensivepedal.tech/guides/how-to-check-a-cycling-risk-score/"}]}]}
```
