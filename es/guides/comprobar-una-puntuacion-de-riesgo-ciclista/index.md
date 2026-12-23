---
title: "¿Cómo puede una ciudad comprobar si una puntuación de riesgo ciclista es fiable?"
description: "Comparándola con los heridos graves por trayecto, no con el número de siniestros por calle: hacen falta registros oficiales de siniestros y aforos ciclistas en las mismas calles. Lo hicimos con la puntuación de Defensive Pedal, nuestra app, con unos 4.000 millones de trayectos ante 2.034 puntos de aforo de cinco países, y publicamos también lo que falló."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# ¿Cómo puede una ciudad comprobar si una puntuación de riesgo ciclista es fiable?

Comparándola con los heridos graves por trayecto, no con el número de siniestros por calle: hacen falta registros oficiales de siniestros y aforos ciclistas en las mismas calles. Lo hicimos con la puntuación de Defensive Pedal, nuestra app, con unos 4.000 millones de trayectos ante 2.034 puntos de aforo de cinco países, y publicamos también lo que falló.

Actualizado el 23 de diciembre de 2026 · Victor Rotariu · [Cómo se calcula la puntuación](https://defensivepedal.tech/methodology) (en inglés)

## ¿Por qué no comparar la puntuación con un mapa de siniestros?

Un recuento por calle mezcla el riesgo con el número de ciclistas que pasan por ella. Además, las cifras son pequeñas: en los datos que usamos, alrededor de 2.034 puntos de aforo se registraron 1.169 siniestros con heridos graves o muertos, de media menos de uno por punto.

Así que divide por la exposición. Con aforos ciclistas en las mismas calles, puedes comparar los heridos graves por trayecto en las calles que una puntuación valora con riesgo alto y en las que valora con riesgo bajo. Nuestra [guía sobre contar siniestros](https://defensivepedal.tech/es/guides/por-que-contar-accidentes-no-mide-la-seguridad-en-bici/) explica el problema de los recuentos brutos.

## ¿Qué resultado debe usar la comprobación?

Prueba por separado con qué frecuencia ocurren los siniestros y con qué gravedad acaban, porque una puntuación puede aprobar una prueba y suspender la otra.

Para nuestra puntuación probamos las dos. Predice la gravedad de un siniestro, no si ocurre. En los registros oficiales de Alemania, Suiza, Bélgica, Francia y España, los ciclistas sufrieron lesiones graves unas dos veces más a menudo por trayecto en las vías que la puntuación valora peor que en las que valora mejor ([Severity Without Frequency](https://doi.org/10.5281/zenodo.23051502), en inglés).

## ¿Hay que comprobar por separado calles y cruces?

Sí. En la UE, en 2023, el 33 % de los ciclistas fallecidos murió en un cruce, frente al 17 % del resto de víctimas mortales, según la [ficha de la Comisión Europea sobre ciclistas de 2025](https://road-safety.transport.ec.europa.eu/document/download/b1bce0bf-0761-4083-ac84-206b7ee82362_en?filename=ff_cyclists_20251216.pdf) (en inglés). Una puntuación probada en un solo tipo de lugar dice poco del otro.

Nuestra comprobación con los registros de siniestros confirmó la relación de la puntuación con las lesiones graves a lo largo de las calles; en los cruces no pudo confirmarla (1.320 puntos). El tipo de cruce entra igualmente en cada puntuación, así que el límite está en la comprobación.

## ¿Mide la puntuación algo más que el tamaño de la vía?

Compruébala después de tener en cuenta el tipo de vía: las vías grandes llevan tráfico rápido, y cualquier puntuación que las valore alto parecerá buena. En los datos de Alemania y Bélgica, las vías donde los ciclistas deben usar el carril lateral tenían más heridos graves (razones de tasas 1,84 y 2,07), y la diferencia desapareció al tener en cuenta el tipo de vía. Las calles alemanas con infraestructura ciclista de cualquier tipo tenían alrededor de un tercio menos de heridos graves o muertos por paso de ciclista (0,64), y ese resultado se mantuvo tras el mismo control.

Luego revisa los factores uno a uno. En nuestro modelo, las pendientes fuertes y el firme en mal estado suben la puntuación, pero la comprobación no halló una relación medible con las lesiones, así que no los presentamos como confirmados.

## ¿Qué debe preguntar una ciudad antes de fiarse de una puntuación?

- ¿Qué resultado se probó: con qué frecuencia ocurren los siniestros, con qué gravedad acaban, o ambos?

- ¿Se calcularon los resultados por trayecto, con aforos ciclistas?

- ¿Se probaron calles y cruces por separado?

- ¿Se mantuvo el resultado tras tener en cuenta el tipo de vía?

- ¿En qué países y con qué datos?

- ¿Se publican los resultados que fallaron junto a los que se mantuvieron?

Los nuestros: cinco países, 13 regiones, publicados con un DOI (10.5281/zenodo.23051502) y resumidos en nuestra [página de metodología](https://defensivepedal.tech/methodology) (en inglés). Los datos de siniestros no forman parte de nuestro modelo, así que sirven como prueba independiente.

## Lo que esta página no te dice

- Hacemos Defensive Pedal y vendemos este trabajo a ciudades, así que lee lo que dice de nuestra puntuación como la opinión de quien la hizo.

- La puntuación predice la gravedad de un siniestro, no si ocurre. Nuestra comprobación con registros de siniestros confirmó su relación con las lesiones graves a lo largo de las calles; en los cruces no pudo confirmarla (1.320 puntos).

- Son asociaciones, no causas. Nada demuestra todavía que cambiar la ruta de un ciclista, o rehacer una calle, cambie lo que ocurre.

- Fuera de los cinco países, incluidos el Reino Unido y Rumanía, la puntuación no se ha comprobado con datos de siniestros.

- Nuestra prueba aparte de rutas se hizo en ciudades rumanas, solo con Google Maps.

- El casco, las luces, las normas de tráfico y la prioridad quedan fuera: las normas cambian de un país a otro y no tenemos datos propios sobre ellas.

## Preguntas frecuentes

**¿Qué necesita una ciudad para hacer esta comprobación?** Dos cosas en las mismas calles: registros oficiales de siniestros que anoten la gravedad de cada lesión, y aforos ciclistas.

**¿Una puntuación validada demuestra que un carril nuevo ayudará?** No. Una comprobación como la nuestra muestra asociaciones, no causas.

Defensive Pedal calcula rutas en bici que evitan las calles de riesgo alto. Gratis en [iPhone y Android](https://smartlinkg.vercel.app/get).

## Preguntas relacionadas

- [¿Por qué no se puede medir la seguridad en bici solo contando accidentes?](https://defensivepedal.tech/es/guides/por-que-contar-accidentes-no-mide-la-seguridad-en-bici/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Fuentes

- Rotariu V. (2026). Severity Without Frequency: A Multi-Country Validation of a Cycling Routing Risk Score. Zenodo. DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502); tabla de validación en defensivepedal.tech/methodology (en inglés)

- Rotariu V. (2026). Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (§3.8 sobre cruces)

- Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502) (§3.9)

- Severity Without Frequency, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502); Cómo puntúa Defensive Pedal el riesgo de las calles: defensivepedal.tech/methodology (en inglés)

- Comisión Europea, Observatorio Europeo de Seguridad Vial, 'Facts and Figures: Cyclists', edición 2025 (datos de 2023), en inglés. road-safety.transport.ec.europa.eu

- Cómo puntúa Defensive Pedal el riesgo de las calles: defensivepedal.tech/methodology (en inglés)

© 2026 Antifragil SRL · [Inicio](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guías](https://defensivepedal.tech/es/guides/) · [Apps](https://defensivepedal.tech/es/apps/) · [Metodología](https://defensivepedal.tech/methodology) · [Quiénes somos](https://defensivepedal.tech/about) · [Privacidad](https://defensivepedal.tech/privacy) · [Condiciones](https://defensivepedal.tech/terms) · [Novedades (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/guides/risikoscore-radverkehr-pruefen/) · [English](https://defensivepedal.tech/guides/how-to-check-a-cycling-risk-score/) · [Français](https://defensivepedal.tech/fr/guides/verifier-un-score-de-risque-velo/) · [Română](https://defensivepedal.tech/ro/guides/cum-verifici-un-scor-de-risc-pentru-biciclisti/)

Source: https://defensivepedal.tech/es/guides/comprobar-una-puntuacion-de-riesgo-ciclista/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/es/guides/comprobar-una-puntuacion-de-riesgo-ciclista/#article","headline":"¿Cómo puede una ciudad comprobar si una puntuación de riesgo ciclista es fiable?","description":"Comparándola con los heridos graves por trayecto, no con el número de siniestros por calle: hacen falta registros oficiales de siniestros y aforos ciclistas en las mismas calles. Lo hicimos con la puntuación de Defensive Pedal, nuestra app, con unos 4.000 millones de trayectos ante 2.034 puntos de aforo de cinco países, y publicamos también lo que falló.","inLanguage":"es","mainEntityOfPage":"https://defensivepedal.tech/es/guides/comprobar-una-puntuacion-de-riesgo-ciclista/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-23","dateModified":"2026-12-23"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/es/guides/comprobar-una-puntuacion-de-riesgo-ciclista/#faq","mainEntity":[{"@type":"Question","name":"¿Cómo puede una ciudad comprobar si una puntuación de riesgo ciclista es fiable?","acceptedAnswer":{"@type":"Answer","text":"Comparándola con los heridos graves por trayecto, no con el número de siniestros por calle: hacen falta registros oficiales de siniestros y aforos ciclistas en las mismas calles. Lo hicimos con la puntuación de Defensive Pedal, nuestra app, con unos 4.000 millones de trayectos ante 2.034 puntos de aforo de cinco países, y publicamos también lo que falló."}},{"@type":"Question","name":"¿Por qué no comparar la puntuación con un mapa de siniestros?","acceptedAnswer":{"@type":"Answer","text":"Un recuento por calle mezcla el riesgo con el número de ciclistas que pasan por ella. Además, las cifras son pequeñas: en los datos que usamos, alrededor de 2.034 puntos de aforo se registraron 1.169 siniestros con heridos graves o muertos, de media menos de uno por punto. Así que divide por la exposición. Con aforos ciclistas en las mismas calles, puedes comparar los heridos graves por trayecto en las calles que una puntuación valora con riesgo alto y en las que valora con riesgo bajo. Nuestra guía sobre contar siniestros explica el problema de los recuentos brutos."}},{"@type":"Question","name":"¿Qué resultado debe usar la comprobación?","acceptedAnswer":{"@type":"Answer","text":"Prueba por separado con qué frecuencia ocurren los siniestros y con qué gravedad acaban, porque una puntuación puede aprobar una prueba y suspender la otra. Para nuestra puntuación probamos las dos. Predice la gravedad de un siniestro, no si ocurre. En los registros oficiales de Alemania, Suiza, Bélgica, Francia y España, los ciclistas sufrieron lesiones graves unas dos veces más a menudo por trayecto en las vías que la puntuación valora peor que en las que valora mejor (Severity Without Frequency, en inglés)."}},{"@type":"Question","name":"¿Hay que comprobar por separado calles y cruces?","acceptedAnswer":{"@type":"Answer","text":"Sí. En la UE, en 2023, el 33 % de los ciclistas fallecidos murió en un cruce, frente al 17 % del resto de víctimas mortales, según la ficha de la Comisión Europea sobre ciclistas de 2025 (en inglés). Una puntuación probada en un solo tipo de lugar dice poco del otro. Nuestra comprobación con los registros de siniestros confirmó la relación de la puntuación con las lesiones graves a lo largo de las calles; en los cruces no pudo confirmarla (1.320 puntos). El tipo de cruce entra igualmente en cada puntuación, así que el límite está en la comprobación."}},{"@type":"Question","name":"¿Mide la puntuación algo más que el tamaño de la vía?","acceptedAnswer":{"@type":"Answer","text":"Compruébala después de tener en cuenta el tipo de vía: las vías grandes llevan tráfico rápido, y cualquier puntuación que las valore alto parecerá buena. En los datos de Alemania y Bélgica, las vías donde los ciclistas deben usar el carril lateral tenían más heridos graves (razones de tasas 1,84 y 2,07), y la diferencia desapareció al tener en cuenta el tipo de vía. Las calles alemanas con infraestructura ciclista de cualquier tipo tenían alrededor de un tercio menos de heridos graves o muertos por paso de ciclista (0,64), y ese resultado se mantuvo tras el mismo control. Luego revisa los factores uno a uno. En nuestro modelo, las pendientes fuertes y el firme en mal estado suben la puntuación, pero la comprobación no halló una relación medible con las lesiones, así que no los presentamos como confirmados."}},{"@type":"Question","name":"¿Qué debe preguntar una ciudad antes de fiarse de una puntuación?","acceptedAnswer":{"@type":"Answer","text":"¿Qué resultado se probó: con qué frecuencia ocurren los siniestros, con qué gravedad acaban, o ambos? ¿Se calcularon los resultados por trayecto, con aforos ciclistas? ¿Se probaron calles y cruces por separado? ¿Se mantuvo el resultado tras tener en cuenta el tipo de vía? ¿En qué países y con qué datos? ¿Se publican los resultados que fallaron junto a los que se mantuvieron? Los nuestros: cinco países, 13 regiones, publicados con un DOI (10.5281/zenodo.23051502) y resumidos en nuestra página de metodología (en inglés). Los datos de siniestros no forman parte de nuestro modelo, así que sirven como prueba independiente."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/es/guides/comprobar-una-puntuacion-de-riesgo-ciclista/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Inicio","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Guías","item":"https://defensivepedal.tech/es/guides/"},{"@type":"ListItem","position":3,"name":"¿Cómo puede una ciudad comprobar si una puntuación de riesgo ciclista es fiable?","item":"https://defensivepedal.tech/es/guides/comprobar-una-puntuacion-de-riesgo-ciclista/"}]}]}
```
