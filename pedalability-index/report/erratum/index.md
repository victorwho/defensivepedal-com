---
description: "Erratum and version 2.1 of the Pedalability Index: Cycling Risk: low-stress access measured one way, what changed and why cities moved."
---

Pedalability Index: Cycling Risk

Defensive Pedal Research

Erratum · version 2.1.0 · 7 December 2026

# Edition 2.1: calm-street access measured one way

Replaces version 2.0.5 as the current edition. Version 2.0.5 stays archived on Zenodo for comparison.
Cite the concept DOI [10.5281/zenodo.22771452](https://doi.org/10.5281/zenodo.22771452).

## What was wrong

The accessibility dimension asks how much of daily life residents can reach on low-stress streets. To attach each
1 km population square to the street network, version 2.0.5 linked the square to every street node within 600 m
and searched the network without direction. A route could therefore pass through a square's link: enter at one street
node and leave from another up to 1.2 km away, crossing a busy road it never rides on. This overstated low-stress
access, most in cities whose calm streets are cut by arterial roads.

## What changed

Each square now joins the network in one direction only, from the square to the street, and reach is found by a
directed search, as in the Bicycle Network Analysis of PeopleForBikes. Same data, thresholds and weights.
Because accessibility values fell, the scale was re-set on the new values (scale v2). Scores on scale v1 (version 2.0.5
and earlier) are not comparable with scores on v2.

This version also applies regional urban speed defaults that version 2.0.5 missed: Brussels-Capital 30 km/h,
Wallonia rural roads 90 km/h and Wales 20 mph. Of the 300 cities, this changed only Swansea and Cardiff.

## What it means for readers

- Accessibility falls in most cities (median −52%). Continuous networks such as Amsterdam, Haarlem and Antwerp keep over 90% of their value; cities cut by arterials such as Bucharest, Rome, Cork and Belfast keep under a fifth.

- The ranking is very similar: Spearman’s &rho; = 0.993 with version 2.0.5. The median city moves 5 places, 77 cities move 10 or more, and 16 change tier. 219 of the 300 cities are confidently placed in a tier (246 in 2.0.5). Stockholm is still first. Copenhagen moves from 10th to 14th, Granada from 124th to 157th, Valletta from 143rd to 90th (its single population square never had a shortcut, so its own value did not change) and Swansea from 193rd to 155th.

- In the median city, 73% of residents cannot reach most everyday destinations without high-stress streets (64% in 2.0.5).

- The injury check still holds: each 10 index points goes with a serious-injury rate ratio per passage of 0.81 [95% CI 0.74, 0.89] (0.78 [0.70, 0.87] in 2.0.5); 0.80 [0.72, 0.89] on public-authority counters only (0.76). With country fixed effects the association is still absent: 0.97 [0.85, 1.11] (0.95). The correlation with cycling’s share of commuting is 0.55 (0.54) over 223 matched cities.

## Why did my city move?

[eu300_why_moved_v2.1.csv](https://github.com/victorwho/pedalability-index/blob/main/data/eu300_why_moved_v2.1.csv)
gives every city’s change from 2.0.5, split into the effect of its own new accessibility value and the effect of the new
scale, with a plain-language reason. Seven of the 16 tier changes happen only because the tier lines moved.

## What is not updated

The preprint PDF in this archive is unchanged and reports version 2.0 values. Where it differs, this erratum and the
data files take precedence. The ranking page, the map and the data supplement are on version 2.1.

Source: https://defensivepedal.tech/pedalability-index/report/erratum/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"WebSite","@id":"https://defensivepedal.tech/#website","url":"https://defensivepedal.tech/","name":"Defensive Pedal","inLanguage":"en","publisher":{"@id":"https://defensivepedal.tech/#organization"}},{"@type":"WebPage","@id":"https://defensivepedal.tech/pedalability-index/report/erratum/#webpage","url":"https://defensivepedal.tech/pedalability-index/report/erratum/","name":"Pedalability Index erratum 2.1","inLanguage":"en","isPartOf":{"@id":"https://defensivepedal.tech/#website"},"dateModified":"2026-12-08"}]}
```
