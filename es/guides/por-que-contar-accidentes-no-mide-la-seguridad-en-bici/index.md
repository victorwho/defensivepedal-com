---
title: "¿Por qué no se puede medir la seguridad en bici solo contando accidentes?"
description: "Un simple recuento de accidentes confunde una calle con mucho uso con una calle de riesgo y cuenta igual los siniestros leves y los graves. Medido por trayecto, en datos oficiales de 5 países europeos, los ciclistas sufrieron lesiones graves aproximadamente el doble de veces en las vías peor valoradas por Defensive Pedal, nuestra app, que en las mejor valoradas."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# ¿Por qué no se puede medir la seguridad en bici solo contando accidentes?

Un simple recuento de accidentes confunde una calle con mucho uso con una calle de riesgo y cuenta igual los siniestros leves y los graves. Medido por trayecto, en datos oficiales de 5 países europeos, los ciclistas sufrieron lesiones graves aproximadamente el doble de veces en las vías peor valoradas por Defensive Pedal, nuestra app, que en las mejor valoradas.

Actualizado el 7 de diciembre de 2026 · Victor Rotariu · [Cómo se calcula la puntuación](https://defensivepedal.tech/methodology) (en inglés)

## ¿Por qué una calle con mucho uso registra más accidentes?

Porque en ella se hacen más trayectos. Toma dos calles en las que cada trayecto tiene el mismo riesgo, una mucho más concurrida. La más concurrida registrará más siniestros, simplemente porque pasa más gente por ella, y una clasificación por número de accidentes la dará por peor.

También ocurre al revés. Una vía rápida por la que van pocos ciclistas puede registrar pocos siniestros y parecer tranquila en un mapa de accidentes, aunque cada trayecto por ella tenga más riesgo.

## ¿Qué cambia al medir por trayecto?

Divide las lesiones de una calle entre el número de trayectos en bici que pasan por ella. Para eso hace falta un segundo conjunto de datos: cuánta gente circula de verdad por allí.

Para comprobar nuestra puntuación, emparejamos 2.034 puntos de conteo de bicis, en 13 regiones, con los siniestros registrados a su alrededor; esos puntos contaron unos 4.000 millones de pasos en bici.

## ¿Por qué importa la gravedad de un siniestro?

Un recuento suma cada siniestro como uno, así que una caída que acaba en un moratón pesa lo mismo que una colisión que acaba en el hospital.

La velocidad explica buena parte de esa diferencia. Según la [nota descriptiva de la OMS sobre traumatismos por el tránsito](https://www.who.int/news-room/fact-sheets/detail/road-traffic-injuries) (2026), cada aumento del 1 % en la velocidad media supone un aumento del 4 % del riesgo de siniestro mortal y del 3 % del de siniestro grave. Las calles que nuestro modelo valora con mayor riesgo suelen tener un límite de 50 km/h o más, varios carriles, tráfico intenso y camiones.

## ¿Qué mostró la comprobación con los registros de siniestros?

Probamos la puntuación con registros oficiales de siniestros de cinco países: Alemania, Suiza, Bélgica, Francia y España. Los datos reúnen más de 10.000 siniestros, de los que 1.169 fueron graves o mortales. En las vías que la puntuación valora peor, los ciclistas sufrieron lesiones graves aproximadamente el doble de veces por trayecto que en las que valora mejor.

La puntuación predice la gravedad de un siniestro, no si llega a ocurrir. Nuestra comprobación con los registros de siniestros confirmó la relación de la puntuación con las lesiones graves a lo largo de las calles; en los cruces no pudo confirmarla (1.320 puntos). Aun así, el tipo de cruce forma parte de cada valoración. El análisis completo se ha publicado como [Severity Without Frequency](https://doi.org/10.5281/zenodo.23051502) (en inglés).

## ¿Están completos los registros de siniestros?

No. El [informe del ETSC sobre la bici en Europa](https://etsc.eu/wp-content/uploads/PINFLASH_50_FINAL.pdf) (abril de 2026, en inglés) trabaja con datos policiales y afirma que las cifras reales son más altas, porque los siniestros se registran de menos, sobre todo aquellos en los que no interviene ningún vehículo de motor.

Nuestra puntuación no sustituye a los registros de siniestros: con ellos la comprobamos.

## ¿Cómo lo uso al planificar un trayecto?

Fíjate en la calle y no en los accidentes marcados en ella: su velocidad y su tráfico dicen más sobre cómo acabaría un siniestro allí. Nuestra [guía para ir en bici con menos riesgo](https://defensivepedal.tech/es/guides/como-ir-en-bici-con-seguridad/) explica qué calles buscar.

Para 13 ciudades hay un mapa gratuito de riesgo calle a calle en [map.defensivepedal.com](https://map.defensivepedal.com/). En el resto, Defensive Pedal calcula las rutas según el riesgo de las calles en 31 países europeos. En una prueba aparte con 10.149 trayectos en ciudades rumanas, sus rutas tuvieron menor riesgo modelizado que las rutas en bici de Google Maps en 99 de cada 100.

## Lo que esta página no te dice

- Nosotros hacemos Defensive Pedal, así que lee lo que se dice de ella como la opinión de su creador.

- Nuestra puntuación de riesgo predice la gravedad de un siniestro, no si llega a ocurrir. Nuestra comprobación con datos de siniestros confirmó su relación con las lesiones graves a lo largo de las calles; en los cruces no pudo confirmarla (1.320 puntos).

- Son asociaciones, no causas. Nada demuestra todavía que cambiar la ruta de una persona cambie lo que le ocurre.

- La puntuación no sustituye a los registros de siniestros, y ninguna calle está libre de riesgo.

- La prueba de rutas se hizo en ciudades rumanas y compara un riesgo modelizado. Solo la hicimos frente a Google Maps.

- El casco, las luces, las normas de tráfico y la prioridad de paso quedan fuera: las normas cambian de un país a otro y no tenemos datos propios sobre ellos.

## Preguntas frecuentes

**¿Una calle sin siniestros registrados es de bajo riesgo?** No necesariamente. Puede que pocas personas circulen por ella o que sus siniestros no se hayan registrado.

**¿Puede la puntuación decirme dónde va a ocurrir un siniestro?** No. Predice la gravedad de un siniestro, no si llega a ocurrir.

Defensive Pedal calcula rutas en bici que evitan las calles de riesgo alto. Gratis en [iPhone y Android](https://smartlinkg.vercel.app/get).

## Preguntas relacionadas

- [¿Cómo voy en bici con seguridad?](https://defensivepedal.tech/es/guides/como-ir-en-bici-con-seguridad/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Fuentes

- Rotariu V. (2026). Severity Without Frequency: A Multi-Country Validation of a Cycling Routing Risk Score. Zenodo. DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502)

- How Defensive Pedal scores street risk (en inglés), tabla de validación: defensivepedal.tech/methodology

- How Defensive Pedal scores street risk (en inglés): defensivepedal.tech/methodology

- Organización Mundial de la Salud, nota descriptiva 'Road traffic injuries', 2026. who.int/news-room/fact-sheets/detail/road-traffic-injuries

- European Transport Safety Council, 'Improving the safety of cycling in Europe', PIN Flash Report 50, abril de 2026. etsc.eu/wp-content/uploads/PINFLASH_50_FINAL.pdf

- Prueba de rutas de Defensive Pedal: 10.149 trayectos entre puntos aleatorios de ciudades rumanas (defensivepedal.tech)

- Mapas de riesgo de Defensive Pedal (map.defensivepedal.com) y descripción de la app (defensivepedal.tech), consultados el 6 de diciembre de 2026

© 2026 Antifragil SRL · [Inicio](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guías](https://defensivepedal.tech/es/guides/) · [Apps](https://defensivepedal.tech/es/apps/) · [Metodología](https://defensivepedal.tech/methodology) · [Quiénes somos](https://defensivepedal.tech/about) · [Privacidad](https://defensivepedal.tech/privacy) · [Condiciones](https://defensivepedal.tech/terms) · [Novedades (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/guides/warum-unfallzahlen-die-sicherheit-beim-radfahren-nicht-messen/) · [English](https://defensivepedal.tech/guides/why-counting-crashes-doesnt-measure-cycling-safety/) · [Français](https://defensivepedal.tech/fr/guides/pourquoi-compter-les-accidents-ne-mesure-pas-la-securite-a-velo/) · [Română](https://defensivepedal.tech/ro/guides/de-ce-numararea-accidentelor-nu-masoara-siguranta/)

Source: https://defensivepedal.tech/es/guides/por-que-contar-accidentes-no-mide-la-seguridad-en-bici/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/es/guides/por-que-contar-accidentes-no-mide-la-seguridad-en-bici/#article","headline":"¿Por qué no se puede medir la seguridad en bici solo contando accidentes?","description":"Un simple recuento de accidentes confunde una calle con mucho uso con una calle de riesgo y cuenta igual los siniestros leves y los graves. Medido por trayecto, en datos oficiales de 5 países europeos, los ciclistas sufrieron lesiones graves aproximadamente el doble de veces en las vías peor valoradas por Defensive Pedal, nuestra app, que en las mejor valoradas.","inLanguage":"es","mainEntityOfPage":"https://defensivepedal.tech/es/guides/por-que-contar-accidentes-no-mide-la-seguridad-en-bici/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-07","dateModified":"2026-12-07"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/es/guides/por-que-contar-accidentes-no-mide-la-seguridad-en-bici/#faq","mainEntity":[{"@type":"Question","name":"¿Por qué no se puede medir la seguridad en bici solo contando accidentes?","acceptedAnswer":{"@type":"Answer","text":"Un simple recuento de accidentes confunde una calle con mucho uso con una calle de riesgo y cuenta igual los siniestros leves y los graves. Medido por trayecto, en datos oficiales de 5 países europeos, los ciclistas sufrieron lesiones graves aproximadamente el doble de veces en las vías peor valoradas por Defensive Pedal, nuestra app, que en las mejor valoradas."}},{"@type":"Question","name":"¿Por qué una calle con mucho uso registra más accidentes?","acceptedAnswer":{"@type":"Answer","text":"Porque en ella se hacen más trayectos. Toma dos calles en las que cada trayecto tiene el mismo riesgo, una mucho más concurrida. La más concurrida registrará más siniestros, simplemente porque pasa más gente por ella, y una clasificación por número de accidentes la dará por peor. También ocurre al revés. Una vía rápida por la que van pocos ciclistas puede registrar pocos siniestros y parecer tranquila en un mapa de accidentes, aunque cada trayecto por ella tenga más riesgo."}},{"@type":"Question","name":"¿Qué cambia al medir por trayecto?","acceptedAnswer":{"@type":"Answer","text":"Divide las lesiones de una calle entre el número de trayectos en bici que pasan por ella. Para eso hace falta un segundo conjunto de datos: cuánta gente circula de verdad por allí. Para comprobar nuestra puntuación, emparejamos 2.034 puntos de conteo de bicis, en 13 regiones, con los siniestros registrados a su alrededor; esos puntos contaron unos 4.000 millones de pasos en bici."}},{"@type":"Question","name":"¿Por qué importa la gravedad de un siniestro?","acceptedAnswer":{"@type":"Answer","text":"Un recuento suma cada siniestro como uno, así que una caída que acaba en un moratón pesa lo mismo que una colisión que acaba en el hospital. La velocidad explica buena parte de esa diferencia. Según la nota descriptiva de la OMS sobre traumatismos por el tránsito (2026), cada aumento del 1 % en la velocidad media supone un aumento del 4 % del riesgo de siniestro mortal y del 3 % del de siniestro grave. Las calles que nuestro modelo valora con mayor riesgo suelen tener un límite de 50 km/h o más, varios carriles, tráfico intenso y camiones."}},{"@type":"Question","name":"¿Qué mostró la comprobación con los registros de siniestros?","acceptedAnswer":{"@type":"Answer","text":"Probamos la puntuación con registros oficiales de siniestros de cinco países: Alemania, Suiza, Bélgica, Francia y España. Los datos reúnen más de 10.000 siniestros, de los que 1.169 fueron graves o mortales. En las vías que la puntuación valora peor, los ciclistas sufrieron lesiones graves aproximadamente el doble de veces por trayecto que en las que valora mejor. La puntuación predice la gravedad de un siniestro, no si llega a ocurrir. Nuestra comprobación con los registros de siniestros confirmó la relación de la puntuación con las lesiones graves a lo largo de las calles; en los cruces no pudo confirmarla (1.320 puntos). Aun así, el tipo de cruce forma parte de cada valoración. El análisis completo se ha publicado como Severity Without Frequency (en inglés)."}},{"@type":"Question","name":"¿Están completos los registros de siniestros?","acceptedAnswer":{"@type":"Answer","text":"No. El informe del ETSC sobre la bici en Europa (abril de 2026, en inglés) trabaja con datos policiales y afirma que las cifras reales son más altas, porque los siniestros se registran de menos, sobre todo aquellos en los que no interviene ningún vehículo de motor. Nuestra puntuación no sustituye a los registros de siniestros: con ellos la comprobamos."}},{"@type":"Question","name":"¿Cómo lo uso al planificar un trayecto?","acceptedAnswer":{"@type":"Answer","text":"Fíjate en la calle y no en los accidentes marcados en ella: su velocidad y su tráfico dicen más sobre cómo acabaría un siniestro allí. Nuestra guía para ir en bici con menos riesgo explica qué calles buscar. Para 13 ciudades hay un mapa gratuito de riesgo calle a calle en map.defensivepedal.com. En el resto, Defensive Pedal calcula las rutas según el riesgo de las calles en 31 países europeos. En una prueba aparte con 10.149 trayectos en ciudades rumanas, sus rutas tuvieron menor riesgo modelizado que las rutas en bici de Google Maps en 99 de cada 100."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/es/guides/por-que-contar-accidentes-no-mide-la-seguridad-en-bici/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Inicio","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Guías","item":"https://defensivepedal.tech/es/guides/"},{"@type":"ListItem","position":3,"name":"¿Por qué no se puede medir la seguridad en bici solo contando accidentes?","item":"https://defensivepedal.tech/es/guides/por-que-contar-accidentes-no-mide-la-seguridad-en-bici/"}]}]}
```
