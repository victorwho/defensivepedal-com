---
title: "¿Puede Claude planificar una ruta en bici con Defensive Pedal?"
description: "Sí, con un conector gratuito. Defensive Pedal, nuestra app de bici, tiene un conector para Claude en https://defensivepedal.tech/mcp. Una vez añadido, Claude puede planificar una ruta de menor riesgo y una ruta rápida entre dos lugares de 31 países europeos, y consultar 300 ciudades del Pedalability Index. No necesitas cuenta."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# ¿Puede Claude planificar una ruta en bici con Defensive Pedal?

Sí, con un conector gratuito. Defensive Pedal, nuestra app de bici, tiene un conector para Claude en https://defensivepedal.tech/mcp. Una vez añadido, Claude puede planificar una ruta de menor riesgo y una ruta rápida entre dos lugares de 31 países europeos, y consultar 300 ciudades del Pedalability Index. No necesitas cuenta.

Actualizado el 27 de diciembre de 2026 · Victor Rotariu · [Cómo se calcula la puntuación](https://defensivepedal.tech/methodology) (en inglés)

## ¿Cómo lo añado?

No aparece en el directorio de conectores de Claude, así que Claude no te lo sugerirá. Lo añades una vez:

- En Claude, abre la página de conectores (claude.ai/customize/connectors).

- Elige **+ Add** y luego **Add custom connector**.

- Pega https://defensivepedal.tech/mcp y confirma.

No hay que iniciar sesión en ningún sitio. Poder añadirlo depende de tu plan de Claude: según [el centro de ayuda de Anthropic](https://support.claude.com/en/articles/11175166-getting-started-with-custom-connectors-using-remote-mcp) (en inglés), todos los planes admiten conectores personalizados, Free incluido, con uno solo en una cuenta Free. En los planes Team y Enterprise, primero lo añade un propietario.

## ¿Qué le puedo pedir?

Tres peticiones para pegar:

- «Con Defensive Pedal, planifica una ruta en bici de menor riesgo desde la Puerta del Sol hasta la estación de Atocha, en Madrid».

- «Con Defensive Pedal, planifica una ruta en bici desde la plaza de España de Sevilla hasta la estación de Santa Justa, sin caminos sin asfaltar».

- «Con Defensive Pedal, ¿qué puntuación tiene Valencia en el Pedalability Index y cómo se compara con Zaragoza?».

Los lugares pueden ser nombres, direcciones, códigos postales o puntos de referencia, con la grafía local. También puedes pedir que evite las cuestas.

## ¿Qué recibo?

Para un trayecto: la ruta de menor riesgo y una ruta rápida en bici para comparar, cada una con distancia, tiempo y metros por vías de riesgo alto, y una frase breve sobre la diferencia. Claude muestra un mapa en el chat y un enlace que abre la ruta en routes.defensivepedal.com y en la app.

Para una ciudad: sus cifras publicadas en el [Pedalability Index 2026](https://defensivepedal.tech/pedalability-index/) (en inglés), que compara 300 ciudades europeas (una puntuación más alta significa menor riesgo evaluado), o la comparación de dos ciudades.

## ¿Qué no puede hacer el conector?

- Planificar trayectos de más de 100 km en línea recta, o fuera de los 31 países cubiertos.

- Dar nombres de calles: la ruta se ve en el mapa.

- Dar tiempos realistas: ambos son la distancia a 15 km/h, sin contar cuestas ni paradas.

- Pasar por ferris o por túneles prohibidos a las bicis.

- Corregir cualquier error de escritura: un nombre mal escrito puede dar otro lugar, así que comprueba el origen y el destino de la respuesta.

- Responder siempre: todos los usuarios comparten un límite diario de rutas, así que puede no estar disponible durante un rato.

En algunos trayectos cortos la ruta de menor riesgo no mejora la rápida, y la respuesta lo dice. Claude redacta la respuesta final, así que puede expresarlo de otra forma que la app.

## ¿Qué pasa con los lugares que escribo?

Claude envía los nombres de los lugares al conector. La ruta planificada se guarda 30 días para que su enlace funcione, y la página compartida oculta el primer y el último tramo de la línea. Un trayecto muy corto no tiene enlace, porque sus extremos no se podrían ocultar.

## ¿Cuándo es mejor la app?

Cuando pedaleas. El conector planifica una ruta, pero no te guía. La app te guía giro a giro, muestra avisos de peligro durante el trayecto y puede cambiar la ruta en marcha. Allí también decides cuánto rodeo aceptas por una calle más tranquila.

## Lo que esta página no te dice

- Nosotros hacemos Defensive Pedal y el conector, así que lee esta página como la opinión de su creador.

- Probamos el conector con un cliente automatizado (30 rutas, 39 consultas de ciudades), corregimos lo que encontramos y lo usamos en Claude. No lo hemos probado en ningún otro asistente.

- Nuestra prueba de rutas, 10.149 trayectos entre puntos aleatorios de ciudades rumanas, comparó un riesgo modelizado solo frente a Google Maps.

- Nuestra puntuación de riesgo predice la gravedad de un siniestro, no si llega a ocurrir. Nuestra comprobación con datos de siniestros confirmó su relación con las lesiones graves a lo largo de las calles; en los cruces no pudo confirmarla (1.320 puntos).

- Esa comprobación usó datos oficiales de Alemania, Suiza, Bélgica, Francia y España. En otros países la puntuación no se ha comprobado con datos de siniestros.

- Son asociaciones, no causas. Nada demuestra todavía que cambiar la ruta de una persona cambie lo que le ocurre.

- El casco, las luces y las normas de tráfico no se tratan aquí: las normas cambian de un país a otro y no tenemos datos propios sobre ellas.

## Preguntas frecuentes

**¿Funciona en ChatGPT o Gemini?** No tenemos conector para ellos, y el nuestro solo lo hemos probado en Claude. Más sobre los asistentes en general en nuestra página sobre [si un asistente de IA puede planificarte una ruta](https://defensivepedal.tech/es/apps/asistente-ia-ruta-bici/).

**¿El conector es gratis?** Sí. Lo que cueste Claude depende de tu plan.

Defensive Pedal calcula rutas en bici que evitan las calles de riesgo alto. Gratis en [iPhone y Android](https://smartlinkg.vercel.app/get).

## Preguntas relacionadas

- [¿Puede ChatGPT u otro asistente de IA planificarme una ruta en bici segura?](https://defensivepedal.tech/es/apps/asistente-ia-ruta-bici/)

- [Pedalability Index 2026: 300 European cities ranked by cycling risk](https://defensivepedal.tech/pedalability-index/)

- [How Defensive Pedal scores street risk](https://defensivepedal.tech/methodology)

## Fuentes

- Conector de Defensive Pedal para Claude (defensivepedal.tech/mcp), comprobado el 25 y el 26 de diciembre de 2026

- Anthropic, 'Getting started with custom connectors using remote MCP', Claude Help Center (en inglés), support.claude.com/en/articles/11175166, leído el 26 de diciembre de 2026

- Descripción de la app Defensive Pedal (defensivepedal.tech), comprobada el 7 de diciembre de 2026

- Prueba de rutas de Defensive Pedal: 10.149 trayectos entre puntos aleatorios de ciudades rumanas (defensivepedal.tech)

- Rotariu V. (2026). Severity Without Frequency: A Multi-Country Validation of a Cycling Routing Risk Score. Zenodo. DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502)

© 2026 Antifragil SRL · [Inicio](https://defensivepedal.tech/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Guías](https://defensivepedal.tech/es/guides/) · [Apps](https://defensivepedal.tech/es/apps/) · [Metodología](https://defensivepedal.tech/methodology) · [Quiénes somos](https://defensivepedal.tech/about) · [Privacidad](https://defensivepedal.tech/privacy) · [Condiciones](https://defensivepedal.tech/terms) · [Novedades (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/apps/claude-fahrradroute/) · [English](https://defensivepedal.tech/apps/can-claude-plan-a-bike-route/) · [Français](https://defensivepedal.tech/fr/apps/claude-itineraire-velo/) · [Română](https://defensivepedal.tech/ro/apps/claude-traseu-bicicleta/)

Source: https://defensivepedal.tech/es/apps/claude-ruta-bici/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/es/apps/claude-ruta-bici/#article","headline":"¿Puede Claude planificar una ruta en bici con Defensive Pedal?","description":"Sí, con un conector gratuito. Defensive Pedal, nuestra app de bici, tiene un conector para Claude en https://defensivepedal.tech/mcp. Una vez añadido, Claude puede planificar una ruta de menor riesgo y una ruta rápida entre dos lugares de 31 países europeos, y consultar 300 ciudades del Pedalability Index. No necesitas cuenta.","inLanguage":"es","mainEntityOfPage":"https://defensivepedal.tech/es/apps/claude-ruta-bici/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-27","dateModified":"2026-12-27"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/es/apps/claude-ruta-bici/#faq","mainEntity":[{"@type":"Question","name":"¿Puede Claude planificar una ruta en bici con Defensive Pedal?","acceptedAnswer":{"@type":"Answer","text":"Sí, con un conector gratuito. Defensive Pedal, nuestra app de bici, tiene un conector para Claude en https://defensivepedal.tech/mcp. Una vez añadido, Claude puede planificar una ruta de menor riesgo y una ruta rápida entre dos lugares de 31 países europeos, y consultar 300 ciudades del Pedalability Index. No necesitas cuenta."}},{"@type":"Question","name":"¿Cómo lo añado?","acceptedAnswer":{"@type":"Answer","text":"No aparece en el directorio de conectores de Claude, así que Claude no te lo sugerirá. Lo añades una vez: En Claude, abre la página de conectores (claude.ai/customize/connectors). Elige + Add y luego Add custom connector. Pega https://defensivepedal.tech/mcp y confirma. No hay que iniciar sesión en ningún sitio. Poder añadirlo depende de tu plan de Claude: según el centro de ayuda de Anthropic (en inglés), todos los planes admiten conectores personalizados, Free incluido, con uno solo en una cuenta Free. En los planes Team y Enterprise, primero lo añade un propietario."}},{"@type":"Question","name":"¿Qué le puedo pedir?","acceptedAnswer":{"@type":"Answer","text":"Tres peticiones para pegar: «Con Defensive Pedal, planifica una ruta en bici de menor riesgo desde la Puerta del Sol hasta la estación de Atocha, en Madrid». «Con Defensive Pedal, planifica una ruta en bici desde la plaza de España de Sevilla hasta la estación de Santa Justa, sin caminos sin asfaltar». «Con Defensive Pedal, ¿qué puntuación tiene Valencia en el Pedalability Index y cómo se compara con Zaragoza?». Los lugares pueden ser nombres, direcciones, códigos postales o puntos de referencia, con la grafía local. También puedes pedir que evite las cuestas."}},{"@type":"Question","name":"¿Qué recibo?","acceptedAnswer":{"@type":"Answer","text":"Para un trayecto: la ruta de menor riesgo y una ruta rápida en bici para comparar, cada una con distancia, tiempo y metros por vías de riesgo alto, y una frase breve sobre la diferencia. Claude muestra un mapa en el chat y un enlace que abre la ruta en routes.defensivepedal.com y en la app. Para una ciudad: sus cifras publicadas en el Pedalability Index 2026 (en inglés), que compara 300 ciudades europeas (una puntuación más alta significa menor riesgo evaluado), o la comparación de dos ciudades."}},{"@type":"Question","name":"¿Qué no puede hacer el conector?","acceptedAnswer":{"@type":"Answer","text":"Planificar trayectos de más de 100 km en línea recta, o fuera de los 31 países cubiertos. Dar nombres de calles: la ruta se ve en el mapa. Dar tiempos realistas: ambos son la distancia a 15 km/h, sin contar cuestas ni paradas. Pasar por ferris o por túneles prohibidos a las bicis. Corregir cualquier error de escritura: un nombre mal escrito puede dar otro lugar, así que comprueba el origen y el destino de la respuesta. Responder siempre: todos los usuarios comparten un límite diario de rutas, así que puede no estar disponible durante un rato. En algunos trayectos cortos la ruta de menor riesgo no mejora la rápida, y la respuesta lo dice. Claude redacta la respuesta final, así que puede expresarlo de otra forma que la app."}},{"@type":"Question","name":"¿Qué pasa con los lugares que escribo?","acceptedAnswer":{"@type":"Answer","text":"Claude envía los nombres de los lugares al conector. La ruta planificada se guarda 30 días para que su enlace funcione, y la página compartida oculta el primer y el último tramo de la línea. Un trayecto muy corto no tiene enlace, porque sus extremos no se podrían ocultar."}},{"@type":"Question","name":"¿Cuándo es mejor la app?","acceptedAnswer":{"@type":"Answer","text":"Cuando pedaleas. El conector planifica una ruta, pero no te guía. La app te guía giro a giro, muestra avisos de peligro durante el trayecto y puede cambiar la ruta en marcha. Allí también decides cuánto rodeo aceptas por una calle más tranquila."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/es/apps/claude-ruta-bici/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Inicio","item":"https://defensivepedal.tech/"},{"@type":"ListItem","position":2,"name":"Apps","item":"https://defensivepedal.tech/es/apps/"},{"@type":"ListItem","position":3,"name":"¿Puede Claude planificar una ruta en bici con Defensive Pedal?","item":"https://defensivepedal.tech/es/apps/claude-ruta-bici/"}]}]}
```
