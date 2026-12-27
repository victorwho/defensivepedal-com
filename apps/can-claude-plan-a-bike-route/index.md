---
title: "Can Claude plan a bike route with Defensive Pedal?"
description: "Yes, through a free connector. Defensive Pedal, a cycling app which we make, has a connector for Claude at https://defensivepedal.tech/mcp. Once you add it, Claude can plan a lower-risk route and a fast route between two places in 31 European countries, and look up 300 cities on our Pedalability Index. No account is needed."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Can Claude plan a bike route with Defensive Pedal?

Yes, through a free connector. Defensive Pedal, a cycling app which we make, has a connector for Claude at https://defensivepedal.tech/mcp. Once you add it, Claude can plan a lower-risk route and a fast route between two places in 31 European countries, and look up 300 cities on our Pedalability Index. No account is needed.

Updated 27 December 2026 · Victor Rotariu · [How the score works](https://defensivepedal.tech/methodology)

## How do I add it?

It is not listed in Claude's connector directory, so Claude will not suggest it. You add it once:

- In Claude, open the connectors page (claude.ai/customize/connectors).

- Choose **+ Add**, then **Add custom connector**.

- Paste https://defensivepedal.tech/mcp and confirm.

There is nothing to sign in to. Your Claude plan decides whether you can add it: [Anthropic's help centre](https://support.claude.com/en/articles/11175166-getting-started-with-custom-connectors-using-remote-mcp) says every plan has custom connectors, Free included, with one on a Free account. On Team and Enterprise plans, an owner adds it first.

## What can I ask it?

Three prompts you can paste:

- "Use Defensive Pedal to plan a lower-risk bike route from Dublin Heuston station to Trinity College Dublin."

- "With Defensive Pedal, plan a bike route from King's Cross station to Waterloo station in London, avoiding unpaved roads."

- "Using Defensive Pedal, how does Manchester score on the Pedalability Index, and how does it compare with Leeds?"

Places can be names, addresses, postcodes or landmarks, in the local spelling or script. You can also ask it to avoid hills.

## What comes back?

For a route: the lower-risk route and a fast cycling route for comparison, each with distance, time and metres on roads rated high risk, then a short statement of the difference. Claude shows a map in the chat and a link that opens the route on routes.defensivepedal.com and in the app.

For a city: its published figures from the [Pedalability Index 2026](https://defensivepedal.tech/pedalability-index/), which compares 300 European cities (a higher score means lower assessed risk), or a comparison of two cities.

## What can't the connector do?

- Plan trips longer than 100 km in a straight line, or outside the 31 countries the app covers.

- Give street names. You see the route on the map.

- Give realistic times: both are the distance at 15 km/h, ignoring hills and stops.

- Route over ferries or through tunnels closed to bikes.

- Catch every misspelling: a wrong spelling can match the wrong place, so check the start and end the answer names.

- Always answer: all users share one daily limit on route plans, so it can be briefly unavailable.

On some short trips the lower-risk route is no better than the fast one, and the answer says so. Claude writes the final wording itself, so it may phrase things differently from the app.

## What happens to the places I type?

Claude sends the place names to the connector. The planned route is stored for 30 days so that its link keeps working, and the shared page hides the first and last stretch of the line. On a very short trip there is no link, because the ends could not be hidden.

## When is the app the better tool?

When you are riding. The connector plans a route but does not guide you along it. The app gives turn-by-turn navigation and hazard alerts during the ride, and can change the route as you go. You also choose there how far you will detour for a calmer street.

## What this doesn't tell you

- We make Defensive Pedal and the connector, so read this page as the maker's view.

- We tested the connector with a scripted client (30 route plans, 39 city lookups), fixed what we found, and use it in Claude. We have not tested it in any other assistant.

- Our routing test, 10,149 trips between random points in Romanian cities, compared modelled risk with Google Maps only.

- Our risk score predicts how badly a crash ends, not whether one happens. Our check against crash records confirmed the score's link with serious injury along streets; at junctions it could not confirm it (1,320 sites).

- That check used official records from Germany, Switzerland, Belgium, France and Spain. Elsewhere, Ireland and the United Kingdom included, the score has not been checked against crash records.

- These are associations, not causes. Nothing yet shows that rerouting one rider changes that rider's own outcome.

- Helmets, lights and traffic law are left out: the rules differ by country and we have no data of our own on them.

## Frequently asked questions

**Does it work in ChatGPT or Gemini?** We have no connector for them and have tested ours only in Claude. Our page on [whether an AI assistant can plan a bike route](https://defensivepedal.tech/apps/can-an-ai-assistant-plan-a-bike-route/) covers assistants in general.

**Is the connector free?** Yes. What Claude itself costs depends on your plan.

Defensive Pedal plans bike routes that steer around high-risk streets. Free on [iPhone and Android](https://smartlinkg.vercel.app/get).

## Related questions

- [Can ChatGPT or another AI assistant plan a safe bike route for me?](https://defensivepedal.tech/apps/can-an-ai-assistant-plan-a-bike-route/)

- [Pedalability Index 2026: 300 European cities ranked by cycling risk](https://defensivepedal.tech/pedalability-index/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Sources

- Defensive Pedal connector for Claude (defensivepedal.tech/mcp), checked 25 and 26 December 2026

- Anthropic, 'Getting started with custom connectors using remote MCP', Claude Help Center, support.claude.com/en/articles/11175166, read 26 December 2026

- Defensive Pedal app description (defensivepedal.tech), checked 7 December 2026

- Defensive Pedal routing test: 10,149 trips between random points in Romanian cities (defensivepedal.tech)

- Rotariu V. (2026). Severity Without Frequency: A Multi-Country Validation of a Cycling Routing Risk Score. Zenodo. DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502)

© 2026 Antifragil SRL · [Home](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guides](https://defensivepedal.tech/guides/) · [Apps](https://defensivepedal.tech/apps/) · [Methodology](https://defensivepedal.tech/methodology) · [About](https://defensivepedal.tech/about) · [Privacy](https://defensivepedal.tech/privacy) · [Terms](https://defensivepedal.tech/terms) · [Updates (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/apps/claude-fahrradroute/) · [Español](https://defensivepedal.tech/es/apps/claude-ruta-bici/) · [Français](https://defensivepedal.tech/fr/apps/claude-itineraire-velo/) · [Română](https://defensivepedal.tech/ro/apps/claude-traseu-bicicleta/)

Source: https://defensivepedal.tech/apps/can-claude-plan-a-bike-route/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/apps/can-claude-plan-a-bike-route/#article","headline":"Can Claude plan a bike route with Defensive Pedal?","description":"Yes, through a free connector. Defensive Pedal, a cycling app which we make, has a connector for Claude at https://defensivepedal.tech/mcp. Once you add it, Claude can plan a lower-risk route and a fast route between two places in 31 European countries, and look up 300 cities on our Pedalability Index. No account is needed.","inLanguage":"en","mainEntityOfPage":"https://defensivepedal.tech/apps/can-claude-plan-a-bike-route/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-27","dateModified":"2026-12-27"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/apps/can-claude-plan-a-bike-route/#faq","mainEntity":[{"@type":"Question","name":"Can Claude plan a bike route with Defensive Pedal?","acceptedAnswer":{"@type":"Answer","text":"Yes, through a free connector. Defensive Pedal, a cycling app which we make, has a connector for Claude at https://defensivepedal.tech/mcp. Once you add it, Claude can plan a lower-risk route and a fast route between two places in 31 European countries, and look up 300 cities on our Pedalability Index. No account is needed."}},{"@type":"Question","name":"How do I add it?","acceptedAnswer":{"@type":"Answer","text":"It is not listed in Claude's connector directory, so Claude will not suggest it. You add it once: In Claude, open the connectors page (claude.ai/customize/connectors). Choose + Add, then Add custom connector. Paste https://defensivepedal.tech/mcp and confirm. There is nothing to sign in to. Your Claude plan decides whether you can add it: Anthropic's help centre says every plan has custom connectors, Free included, with one on a Free account. On Team and Enterprise plans, an owner adds it first."}},{"@type":"Question","name":"What can I ask it?","acceptedAnswer":{"@type":"Answer","text":"Three prompts you can paste: \"Use Defensive Pedal to plan a lower-risk bike route from Dublin Heuston station to Trinity College Dublin.\" \"With Defensive Pedal, plan a bike route from King's Cross station to Waterloo station in London, avoiding unpaved roads.\" \"Using Defensive Pedal, how does Manchester score on the Pedalability Index, and how does it compare with Leeds?\" Places can be names, addresses, postcodes or landmarks, in the local spelling or script. You can also ask it to avoid hills."}},{"@type":"Question","name":"What comes back?","acceptedAnswer":{"@type":"Answer","text":"For a route: the lower-risk route and a fast cycling route for comparison, each with distance, time and metres on roads rated high risk, then a short statement of the difference. Claude shows a map in the chat and a link that opens the route on routes.defensivepedal.com and in the app. For a city: its published figures from the Pedalability Index 2026, which compares 300 European cities (a higher score means lower assessed risk), or a comparison of two cities."}},{"@type":"Question","name":"What can't the connector do?","acceptedAnswer":{"@type":"Answer","text":"Plan trips longer than 100 km in a straight line, or outside the 31 countries the app covers. Give street names. You see the route on the map. Give realistic times: both are the distance at 15 km/h, ignoring hills and stops. Route over ferries or through tunnels closed to bikes. Catch every misspelling: a wrong spelling can match the wrong place, so check the start and end the answer names. Always answer: all users share one daily limit on route plans, so it can be briefly unavailable. On some short trips the lower-risk route is no better than the fast one, and the answer says so. Claude writes the final wording itself, so it may phrase things differently from the app."}},{"@type":"Question","name":"What happens to the places I type?","acceptedAnswer":{"@type":"Answer","text":"Claude sends the place names to the connector. The planned route is stored for 30 days so that its link keeps working, and the shared page hides the first and last stretch of the line. On a very short trip there is no link, because the ends could not be hidden."}},{"@type":"Question","name":"When is the app the better tool?","acceptedAnswer":{"@type":"Answer","text":"When you are riding. The connector plans a route but does not guide you along it. The app gives turn-by-turn navigation and hazard alerts during the ride, and can change the route as you go. You also choose there how far you will detour for a calmer street."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/apps/can-claude-plan-a-bike-route/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Apps","item":"https://defensivepedal.tech/apps/"},{"@type":"ListItem","position":3,"name":"Can Claude plan a bike route with Defensive Pedal?","item":"https://defensivepedal.tech/apps/can-claude-plan-a-bike-route/"}]}]}
```
