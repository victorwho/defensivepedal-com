---
title: "Cómo se comparan los más de 100 factores de riesgo de Defensive Pedal con las rutas en bici de Google Maps"
description: "Defensive Pedal, nuestra app, valora cada calle según su riesgo para ir en bici con más de 100 factores. En 10.149 trayectos en ciudades rumanas, sus rutas tuvieron menor riesgo modelizado que las rutas en bici de Google Maps en 99 de cada 100, y 2,1 veces menor de media. Un solo país, riesgo modelizado, no lesiones."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Cómo se comparan los más de 100 factores de riesgo de Defensive Pedal con las rutas en bici de Google Maps

Defensive Pedal, nuestra app, valora cada calle según su riesgo para ir en bici con más de 100 factores. En 10.149 trayectos en ciudades rumanas, sus rutas tuvieron menor riesgo modelizado que las rutas en bici de Google Maps en 99 de cada 100, y 2,1 veces menor de media. Un solo país, riesgo modelizado, no lesiones.

Actualizado el 7 de diciembre de 2026 · Victor Rotariu · [Cómo se calcula la puntuación](https://defensivepedal.tech/methodology) (en inglés)

## ¿Para qué elige una app de mapas una ruta en bici?

Cada app está pensada para un trabajo, y la ruta sigue ese trabajo. Google Maps está pensado para encontrar la ruta en bici más rápida. Komoot está pensado para convertir una salida en bici, una caminata o una carrera en una excursión, con recomendaciones de la comunidad y un planificador de rutas. OsmAnd está pensado para mapas y navegación sin conexión.

Google ha descrito varias veces sus rutas en bici con sus propias palabras. Cuando las lanzó en beta en Estados Unidos, Google escribió que su algoritmo estaba [ponderado para preferir mucho las vías ciclistas segregadas](https://maps.googleblog.com/2010/03/its-time-to-bike.html) y que daba prioridad a las calles con carril bici (blog de Google Maps, 2010). En 2020 dijo que usa [aprendizaje automático, imágenes, datos de las administraciones y aportaciones de la comunidad](https://blog.google/products/maps/ride-easy-new-biking-features-google-maps/), y que tiene en cuenta distintas formas de carril bici y las calles cercanas menos adecuadas para ir en bici, como túneles, escaleras y firmes en mal estado (Google, The Keyword, 2020).

Las [páginas de ayuda actuales](https://support.google.com/maps/answer/144339?hl=en&co=GENIE.Platform%3DAndroid) de Google explican cómo pedir una ruta en bici y qué significan los colores de la capa de bicicleta. No dicen cómo se eligen hoy las rutas, y Google no ha publicado cómo pondera el tráfico. Podemos comparar las rutas que dan las dos apps, no cómo funciona por dentro el calculador de rutas de Google.

## ¿Qué es una valoración de riesgo?

Un número para cada tramo de calle que dice lo arriesgado que es para alguien en bici en comparación con otras calles. Lo calculamos igual en todas partes, así que una calle de Lyon y una de Bucarest están en la misma escala. La app lo muestra en tres niveles: riesgo más bajo, habitual y alto.

La red de calles viene de [OpenStreetMap](https://www.openstreetmap.org/copyright), un mapa hecho por mapeadores voluntarios y publicado como datos abiertos, con licencia ODbL, por la Fundación OpenStreetMap. Encima añadimos nuestro propio modelo de cuánto tráfico motorizado lleva cada calle, un modelo que estima las marcas viales pintadas que faltan en el mapa, datos de altitud y los peligros que avisan los ciclistas. El detalle de una valoración depende de los datos locales de OpenStreetMap, que mejoran a medida que los ciclistas avisan de peligros.

## ¿Qué factores entran en la valoración, y por qué?

Los más de 100 factores se agrupan en siete familias. Para cada una, abajo: qué abarca, hacia dónde empuja la valoración y qué investigación externa la hace plausible. Esa investigación no demuestra que nuestra puntuación funcione; la prueba de eso es nuestra propia comprobación con datos de siniestros, más abajo.

### Tráfico motorizado

Volumen de tráfico, límites de velocidad, «estrés de la vía» (la velocidad multiplicada por el número de carriles), acceso de vehículos de más de 7,5 toneladas, número de carriles y sentido único. Más tráfico, más velocidad, más carriles y el acceso de camiones empujan la valoración hacia arriba. La velocidad y el volumen son los que más pesan.

La velocidad cuenta porque decide lo fuerte que es un impacto. La [nota descriptiva de la Organización Mundial de la Salud sobre traumatismos causados por el tránsito](https://www.who.int/news-room/fact-sheets/detail/road-traffic-injuries) (2026) dice que cada aumento del 1 % de la velocidad media sube un 4 % el riesgo de siniestro mortal y un 3 % el de siniestro grave. Es un resumen mundial, para todos los usuarios de la vía.

Clasificar las calles por velocidad, carriles y separación es una idea consolidada. El [método del «nivel de estrés del tráfico»](https://transweb.sjsu.edu/sites/default/files/1005-low-stress-bicycling-network-connectivity.pdf), publicado por Mekuria, Furth y Nixon en el Mineta Transportation Institute en 2012, ordena las calles en cuatro niveles según los carriles, la velocidad del tráfico y lo separado que está el espacio para la bici. Es un método de clasificación, construido sobre una ciudad de Estados Unidos, y no mide el riesgo de siniestro.

El acceso de vehículos pesados está en el modelo por las cifras. En la UE, las colisiones con vehículos pesados de mercancías suponen el 9 % de los ciclistas fallecidos, según el [PIN Flash 50 del European Transport Safety Council](https://etsc.eu/wp-content/uploads/PINFLASH_50_FINAL.pdf) (2026, datos policiales, media de 2022 a 2024). En Londres, [Transport for London informó](https://tfl.gov.uk/info-for/media/press-releases/2021/january/london-freight-should-apply-for-a-direct-vision-standard-safety-permit-as-enforcement-begins) en 2021 de que, entre 2018 y 2020, los camiones participaron en el 41 % de las colisiones en que murieron ciclistas, aunque eran algo más del 3 % del tráfico.

### Tipo de vía

Desde las grandes arterias hasta las calles residenciales. Una categoría de vía más alta empuja la valoración hacia arriba.

### Infraestructura ciclista

Carriles bici segregados, carriles pintados, redes ciclistas, normas que obligan a usar el carril bici contiguo, vías cerradas a los coches y zonas verdes donde se permite ir en bici. Empujan la valoración hacia abajo, en distinta medida.

Tal como los puntúa nuestro modelo, un carril separado de los coches por un bordillo o una barrera recibe el mayor crédito. Un carril pintado ayuda en una calle de 30 a 40 km/h, pero cuenta poco junto a tráfico rápido. Un carril de líneas discontinuas, que los conductores pueden usar, se puntúa como calzada normal. Donde un carril segregado va junto a una vía principal, el carril se valora por separado y suele salir de riesgo bajo, aunque la calzada salga de riesgo alto.

Dos estudios observacionales en ciudades canadienses apuntan en la misma dirección que ese crédito máximo. En Toronto y Vancouver, [Teschke y sus colegas](https://pmc.ncbi.nlm.nih.gov/articles/PMC3519333) (American Journal of Public Health, 2012) hallaron que los carriles bici segregados tenían el menor riesgo de lesión de 14 tipos de vía, alrededor de una novena parte del de las calles principales con coches aparcados y sin infraestructura ciclista. En Montreal, [Lusk y sus colegas](https://doi.org/10.1136/ip.2010.028696) (Injury Prevention, 2011) hallaron un riesgo de lesión menor en seis carriles segregados que en calles comparables, un riesgo relativo de 0,72. Los dos muestran asociaciones, no causas demostradas, y miden cosas distintas.

### Geometría y firme

Anchura, tipo y calidad del firme, pendiente, curvatura de la vía y desperfectos como los baches. Las curvas, las subidas y bajadas pronunciadas, los baches y los firmes en mal estado empujan la valoración hacia arriba.

### Normas de acceso

Las normas de cada país sobre por dónde pueden circular las bicis. Deciden por dónde puede mandarte el calculador de rutas.

### Cruces

Con semáforo o sin él, rotonda o no, cuántas calles se juntan, los ángulos entre ellas y el número de carriles. El tipo de cruce cambia la valoración. En los cruces ocurre mucho: en la UE, en 2023, el 33 % de los ciclistas fallecidos murieron en un cruce, el doble que en el resto de víctimas mortales, según la [ficha de 2025 de la Comisión Europea sobre ciclistas](https://road-safety.transport.ec.europa.eu/document/download/b1bce0bf-0761-4083-ac84-206b7ee82362_en?filename=ff_cyclists_20251216.pdf) (datos de 2023). Por eso los cruces están en el modelo. Más abajo, la sección sobre lo que confirmó la comprobación con datos de siniestros cuenta lo que encontró en los cruces.

### Elementos especiales

Túneles, puentes, vías de tren y de tranvía, y el tipo de aparcamiento a lo largo de la calle. Los túneles y los puentes empujan la valoración hacia arriba, igual que las vías de tren y de tranvía. En el mismo estudio canadiense, las vías de tranvía o de tren se asociaron con un riesgo de lesión mayor que el de las calles de referencia (razón de probabilidades de 3,0).

## ¿Qué ha confirmado la comprobación con datos de siniestros, y qué no?

Al comprobar la puntuación con datos de siniestros, algunas relaciones se confirmaron y otras no se pudieron confirmar.

Primero, los cruces. A lo largo de las calles, la comprobación confirmó la relación de la puntuación con las lesiones graves. En los cruces no pudo confirmarla, en 1.320 puntos. Es un límite de lo que la comprobación podía detectar, no una señal de que los cruces no importen: el tipo de cruce forma parte de cada valoración. No decimos que la app haga los cruces más fáciles ni que los evite.

Segundo, la pendiente y el firme. En el modelo, las pendientes pronunciadas y los firmes en mal estado suben la valoración. La comprobación con datos de siniestros no encontró una relación medible entre ninguno de los dos y las lesiones, así que no los presentamos como confirmados. El estudio canadiense citado arriba encontró las bajadas asociadas con más lesiones. Nuestra comprobación no encontró relación para la pendiente. Damos los dos resultados y no lo zanjamos aquí.

## ¿Cómo se convierte una valoración en una ruta?

El calculador suma las valoraciones a lo largo de cada camino posible entre tu origen y tu destino, y elige el de total más bajo.

Tú eliges lo prudente que es la ruta: cuánto te desvías por una calle más tranquila, desde la ruta de menor riesgo hasta un equilibrio con la rapidez. Puedes cambiarlo cuando quieras. También le dices a la app una sola vez si vas en bici eléctrica, si quieres evitar cuestas o si quieres la ruta directa, y cada ruta sigue esos ajustes. Elegir la ruta directa reduce el peso que la ruta da al riesgo.

La app explica por qué una ruta tiene menor riesgo. Los ciclistas pueden avisar de un peligro, como un bache, con un toque, y los demás lo ven. La app muestra avisos de peligro durante el trayecto y puede cambiar la ruta sobre la marcha.

## Qué muestra la comparación, y qué no

Muestra una cosa. Planificamos 10.149 trayectos entre puntos aleatorios en ciudades rumanas con las dos apps. Nuestras rutas tuvieron menor riesgo modelizado que las rutas en bici de Google Maps en 99 de cada 100, y 2,1 veces menor de media.

No muestra nada más. No hemos probado ninguna otra app, así que este artículo compara solo con Google Maps; un artículo aparte trata otras apps de mapas. Los trayectos fueron solo en ciudades rumanas. Unían puntos aleatorios, así que nadie los recorrió. El riesgo de ambos lados se midió con nuestra propia puntuación, así que la prueba no cuenta ninguna lesión. Además, juzga las rutas de Google con un criterio para el que su calculador no está pensado: Google Maps está pensado para encontrar la ruta más rápida, y nosotros medimos el riesgo. Una lectura justa: cuando pides poco riesgo, obtienes menos riesgo según nuestra medida.

Nuestra página [¿Es bueno Google Maps para rutas en bici?](https://defensivepedal.tech/es/apps/google-maps-para-la-bici/) trata esa comparación desde el lado de quien pedalea.

## ¿Cómo se comprobó la puntuación con siniestros reales, y dónde no?

Aparte de la prueba de rutas, comparamos la puntuación con datos oficiales de siniestros de cinco países europeos: Alemania, Suiza, Bélgica, Francia y España. En las vías que nuestra puntuación valora peor, los ciclistas sufrieron lesiones graves aproximadamente el doble de veces por trayecto que en las que valora mejor.

La puntuación predice la gravedad de un siniestro, no si llega a ocurrir. Son asociaciones, no causas. Los datos se inclinan hacia Alemania, y las estimaciones de tráfico del modelo no siempre coinciden con los aforos oficiales. El análisis está [publicado con su método](https://defensivepedal.tech/methodology) (en inglés).

La puntuación no se ha comprobado con datos de siniestros en ningún otro sitio, tampoco en Rumanía, donde se hizo la prueba de rutas, ni en el Reino Unido.

## ¿Cuánto cuesta en distancia una ruta de menor riesgo?

Poco. Nuestras rutas son de media alrededor de un 5 % más largas que la más corta: unos 250 metros en un trayecto de 5 km, más o menos un minuto a 15 km/h. Es una media, y tu trayecto puede salir distinto.

## ¿Cómo puedes comprobarlo tú?

Abre el mapa público de riesgo de tu ciudad, si es una de las 13: Ámsterdam, Barcelona, Berlín, Brașov, Bucarest, Budapest, Copenhague, Londres, Lyon, Milán, Múnich, París o Viena. Son gratuitos, en el navegador, en [map.defensivepedal.com](https://map.defensivepedal.com/), por ejemplo /barcelona/ o /paris/. Pulsa en una calle que conozcas y mira si su valoración coincide con tu experiencia. Si no, dínoslo.

Después planifica en dos apps un trayecto que hagas a menudo y mira dónde se separan las rutas. Nuestra página [¿Dónde encuentro hoy una app de cálculo de rutas para bici?](https://defensivepedal.tech/es/apps/donde-encontrar-app-calculo-rutas-bici/) recoge las opciones.

## Lo que esta página no te dice

- Nosotros hacemos Defensive Pedal, así que lee esta página como la opinión de su creador.

- La prueba de rutas se hizo solo en ciudades rumanas y solo frente a las rutas en bici de Google Maps. No tenemos resultados para otros países ni para ninguna otra app.

- La prueba compara un riesgo modelizado. No cuenta lo que les pasó a quienes recorrieron esas rutas.

- Nuestra puntuación de riesgo predice la gravedad de un siniestro, no si llega a ocurrir. Nuestra comprobación con datos de siniestros confirmó la relación de la puntuación con las lesiones graves a lo largo de las calles y no pudo confirmarla en los cruces.

- Son asociaciones, no causas. Nada demuestra todavía que cambiar la ruta de una persona cambie lo que le ocurre.

- La investigación externa hace plausible cada familia de factores. No demuestra que nuestra puntuación funcione.

- El casco, las luces y las normas de circulación quedan fuera: las normas cambian de un país a otro y no tenemos datos propios sobre ellas.

## Preguntas frecuentes

**¿Da Defensive Pedal rutas de menor riesgo que todas las apps de mapas?** No lo sabemos. Solo la hemos probado frente a las rutas en bici de Google Maps, en ciudades rumanas, con riesgo modelizado.

**¿Ignora Google Maps los carriles bici?** Google dice que no. En 2020 escribió que sus rutas tienen en cuenta los carriles bici y las calles menos adecuadas para la bici, como túneles, escaleras y firmes en mal estado. No ha publicado cómo pondera el tráfico.

**¿Puedo ver el peso de los factores o la puntuación de una calle?** No. La app muestra tres niveles, riesgo más bajo, habitual y alto, y explica por qué una ruta tiene menor riesgo. La [página de metodología](https://defensivepedal.tech/methodology) (en inglés) enumera las familias de factores.

**¿«Menor riesgo» quiere decir sin riesgo?** No, y nadie puede prometerlo. En nuestra comprobación con datos de siniestros, las lesiones graves por trayecto fueron aproximadamente la mitad de frecuentes en las vías mejor valoradas que en las peor valoradas. Es una diferencia de grado.

**¿Cambia la valoración en hora punta?** No. El modelo de tráfico no tiene en cuenta la hora del día, así que una calle tiene la misma valoración a cualquier hora.

Defensive Pedal calcula rutas en bici que evitan las calles de riesgo alto. Gratis en [iPhone y Android](https://smartlinkg.vercel.app/get).

## Preguntas relacionadas

- [¿Es bueno Google Maps para rutas en bici?](https://defensivepedal.tech/es/apps/google-maps-para-la-bici/)

- [¿Dónde encuentro hoy una app de cálculo de rutas para bici?](https://defensivepedal.tech/es/apps/donde-encontrar-app-calculo-rutas-bici/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Fuentes

- Prueba de rutas de Defensive Pedal: 10.149 trayectos entre puntos aleatorios en ciudades rumanas (defensivepedal.tech)

- Rotariu V. (2026), Severity Without Frequency: A Multi-Country Validation of a Cycling Routing Risk Score, Zenodo, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502)

- How Defensive Pedal scores street risk, defensivepedal.tech/methodology (en inglés)

- Descripción de la app Defensive Pedal y metodología, defensivepedal.tech (consultado el 7 de diciembre de 2026)

- Mapas públicos de riesgo de Defensive Pedal, map.defensivepedal.com

- «It's time to bike», blog de Google Maps, marzo de 2010, httpits-time-to-bike.html

- «Ride easy with new biking features in Google Maps», Google, The Keyword, 20 de julio de 2020, http

- «Get directions & show routes in Google Maps» y «Use layers to find places, traffic, terrain, biking & transit», Ayuda de Google Maps, consultado el 7 de diciembre de 2026, http144339

- Nota descriptiva «Road traffic injuries», Organización Mundial de la Salud, 2026, httproad-traffic-injuries

- Mekuria M.C., Furth P.G., Nixon H., Low-Stress Bicycling and Network Connectivity, Mineta Transportation Institute, 2012, http1005-low-stress-bicycling-network-connectivity.pdf

- Improving the safety of cycling in Europe, PIN Flash Report 50, European Transport Safety Council, abril de 2026, httpPINFLASH_50_FINAL.pdf

- «London freight should apply for a Direct Vision Standard safety permit as enforcement begins», Transport for London, 19 de enero de 2021, httplondon-freight-should-apply-for-a-direct-vision-standard-safety-permit-as-enforcement-begins

- Teschke K. et al., «Route infrastructure and the risk of injuries to bicyclists: a case-crossover study», American Journal of Public Health 102(12), 2012, DOI [10.2105/AJPH.2012.300762](https://doi.org/10.2105/AJPH.2012.300762)

- Lusk A.C. et al., «Risk of injury for bicycling on cycle tracks versus in the street», Injury Prevention 17(2), 2011, DOI [10.1136/ip.2010.028696](https://doi.org/10.1136/ip.2010.028696)

- Facts and Figures: Cyclists, Observatorio Europeo de Seguridad Vial, Comisión Europea, 2025 (datos de 2023), httpb1bce0bf-0761-4083-ac84-206b7ee82362_en?filename=ff_cyclists_20251216.pdf

- «About» y «Copyright and License», openstreetmap.org, Fundación OpenStreetMap, consultado el 7 de diciembre de 2026, httpcopyright

- La web de cada app: komoot.com, osmand.net (consultado el 6 de diciembre de 2026)

© 2026 Antifragil SRL · [Inicio](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guías](https://defensivepedal.tech/es/guides/) · [Apps](https://defensivepedal.tech/es/apps/) · [Metodología](https://defensivepedal.tech/methodology) · [Quiénes somos](https://defensivepedal.tech/about) · [Privacidad](https://defensivepedal.tech/privacy) · [Condiciones](https://defensivepedal.tech/terms) · [Novedades (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/apps/defensive-pedal-risikofaktoren-vs-google-maps/) · [English](https://defensivepedal.tech/apps/defensive-pedal-risk-factors-vs-google-maps/) · [Français](https://defensivepedal.tech/fr/apps/defensive-pedal-facteurs-de-risque-vs-google-maps/) · [Română](https://defensivepedal.tech/ro/apps/defensive-pedal-factori-de-risc-vs-google-maps/)

Source: https://defensivepedal.tech/es/apps/defensive-pedal-factores-de-riesgo-vs-google-maps/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/es/apps/defensive-pedal-factores-de-riesgo-vs-google-maps/#article","headline":"Cómo se comparan los más de 100 factores de riesgo de Defensive Pedal con las rutas en bici de Google Maps","description":"Defensive Pedal, nuestra app, valora cada calle según su riesgo para ir en bici con más de 100 factores. En 10.149 trayectos en ciudades rumanas, sus rutas tuvieron menor riesgo modelizado que las rutas en bici de Google Maps en 99 de cada 100, y 2,1 veces menor de media. Un solo país, riesgo modelizado, no lesiones.","inLanguage":"es","mainEntityOfPage":"https://defensivepedal.tech/es/apps/defensive-pedal-factores-de-riesgo-vs-google-maps/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-07","dateModified":"2026-12-07"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/es/apps/defensive-pedal-factores-de-riesgo-vs-google-maps/#faq","mainEntity":[{"@type":"Question","name":"Cómo se comparan los más de 100 factores de riesgo de Defensive Pedal con las rutas en bici de Google Maps","acceptedAnswer":{"@type":"Answer","text":"Defensive Pedal, nuestra app, valora cada calle según su riesgo para ir en bici con más de 100 factores. En 10.149 trayectos en ciudades rumanas, sus rutas tuvieron menor riesgo modelizado que las rutas en bici de Google Maps en 99 de cada 100, y 2,1 veces menor de media. Un solo país, riesgo modelizado, no lesiones."}},{"@type":"Question","name":"¿Para qué elige una app de mapas una ruta en bici?","acceptedAnswer":{"@type":"Answer","text":"Cada app está pensada para un trabajo, y la ruta sigue ese trabajo. Google Maps está pensado para encontrar la ruta en bici más rápida. Komoot está pensado para convertir una salida en bici, una caminata o una carrera en una excursión, con recomendaciones de la comunidad y un planificador de rutas. OsmAnd está pensado para mapas y navegación sin conexión. Google ha descrito varias veces sus rutas en bici con sus propias palabras. Cuando las lanzó en beta en Estados Unidos, Google escribió que su algoritmo estaba ponderado para preferir mucho las vías ciclistas segregadas y que daba prioridad a las calles con carril bici (blog de Google Maps, 2010). En 2020 dijo que usa aprendizaje automático, imágenes, datos de las administraciones y aportaciones de la comunidad, y que tiene en cuenta distintas formas de carril bici y las calles cercanas menos adecuadas para ir en bici, como túneles, escaleras y firmes en mal estado (Google, The Keyword, 2020). Las páginas de ayuda actuales de Google explican cómo pedir una ruta en bici y qué significan los colores de la capa de bicicleta. No dicen cómo se eligen hoy las rutas, y Google no ha publicado cómo pondera el tráfico. Podemos comparar las rutas que dan las dos apps, no cómo funciona por dentro el calculador de rutas de Google."}},{"@type":"Question","name":"¿Qué es una valoración de riesgo?","acceptedAnswer":{"@type":"Answer","text":"Un número para cada tramo de calle que dice lo arriesgado que es para alguien en bici en comparación con otras calles. Lo calculamos igual en todas partes, así que una calle de Lyon y una de Bucarest están en la misma escala. La app lo muestra en tres niveles: riesgo más bajo, habitual y alto. La red de calles viene de OpenStreetMap, un mapa hecho por mapeadores voluntarios y publicado como datos abiertos, con licencia ODbL, por la Fundación OpenStreetMap. Encima añadimos nuestro propio modelo de cuánto tráfico motorizado lleva cada calle, un modelo que estima las marcas viales pintadas que faltan en el mapa, datos de altitud y los peligros que avisan los ciclistas. El detalle de una valoración depende de los datos locales de OpenStreetMap, que mejoran a medida que los ciclistas avisan de peligros."}},{"@type":"Question","name":"¿Qué factores entran en la valoración, y por qué?","acceptedAnswer":{"@type":"Answer","text":"Los más de 100 factores se agrupan en siete familias. Para cada una, abajo: qué abarca, hacia dónde empuja la valoración y qué investigación externa la hace plausible. Esa investigación no demuestra que nuestra puntuación funcione; la prueba de eso es nuestra propia comprobación con datos de siniestros, más abajo."}},{"@type":"Question","name":"¿Qué ha confirmado la comprobación con datos de siniestros, y qué no?","acceptedAnswer":{"@type":"Answer","text":"Al comprobar la puntuación con datos de siniestros, algunas relaciones se confirmaron y otras no se pudieron confirmar. Primero, los cruces. A lo largo de las calles, la comprobación confirmó la relación de la puntuación con las lesiones graves. En los cruces no pudo confirmarla, en 1.320 puntos. Es un límite de lo que la comprobación podía detectar, no una señal de que los cruces no importen: el tipo de cruce forma parte de cada valoración. No decimos que la app haga los cruces más fáciles ni que los evite. Segundo, la pendiente y el firme. En el modelo, las pendientes pronunciadas y los firmes en mal estado suben la valoración. La comprobación con datos de siniestros no encontró una relación medible entre ninguno de los dos y las lesiones, así que no los presentamos como confirmados. El estudio canadiense citado arriba encontró las bajadas asociadas con más lesiones. Nuestra comprobación no encontró relación para la pendiente. Damos los dos resultados y no lo zanjamos aquí."}},{"@type":"Question","name":"¿Cómo se convierte una valoración en una ruta?","acceptedAnswer":{"@type":"Answer","text":"El calculador suma las valoraciones a lo largo de cada camino posible entre tu origen y tu destino, y elige el de total más bajo. Tú eliges lo prudente que es la ruta: cuánto te desvías por una calle más tranquila, desde la ruta de menor riesgo hasta un equilibrio con la rapidez. Puedes cambiarlo cuando quieras. También le dices a la app una sola vez si vas en bici eléctrica, si quieres evitar cuestas o si quieres la ruta directa, y cada ruta sigue esos ajustes. Elegir la ruta directa reduce el peso que la ruta da al riesgo. La app explica por qué una ruta tiene menor riesgo. Los ciclistas pueden avisar de un peligro, como un bache, con un toque, y los demás lo ven. La app muestra avisos de peligro durante el trayecto y puede cambiar la ruta sobre la marcha."}},{"@type":"Question","name":"¿Cómo se comprobó la puntuación con siniestros reales, y dónde no?","acceptedAnswer":{"@type":"Answer","text":"Aparte de la prueba de rutas, comparamos la puntuación con datos oficiales de siniestros de cinco países europeos: Alemania, Suiza, Bélgica, Francia y España. En las vías que nuestra puntuación valora peor, los ciclistas sufrieron lesiones graves aproximadamente el doble de veces por trayecto que en las que valora mejor. La puntuación predice la gravedad de un siniestro, no si llega a ocurrir. Son asociaciones, no causas. Los datos se inclinan hacia Alemania, y las estimaciones de tráfico del modelo no siempre coinciden con los aforos oficiales. El análisis está publicado con su método (en inglés). La puntuación no se ha comprobado con datos de siniestros en ningún otro sitio, tampoco en Rumanía, donde se hizo la prueba de rutas, ni en el Reino Unido."}},{"@type":"Question","name":"¿Cuánto cuesta en distancia una ruta de menor riesgo?","acceptedAnswer":{"@type":"Answer","text":"Poco. Nuestras rutas son de media alrededor de un 5 % más largas que la más corta: unos 250 metros en un trayecto de 5 km, más o menos un minuto a 15 km/h. Es una media, y tu trayecto puede salir distinto."}},{"@type":"Question","name":"¿Cómo puedes comprobarlo tú?","acceptedAnswer":{"@type":"Answer","text":"Abre el mapa público de riesgo de tu ciudad, si es una de las 13: Ámsterdam, Barcelona, Berlín, Brașov, Bucarest, Budapest, Copenhague, Londres, Lyon, Milán, Múnich, París o Viena. Son gratuitos, en el navegador, en map.defensivepedal.com, por ejemplo /barcelona/ o /paris/. Pulsa en una calle que conozcas y mira si su valoración coincide con tu experiencia. Si no, dínoslo. Después planifica en dos apps un trayecto que hagas a menudo y mira dónde se separan las rutas. Nuestra página ¿Dónde encuentro hoy una app de cálculo de rutas para bici? recoge las opciones."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/es/apps/defensive-pedal-factores-de-riesgo-vs-google-maps/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Inicio","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Apps","item":"https://defensivepedal.tech/es/apps/"},{"@type":"ListItem","position":3,"name":"Cómo se comparan los más de 100 factores de riesgo de Defensive Pedal con las rutas en bici de Google Maps","item":"https://defensivepedal.tech/es/apps/defensive-pedal-factores-de-riesgo-vs-google-maps/"}]}]}
```
