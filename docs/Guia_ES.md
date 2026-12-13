# ◆ ICT-Techniker – Guía de uso

[Deutsch](Anleitung_DE.md) · [English](Guide_EN.md) · [Français](Guide_FR.md) · [Italiano](Guida_IT.md) · **Español** · [Română](Ghid_RO.md) · [← Inicio](../README_ES.md)

ICT-Techniker es un plugin de Obsidian para la **gestión de proyectos directamente en su bóveda**. Proyectos, tareas, actas, decisiones, riesgos, reuniones periódicas y el equipo se guardan como archivos Markdown normales. La vista se abre como una pestaña en Obsidian, tanto en el ordenador como en iPhone, iPad y Android.

- Funciona totalmente en local. No se envía ningún dato a Internet.
- Puede seguir trabajando directamente en sus notas en cualquier momento. Cada cambio aparece al instante en la vista.
- Interfaz, plantillas y nombres de carpeta en alemán, inglés, francés, italiano, español y rumano.

## 1. Instalación

La guía detallada para macOS y Windows, con comprobación del sistema, actualización y desinstalación, está en **[INSTALLATION_EN.md](../INSTALLATION_EN.md)** (inglés) e **[INSTALLATION.md](../INSTALLATION.md)** (alemán). En resumen:

1. Descomprima [`ICT-Techniker-Installer-3.0.0.zip`](../dist/ICT-Techniker-Installer-3.0.0.zip).
2. macOS: `ICT-Techniker-installieren-Mac.command` (clic derecho → Abrir) · Windows: doble clic en `ICT-Techniker-installieren-Windows.bat`.
3. Elija su bóveda, recargue Obsidian y active ICT-Techniker en **Ajustes → Plugins de la comunidad**.

## 2. Primeros pasos

1. Pulse el **icono del maletín** en la barra lateral izquierda. Se abre la vista **Hoy**.
2. **Ajustes → ICT-Techniker**: elija el idioma y, si hace falta, adapte los nombres de carpeta.
3. **Equipo**: registre a los miembros con nombre e iniciales.
4. **Proyectos**: cree el primer proyecto. Se crea la estructura de carpetas de abajo.
5. Cree **tareas** y documentos del proyecto en **Documentos**.
6. Para reuniones regulares, cree una serie de **Reuniones periódicas**.

## 3. Áreas de la vista

| Área | Función |
|---|---|
| **Hoy** | Indicadores, tareas de hoy y vencidas, próximas, notas modificadas recientemente, nueva tarea. |
| **Tareas** | Todas las tareas por grupos, filtro por proyecto, hechas con un clic, cambio de estado, aplazar «+1 día». |
| **Proyectos** | Crear proyectos con estructura fija, completar proyectos incompletos. |
| **Documentos** | Documentos de proyecto a partir de plantillas. Llegan a la carpeta correcta del proyecto y se abren al instante. |
| **Desde plantilla** | Nota nueva a partir de cualquier plantilla de la carpeta de plantillas, también propias, en la carpeta de proyecto que elija. |
| **Reuniones periódicas** | Series de reuniones con periodicidad, actas y pendientes. Cada reunión nueva incluye los pendientes abiertos. |
| **Equipo** | Fichas de personas con rol, contacto, suplente y las tareas abiertas de cada una. |
| **Búsqueda** | Búsqueda de texto completo en toda la bóveda. |

Arriba a la derecha en la vista: idioma, **Actualizar ahora** y el engranaje de los ajustes. Cada título es un enlace que abre la nota; con **⌘/Ctrl** en una pestaña nueva, al pasar el ratón aparece una vista previa.

## 4. Comandos

En la paleta de comandos (**⌘ + P** o **Ctrl + P**) bajo *ICT-Techniker*. A cada comando se le puede asignar una tecla en **Ajustes → Atajos de teclado**.

| Comando | Efecto |
|---|---|
| Hoy, Tareas, Proyectos, Documentos, Desde plantilla, Reuniones periódicas, Equipo, Búsqueda | abre la vista en esa página |
| Nueva tarea, Crear proyecto nuevo, Nuevo documento, Nueva nota desde plantilla, Nueva reunión, Nueva acción, Nuevo miembro del equipo | abre el formulario correspondiente |
| Marcar como completada | marca la nota de tarea **abierta en ese momento** (o la vuelve a abrir) |
| Mover inicio/fin a mañana | aplaza un día la nota de tarea abierta |
| Actualizar ahora | vuelve a leer la bóveda y escribe el resumen del día |

## 5. Carpetas de la bóveda

| Carpeta | Contenido |
|---|---|
| `Proyectos/` | Una subcarpeta por proyecto (estructura abajo) |
| `Tareas/` | Tareas sin proyecto |
| `Notas/` | Documentos sin proyecto |
| `_Plantillas/` | Plantillas, editables en Obsidian |
| `Agenda/` | Resumen del día y archivo (automático) |
| `Equipo/` | Una nota por miembro del equipo |
| `Reuniones/` | Una subcarpeta por serie con reuniones y acciones |

## 6. Estructura del proyecto

Cada proyecto recibe una nota de resumen `_Proyecto_<Nombre>.md` (objetivos, hitos, tareas abiertas) y estas subcarpetas, cada una con un archivo `readme`:

| Carpeta | Contenido |
|---|---|
| `01_Encargo_y_Contratos/` | Encargo del proyecto, ofertas, contratos, pedidos y anexos. |
| `02_Partes_interesadas/` | Patrocinador, contactos, roles, escalado y comunicación. |
| `03_Planificacion/` | Plan del proyecto, hitos, recursos, presupuesto y decisiones. |
| `04_Ejecucion/` | Entregables, conceptos, documentación técnica y pruebas. |
| `05_Riesgos_y_Cambios/` | Riesgos, puntos abiertos y solicitudes de cambio. |
| `06_Informes/` | Informes de estado, indicadores y comité de dirección. |
| `07_Actas/` | Actas de reuniones, reuniones periódicas y correspondencia importante. |
| `08_Cierre/` | Aceptación, traspaso a operaciones y lecciones aprendidas. |

«Completar todos los proyectos» añade las carpetas que faltan a los proyectos existentes. Nunca se sobrescribe nada.

## 7. Documentos del proyecto

| Documento | Carpeta | Nombre de archivo |
|---|---|---|
| **Acta de reunión** | `07_Actas/` | `YYYY-MM-DD_Acta_….md` |
| **Decisión** | `03_Planificacion/` | `Decision_YYYY-MM-DD_….md` |
| **Riesgo** | `05_Riesgos_y_Cambios/` | `Riesgo_….md` |
| **Solicitud de cambio** | `05_Riesgos_y_Cambios/` | `Cambio_YYYY-MM-DD_….md` |
| **Parte interesada / contacto** | `02_Partes_interesadas/` | `Parte_interesada_….md` |
| **Informe de estado** | `06_Informes/` | `Informe_YYYY-MM_….md` |
| **Cierre del proyecto** | `08_Cierre/` | `Cierre_….md` |

Cree también una tarea para cada acción de un acta, para que aparezca en Hoy y en el equipo.

## 8. Formato de las tareas

```markdown
---
typ: task
titel: Preparar el kick-off
projekt: Migración M365
start: 2026-11-18
ende: 2026-11-20
status: offen            # offen | in_arbeit | wartend | erledigt
prioritaet: hoch         # hoch | mittel | niedrig
verantwortlich: AM       # nombre o iniciales de un miembro del equipo
---
- [ ] Paso 1
- [x] Paso 2
```

- **Hoy**: inicio ≤ hoy ≤ fin · **Vencida**: fin < hoy · **Planificada**: inicio > hoy.
- Si falta `status`, una tarea se considera completada cuando todas las casillas están marcadas.
- Los nombres de los campos del frontmatter (`typ`, `titel`, `ende` = fin, `verantwortlich` = responsable …) son iguales en todos los idiomas. Así ICT-Techniker puede leer cualquier bóveda, incluso después de cambiar de idioma.

## 9. Resumen del día

Cada día a la hora configurada (por defecto 04:00) el plugin escribe el resumen del día en `Agenda/Hoy.md`, además de un archivo por día en `Agenda/Archivo/`. Así también ve el resumen como nota y en el móvil. El plugin trabaja mientras Obsidian está abierto; si Obsidian estaba cerrado a esa hora, la ejecución se recupera en el siguiente inicio. **Actualizar ahora** escribe el resumen al instante.

Si el resumen debe crearse también con Obsidian cerrado, de ello se encarga el agente en segundo plano (sección 13).

## 10. Cambiar el idioma

Arriba a la derecha en la vista o en **Ajustes → ICT-Techniker**. La interfaz cambia al instante. Las nuevas plantillas se crean en el idioma elegido. En una bóveda sin proyectos también se adaptan los nombres de carpeta y la estructura del proyecto. Las carpetas y notas existentes nunca se renombran. Los nombres de los comandos cambian tras reiniciar Obsidian.

## 11. Adaptar las plantillas

Todas las plantillas están en la carpeta de plantillas de la bóveda y se pueden editar en Obsidian. Marcadores: `{{title}}`, `{{date}}`, `{{projekt}}`. Con `zielordner: 03_…` en el frontmatter de una plantilla propia define la carpeta preseleccionada. Las plantillas estándar eliminadas se vuelven a crear en la siguiente sincronización.

## 12. Opcional: Dataview

Los resúmenes de proyecto incluyen una consulta Dataview de las tareas abiertas. Para ello, active en Obsidian el plugin de la comunidad **Dataview**. ICT-Techniker en sí no lo necesita.

## 13. Opcional: agente en segundo plano

El agente en segundo plano (Python) escribe el resumen del día aunque Obsidian esté cerrado y ofrece la misma interfaz en el navegador en `http://127.0.0.1:5055`. Usa exactamente los mismos archivos que el plugin. Mientras el agente esté activo, desactive **Resumen del día** en el plugin. Instalación: [INSTALLATION_EN.md, sección 8](../INSTALLATION_EN.md#8-optional-background-agent).

Línea de comandos del agente: `python agent.py sync` · `python agent.py heute` (hoy) · `python agent.py projekt "Nombre"` · `python agent.py info`

## 14. Solución de problemas

| Problema | Solución |
|---|---|
| Faltan notas nuevas en la vista | Pulse **Actualizar ahora**. Compruebe el nombre de archivo `Task_…` o el campo `typ:`. |
| Una tarea no aparece en la ficha de un miembro | En `verantwortlich` use el nombre completo o las iniciales del equipo; separe varios con comas. |
| Falta un proyecto en la lista | La carpeta del proyecto debe estar directamente en la carpeta de proyectos y no empezar por `_` o `.`. |
| El formulario no reacciona | Rellene el campo obligatorio (borde rojo). Los mensajes de error aparecen arriba a la derecha. |
| El resumen del día se escribe dos veces | Lo escriben el plugin y el agente: desactive **Resumen del día** en el plugin. |

Problemas de instalación: [INSTALLATION_EN.md, sección 11](../INSTALLATION_EN.md#11-troubleshooting).

---
[Deutsch](Anleitung_DE.md) · [English](Guide_EN.md) · [Français](Guide_FR.md) · [Italiano](Guida_IT.md) · **Español** · [Română](Ghid_RO.md) · [Todos los idiomas](README.md)
