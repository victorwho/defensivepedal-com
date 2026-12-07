---
title: "¿Por qué mi app me manda por callejuelas malas en Londres?"
description: "No sabemos qué app usas. En bici por Londres, una app que planifica según el riesgo puede cambiar una vía principal por calles secundarias más tranquilas, y estas no siempre se conectan: Londres ocupa el puesto 221 de 300 ciudades europeas en acceso a la vida diaria por calles tranquilas conectadas. Defensive Pedal, nuestra app, planifica así."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# ¿Por qué mi app me manda por callejuelas malas en Londres?

No sabemos qué app usas. En bici por Londres, una app que planifica según el riesgo puede cambiar una vía principal por calles secundarias más tranquilas, y estas no siempre se conectan: Londres ocupa el puesto 221 de 300 ciudades europeas en acceso a la vida diaria por calles tranquilas conectadas. Defensive Pedal, nuestra app, planifica así.

Actualizado el 7 de diciembre de 2026 · Victor Rotariu · [Cómo se calcula la puntuación](https://defensivepedal.tech/methodology) (en inglés)

## ¿Por qué una ruta elegiría una callejuela en lugar de una vía principal?

Defensive Pedal valora el riesgo de cada calle según más de 100 factores, y la velocidad y el volumen del tráfico son los que más pesan. La valoración usa un modelo del tráfico que soporta cada calle, así que una calle residencial con poco tráfico suele tener menos riesgo que la vía principal de al lado. Una ruta que suma el riesgo de cada calle puede tomar la callejuela aunque dé más vueltas.

La vía principal no siempre es la que hay que dejar. Donde la acompaña un carril bici separado de los coches por un bordillo o una barrera, nuestro modelo valora el carril aparte, y suele tener riesgo bajo. En Londres, al menos 12 de las 25 vías principales de mayor riesgo tienen un carril bici segregado o una vía compartida en la mayor parte de su longitud.

## ¿Por qué el camino tranquilo está tan fragmentado en Londres?

En el Pedalability Index 2026, el Gran Londres ocupa el puesto 221 de 300 en acceso: cuánta vida diaria se puede alcanzar por una red conectada de calles tranquilas.

Es nuestra lectura, no una medición de tu trayecto: las calles tranquilas vienen a trozos, así que una ruta que se mantiene en ellas puede encadenar varias callejuelas y cruzar las grandes vías en lugar de seguirlas. La [página de Londres](https://defensivepedal.tech/pedalability-index/united-kingdom/london/) (en inglés) tiene las cifras.

## ¿Y si «malas» quiere decir baches o firme roto?

Los baches y los firmes en mal estado suben la valoración de riesgo de una calle en nuestro modelo, igual que las pendientes fuertes y las vías de tren o tranvía. Nuestra comprobación con datos de siniestros no encontró ninguna relación medible entre el firme o la pendiente y las lesiones, así que tómalos como un criterio del modelo, no como un efecto confirmado.

Nuestros datos de calles vienen de [OpenStreetMap](https://www.openstreetmap.org/about) (en inglés), un mapa que construye una comunidad de cartógrafos y que la OpenStreetMap Foundation publica como datos abiertos. El detalle de las valoraciones depende de esos datos locales, así que un firme roto que nadie ha cartografiado puede no aparecer en la valoración.

## ¿Qué hago cuando una calle está peor de lo que cree la app?

Avisa. En Defensive Pedal puedes avisar de un peligro con un toque, por ejemplo un bache, un cruce difícil o cristales en el carril, y los demás ciclistas lo ven. Los datos locales mejoran a medida que los ciclistas avisan de peligros.

Todavía no hay un mapa público de riesgo calle a calle para Londres. La app valora igualmente sus calles cuando planifica una ruta. Si además la ruta te cambia todo el rato, mira [nuestra página sobre eso](https://defensivepedal.tech/es/apps/app-cambia-mi-ruta-londres/).

## ¿Puedo pedir una ruta más directa?

Sí. Eliges cuánto estás dispuesto a desviarte por una calle más tranquila, desde la ruta de menor riesgo hasta un equilibrio con la rapidez, y puedes cambiarlo en cualquier momento. Elegir la ruta directa en tus ajustes reduce el peso que la ruta da al riesgo, así que puede usar más vías principales.

En nuestra prueba de rutas, con 10.149 trayectos entre puntos aleatorios en ciudades rumanas, nuestras rutas fueron de media alrededor de un 5 % más largas que la más corta: unos 250 metros en 5 km, más o menos un minuto a 15 km/h.

## Lo que esta página no te dice

- Nosotros hacemos Defensive Pedal, así que lee esta página como la opinión de su creador.

- La puntuación no se ha comparado con datos de siniestros del Reino Unido. Nuestra comprobación usó datos de Alemania, Suiza, Bélgica, Francia y España.

- La prueba de rutas se hizo en ciudades rumanas y compara un riesgo modelizado. Solo la hicimos frente a Google Maps.

- Nuestra puntuación de riesgo predice la gravedad de un siniestro, no si llega a ocurrir. Nuestra comprobación con datos de siniestros confirmó su relación con las lesiones graves a lo largo de las calles; en los cruces no pudo confirmarla (1.320 puntos). El tipo de cruce entra igualmente en cada valoración.

- Son asociaciones, no causas. Nada demuestra todavía que tomar una ruta de menor riesgo cambie lo que le ocurre a una persona.

## Preguntas frecuentes

**¿Defensive Pedal me aparta de las calles con baches?** No siempre. Los firmes en mal estado suben la valoración de una calle donde OpenStreetMap los registra, pero una calle rota que falte en los datos puede acabar igualmente en una ruta.

**¿Funciona Defensive Pedal en Londres?** Sí. Funciona en 31 países europeos, Reino Unido incluido, y el cálculo de rutas es gratuito en iPhone y Android.

Defensive Pedal calcula rutas en bici que evitan las calles de riesgo alto. Gratis en [iPhone y Android](https://smartlinkg.vercel.app/get).

## Preguntas relacionadas

- [Is it safe to cycle in London?](https://defensivepedal.tech/pedalability-index/united-kingdom/london/)

- [Mi app me cambia la ruta todo el rato en Londres. ¿Cuál debería probar?](https://defensivepedal.tech/es/apps/app-cambia-mi-ruta-londres/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Fuentes

- Pedalability Index 2026, «Three questions, one rank»: defensivepedal.tech/pedalability-index/ (en inglés)

- Modelo de riesgo vial de Defensive Pedal, vías principales del Gran Londres, calculado en noviembre–diciembre de 2026 (método: defensivepedal.tech/methodology)

- Cómo funciona la puntuación, defensivepedal.tech/methodology

- Página de inicio y preguntas frecuentes de Defensive Pedal, defensivepedal.tech (consultadas el 7 de diciembre de 2026)

- OpenStreetMap, «About» y «Copyright and License», OpenStreetMap Foundation, consultado el 7 de diciembre de 2026: openstreetmap.org/about

- Página de inicio de Defensive Pedal, defensivepedal.tech (consultada el 7 de diciembre de 2026)

- Prueba de rutas de Defensive Pedal: 10.149 trayectos entre puntos aleatorios en ciudades rumanas (defensivepedal.tech)

- Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (validación en cinco países; §3.8 sobre los cruces)

© 2026 Antifragil SRL · [Inicio](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guías](https://defensivepedal.tech/es/guides/) · [Apps](https://defensivepedal.tech/es/apps/) · [Metodología](https://defensivepedal.tech/methodology) · [Quiénes somos](https://defensivepedal.tech/about) · [Privacidad](https://defensivepedal.tech/privacy) · [Condiciones](https://defensivepedal.tech/terms) · [Novedades (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/apps/app-schlechte-seitenstrassen-london/) · [English](https://defensivepedal.tech/apps/app-sends-me-down-bad-back-streets-london/) · [Français](https://defensivepedal.tech/fr/apps/application-mauvaises-petites-rues-londres/) · [Română](https://defensivepedal.tech/ro/apps/ma-trimite-prin-stradute-proaste-londra/)

Source: https://defensivepedal.tech/es/apps/app-callejuelas-malas-londres/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/es/apps/app-callejuelas-malas-londres/#article","headline":"¿Por qué mi app me manda por callejuelas malas en Londres?","description":"No sabemos qué app usas. En bici por Londres, una app que planifica según el riesgo puede cambiar una vía principal por calles secundarias más tranquilas, y estas no siempre se conectan: Londres ocupa el puesto 221 de 300 ciudades europeas en acceso a la vida diaria por calles tranquilas conectadas. Defensive Pedal, nuestra app, planifica así.","inLanguage":"es","mainEntityOfPage":"https://defensivepedal.tech/es/apps/app-callejuelas-malas-londres/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-07","dateModified":"2026-12-07"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/es/apps/app-callejuelas-malas-londres/#faq","mainEntity":[{"@type":"Question","name":"¿Por qué mi app me manda por callejuelas malas en Londres?","acceptedAnswer":{"@type":"Answer","text":"No sabemos qué app usas. En bici por Londres, una app que planifica según el riesgo puede cambiar una vía principal por calles secundarias más tranquilas, y estas no siempre se conectan: Londres ocupa el puesto 221 de 300 ciudades europeas en acceso a la vida diaria por calles tranquilas conectadas. Defensive Pedal, nuestra app, planifica así."}},{"@type":"Question","name":"¿Por qué una ruta elegiría una callejuela en lugar de una vía principal?","acceptedAnswer":{"@type":"Answer","text":"Defensive Pedal valora el riesgo de cada calle según más de 100 factores, y la velocidad y el volumen del tráfico son los que más pesan. La valoración usa un modelo del tráfico que soporta cada calle, así que una calle residencial con poco tráfico suele tener menos riesgo que la vía principal de al lado. Una ruta que suma el riesgo de cada calle puede tomar la callejuela aunque dé más vueltas. La vía principal no siempre es la que hay que dejar. Donde la acompaña un carril bici separado de los coches por un bordillo o una barrera, nuestro modelo valora el carril aparte, y suele tener riesgo bajo. En Londres, al menos 12 de las 25 vías principales de mayor riesgo tienen un carril bici segregado o una vía compartida en la mayor parte de su longitud."}},{"@type":"Question","name":"¿Por qué el camino tranquilo está tan fragmentado en Londres?","acceptedAnswer":{"@type":"Answer","text":"En el Pedalability Index 2026, el Gran Londres ocupa el puesto 221 de 300 en acceso: cuánta vida diaria se puede alcanzar por una red conectada de calles tranquilas. Es nuestra lectura, no una medición de tu trayecto: las calles tranquilas vienen a trozos, así que una ruta que se mantiene en ellas puede encadenar varias callejuelas y cruzar las grandes vías en lugar de seguirlas. La página de Londres (en inglés) tiene las cifras."}},{"@type":"Question","name":"¿Y si «malas» quiere decir baches o firme roto?","acceptedAnswer":{"@type":"Answer","text":"Los baches y los firmes en mal estado suben la valoración de riesgo de una calle en nuestro modelo, igual que las pendientes fuertes y las vías de tren o tranvía. Nuestra comprobación con datos de siniestros no encontró ninguna relación medible entre el firme o la pendiente y las lesiones, así que tómalos como un criterio del modelo, no como un efecto confirmado. Nuestros datos de calles vienen de OpenStreetMap (en inglés), un mapa que construye una comunidad de cartógrafos y que la OpenStreetMap Foundation publica como datos abiertos. El detalle de las valoraciones depende de esos datos locales, así que un firme roto que nadie ha cartografiado puede no aparecer en la valoración."}},{"@type":"Question","name":"¿Qué hago cuando una calle está peor de lo que cree la app?","acceptedAnswer":{"@type":"Answer","text":"Avisa. En Defensive Pedal puedes avisar de un peligro con un toque, por ejemplo un bache, un cruce difícil o cristales en el carril, y los demás ciclistas lo ven. Los datos locales mejoran a medida que los ciclistas avisan de peligros. Todavía no hay un mapa público de riesgo calle a calle para Londres. La app valora igualmente sus calles cuando planifica una ruta. Si además la ruta te cambia todo el rato, mira nuestra página sobre eso."}},{"@type":"Question","name":"¿Puedo pedir una ruta más directa?","acceptedAnswer":{"@type":"Answer","text":"Sí. Eliges cuánto estás dispuesto a desviarte por una calle más tranquila, desde la ruta de menor riesgo hasta un equilibrio con la rapidez, y puedes cambiarlo en cualquier momento. Elegir la ruta directa en tus ajustes reduce el peso que la ruta da al riesgo, así que puede usar más vías principales. En nuestra prueba de rutas, con 10.149 trayectos entre puntos aleatorios en ciudades rumanas, nuestras rutas fueron de media alrededor de un 5 % más largas que la más corta: unos 250 metros en 5 km, más o menos un minuto a 15 km/h."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/es/apps/app-callejuelas-malas-londres/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Inicio","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Apps","item":"https://defensivepedal.tech/es/apps/"},{"@type":"ListItem","position":3,"name":"¿Por qué mi app me manda por callejuelas malas en Londres?","item":"https://defensivepedal.tech/es/apps/app-callejuelas-malas-londres/"}]}]}
```
