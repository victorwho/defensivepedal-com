---
title: "Cómo los más de 100 factores de riesgo de Defensive Pedal superan a las apps de mapas convencionales"
description: "Defensive Pedal, nuestra app, valora cada calle con más de 100 factores de riesgo. Leímos lo que publican 16 apps y calculadores de rutas en bici. «Superan» es cierto en tres sentidos: una valoración publicada por calle, una comprobación publicada con datos de siniestros y, en una prueba, menor riesgo modelizado que Google Maps, la única app probada."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Cómo los más de 100 factores de riesgo de Defensive Pedal superan a las apps de mapas convencionales

Defensive Pedal, nuestra app, valora cada calle con más de 100 factores de riesgo. Leímos lo que publican 16 apps y calculadores de rutas en bici. «Superan» es cierto en tres sentidos: una valoración publicada por calle, una comprobación publicada con datos de siniestros y, en una prueba, menor riesgo modelizado que Google Maps, la única app probada.

Actualizado el 7 de diciembre de 2026 · Victor Rotariu · [Cómo se calcula la puntuación](https://defensivepedal.tech/methodology) (en inglés)

## ¿En qué sentidos es cierto «superan»?

El título afirma más de lo que cubren nuestras pruebas. El 7 de diciembre de 2026 leímos lo que 16 apps y calculadores de rutas en bici dicen sobre cómo eligen una ruta, en sus propias páginas: ayuda, páginas de producto, documentación, blogs y código fuente.

Primero, qué se valora. Valoramos cada calle con más de 100 factores y mostramos el resultado: tres niveles en la app, que explica por qué una ruta tiene menor riesgo, y mapas públicos de 13 ciudades. En el material oficial de esos 16 no encontramos ninguno que publique una valoración de riesgo calle por calle. Varios ofrecen en su lugar una preferencia de ruta.

Segundo, qué se ha comprobado. Comprobamos nuestra puntuación con datos oficiales de siniestros de cinco países europeos y publicamos el resultado, incluido lo que no pudo confirmar (DOI 10.5281/zenodo.23051502). En las webs oficiales que consultamos no encontramos ninguna otra app que publique una comprobación así con datos de siniestros o lesiones.

Tercero, una sola prueba directa, solo frente a Google Maps. En 10.149 trayectos en ciudades rumanas, nuestras rutas tuvieron menor riesgo modelizado en 99 de cada 100, y 2,1 veces menor de media.

Más allá de eso, la palabra no se sostiene. No hemos comparado rutas con ninguna otra app, y «no encontramos ninguno» no demuestra que no exista. El riesgo modelizado es nuestra propia vara de medir. Las otras apps están pensadas para trabajos que la nuestra no hace, y para esos trabajos son la mejor opción. Nuestra puntuación no se ha comprobado con datos de siniestros fuera de cinco países, y en los cruces la comprobación no pudo confirmarla.

## ¿Cómo dicen las apps de bici que eligen una ruta?

Cada descripción sale del material de la propia app, enlazado; las citas quedan en su idioma original. «No indicado» significa que la página no dice nada al respecto, no que a la app le falte.

### La ruta más rápida, teniendo en cuenta la infraestructura ciclista

Google Maps está pensado para encontrar la ruta en bici más rápida. En 2020, [Google escribió](https://blog.google/products/maps/ride-easy-new-biking-features-google-maps/) que tiene en cuenta «various forms of bike lanes and nearby streets» menos adecuadas para ir en bici, como túneles, escaleras y firmes en mal estado. Nuestro [artículo sobre Google Maps](https://defensivepedal.tech/es/apps/defensive-pedal-factores-de-riesgo-vs-google-maps/) lo trata a fondo, junto con nuestras familias de factores. La [guía del iPhone](https://support.apple.com/guide/iphone/get-cycling-directions-iph431ac5856/ios) de Apple dice que las rutas en bici usan vías ciclistas, carriles bici y calles adecuadas para la bici, y tiene una sección titulada «Avoid hills or busy roads». No dice cómo se mide cuánto tráfico tiene una calle.

### Planificadores de salidas y excursiones

Una [entrada de 2023 del blog de komoot](https://www.komoot.com/adventure-hub/7whv02BZHhPnx4CDjWfkN/why-am-i-hiking-on-a-road-and-other-routing-mysteries-solved) dice que el planificador puntúa cada metro según criterios como el tipo de firme y la dificultad del sendero, ponderados según el deporte elegido. El creador de rutas de Strava puede [«follow the most popular or direct route»](https://support.strava.com/en-us/articles/15401971-how-do-i-create-and-manage-routes-on-the-strava-website). Ride with GPS dice que su modo Cycling va a [«prioritize based on safety for cycling»](https://support.ridewithgps.com/hc/en-us/articles/4415462488475-Route-Planning-101) y te lleva hacia [carriles bici, vías compartidas y calles con menos tráfico](https://ridewithgps.com/route-planner); no dice cómo lo mide. La opción Balanced de Bikemap evita «roads with a speed limit higher than 50 km/h (31 mph) whenever possible», y su opción Premium Smooth Ride está «designed to prioritize comfort and safety» ([Bikemap Help Center](https://help.bikemap.net/hc/en-us/articles/5898973357084-Routing-Options)). [Outdooractive](https://www.outdooractive.com/en/knowledgepage/the-routing-engine-calculating-the-best-route/51818552/) puntúa los tramos por distancia, red de senderos y actividad, y prefiere los carriles bici.

### Perfiles de preferencia

Las [preguntas frecuentes de Geovelo](https://faq.geovelo.app/fr/article/a-quoi-correspondent-les-differents-types-ditineraires-1jtnabp/) definen la ruta Sécurisé como la que tiene más infraestructura ciclista. El [perfil Comfortable](https://www.bikecitizens.net/en/faq) de Bike Citizens prioriza la infraestructura ciclista propia y las calles secundarias pequeñas. El [perfil Everyday](https://www.naviki.org/en/faq/web-faq/) de Naviki prefiere «minor roads, bicycle lanes, rather short and straight routes». El [planificador de Cyclers](https://cyclers.app/plan) puede «Avoid car traffic even at the cost of a detour». El estilo [Prefer byways](https://osmand.net/docs/user/navigation/routing/bicycle-based-routing/) de OsmAnd favorece «less busy roads with tags secondary and residential».

### Calculadores de rutas de código abierto

El [perfil trekking de BRouter](https://github.com/abrensch/brouter/blob/master/misc/profiles2/trekking.brf) es «for slow travel and avoiding car traffic». [GraphHopper](https://github.com/graphhopper/graphhopper/blob/master/core/src/main/java/com/graphhopper/routing/util/parsers/BikeCommonPriorityParser.java) da a cada vía una prioridad a partir de las etiquetas de OpenStreetMap: prefiere los carriles bici y evita las vías con velocidad máxima alta. La [opción use_roads de Valhalla](https://valhalla.github.io/valhalla/api/route/api-reference/) penaliza «roads with certain classifications and higher speeds». El [perfil de bici por defecto de OSRM](https://github.com/Project-OSRM/osrm-backend/blob/master/profiles/bicycle.lua) pondera el tiempo de viaje.

| App o calculador | Qué dice optimizar | Opción tranquila o protegida, con su nombre | Publica una valoración de riesgo por calle | Publica una comprobación con siniestros |
| --- | --- | --- | --- | --- |
| Google Maps | La ruta en bici más rápida | No indicado | No encontrada | No encontrada |
| Apple Mapas | Vías y carriles bici | «Avoid hills or busy roads» | No encontrada | No encontrada |
| Komoot | La ruta más corta y agradable | No indicado | No encontrada | No encontrada |
| Strava | La ruta más popular o directa | No indicado | No encontrada | No encontrada |
| Ride with GPS | Carriles bici, menos tráfico | Modo Cycling | No encontrada | No encontrada |
| Bikemap | Opciones con nombre | Balanced; Smooth Ride | No encontrada | No encontrada |
| Outdooractive | Distancia, senderos, actividad | No indicado | No encontrada | No encontrada |
| Geovelo | Cuatro tipos de ruta | Sécurisé | No encontrada | No encontrada |
| Bike Citizens | Tres perfiles | Comfortable | No encontrada | No encontrada |
| Naviki | Seis perfiles | No indicado | No encontrada | No encontrada |
| Cyclers | Tus propias preferencias | Tráfico de coches: «Avoid» | No encontrada | No encontrada |
| OsmAnd | La más rápida por defecto | Prefer byways | No encontrada | No encontrada |
| BRouter | Perfiles configurables | avoid_unsafe, consider_traffic | No encontrada | No encontrada |
| GraphHopper | Prioridad según las etiquetas del mapa | No indicado | No encontrada | No encontrada |
| Valhalla | Ligera preferencia por los carriles bici | use_roads | No encontrada | No encontrada |
| OSRM | Tiempo de viaje | No indicado | No encontrada | No encontrada |
| Defensive Pedal | El menor riesgo, o un equilibrio | Ajuste de prudencia | Sí: tres niveles, mapas de 13 ciudades | Sí: cinco países |

«No encontrada» significa solo que las páginas oficiales que leímos el 7 de diciembre de 2026 no la contenían.

## ¿Qué añade una valoración por calle a una opción de preferencia?

Una preferencia le dice al calculador qué favorecer, y varias de las opciones de arriba apuntan adonde apunta la nuestra; la regla de 50 km/h de Bikemap está formulada con más precisión que la mayoría. Una valoración añade dos cosas: cada calle está en una misma escala que puedes ver y discutir, y un valor por calle se puede comprobar con datos de siniestros, que es lo que hicimos.

El [método del «nivel de estrés del tráfico»](https://transweb.sjsu.edu/sites/default/files/1005-low-stress-bicycling-network-connectivity.pdf) (Mekuria, Furth y Nixon, Mineta Transportation Institute, 2012) ordena las calles en cuatro niveles según los carriles, la velocidad del tráfico y la separación; es un método de clasificación, construido sobre una ciudad de Estados Unidos, y no mide el riesgo de siniestro. En una [encuesta de 2011 en la región de Portland, Oregón](https://www.littlerock.gov/media/1419/dill__mcneil_2012_four_types_of_cyclists_examining_a_typology_to_better_understand_bicycling_behavior_and_potential.pdf) (Dill y McNeil, 2013), el 56 % de los adultos dijo que le interesaba ir en bici pero no se sentía cómodo en las calles principales. Nuestra propia cifra, unas seis personas que querrían ir en bici por cada una que lo hace, apunta en la misma dirección.

En nuestra valoración, más tráfico, más velocidad, más carriles, el acceso de camiones y una categoría de vía más alta empujan la valoración de una calle hacia arriba, igual que la curvatura de la vía, las subidas y bajadas pronunciadas, los baches y los firmes en mal estado, los túneles y los puentes, y las vías de tren y de tranvía. Los carriles bici segregados, los carriles pintados, las redes ciclistas, las vías sin coches y las zonas verdes donde se permite ir en bici la empujan hacia abajo, en distinta medida. El tipo de cruce la cambia. La velocidad y el volumen del tráfico son los que más pesan: la [nota descriptiva de la Organización Mundial de la Salud sobre traumatismos causados por el tránsito](https://www.who.int/news-room/fact-sheets/detail/road-traffic-injuries) (2026) dice que cada aumento del 1 % de la velocidad media sube un 4 % el riesgo de siniestro mortal y un 3 % el de siniestro grave (una cifra mundial, para todos los usuarios de la vía).

## ¿Qué ha encontrado la investigación independiente sobre las apps de rutas?

Encontramos dos estudios y solo leímos sus resúmenes. [Loidl y Hochmair](https://doi.org/10.3390/safety4010009) (Safety, 2018) revisaron 35 aplicaciones de rutas en bici y hallaron que a la mayoría le faltaban opciones de ruta relacionadas con la protección de los ciclistas. Revisaron las opciones, no los resultados, y las apps han cambiado desde entonces. [Schirck-Matthews y sus colegas](https://doi.org/10.1080/19427867.2022.2050494) (Transportation Letters, 2022) hallaron que ciclistas registrados por GPS en Miami-Dade, Florida, y en Holanda Septentrional pasaron por menos semáforos y usaron más vías ciclistas, aceras o carriles bici que las rutas que sugerían Google Maps y MapQuest. Ninguno de los dos compara rutas con datos de siniestros, y no encontramos ningún estudio que lo haga con apps de consumo concretas.

## ¿Qué se ha comprobado con datos de siniestros, y qué no?

Comparamos nuestra puntuación con datos oficiales de siniestros de cinco países europeos: Alemania, Suiza, Bélgica, Francia y España. En las vías que nuestra puntuación valora peor, los ciclistas sufrieron lesiones graves aproximadamente el doble de veces por trayecto que en las que valora mejor. La [página de metodología](https://defensivepedal.tech/methodology) (en inglés) explica el método.

La puntuación predice la gravedad de un siniestro, no si llega a ocurrir. Son asociaciones, no causas. Nuestra comprobación con datos de siniestros confirmó la relación de la puntuación con las lesiones graves a lo largo de las calles; en los cruces no pudo confirmarla (1.320 puntos). En la UE, en 2023, el 33 % de los ciclistas fallecidos murieron en un cruce, según la [ficha de 2025 de la Comisión Europea sobre ciclistas](https://road-safety.transport.ec.europa.eu/document/download/b1bce0bf-0761-4083-ac84-206b7ee82362_en?filename=ff_cyclists_20251216.pdf) (datos de 2023). El tipo de cruce entra en cada valoración, pero no decimos que la app haga los cruces más fáciles ni de menor riesgo.

Las pendientes pronunciadas y los firmes en mal estado suben la valoración en nuestro modelo; la comprobación no encontró una relación medible entre ninguno de los dos y las lesiones, así que no los presentamos como confirmados. Fuera de los cinco países, Rumanía y el Reino Unido incluidos, la puntuación no se ha comprobado con datos de siniestros.

## ¿Qué midió la única prueba directa?

Planificamos 10.149 trayectos entre puntos aleatorios en ciudades rumanas con Defensive Pedal y con las rutas en bici de Google Maps. Nuestras rutas tuvieron menor riesgo modelizado en 99 de cada 100, y 2,1 veces menor de media.

Nadie recorrió esas rutas, y ambos lados se puntuaron con nuestro propio modelo, que el calculador de Google no está pensado para minimizar. La prueba no dice nada de las demás apps de la tabla. Un perfil de rutas tranquilas podría reducir la diferencia; no lo sabemos.

## ¿Cuándo es mejor otra app?

Cuando el trabajo es otro. Komoot está pensado para convertir una salida en bici en una excursión, y Outdooractive para senderismo, ciclismo y esquí. Strava está pensado para registrar salidas y compartirlas, Bikemap para su gran colección de rutas, Ride with GPS para planificar y compartir rutas, y OsmAnd para mapas sin conexión. Los mapas de calor de Strava y de Ride with GPS muestran por dónde van otros ciclistas; nuestra valoración no lo muestra.

Defensive Pedal está pensado para ir en bici a diario por la ciudad. Nuestras páginas sobre [rutas más tranquilas aparte de Komoot](https://defensivepedal.tech/es/apps/alternativas-komoot-rutas-mas-tranquilas/) y sobre [dónde encontrar una app de cálculo de rutas para bici](https://defensivepedal.tech/es/apps/donde-encontrar-app-calculo-rutas-bici/) tratan la elección desde el lado de quien pedalea.

## ¿Cómo puedes comprobarlo tú?

Abre el mapa público de riesgo de tu ciudad, si es una de las 13: Ámsterdam, Barcelona, Berlín, Brașov, Bucarest, Budapest, Copenhague, Londres, Lyon, Milán, Múnich, París o Viena. Son gratuitos, en el navegador, en [map.defensivepedal.com](https://map.defensivepedal.com/), por ejemplo /barcelona/ o /paris/. Pulsa en una calle que conozcas. Si su valoración te parece equivocada, dínoslo.

Después planifica en dos apps un trayecto que hagas a menudo, la nuestra y la tuya con su opción más tranquila, y mira dónde se separan las rutas.

## Lo que esta página no te dice

- Nosotros hacemos Defensive Pedal, así que lee esta página como la opinión de su creador.

- Lo que decimos de otras apps sale de sus propias páginas, leídas el 7 de diciembre de 2026. «No encontrada» significa solo que esas páginas no la contenían.

- La prueba de rutas se hizo solo en ciudades rumanas y solo frente a las rutas en bici de Google Maps.

- Nuestra puntuación de riesgo predice la gravedad de un siniestro, no si llega a ocurrir. Nuestra comprobación con datos de siniestros confirmó su relación con las lesiones graves a lo largo de las calles; en los cruces no pudo confirmarla (1.320 puntos).

- Son asociaciones, no causas. Nada demuestra todavía que cambiar la ruta de una persona cambie lo que le ocurre.

- El casco, las luces y las normas de circulación quedan fuera: las normas cambian de un país a otro y no tenemos datos propios sobre ellas.

## Preguntas frecuentes

**¿Publica alguna otra app de bici una valoración de riesgo calle por calle?** No en el material oficial de las 16 apps y calculadores que leímos el 7 de diciembre de 2026. Eso no demuestra que ninguna lo haga.

**¿Habéis comparado vuestras rutas con Komoot, Apple Mapas o Bikemap?** No. Nuestra única comparación de rutas es con las rutas en bici de Google Maps, en ciudades rumanas.

**¿Una opción de rutas tranquilas es lo mismo que una valoración de riesgo?** Apuntan a cosas parecidas. Una opción le dice al calculador qué preferir; una valoración da a cada calle un nivel que puedes ver. Ninguna elimina el riesgo.

**¿Evita Defensive Pedal los cruces?** No. El tipo de cruce forma parte de cada valoración, pero nuestra comprobación no pudo confirmar la relación de la puntuación con las lesiones graves en los cruces.

Defensive Pedal calcula rutas en bici que evitan las calles de riesgo alto. Gratis en [iPhone y Android](https://smartlinkg.vercel.app/get).

## Preguntas relacionadas

- [Cómo se comparan los más de 100 factores de riesgo de Defensive Pedal con las rutas en bici de Google Maps](https://defensivepedal.tech/es/apps/defensive-pedal-factores-de-riesgo-vs-google-maps/)

- [¿Qué hay aparte de Komoot para rutas más tranquilas?](https://defensivepedal.tech/es/apps/alternativas-komoot-rutas-mas-tranquilas/)

- [¿Dónde encuentro hoy una app de cálculo de rutas para bici?](https://defensivepedal.tech/es/apps/donde-encontrar-app-calculo-rutas-bici/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Fuentes

- Prueba de rutas de Defensive Pedal: 10.149 trayectos entre puntos aleatorios en ciudades rumanas (defensivepedal.tech)

- Rotariu V. (2026), Severity Without Frequency: A Multi-Country Validation of a Cycling Routing Risk Score, Zenodo, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502)

- How Defensive Pedal scores street risk, defensivepedal.tech/methodology (en inglés, consultado el 7 de diciembre de 2026)

- Mapas públicos de riesgo de Defensive Pedal, map.defensivepedal.com

- Defensive Pedal, defensivepedal.tech

- «Ride easy with new biking features in Google Maps», Google, The Keyword, 20 de julio de 2020, http

- «Get cycling directions in Maps on iPhone», iPhone User Guide, Apple Support, consultado el 7 de diciembre de 2026, httpios

- «Why Am I Hiking on a Road?», komoot Adventure Hub, 2 de agosto de 2023, httpwhy-am-i-hiking-on-a-road-and-other-routing-mysteries-solved

- «How Do I Create and Manage Routes on the Strava Website?», Strava Help Center, 2026

- «Route Planning 101», Ride with GPS Help Center, 2026; «Cycling Route Planner», ridewithgps.com/route-planner

- «Routing Options», Bikemap Help Center, 2026, http5898973357084-Routing-Options

- «The routing engine: calculating the best route», Outdooractive, consultado el 7 de diciembre de 2026

- «À quoi correspondent les différents types d'itinéraires ?», FAQ de Geovelo, 2025

- «FAQ», Bike Citizens, consultado el 7 de diciembre de 2026, httpfaq

- «Naviki FAQ», naviki.org, consultado el 7 de diciembre de 2026

- Planificador web de Cyclers, httpplan

- «Bicycle routing (MTB)», documentación de OsmAnd, consultado el 7 de diciembre de 2026

- Repositorios públicos de código de BRouter, GraphHopper y OSRM en github.com; documentación de Valhalla, valhalla.github.io (consultado el 7 de diciembre de 2026)

- Loidl M., Hochmair H.H. (2018), «Do Online Bicycle Routing Portals Adequately Address Prevalent Safety Concerns?», Safety 4(1), 9, DOI [10.3390/safety4010009](https://doi.org/10.3390/safety4010009)

- Schirck-Matthews A. et al. (2022), «Bicycle trips in Endomondo, Google Maps, and MapQuest: A comparison between South Florida and North Holland», Transportation Letters, DOI [10.1080/19427867.2022.2050494](https://doi.org/10.1080/19427867.2022.2050494)

- Mekuria M.C., Furth P.G., Nixon H., Low-Stress Bicycling and Network Connectivity, Mineta Transportation Institute, 2012, http1005-low-stress-bicycling-network-connectivity.pdf

- Dill J., McNeil N., «Four Types of Cyclists?», Transportation Research Record 2387, 2013, DOI [10.3141/2387-15](https://doi.org/10.3141/2387-15)

- Nota descriptiva «Road traffic injuries», Organización Mundial de la Salud, 2026, httproad-traffic-injuries

- Facts and Figures: Cyclists, Observatorio Europeo de Seguridad Vial, Comisión Europea, 2025 (datos de 2023)

- La web de cada app: komoot.com, outdooractive.com, strava.com, bikemap.net, ridewithgps.com, osmand.net (consultado el 6 de diciembre de 2026)

© 2026 Antifragil SRL · [Inicio](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guías](https://defensivepedal.tech/es/guides/) · [Apps](https://defensivepedal.tech/es/apps/) · [Metodología](https://defensivepedal.tech/methodology) · [Quiénes somos](https://defensivepedal.tech/about) · [Privacidad](https://defensivepedal.tech/privacy) · [Condiciones](https://defensivepedal.tech/terms) · [Novedades (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/apps/defensive-pedal-100-risikofaktoren-vs-karten-apps/) · [English](https://defensivepedal.tech/apps/defensive-pedal-100-risk-factors-vs-mapping-apps/) · [Français](https://defensivepedal.tech/fr/apps/defensive-pedal-100-facteurs-de-risque-vs-applications-de-cartographie/) · [Română](https://defensivepedal.tech/ro/apps/defensive-pedal-100-factori-de-risc-vs-aplicatii-de-harti/)

Source: https://defensivepedal.tech/es/apps/defensive-pedal-100-factores-de-riesgo-vs-apps-de-mapas/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/es/apps/defensive-pedal-100-factores-de-riesgo-vs-apps-de-mapas/#article","headline":"Cómo los más de 100 factores de riesgo de Defensive Pedal superan a las apps de mapas convencionales","description":"Defensive Pedal, nuestra app, valora cada calle con más de 100 factores de riesgo. Leímos lo que publican 16 apps y calculadores de rutas en bici. «Superan» es cierto en tres sentidos: una valoración publicada por calle, una comprobación publicada con datos de siniestros y, en una prueba, menor riesgo modelizado que Google Maps, la única app probada.","inLanguage":"es","mainEntityOfPage":"https://defensivepedal.tech/es/apps/defensive-pedal-100-factores-de-riesgo-vs-apps-de-mapas/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-07","dateModified":"2026-12-07"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/es/apps/defensive-pedal-100-factores-de-riesgo-vs-apps-de-mapas/#faq","mainEntity":[{"@type":"Question","name":"Cómo los más de 100 factores de riesgo de Defensive Pedal superan a las apps de mapas convencionales","acceptedAnswer":{"@type":"Answer","text":"Defensive Pedal, nuestra app, valora cada calle con más de 100 factores de riesgo. Leímos lo que publican 16 apps y calculadores de rutas en bici. «Superan» es cierto en tres sentidos: una valoración publicada por calle, una comprobación publicada con datos de siniestros y, en una prueba, menor riesgo modelizado que Google Maps, la única app probada."}},{"@type":"Question","name":"¿En qué sentidos es cierto «superan»?","acceptedAnswer":{"@type":"Answer","text":"El título afirma más de lo que cubren nuestras pruebas. El 7 de diciembre de 2026 leímos lo que 16 apps y calculadores de rutas en bici dicen sobre cómo eligen una ruta, en sus propias páginas: ayuda, páginas de producto, documentación, blogs y código fuente. Primero, qué se valora. Valoramos cada calle con más de 100 factores y mostramos el resultado: tres niveles en la app, que explica por qué una ruta tiene menor riesgo, y mapas públicos de 13 ciudades. En el material oficial de esos 16 no encontramos ninguno que publique una valoración de riesgo calle por calle. Varios ofrecen en su lugar una preferencia de ruta. Segundo, qué se ha comprobado. Comprobamos nuestra puntuación con datos oficiales de siniestros de cinco países europeos y publicamos el resultado, incluido lo que no pudo confirmar (DOI 10.5281/zenodo.23051502). En las webs oficiales que consultamos no encontramos ninguna otra app que publique una comprobación así con datos de siniestros o lesiones. Tercero, una sola prueba directa, solo frente a Google Maps. En 10.149 trayectos en ciudades rumanas, nuestras rutas tuvieron menor riesgo modelizado en 99 de cada 100, y 2,1 veces menor de media. Más allá de eso, la palabra no se sostiene. No hemos comparado rutas con ninguna otra app, y «no encontramos ninguno» no demuestra que no exista. El riesgo modelizado es nuestra propia vara de medir. Las otras apps están pensadas para trabajos que la nuestra no hace, y para esos trabajos son la mejor opción. Nuestra puntuación no se ha comprobado con datos de siniestros fuera de cinco países, y en los cruces la comprobación no pudo confirmarla."}},{"@type":"Question","name":"¿Cómo dicen las apps de bici que eligen una ruta?","acceptedAnswer":{"@type":"Answer","text":"Cada descripción sale del material de la propia app, enlazado; las citas quedan en su idioma original. «No indicado» significa que la página no dice nada al respecto, no que a la app le falte."}},{"@type":"Question","name":"¿Qué añade una valoración por calle a una opción de preferencia?","acceptedAnswer":{"@type":"Answer","text":"Una preferencia le dice al calculador qué favorecer, y varias de las opciones de arriba apuntan adonde apunta la nuestra; la regla de 50 km/h de Bikemap está formulada con más precisión que la mayoría. Una valoración añade dos cosas: cada calle está en una misma escala que puedes ver y discutir, y un valor por calle se puede comprobar con datos de siniestros, que es lo que hicimos. El método del «nivel de estrés del tráfico» (Mekuria, Furth y Nixon, Mineta Transportation Institute, 2012) ordena las calles en cuatro niveles según los carriles, la velocidad del tráfico y la separación; es un método de clasificación, construido sobre una ciudad de Estados Unidos, y no mide el riesgo de siniestro. En una encuesta de 2011 en la región de Portland, Oregón (Dill y McNeil, 2013), el 56 % de los adultos dijo que le interesaba ir en bici pero no se sentía cómodo en las calles principales. Nuestra propia cifra, unas seis personas que querrían ir en bici por cada una que lo hace, apunta en la misma dirección. En nuestra valoración, más tráfico, más velocidad, más carriles, el acceso de camiones y una categoría de vía más alta empujan la valoración de una calle hacia arriba, igual que la curvatura de la vía, las subidas y bajadas pronunciadas, los baches y los firmes en mal estado, los túneles y los puentes, y las vías de tren y de tranvía. Los carriles bici segregados, los carriles pintados, las redes ciclistas, las vías sin coches y las zonas verdes donde se permite ir en bici la empujan hacia abajo, en distinta medida. El tipo de cruce la cambia. La velocidad y el volumen del tráfico son los que más pesan: la nota descriptiva de la Organización Mundial de la Salud sobre traumatismos causados por el tránsito (2026) dice que cada aumento del 1 % de la velocidad media sube un 4 % el riesgo de siniestro mortal y un 3 % el de siniestro grave (una cifra mundial, para todos los usuarios de la vía)."}},{"@type":"Question","name":"¿Qué ha encontrado la investigación independiente sobre las apps de rutas?","acceptedAnswer":{"@type":"Answer","text":"Encontramos dos estudios y solo leímos sus resúmenes. Loidl y Hochmair (Safety, 2018) revisaron 35 aplicaciones de rutas en bici y hallaron que a la mayoría le faltaban opciones de ruta relacionadas con la protección de los ciclistas. Revisaron las opciones, no los resultados, y las apps han cambiado desde entonces. Schirck-Matthews y sus colegas (Transportation Letters, 2022) hallaron que ciclistas registrados por GPS en Miami-Dade, Florida, y en Holanda Septentrional pasaron por menos semáforos y usaron más vías ciclistas, aceras o carriles bici que las rutas que sugerían Google Maps y MapQuest. Ninguno de los dos compara rutas con datos de siniestros, y no encontramos ningún estudio que lo haga con apps de consumo concretas."}},{"@type":"Question","name":"¿Qué se ha comprobado con datos de siniestros, y qué no?","acceptedAnswer":{"@type":"Answer","text":"Comparamos nuestra puntuación con datos oficiales de siniestros de cinco países europeos: Alemania, Suiza, Bélgica, Francia y España. En las vías que nuestra puntuación valora peor, los ciclistas sufrieron lesiones graves aproximadamente el doble de veces por trayecto que en las que valora mejor. La página de metodología (en inglés) explica el método. La puntuación predice la gravedad de un siniestro, no si llega a ocurrir. Son asociaciones, no causas. Nuestra comprobación con datos de siniestros confirmó la relación de la puntuación con las lesiones graves a lo largo de las calles; en los cruces no pudo confirmarla (1.320 puntos). En la UE, en 2023, el 33 % de los ciclistas fallecidos murieron en un cruce, según la ficha de 2025 de la Comisión Europea sobre ciclistas (datos de 2023). El tipo de cruce entra en cada valoración, pero no decimos que la app haga los cruces más fáciles ni de menor riesgo. Las pendientes pronunciadas y los firmes en mal estado suben la valoración en nuestro modelo; la comprobación no encontró una relación medible entre ninguno de los dos y las lesiones, así que no los presentamos como confirmados. Fuera de los cinco países, Rumanía y el Reino Unido incluidos, la puntuación no se ha comprobado con datos de siniestros."}},{"@type":"Question","name":"¿Qué midió la única prueba directa?","acceptedAnswer":{"@type":"Answer","text":"Planificamos 10.149 trayectos entre puntos aleatorios en ciudades rumanas con Defensive Pedal y con las rutas en bici de Google Maps. Nuestras rutas tuvieron menor riesgo modelizado en 99 de cada 100, y 2,1 veces menor de media. Nadie recorrió esas rutas, y ambos lados se puntuaron con nuestro propio modelo, que el calculador de Google no está pensado para minimizar. La prueba no dice nada de las demás apps de la tabla. Un perfil de rutas tranquilas podría reducir la diferencia; no lo sabemos."}},{"@type":"Question","name":"¿Cuándo es mejor otra app?","acceptedAnswer":{"@type":"Answer","text":"Cuando el trabajo es otro. Komoot está pensado para convertir una salida en bici en una excursión, y Outdooractive para senderismo, ciclismo y esquí. Strava está pensado para registrar salidas y compartirlas, Bikemap para su gran colección de rutas, Ride with GPS para planificar y compartir rutas, y OsmAnd para mapas sin conexión. Los mapas de calor de Strava y de Ride with GPS muestran por dónde van otros ciclistas; nuestra valoración no lo muestra. Defensive Pedal está pensado para ir en bici a diario por la ciudad. Nuestras páginas sobre rutas más tranquilas aparte de Komoot y sobre dónde encontrar una app de cálculo de rutas para bici tratan la elección desde el lado de quien pedalea."}},{"@type":"Question","name":"¿Cómo puedes comprobarlo tú?","acceptedAnswer":{"@type":"Answer","text":"Abre el mapa público de riesgo de tu ciudad, si es una de las 13: Ámsterdam, Barcelona, Berlín, Brașov, Bucarest, Budapest, Copenhague, Londres, Lyon, Milán, Múnich, París o Viena. Son gratuitos, en el navegador, en map.defensivepedal.com, por ejemplo /barcelona/ o /paris/. Pulsa en una calle que conozcas. Si su valoración te parece equivocada, dínoslo. Después planifica en dos apps un trayecto que hagas a menudo, la nuestra y la tuya con su opción más tranquila, y mira dónde se separan las rutas."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/es/apps/defensive-pedal-100-factores-de-riesgo-vs-apps-de-mapas/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Inicio","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Apps","item":"https://defensivepedal.tech/es/apps/"},{"@type":"ListItem","position":3,"name":"Cómo los más de 100 factores de riesgo de Defensive Pedal superan a las apps de mapas convencionales","item":"https://defensivepedal.tech/es/apps/defensive-pedal-100-factores-de-riesgo-vs-apps-de-mapas/"}]}]}
```
