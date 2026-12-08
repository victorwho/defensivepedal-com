---
title: "¿Hacen los bolardos o los bordillos que un carril bici tenga menos riesgo?"
description: "En el modelo de Defensive Pedal, nuestra app, sí: bordillos, bolardos y barreras de hormigón suman crédito extra a un carril, las balizas flexibles menos y la línea pintada nada. Un estudio de 2012 en Toronto y Vancouver halló en carriles separados cerca de una novena parte del riesgo de lesión de vías principales con coches aparcados, sin infraestructura ciclista."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# ¿Hacen los bolardos o los bordillos que un carril bici tenga menos riesgo?

En el modelo de Defensive Pedal, nuestra app, sí: bordillos, bolardos y barreras de hormigón suman crédito extra a un carril, las balizas flexibles menos y la línea pintada nada. Un estudio de 2012 en Toronto y Vancouver halló en carriles separados cerca de una novena parte del riesgo de lesión de vías principales con coches aparcados, sin infraestructura ciclista.

Actualizado el 8 de diciembre de 2026 · Victor Rotariu · [Cómo se calcula la puntuación](https://defensivepedal.tech/methodology) (en inglés)

## ¿Qué cuenta como separación física en nuestro modelo?

En nuestro modelo, un carril recibe crédito por existir, y lo que lo separa de los coches puede sumar más:

- un bordillo, una fila de bolardos o una barrera de hormigón dan el crédito extra;

- las balizas flexibles de plástico dan menos;

- una línea pintada por sí sola no da nada más.

El modelo lee la separación en OpenStreetMap, así que los bolardos que nadie ha cartografiado no cuentan. Son decisiones de diseño de nuestro modelo; nuestra comprobación con los registros de siniestros probó la puntuación en su conjunto, no cada tipo de separación.

## ¿Por qué importa más la separación en una vía principal?

En una vía principal sin separación física, nuestro modelo reduce el crédito de un carril. Las balizas flexibles no cuentan como separación física para esta regla, así que un carril con balizas en una vía principal sigue con el crédito reducido.

La velocidad también cambia lo que vale la pintura: nuestra página sobre [los carriles bici pintados](https://defensivepedal.tech/es/guides/son-mas-seguros-los-carriles-bici-pintados/) explica por qué.

## ¿Qué dicen otros estudios sobre los carriles separados?

El [estudio de Teschke y sus colegas de 2012](https://pmc.ncbi.nlm.nih.gov/articles/PMC3519333) (American Journal of Public Health) comparó 14 tipos de recorrido en Toronto y Vancouver. Los carriles separados tuvieron el menor riesgo, cerca de una novena parte del de las vías principales con coches aparcados y sin infraestructura ciclista. Hubo pocas lesiones en ellos, así que el margen de error es amplio (una razón de probabilidades entre 0,02 y 0,54).

En Montreal, [Lusk y sus colegas (2011)](https://doi.org/10.1136/ip.2010.028696) hallaron un riesgo relativo de lesión de 0,72 en seis carriles separados frente a calles comparables. Los dos estudios miden cosas distintas, así que no los combinamos. Ambos son observacionales y canadienses, y ninguno compara un tipo de separación con otro.

El [método del «nivel de estrés del tráfico»](https://transweb.sjsu.edu/sites/default/files/1005-low-stress-bicycling-network-connectivity.pdf) (Mekuria, Furth y Nixon, 2012) apunta en la misma dirección: cuantos más carriles, velocidad y tráfico, más protección necesita una calle para seguir siendo de bajo estrés, hasta llegar a la separación física. Mide la comodidad, no el riesgo de siniestro, a partir de un estudio de caso en una ciudad de Estados Unidos.

## ¿Ayuda el bordillo donde el carril llega a un cruce?

El tipo de cruce entra en cada valoración, pero nuestra comprobación con los registros de siniestros confirmó la relación de la puntuación con las lesiones graves a lo largo de las calles; en los cruces no pudo confirmarla (1.320 puntos). Nuestra página sobre [los carriles junto a vías grandes](https://defensivepedal.tech/es/guides/carril-bici-mas-peligroso-que-la-calzada/) muestra lo que dicen los registros de siniestros ahí.

## ¿Cómo compruebo la separación en mi ruta?

Para 13 ciudades, entre ellas Madrid, hay un mapa gratuito de riesgo calle por calle en [map.defensivepedal.com](https://map.defensivepedal.com/), donde un carril separado junto a una vía principal tiene [su propia valoración](https://defensivepedal.tech/es/guides/calle-con-riesgo-y-carril-bici-separado/). Los [coches aparcados](https://defensivepedal.tech/es/guides/coches-aparcados-carril-bici-mas-riesgo/) también cambian la valoración de un carril. Si falta en los datos del mapa un bordillo o una barrera de tu calle, escribe a contact@defensivepedal.com.

## Lo que esta página no te dice

- Nosotros hacemos Defensive Pedal, así que lee lo que se dice de ella como la opinión de su creador.

- Las notas sobre la separación y los tipos de carril describen cómo los puntúa nuestro modelo. No son efectos medidos.

- Nuestra puntuación de riesgo predice la gravedad de un siniestro, no si llega a ocurrir.

- Nuestra comprobación con los registros de siniestros confirmó la relación de la puntuación con las lesiones graves a lo largo de las calles; en los cruces no pudo confirmarla (1.320 puntos).

- Nuestra prueba de rutas, con 10.149 trayectos, se hizo en ciudades rumanas y solo frente a Google Maps. Nada de esta página sale de ella.

- Nuestros resultados son asociaciones, no causas, igual que los estudios canadienses.

- El casco, las luces y las normas de tráfico quedan fuera: cambian de un país a otro y no tenemos datos propios sobre ellos.

## Preguntas frecuentes

**¿Cuentan las balizas flexibles tanto como un bordillo?** No. Dan menos crédito extra, y en una vía principal no cuentan como separación física.

**¿Un carril tras un bordillo hace que la calle de al lado tenga menos riesgo?** No. Donde un carril separado va junto a una vía principal, el carril se valora por su cuenta y la calzada mantiene su propia valoración.

Defensive Pedal calcula rutas en bici que evitan las calles de riesgo alto. Gratis en [iPhone y Android](https://smartlinkg.vercel.app/get).

## Preguntas relacionadas

- [¿Son más seguros los carriles bici pintados que no tener carril bici?](https://defensivepedal.tech/es/guides/son-mas-seguros-los-carriles-bici-pintados/)

- [¿Puede un carril bici ser más peligroso que la calzada?](https://defensivepedal.tech/es/guides/carril-bici-mas-peligroso-que-la-calzada/)

- [¿Los coches aparcados hacen más arriesgado un carril bici?](https://defensivepedal.tech/es/guides/coches-aparcados-carril-bici-mas-riesgo/)

- [¿Es arriesgada una calle si tiene al lado un carril bici separado?](https://defensivepedal.tech/es/guides/calle-con-riesgo-y-carril-bici-separado/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Fuentes

- Cómo valora Defensive Pedal el riesgo de las calles: defensivepedal.tech/methodology

- Teschke K, et al. 'Route infrastructure and the risk of injuries to bicyclists: a case-crossover study', American Journal of Public Health 102(12): 2336-2343, 2012. DOI [10.2105/AJPH.2012.300762](https://doi.org/10.2105/AJPH.2012.300762)

- Lusk AC, et al. 'Risk of injury for bicycling on cycle tracks versus in the street', Injury Prevention 17(2): 131-135, 2011. DOI [10.1136/ip.2010.028696](https://doi.org/10.1136/ip.2010.028696)

- Mekuria MC, Furth PG, Nixon H. 'Low-Stress Bicycling and Network Connectivity', MTI Report 11-19, Mineta Transportation Institute, 2012. transweb.sjsu.edu/sites/default/files/1005-low-stress-bicycling-network-connectivity.pdf

- Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (validación en cinco países; §3.8 sobre los cruces)

- Prueba de rutas de Defensive Pedal: 10.149 trayectos entre puntos aleatorios en ciudades rumanas (defensivepedal.tech)

- Mapas de riesgo de Defensive Pedal (map.defensivepedal.com), consultados el 7 de diciembre de 2026

© 2026 Antifragil SRL · [Inicio](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guías](https://defensivepedal.tech/es/guides/) · [Apps](https://defensivepedal.tech/es/apps/) · [Metodología](https://defensivepedal.tech/methodology) · [Quiénes somos](https://defensivepedal.tech/about) · [Privacidad](https://defensivepedal.tech/privacy) · [Condiciones](https://defensivepedal.tech/terms) · [Novedades (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/guides/poller-bordsteine-radweg-weniger-riskant/) · [English](https://defensivepedal.tech/guides/do-bollards-or-kerbs-make-a-bike-lane-lower-risk/) · [Français](https://defensivepedal.tech/fr/guides/potelets-bordures-piste-cyclable-moins-risquee/) · [Română](https://defensivepedal.tech/ro/guides/stalpisori-borduri-pista-mai-putin-riscanta/)

Source: https://defensivepedal.tech/es/guides/bolardos-bordillos-carril-bici-menos-riesgo/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/es/guides/bolardos-bordillos-carril-bici-menos-riesgo/#article","headline":"¿Hacen los bolardos o los bordillos que un carril bici tenga menos riesgo?","description":"En el modelo de Defensive Pedal, nuestra app, sí: bordillos, bolardos y barreras de hormigón suman crédito extra a un carril, las balizas flexibles menos y la línea pintada nada. Un estudio de 2012 en Toronto y Vancouver halló en carriles separados cerca de una novena parte del riesgo de lesión de vías principales con coches aparcados, sin infraestructura ciclista.","inLanguage":"es","mainEntityOfPage":"https://defensivepedal.tech/es/guides/bolardos-bordillos-carril-bici-menos-riesgo/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-08","dateModified":"2026-12-08"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/es/guides/bolardos-bordillos-carril-bici-menos-riesgo/#faq","mainEntity":[{"@type":"Question","name":"¿Hacen los bolardos o los bordillos que un carril bici tenga menos riesgo?","acceptedAnswer":{"@type":"Answer","text":"En el modelo de Defensive Pedal, nuestra app, sí: bordillos, bolardos y barreras de hormigón suman crédito extra a un carril, las balizas flexibles menos y la línea pintada nada. Un estudio de 2012 en Toronto y Vancouver halló en carriles separados cerca de una novena parte del riesgo de lesión de vías principales con coches aparcados, sin infraestructura ciclista."}},{"@type":"Question","name":"¿Qué cuenta como separación física en nuestro modelo?","acceptedAnswer":{"@type":"Answer","text":"En nuestro modelo, un carril recibe crédito por existir, y lo que lo separa de los coches puede sumar más: un bordillo, una fila de bolardos o una barrera de hormigón dan el crédito extra; las balizas flexibles de plástico dan menos; una línea pintada por sí sola no da nada más. El modelo lee la separación en OpenStreetMap, así que los bolardos que nadie ha cartografiado no cuentan. Son decisiones de diseño de nuestro modelo; nuestra comprobación con los registros de siniestros probó la puntuación en su conjunto, no cada tipo de separación."}},{"@type":"Question","name":"¿Por qué importa más la separación en una vía principal?","acceptedAnswer":{"@type":"Answer","text":"En una vía principal sin separación física, nuestro modelo reduce el crédito de un carril. Las balizas flexibles no cuentan como separación física para esta regla, así que un carril con balizas en una vía principal sigue con el crédito reducido. La velocidad también cambia lo que vale la pintura: nuestra página sobre los carriles bici pintados explica por qué."}},{"@type":"Question","name":"¿Qué dicen otros estudios sobre los carriles separados?","acceptedAnswer":{"@type":"Answer","text":"El estudio de Teschke y sus colegas de 2012 (American Journal of Public Health) comparó 14 tipos de recorrido en Toronto y Vancouver. Los carriles separados tuvieron el menor riesgo, cerca de una novena parte del de las vías principales con coches aparcados y sin infraestructura ciclista. Hubo pocas lesiones en ellos, así que el margen de error es amplio (una razón de probabilidades entre 0,02 y 0,54). En Montreal, Lusk y sus colegas (2011) hallaron un riesgo relativo de lesión de 0,72 en seis carriles separados frente a calles comparables. Los dos estudios miden cosas distintas, así que no los combinamos. Ambos son observacionales y canadienses, y ninguno compara un tipo de separación con otro. El método del «nivel de estrés del tráfico» (Mekuria, Furth y Nixon, 2012) apunta en la misma dirección: cuantos más carriles, velocidad y tráfico, más protección necesita una calle para seguir siendo de bajo estrés, hasta llegar a la separación física. Mide la comodidad, no el riesgo de siniestro, a partir de un estudio de caso en una ciudad de Estados Unidos."}},{"@type":"Question","name":"¿Ayuda el bordillo donde el carril llega a un cruce?","acceptedAnswer":{"@type":"Answer","text":"El tipo de cruce entra en cada valoración, pero nuestra comprobación con los registros de siniestros confirmó la relación de la puntuación con las lesiones graves a lo largo de las calles; en los cruces no pudo confirmarla (1.320 puntos). Nuestra página sobre los carriles junto a vías grandes muestra lo que dicen los registros de siniestros ahí."}},{"@type":"Question","name":"¿Cómo compruebo la separación en mi ruta?","acceptedAnswer":{"@type":"Answer","text":"Para 13 ciudades, entre ellas Madrid, hay un mapa gratuito de riesgo calle por calle en map.defensivepedal.com, donde un carril separado junto a una vía principal tiene su propia valoración. Los coches aparcados también cambian la valoración de un carril. Si falta en los datos del mapa un bordillo o una barrera de tu calle, escribe a contact@defensivepedal.com."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/es/guides/bolardos-bordillos-carril-bici-menos-riesgo/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Inicio","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Guías","item":"https://defensivepedal.tech/es/guides/"},{"@type":"ListItem","position":3,"name":"¿Hacen los bolardos o los bordillos que un carril bici tenga menos riesgo?","item":"https://defensivepedal.tech/es/guides/bolardos-bordillos-carril-bici-menos-riesgo/"}]}]}
```
