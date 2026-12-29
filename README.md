# umh8264 · Modelos de decisión multiagente

Laboratorios interactivos de apoyo a **Modelos de decisión multiagente** (UMH 8264, optativa, 3 ECTS), Máster Universitario en Estadística Computacional y Ciencia de Datos para la Toma de Decisiones, Universidad Miguel Hernández de Elche. Un solo fichero (`index.html`): funciona en el navegador, sin cuenta, sin servidor y sin clave de IA.

**Usar la app:** https://campusia-mastercienciadatos.github.io/umh8264/

**Idiomas:** español (por defecto), inglés y portugués (`?lang=en`, `?lang=pt`). Un laboratorio se abre con `?lab=<id>` (`nash`, `turnos`, `nucleo`, `shapley`, `bancarrota`, `votos`, `red`, `atribucion`).

> *English summary.* Eight labs on game theory: look for equilibria, solve sequential games, move an allocation inside the core, compute the Shapley value, divide a bankruptcy, measure the power of a vote, share a network and explain a prediction. First you predict, then you check, and then you practise with challenges marked by code. Works without an AI key.

## Qué hace

Cada laboratorio sigue el ciclo **predice** (pre-test; el simulador está bloqueado hasta entonces) → **experimenta** (con desafíos que comprueba el código) → **explica** → **practica** (retos generados y corregidos por código). El **simulacro** mezcla retos de todos los laboratorios.

| Laboratorio | Qué se hace | Retos de práctica | Desafíos |
|---|---|---|---|
| Nadie quiere cambiar solo | Edita los pagos y busca equilibrios puros y mixtos. | 4 tipos | 3 |
| Amenazas creíbles y no creíbles | Resuelve el juego desde el final y duda del tipo de tu rival. | 4 tipos | 3 |
| Un reparto que nadie rompa | Arrastra el reparto por el triángulo y encuentra el núcleo. | 4 tipos | 3 |
| Lo que aportas al llegar | Ordena a los jugadores y promedia lo que añade cada uno. | 4 tipos | 3 |
| No hay para todos | Reparte un dinero insuficiente con cuatro reglas. | 4 tipos | 3 |
| Escaños no es poder | Cambia escaños y mayoría y mide quién es decisivo. | 4 tipos | 3 |
| Compartir una red | Arrastra pueblos y reparte el coste de conectarlos. | 4 tipos | 3 |
| ¿Quién explica la predicción? | Reparte el precio que predice un modelo entre sus variables. | 4 tipos | 3 |

Además: ruta adaptativa explicada (BKT con olvido), repaso espaciado e intercalado (Leitner), progreso con ganancia de Hake, código equivalente en Python o R, panel del profesorado (`labs.json` validado y análisis de registros anónimos) y ejemplo de demostración.

## Relación con la guía docente

Los resultados de aprendizaje se copian literalmente de la guía de la UMH (validada el 26/06/2026, curso 2026-27); la traducción al portugués es del equipo. **Los temas, textos, retos, pistas y parámetros son propuestas pendientes de revisión por el profesorado**, y la app lo indica en pantalla.

- Los modelos que nombra la descripción de la guía tienen laboratorio: secuenciales, información incompleta (dentro del secuencial), utilidad transferible, aeropuerto, bancarrota, votación, atribución e investigación operativa.
- Los modelos cooperativos sin utilidad transferible aparecen en la descripción y no se tratan en la app.
- El RA de leer un artículo científico y presentarlo oralmente no se trabaja en la app: queda para los seminarios.
- La guía cita Office, RStudio y TUGlab (para MATLAB); el código de ejemplo está en R y no sustituye a TUGlab.
- Evaluación de la guía: examen 60 %, portafolio 30 % y seminarios 10 %. El simulacro de la app no reproduce ese examen.

## Límites

- Juegos de dos a cinco jugadores.
- No se tratan los juegos sin utilidad transferible, los juegos repetidos ni el diseño de mecanismos.
- El nucléolo se calcula por búsqueda numérica y solo con tres jugadores.
- La detección de conceptos busca palabras; no evalúa si el razonamiento es correcto. El filtro del tutor reduce, no elimina, el riesgo de que revele la respuesta.
- No se ha probado con una clave de IA real ni con estudiantes: no hay datos sobre su efecto en el aprendizaje.

## IA y privacidad

La IA es opcional. Con la clave propia del estudiante (OpenAI, Google Gemini o Anthropic Claude) se activa un tutor socrático inspirado en Kestin et al. (2025, doi:10.1038/s41598-025-97652-6): recibe la solución para orientar y el código quita las frases que la revelen. No pone notas. Todo lo demás se queda en el navegador; antes del primer envío se muestra lo que sale, con correos, teléfonos e identificadores enmascarados (no los nombres propios). El registro para investigación es voluntario y anónimo; publicar resultados exige la aprobación del órgano de ética, consentimiento informado y RGPD.

## Desarrollo

`python3 build.py` monta `index.html`; `node tests/retos_test.cjs` y `node tests/dominio_test.cjs` prueban la lógica. Para adaptarla: `app.json`, `src/curriculum.js` y `src/labs.js`.

## Autoría, licencia y cita

- Fernando Borrás Rocher ([0000-0002-5519-4573](https://orcid.org/0000-0002-5519-4573)), Universidad Miguel Hernández de Elche
- Ana Meca Martínez ([0000-0002-8511-2989](https://orcid.org/0000-0002-8511-2989)), Universidad Miguel Hernández de Elche
- Juan Carlos Gonçalves Dosantos ([0000-0003-1578-8411](https://orcid.org/0000-0003-1578-8411)), Universidad Miguel Hernández de Elche

Licencia MIT (`LICENSE`). Cita: Borrás Rocher, F., Meca Martínez, A., Gonçalves Dosantos, J. (2026). *umh8264: interactive labs for Multi-agent decision models (UMH Master's Degree in Computational Statistics and Data Science for Decision Making)* (versión 1.0.0) [Software]. https://doi.org/10.5281/zenodo.25769782 Metadatos en `CITATION.cff`.
