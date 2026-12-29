# El Taller

Juego web por turnos: simulador de emprendedor de sublimación con humor argentino.
Arrancás con un préstamo de tu tío y una máquina de tazas, competís con tu primo y tenés que llegar a ser el mejor de la ciudad.

**Versión mínima jugable** (sin diseño gráfico):

- Cada semana: primero publicidad en redes, después llegan los pedidos (Lelo te pelea cada uno) y recién ahí producís y entregás.
- Tazas de cerámica y de plástico, y máquina de gorras.
- Préstamo del tío (opción A: todo junto · opción B: cuotas).
- Tutorial de enero y febrero, estacionalidad y fechas especiales.
- Reputación, experiencia, cansancio (40 h por semana; cansa desde las 25) y cursos cortos.
- Equipo desde la primera semana: operarios y vendedores, con rasgos y sueldos. Se contratan en la bolsa del municipio, por Chuchu o con un anuncio. Capacitaciones para el equipo.
- Al ser el mejor de la ciudad, Lelo se va un mes a Santa Clara del Mar. Cuando vuelve, la abuela te pide que le des trabajo (cada 4 semanas, hasta 4 veces): si aceptás, suma 40 h por semana sin ocupar cupo; cada rechazo baja reputación, experiencia y confianza del tío.
- El primo como rival: rumores, promo de contraataque (falla 1 de cada 10) y clientes que cancelan para irse con él.
- Mazo de eventos por trimestre: cartas de plata, horas, stock y reputación, algunas con decisiones.
- Fechas especiales casi todos los meses (San Valentín, Día de la Mujer, Pascuas, 25 de Mayo, Día del Amigo, CyberMonday y más).
- El tío vuelve a prestar para la próxima máquina, según su confianza (historial de pago y reputación).
- Local chico para tener más de 2 empleados, volantes y servicios especiales (envío y diseño personalizado).
- Experiencia por máquina: en una máquina nueva arrancás con la mitad.
- **Provincia:** pelea contra Traicio Nero (Talleres Judas): sabotajes, robo de empleados, La Voz de Adentro, defensas y persona de seguridad. Plancha 30x30, plancha 1x1 m y calandra; diseñadores (bajan errores y hacen los diseños personalizados de sus máquinas); local grande; tercerización en bloque (todo, el resto o elegir cuáles) con tres tercerizadoras de distinto precio y calidad (v0.41); pedidos de empresas con cobro a 30 días; licitaciones de clubes del ascenso; Lelo gerente. Si Traicio te gana, volvés a la ciudad y hay revancha.
- **País:** al arrancar elegís provincia y municipio. Tu taller pasa a ser una S.A. y deja de vender: venden los locales (uno por provincia, con encargado y alquiler según la población), los pedidos llegan en 2 semanas con traslado (y pérdidas en el camino), la reputación del país es el promedio de los locales. Topa lidera y gana a los 2 años y medio; Gambeta Sport, Penalazo, La Remera Feliz y Estampados del Plata atacan locales; InfoArg, eventos de marca, ofertas esporádicas, clubes de barrio y empresas (tope de 3 por semana), licitaciones de segunda con Niko y Ardidos, estaciones de costura y bordado, Recursos Humanos, galpón y planta. Si Topa gana, volvés a la provincia y vuelve Traicio.
- **Sudamérica (v0.40):** una filial por país (la reputación es el promedio de los 10 países, Argentina incluida), envíos por la aduana, ventas en dólares (con devaluaciones, atraso cambiario y retenciones), Niko y Ardidos que suben y firman exclusividades con los comercios, licitaciones de clubes de primera, Lelo director de expansión, planta industrial grande y El Continental. Si Niko o Ardidos llegan a 100, perdés las filiales y Topa te vuelve a pelear el país.
- **El mundo (v0.40):** Lelo (o Chuchu, si Lelo no está) es tu socio externo y abre una sucursal por región, en 3 niveles; cada sucursal es un negocio con su equipamiento, producto regional, publicidad local y eventos. Gana quien llega a 80 en las 8 regiones con Sudamérica en 100.
- **El espacio (v0.40):** aparecen los alienígenas. Sublimadora interplanetaria, 1.500 trajes espaciales en 8 a 12 semanas, pruebas para corregir los moldes y dos finales: el mejor del espacio o la extinción humana.
- Pantalla: cantidades a producir que se ajustan manteniendo apretado o escribiendo el número, semana animada que no se desplaza sola (oportunidades en amarillo, desastres en rojo) y secciones que se achican con +/−.
- Gráficos y efectos: escena del taller que cambia con el lugar, las máquinas y el equipo (animada); mapa de Argentina con las provincias pintadas según la reputación de cada local y camiones en camino; la plata que salta cuando cambia, sonidos cortos (con botón para silenciar) y un resumen semanal más visual.
- La partida se guarda en el navegador y, con cuenta (Google o email y contraseña, v0.41), también en la nube (Firebase), junto con el ranking.
- **Música (v0.43):** un tema por etapa generado en código (cumbia, chacarera, rock nacional, ritmo latino, lounge y cumbia espacial), jingles y tensión cuando un rival está cerca; botón 🎵 aparte. `herramientas`: `renderizarTema()` en `js/musica.js` arma unos segundos de un tema para escucharlo sin jugar.
- **Menú sobre el taller (v0.48):** acostado, la escena ocupa toda la pantalla y `.ventana-zona` se abre del lado contrario al objeto tocado (`ubicarVentana` en `js/main.js`); `refrescar` conserva el desplazamiento del menú.
- **Pantalla acostada (v0.47):** dos columnas (taller fijo a la izquierda, menú con pestañas a la derecha, `.juego`/`.col-escena`/`.col-panel` en `js/main.js` y `css/pixel.css`), avisos sobre el taller en la semana, letra de 22 px, días un 50% más largos y aviso para girar el celular.
- **Pixel art (v0.46):** interfaz con letra pixelada y cajas de diálogo; la ciudad vista desde arriba (`js/pixel.js`, imágenes en `assets/pixel/`), la semana con día y noche y 32 actividades del personaje (`js/semana-pixel.js`, `js/actividades.js`), pedidos como mensajes en la PC y la feria animada. Solo visual: no cambia el balance.
- **Taller vivo en el país (v0.45):** en la semana animada del país, el mapa y el taller lado a lado: el envío del día se carga en la puerta y sale, y llegan los sobres de los locales.
- **Taller vivo (v0.44):** clima y luz según la estación y el día, cada empleado en su puesto, máquinas que trabajan con vapor, cajas que se apilan, clientes que entran y salen en la semana animada, producción con golpe de prensa y producto que vuela a las cajas, y **⚡ Producir lo que falta**. Compartir logros con una imagen armada en el navegador (`js/compartir.js`), instalable como app (`manifest.webmanifest`, `sw.js`), imágenes en WebP y etiquetas para buscadores y vista previa (`og-image.jpg`). Todo visual: no cambia el balance.
- **Modo online (v0.42):** salas privadas de hasta 5 jugadores con código; cada uno juega a su ritmo con el mismo arranque, la misma inflación y el mismo dólar; tabla en vivo, noticias de los logros de los demás y tope de 15 años.
- **v0.41:** inicio de sesión con email, tres tercerizadoras (Don Chicho, El Rulo y Ricotta Premium), seis rasgos nuevos de encargados y gerentes, y la cara del gerente de filial.

## Estructura

- `index.html`, `css/style.css`: pantallas, pensadas para celular.
- `css/tema.css`: todos los colores y medidas del juego (para cambiar el estilo, se toca acá).
- `js/escena.js` (taller, con clima y luz), `js/vivo.js` (el taller animado en la semana), `js/compartir.js` (imagen para compartir logros), `sw.js` y `manifest.webmanifest` (instalar como app), `js/mapa.js`, `js/mapa-datos.js` y `js/mapa-mundo-datos.js` (mapas de Argentina, Sudamérica y el mundo; contornos de Natural Earth, dominio público; el de Sudamérica y el mundo se genera con `herramientas/mapas-mundo.mjs`) y `js/efectos.js` (sonidos y números que saltan): todo dibujado en código, sin imágenes.
- `js/arte.js` y `assets/img/`: imágenes del juego, con emoji de respaldo. La guía para generarlas está en `docs/ARTE.md`.
- `js/data.js`: todos los números del juego (para balancear, se cambia acá).
- `js/engine.js`: reglas del juego, sin pantalla. `js/mundo.js`: las etapas finales (Sudamérica, el mundo y el espacio).
- `js/main.js`: pantallas e interacción.
- `js/storage.js`: guardado de la partida.
- `tests/simulacion.js`: juega 400 partidas automáticas y controla el balance de la ciudad.
- `docs/REGLAS.md`: documento de diseño del juego (reglas y números, versión 0.40).
- `tests/provincia.js`: juega 240 partidas de hasta 3 años y controla el balance de la provincia.
- `tests/pais.js`: juega la ciudad, la provincia y el país, aprovechando y sin aprovechar los eventos de marca, y controla el balance contra Topa.
- `tests/final.js`: juega partidas completas hasta el espacio y controla Sudamérica, el mundo y la misión (`npm test` corre las cuatro).

Las reglas completas están en `docs/REGLAS.md` (copia del documento de diseño del proyecto).
