---
title: "¿Reducen los pictogramas de bici en la calzada el riesgo de una calle?"
description: "En parte, para quien va en bici. Un pictograma de bici (sharrow) es un símbolo de bicicleta pintado en un carril que se comparte con los coches. En el modelo de Defensive Pedal, nuestra app, baja la valoración de una calle, menos que un carril separado. En Bélgica, esas calles tuvieron menos heridos graves: razón de tasas 0,39, una asociación."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# ¿Reducen los pictogramas de bici en la calzada el riesgo de una calle?

En parte, para quien va en bici. Un pictograma de bici (sharrow) es un símbolo de bicicleta pintado en un carril que se comparte con los coches. En el modelo de Defensive Pedal, nuestra app, baja la valoración de una calle, menos que un carril separado. En Bélgica, esas calles tuvieron menos heridos graves: razón de tasas 0,39, una asociación.

Actualizado el 8 de diciembre de 2026 · Victor Rotariu · [Cómo se calcula la puntuación](https://defensivepedal.tech/methodology) (en inglés)

## ¿Qué es exactamente un pictograma de bici en la calzada?

Es un símbolo de bicicleta pintado sobre el asfalto, dentro de un carril de circulación normal. Ninguna línea te reserva un espacio: coches y bicis usan el mismo carril.

Nuestras valoraciones leen las características de la calle en OpenStreetMap, donde los voluntarios registran este marcaje como carril compartido. Donde nadie lo ha cartografiado, nuestro modelo no lo ve.

## ¿Les da nuestro modelo algún crédito?

Sí. Los pictogramas de bici en la calzada bajan la valoración de riesgo de una calle en nuestro modelo. Mantuvimos ese crédito en parte por el resultado de Bélgica que se describe más abajo.

Sigue siendo una decisión de diseño. Nuestra comprobación con los registros de siniestros probó la puntuación en conjunto, no cada tipo de carril por separado, así que el crédito de los pictogramas no está demostrado por sí solo.

## ¿Cómo se comparan con un carril separado?

Un carril separado de los coches por un bordillo o una barrera recibe más crédito que los pictogramas. En un carril separado, el tráfico de al lado deja de contar en la valoración. Con pictogramas circulas en el mismo carril que ese tráfico, así que su velocidad y su volumen cuentan por completo, y son los que más pesan entre los más de 100 factores que valoramos.

En una calle tranquila, los pictogramas bajan una valoración que ya es baja. En una calle rápida y con mucho tráfico la bajan un poco, y la calle puede seguir en riesgo alto. Nuestra [guía sobre los carriles bici pintados](https://defensivepedal.tech/es/guides/son-mas-seguros-los-carriles-bici-pintados/) explica por qué la velocidad pesa tanto para la pintura.

## ¿Qué mostraron los datos de siniestros de Bélgica?

Nuestro estudio de validación, [Severity Without Frequency](https://doi.org/10.5281/zenodo.23051502) (en inglés), cruza los registros oficiales de siniestros con contadores de bicis de cinco países y prueba también factores sueltos. En Bélgica, las calles con pictogramas tuvieron una tasa menor de heridos graves o muertos por paso de ciclista: una razón de tasas de 0,39. Con el mismo número de ciclistas pasando, son unos 39 heridos graves o muertos por cada 100 en las calles sin ellos.

El margen de error va de 0,19 a 0,79, así que el tamaño de la diferencia es muy incierto. El resultado viene solo de Bélgica. El artículo no informa de una comprobación por tipo de vía para este factor, de modo que los pictogramas quizá marquen en parte calles más tranquilas. Nuestra guía sobre [los carriles bici y las lesiones graves](https://defensivepedal.tech/es/guides/reducen-los-carriles-bici-las-lesiones-graves/) muestra cuánto puede cambiar un resultado esa comprobación.

No tenemos ningún estudio externo sobre estos pictogramas que podamos citar.

## ¿Pueden los pictogramas empeorar una calle?

En nuestras valoraciones, no: solo bajan una valoración. Nuestra página sobre [los carriles que podrían ser peores que la calzada](https://defensivepedal.tech/es/guides/carril-bici-mas-peligroso-que-la-calzada/) entra en más detalle.

Para ver cómo sale una calle con pictogramas, abre el mapa gratuito de riesgo calle por calle, disponible para 13 ciudades en [map.defensivepedal.com](https://map.defensivepedal.com/). En la app eliges cuánto te desvías por una calle más tranquila, y te explica por qué una ruta es de menor riesgo.

## Lo que esta página no te dice

- Nosotros hacemos Defensive Pedal, así que lee lo que se dice de ella como la opinión de su creador.

- El crédito de los pictogramas describe cómo los puntúa nuestro modelo. No es un efecto medido.

- La cifra de Bélgica viene de un solo país, tiene un margen de error amplio y no tiene una comprobación por tipo de vía publicada.

- Nuestra puntuación de riesgo predice la gravedad de un siniestro, no si llega a ocurrir.

- Nuestra comprobación con los registros de siniestros confirmó la relación de la puntuación con las lesiones graves a lo largo de las calles; en los cruces no pudo confirmarla (1.320 puntos).

- Nuestra prueba de rutas, con 10.149 trayectos, se hizo en ciudades rumanas y solo frente a Google Maps. Nada de esta página sale de ella.

- Nuestros resultados son asociaciones, no causas.

- El casco, las luces y las normas de tráfico, incluida la posición en el carril, quedan fuera: cambian de un país a otro y no tenemos datos propios sobre ellos.

## Preguntas frecuentes

**¿Me dan los pictogramas un espacio propio en la calzada?** No. Marcan un carril que compartes con los coches.

**¿Significa 0,39 que los pictogramas reducen mi propio riesgo en torno a un 60 %?** No. Compara tasas de heridos graves o muertos por paso de ciclista entre calles de Bélgica con y sin pictogramas. No es una promesa sobre una calle o un trayecto concretos.

Defensive Pedal calcula rutas en bici que evitan las calles de riesgo alto. Gratis en [iPhone y Android](https://smartlinkg.vercel.app/get).

## Preguntas relacionadas

- [¿Son más seguros los carriles bici pintados que no tener carril bici?](https://defensivepedal.tech/es/guides/son-mas-seguros-los-carriles-bici-pintados/)

- [¿Puede un carril bici ser más peligroso que la calzada?](https://defensivepedal.tech/es/guides/carril-bici-mas-peligroso-que-la-calzada/)

- [¿Reducen los carriles bici las lesiones graves?](https://defensivepedal.tech/es/guides/reducen-los-carriles-bici-las-lesiones-graves/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Fuentes

- Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (§3.9, análisis por factores, tabla 6)

- Cómo puntúa Defensive Pedal el riesgo de las calles: defensivepedal.tech/methodology

- Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (validación en cinco países; §3.8 sobre los cruces)

- Prueba de rutas de Defensive Pedal: 10.149 trayectos entre puntos aleatorios de ciudades rumanas (defensivepedal.tech)

- Mapas de riesgo de Defensive Pedal (map.defensivepedal.com) y descripción de la app (defensivepedal.tech), comprobados el 7 de diciembre de 2026

© 2026 Antifragil SRL · [Inicio](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guías](https://defensivepedal.tech/es/guides/) · [Apps](https://defensivepedal.tech/es/apps/) · [Metodología](https://defensivepedal.tech/methodology) · [Quiénes somos](https://defensivepedal.tech/about) · [Privacidad](https://defensivepedal.tech/privacy) · [Condiciones](https://defensivepedal.tech/terms) · [Novedades (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/guides/senken-fahrradpiktogramme-das-risiko/) · [English](https://defensivepedal.tech/guides/do-sharrows-make-a-street-lower-risk-for-cyclists/) · [Français](https://defensivepedal.tech/fr/guides/doubles-chevrons-velo-rue-moins-risquee/) · [Română](https://defensivepedal.tech/ro/guides/marcajele-sharrow-reduc-riscul-strazii/)

Source: https://defensivepedal.tech/es/guides/pictogramas-de-bici-en-la-calzada-menos-riesgo/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/es/guides/pictogramas-de-bici-en-la-calzada-menos-riesgo/#article","headline":"¿Reducen los pictogramas de bici en la calzada el riesgo de una calle?","description":"En parte, para quien va en bici. Un pictograma de bici (sharrow) es un símbolo de bicicleta pintado en un carril que se comparte con los coches. En el modelo de Defensive Pedal, nuestra app, baja la valoración de una calle, menos que un carril separado. En Bélgica, esas calles tuvieron menos heridos graves: razón de tasas 0,39, una asociación.","inLanguage":"es","mainEntityOfPage":"https://defensivepedal.tech/es/guides/pictogramas-de-bici-en-la-calzada-menos-riesgo/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-08","dateModified":"2026-12-08"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/es/guides/pictogramas-de-bici-en-la-calzada-menos-riesgo/#faq","mainEntity":[{"@type":"Question","name":"¿Reducen los pictogramas de bici en la calzada el riesgo de una calle?","acceptedAnswer":{"@type":"Answer","text":"En parte, para quien va en bici. Un pictograma de bici (sharrow) es un símbolo de bicicleta pintado en un carril que se comparte con los coches. En el modelo de Defensive Pedal, nuestra app, baja la valoración de una calle, menos que un carril separado. En Bélgica, esas calles tuvieron menos heridos graves: razón de tasas 0,39, una asociación."}},{"@type":"Question","name":"¿Qué es exactamente un pictograma de bici en la calzada?","acceptedAnswer":{"@type":"Answer","text":"Es un símbolo de bicicleta pintado sobre el asfalto, dentro de un carril de circulación normal. Ninguna línea te reserva un espacio: coches y bicis usan el mismo carril. Nuestras valoraciones leen las características de la calle en OpenStreetMap, donde los voluntarios registran este marcaje como carril compartido. Donde nadie lo ha cartografiado, nuestro modelo no lo ve."}},{"@type":"Question","name":"¿Les da nuestro modelo algún crédito?","acceptedAnswer":{"@type":"Answer","text":"Sí. Los pictogramas de bici en la calzada bajan la valoración de riesgo de una calle en nuestro modelo. Mantuvimos ese crédito en parte por el resultado de Bélgica que se describe más abajo. Sigue siendo una decisión de diseño. Nuestra comprobación con los registros de siniestros probó la puntuación en conjunto, no cada tipo de carril por separado, así que el crédito de los pictogramas no está demostrado por sí solo."}},{"@type":"Question","name":"¿Cómo se comparan con un carril separado?","acceptedAnswer":{"@type":"Answer","text":"Un carril separado de los coches por un bordillo o una barrera recibe más crédito que los pictogramas. En un carril separado, el tráfico de al lado deja de contar en la valoración. Con pictogramas circulas en el mismo carril que ese tráfico, así que su velocidad y su volumen cuentan por completo, y son los que más pesan entre los más de 100 factores que valoramos. En una calle tranquila, los pictogramas bajan una valoración que ya es baja. En una calle rápida y con mucho tráfico la bajan un poco, y la calle puede seguir en riesgo alto. Nuestra guía sobre los carriles bici pintados explica por qué la velocidad pesa tanto para la pintura."}},{"@type":"Question","name":"¿Qué mostraron los datos de siniestros de Bélgica?","acceptedAnswer":{"@type":"Answer","text":"Nuestro estudio de validación, Severity Without Frequency (en inglés), cruza los registros oficiales de siniestros con contadores de bicis de cinco países y prueba también factores sueltos. En Bélgica, las calles con pictogramas tuvieron una tasa menor de heridos graves o muertos por paso de ciclista: una razón de tasas de 0,39. Con el mismo número de ciclistas pasando, son unos 39 heridos graves o muertos por cada 100 en las calles sin ellos. El margen de error va de 0,19 a 0,79, así que el tamaño de la diferencia es muy incierto. El resultado viene solo de Bélgica. El artículo no informa de una comprobación por tipo de vía para este factor, de modo que los pictogramas quizá marquen en parte calles más tranquilas. Nuestra guía sobre los carriles bici y las lesiones graves muestra cuánto puede cambiar un resultado esa comprobación. No tenemos ningún estudio externo sobre estos pictogramas que podamos citar."}},{"@type":"Question","name":"¿Pueden los pictogramas empeorar una calle?","acceptedAnswer":{"@type":"Answer","text":"En nuestras valoraciones, no: solo bajan una valoración. Nuestra página sobre los carriles que podrían ser peores que la calzada entra en más detalle. Para ver cómo sale una calle con pictogramas, abre el mapa gratuito de riesgo calle por calle, disponible para 13 ciudades en map.defensivepedal.com. En la app eliges cuánto te desvías por una calle más tranquila, y te explica por qué una ruta es de menor riesgo."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/es/guides/pictogramas-de-bici-en-la-calzada-menos-riesgo/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Inicio","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Guías","item":"https://defensivepedal.tech/es/guides/"},{"@type":"ListItem","position":3,"name":"¿Reducen los pictogramas de bici en la calzada el riesgo de una calle?","item":"https://defensivepedal.tech/es/guides/pictogramas-de-bici-en-la-calzada-menos-riesgo/"}]}]}
```
