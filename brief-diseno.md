# Brief de diseño — D'DVD Barber Shop (landing page real, primer cliente) — v3

## Negocio real
- Nombre: D'DVD Barber Shop
- Dirección: C. Granada, 14, 29680 Estepona, Málaga
- Tipo: Peluquería/Barbería
- Valoración actual en Google: 4.8/5 (4 reseñas) — negocio activo y bien valorado, pero sin web, sin teléfono publicado y sin horario en su ficha de Google
- Cliente real: tío del usuario. Persona profesional, exigente con la estética, le gusta el orden y el detalle. Primer cliente pagado de la agencia — esta pieza es también la mejor muestra de portfolio hasta ahora.
- Zona con mucho turismo y residentes extranjeros (Costa del Sol) → la web debe funcionar también en inglés (ver sección de idioma más abajo).

## ⚠️ REVISIÓN v2 — qué se corrige de la v1
La v1 quedó con una alternancia de fondos negro/blanco sección a sección sin criterio, lo que dio una sensación "chapuza"/desordenada. Además la Galería y el Equipo quedaron con placeholders rotos (bloques de color sólido y círculos con iniciales) en vez de imágenes reales. Esta v2 corrige ambas cosas con reglas explícitas.

## ⚠️ ACTUALIZACIÓN v3 — activos reales incorporados (logo, fotos, negocio de un solo barbero)
Con material real del negocio (logo, fotos del local) y una corrección de modelo de negocio (el barbero trabaja solo), se implementaron estos cambios sobre la v2:

- **Dirección**: ya estaba correcta en todo el sitio (C. Granada, 14, 29680 Estepona, Málaga — mapa, texto de contacto y footer coincidían). No hizo falta ningún cambio. **Aviso**: el perfil de Instagram del negocio (@ddvdbarbershop) muestra "C/Granada 11, bajo izquierda" en su bio — parece un dato desactualizado en redes, no en la web. Vale la pena que el cliente revise/corrija su bio de Instagram para que coincida con la dirección real.
- **Logo**: se sustituyó el logo SVG recreado por el logo real del negocio. Se recortó de forma circular a partir de la foto de perfil de Instagram (`assets/logo-real.jpg`, un screenshot completo) mediante un script puntual (no versionado) que aisló el círculo con tijeras/peine y la cinta roja, generando `assets/logo-cropped.png`. Ese archivo es ahora el logo oficial en header y footer (clase `.brand-mark`, recortado a círculo vía CSS `border-radius:50%`). Ya no existe el `<symbol id="logo-mark">` SVG recreado.
- **Fotos reales del local**: el Hero ahora usa `assets/local-real-01-estacion.jpg` (estación con el cartel "Barber Shop" y luz LED violeta). La Galería sustituyó su primera foto de stock por `assets/local-real-02-silla-carrito.png` (sillón + carrito de herramientas rojo). El resto de la Galería sigue con fotos de stock coherentes; la nota bajo el título de Galería se actualizó para reflejar que ya hay fotos reales y que el resto se sustituirá tras la sesión fotográfica oficial.
- **Equipo → Sobre el barbero**: el negocio lo lleva un único barbero (no hay equipo de varios). Se eliminó la grilla de 3 barberos ficticios (Carlos R., Antonio J.) y se sustituyó por una única tarjeta "Sobre el barbero" con David M. (barbero fundador) y una bio ampliada sobre su experiencia. El nav pasó de "Equipo" a "Barbero" (ES) / "Barber" (EN), y el id de la sección de "#equipo" a "#barbero".
- **Servicios**: las cards pasaron a tener borde superior rojo (4px) y el precio en rojo más grande (de 1.35rem a 1.75rem, peso 900) para reforzar el acento de marca. Solo la card destacada "Corte + Barba" (la más pedida) se mantiene en fondo negro, sin cambios, para seguir contrastando con el resto.
- **Nota técnica**: al usar fotos reales con relación de aspecto distinta a las de stock (el hero es un 9:16 y la foto de galería un 9:16 recortado a un hueco 4:3), los atributos `width`/`height` del HTML entraban en conflicto con el `aspect-ratio` de CSS y estiraban las imágenes a su altura natural completa. Se corrigió añadiendo `height: auto` explícito en `.hero-media img` y `.gallery-item img` — cambio necesario para que cualquier foto real futura (sesión oficial) se recorte correctamente sin repetir el problema.

## Referencia visual principal
- **CRISP Barbershop** (Awwwards) — referencia #1: limpieza, mucho espacio en blanco, jerarquía tipográfica clara, fotografía real como protagonista (no bloques de color ni iconos genéricos)
- **FRESHCUT Barbershop** (Awwwards) — referencia secundaria, para inspiración de layout de secciones de servicios
- Adaptar la estética de ambas a NUESTRA paleta real (blanco/rojo/negro), no copiar sus colores

## Regla de ritmo de fondos (obligatoria, esto es lo que falló en v1)
- Base dominante: **blanco/gris muy claro** en el 70-80% de la página (Hero, Servicios, Galería, Ubicación)
- Negro se usa como **acento deliberado en UNA SOLA sección** (recomendado: "Por qué elegirnos" o el cierre antes del footer), nunca alternando sección tras sección
- Rojo es el color de marca para CTAs, líneas divisorias, detalles tipográficos destacados — nunca como fondo de sección completo
- Transiciones entre secciones siempre suaves (mismo tono o un borde/sombra sutil), nunca un salto brusco claro→oscuro→claro→oscuro

## Estilo del local (extraído de fotos/vídeos reales del interior)
- Paredes y techo blancos, suelo de mármol blanco pulido
- Logo real de la barbería: círculo negro con tijeras y peine cruzados, cinta/ribbon roja debajo con el texto "D'DVD Barber Shop" — usado tal cual (recortado del original) desde v3, ya no recreado en SVG
- Color de marca dominante: ROJO vivo (sofás Chesterfield de cuero rojo, franja de pared roja, taquilla/carrito de herramientas rojo)
- Sillones de barbero negros con base cromada
- Iluminación ambiental con tiras LED violeta/púrpura en espejos y techo — detalle diferenciador, moderno, casi "urban/club"
- Espejos grandes con marco, TV en la zona de espera, ambiente cuidado y ordenado

## Dirección de diseño para la web
Blanco como base (limpio, mucho espacio en blanco), ROJO como color de marca para CTAs/acentos/títulos destacados, negro reservado a texto, header y a la ÚNICA sección de acento oscuro definida arriba. Un toque sutil de resplandor/glow violeta en detalles interactivos (hover de botones, líneas divisorias) como guiño a la iluminación real del local — sin abusar, un detalle, no el protagonista. Tipografía sans-serif moderna y limpia (nada de fuentes "barbería vintage" tipo western/serif decorativa) — el cliente es exigente y prefiere estética depurada, no rústica.

## Idioma: selector ES/EN
- Selector de idioma visible en el header (ej. "ES | EN" o un toggle pequeño), esquina superior derecha junto al CTA
- Español por defecto (negocio local), cambio a inglés instantáneo con JavaScript (sin recargar página, sin URLs/subdominios separados — es innecesario para una landing de un solo negocio)
- Todo el texto visible de la página debe tener su versión en inglés (nav, hero, servicios, opiniones de ejemplo, ubicación/horario, footer) usando atributos data (ej. data-es/data-en) o un objeto de traducciones en JS
- Mantener el mismo diseño visual en ambos idiomas, solo cambia el texto

## Estructura de secciones
1. Header fijo: logo real recortado en círculo (`assets/logo-cropped.png`), nav (Servicios, Galería, Barbero, Opiniones, Contacto), selector ES/EN, botón CTA "Reservar cita" / "Book now"
2. Hero (fondo claro): titular fuerte, subtítulo, CTA principal + secundario, foto real del local (estación con logo en pared y luz violeta), rojo como acento tipográfico/CTA
3. Servicios (fondo claro, cards con foto o icono SVG real de tijeras/navaja/peine — nunca puntos o escudos genéricos): Corte, Arreglo de barba, Corte + barba, Afeitado clásico, Diseño/Line up — con precio orientativo (en rojo, grande) y duración; borde superior rojo en cada card; solo "Corte + Barba" (la más pedida) en fondo negro
4. Galería (fondo claro): mezcla de 1 foto real del local (sillón + carrito rojo) y fotos de stock de barbershops modernos blanco/rojo/negro como referencia temporal, con nota visible de que se sustituirán tras la sesión fotográfica oficial — NO bloques de color sólido, NO ilustraciones abstractas
5. Por qué elegirnos — ÚNICA sección de acento oscuro/negro de toda la página: 3-4 bullets (higiene, materiales premium, ambiente, atención personalizada) con buen contraste sobre negro
6. Sobre el barbero (fondo claro): el negocio lo lleva un único barbero — una sola tarjeta "spotlight" (no grilla) con nombre, rol ("Barbero fundador") y bio de su experiencia; avatar placeholder (icono de persona) hasta tener foto real del barbero
7. Opiniones de clientes (fondo claro, basado en el tono real: "de las más concurridas de la ciudad", "cortes personalizados", "buen ambiente") — reseñas de ejemplo con nombres ficticios, sin copiar las reales
8. Ubicación y horario (fondo claro): mapa/dirección (C. Granada 14, Estepona), horario de ejemplo editable, botón de WhatsApp/llamar
9. Footer (negro, coherente con la sección de acento, no un tercer salto de contraste distinto): logo real, redes sociales, dirección, aviso de que es una demo si se usa también como portfolio

## Notas importantes
- No copiar reseñas reales de Google ni nombres de clientes reales
- El logo es el real del negocio (recortado del original, ver v3), no un logo genérico de plantilla ni recreado en SVG
- El negocio lo lleva un único barbero — no presentar nunca un "equipo" ficticio de varios barberos
- Prioridad: pulcritud, alineación perfecta, ritmo de color deliberado (ver regla arriba), cero elementos de plantilla genérica, cero placeholders rotos — el cliente es muy exigente con el detalle
