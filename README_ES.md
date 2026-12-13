# ◆ ICT-Techniker

[Deutsch](README.md) · [English](README_EN.md) · **Español**

**Gestión de proyectos directamente en Obsidian.**
Proyectos, tareas, actas, reuniones periódicas y todo el equipo: de un vistazo, como una pestaña en Obsidian, y todo sigue siendo Markdown puro.

`Plugin de Obsidian` `macOS` `Windows` `Linux` `iPhone · iPad · Android` `100 % local` `🇩🇪 🇬🇧 🇫🇷 🇮🇹 🇪🇸 🇷🇴`

[![Hoy: todas las tareas pendientes de un vistazo](bilder/marketing/hero_en.png)](bilder/marketing/hero_en.png)

**[⬇ Instalar ahora](INSTALLATION_EN.md)** · [Guía de uso](docs/Guia_ES.md) · [Todos los idiomas](docs/README.md) · [Cambios](CHANGELOG.md)

---

## El problema

Obsidian es excelente para pensar y escribir. Pero en cuanto se juntan varios proyectos, hitos, reuniones y pendientes, todo queda repartido en decenas de notas. Las tareas se esconden en las actas, los plazos en casillas de verificación, y quién hace qué y para cuándo está escrito en algún sitio.

> ¿Qué vence hoy, qué está atrasado y quién se encarga?

Esa pregunta debería responderse en diez segundos, no en diez minutos.

## La solución

ICT-Techniker añade una interfaz ligera de gestión de proyectos dentro de Obsidian. Sin una segunda herramienta, sin nube, sin silos de datos: el plugin lee y escribe archivos Markdown normales en su bóveda.

| | |
|---|---|
| 🎯 **Todo de un vistazo** | Hoy, atrasado, próximamente: para todos los proyectos y personas, en una pestaña. |
| 📝 **Markdown sigue siendo la verdad** | Cada nota es un archivo de su bóveda. Lo que cambie en una nota aparece al instante en la vista. |
| ⚡ **Un clic en lugar de diez** | Marcar como hecho, pasar a mañana, cambiar el estado, crear un proyecto con toda su estructura. |
| 📱 **En todas partes** | Funciona en Mac, Windows y Linux, en iPhone, iPad y Android. |
| 🔒 **100 % local** | Ningún dato sale de su equipo. Sin cuenta, sin servidor. |
| 🌍 **Seis idiomas** | Alemán, inglés, francés, italiano, español y rumano, incluidas plantillas y nombres de carpetas. |

## Funciones

### 🎯 Hoy: el día empieza con claridad

Las tareas de hoy, lo atrasado y lo que llega en los próximos días, con prioridad, progreso y responsable. Un clic marca la tarea como hecha, otro la pasa a mañana. Las tareas nuevas se crean ahí mismo.

[![Hoy](bilder/marketing/feature_heute_en.png)](bilder/marketing/feature_heute_en.png)

### ✅ Tareas: todo el trabajo en un lugar

Todas las tareas agrupadas en Hoy, Atrasadas, Planificadas, Sin fecha y Hechas, filtrables por proyecto. Estado mediante selección, progreso a partir de las casillas, guardadas en cualquier carpeta del proyecto.

[![Tareas](bilder/plugin/tasks_light_en.png)](bilder/plugin/tasks_light_en.png)

### 📁 Proyectos: estructura desde el primer minuto

Un clic y cada proyecto tiene el mismo archivo ordenado, del encargo al cierre:

`01_Encargo_y_Contratos` · `02_Partes_interesadas` · `03_Planificacion` · `04_Ejecucion` · `05_Riesgos_y_Cambios` · `06_Informes` · `07_Actas` · `08_Cierre`

Además, una vista general del proyecto con objetivos, hitos y tareas abiertas. A los proyectos antiguos se les añaden las carpetas que faltan con un clic.

[![Proyectos](bilder/marketing/feature_projekte_en.png)](bilder/marketing/feature_projekte_en.png)

### 📄 Documentación: la plantilla adecuada en el lugar adecuado

Acta de reunión, decisión, riesgo, solicitud de cambio, parte interesada, informe de estado y cierre del proyecto. Cada documento llega a la carpeta correcta del proyecto, con una estructura uniforme. Sus propias plantillas también tienen cabida, con carpeta de destino preseleccionada.

[![](bilder/marketing/feature_dokumentation_en.png)](bilder/marketing/feature_dokumentation_en.png)

### 🗓️ Reuniones periódicas: ningún pendiente se pierde

Series de reuniones con periodicidad y próxima fecha. Cada nueva acta incluye automáticamente todos los pendientes abiertos de la serie. Los pendientes son tareas normales y aparecen también en Hoy y en la ficha de cada persona.

[![Reuniones periódicas](bilder/marketing/feature_jourfixe_en.png)](bilder/marketing/feature_jourfixe_en.png)

### 👥 Equipo: quién hace qué y para cuándo

Fichas de personas con rol, contacto y suplente, y las tareas abiertas y atrasadas de cada una. La asignación funciona simplemente por nombre o iniciales.

[![Equipo](bilder/marketing/feature_team_en.png)](bilder/marketing/feature_team_en.png)

### 🌍 Su idioma, su equipo

La interfaz cambia con un clic. Las plantillas y carpetas se crean en el idioma elegido. Como los nombres de los campos son iguales en todos los idiomas, el plugin lee cualquier bóveda, también en equipos mixtos.

| Alemán · claro | Inglés · oscuro | Móvil |
|---|---|---|
| [![Alemán · claro](bilder/plugin/heute_light_de.png)](bilder/plugin/heute_light_de.png) | [![Inglés · oscuro](bilder/plugin/heute_dark_en.png)](bilder/plugin/heute_dark_en.png) | <img src="bilder/plugin/mobile_dark_en.png" width="180" alt="Móvil"> |

### Y además

- 🔍 Búsqueda de texto completo en toda la bóveda
- 📲 Resumen diario como nota (`Agenda/Hoy.md`) con archivo por día, legible también en el móvil
- ⌨️ Comandos en la paleta: nueva tarea, nuevo proyecto, nueva reunión, nuevo pendiente, tarea hecha, +1 día
- 👀 Vista previa al pasar el ratón por cada enlace
- 📊 Opcional: consultas de Dataview en cada vista general de proyecto

## Plugin y agente en segundo plano

ICT-Techniker tiene dos partes que leen y escriben exactamente los mismos archivos. A la mayoría le basta con el plugin.

| | Plugin | Agente en segundo plano *(opcional)* |
|---|:---:|:---:|
| Interfaz dentro de Obsidian | ✅ | – |
| Funciona en iPhone, iPad, Android | ✅ | – |
| Sin Python, sin instalar software | ✅ | – |
| Resumen diario mientras Obsidian está abierto | ✅ | ✅ |
| Resumen diario a las 04:00 aunque Obsidian esté cerrado | – | ✅ |
| Interfaz web en el navegador (`127.0.0.1:5055`) | – | ✅ |
| Línea de comandos (`sync`, `heute`, `projekt`) | – | ✅ |
| Las notas siguen siendo Markdown puro | ✅ | ✅ |

Interfaz web del agente en segundo plano en el navegador:

<p align="center"><a href="bilder/agent/heute.png"><img src="bilder/agent/heute.png" width="620" alt="Hintergrund-Agent"></a></p>

## Listo en 5 minutos

| | macOS | Windows |
|---|---|---|
| **1. Descargar** | Descomprima [`ICT-Techniker-Installer-3.0.0.zip`](dist/ICT-Techniker-Installer-3.0.0.zip) | Descomprima [`ICT-Techniker-Installer-3.0.0.zip`](dist/ICT-Techniker-Installer-3.0.0.zip) |
| **2. Ejecutar** | `ICT-Techniker-installieren-Mac.command` (clic derecho → Abrir) | Doble clic en `ICT-Techniker-installieren-Windows.bat` |
| **3. Elegir bóveda** | Escriba el número, listo | Escriba el número, listo |
| **4. Empezar** | Recargue Obsidian y pulse el icono del maletín ◆ a la izquierda | Recargue Obsidian y pulse el icono del maletín ◆ a la izquierda |

### Instalador

| macOS | Windows |
|---|---|
| [![macOS](bilder/aktivieren/installer-mac_en.png)](bilder/aktivieren/installer-mac_en.png) | [![Windows](bilder/aktivieren/installer-windows_en.png)](bilder/aktivieren/installer-windows_en.png) |

### Activar el plugin en 5 pasos

| | | |
|---|---|---|
| **1. Abrir los ajustes**<br>[<img src="bilder/aktivieren/aktivieren-1-einstellungen_en.png" width="260" alt="Abrir los ajustes">](bilder/aktivieren/aktivieren-1-einstellungen_en.png) | **2. Activar los plugins de la comunidad**<br>[<img src="bilder/aktivieren/aktivieren-2-community_en.png" width="260" alt="Activar los plugins de la comunidad">](bilder/aktivieren/aktivieren-2-community_en.png) | **3. Activar ICT-Techniker**<br>[<img src="bilder/aktivieren/aktivieren-3-einschalten_en.png" width="260" alt="Activar ICT-Techniker">](bilder/aktivieren/aktivieren-3-einschalten_en.png) |
| **4. Icono del maletín: abrir la vista**<br>[<img src="bilder/aktivieren/aktivieren-4-ansicht_en.png" width="260" alt="Icono del maletín: abrir la vista">](bilder/aktivieren/aktivieren-4-ansicht_en.png) | **5. Ajustar la configuración**<br>[<img src="bilder/aktivieren/aktivieren-5-einstellungen_en.png" width="260" alt="Ajustar la configuración">](bilder/aktivieren/aktivieren-5-einstellungen_en.png) | |

Todos los pasos explicados (en inglés): **[INSTALLATION_EN.md, sección 7](INSTALLATION_EN.md#7-enable-the-plugin-and-get-started)**. Los diálogos de Obsidian se muestran simplificados.

No se necesitan derechos de administrador. Todas las demás vías (manual, BRAT, agente en segundo plano): **[INSTALLATION_EN.md](INSTALLATION_EN.md)**.

## Seguro y sin riesgos

- 🔒 **Sus datos son suyos.** Todo es Markdown en su bóveda, nada sale a Internet.
- ✍️ **Nada se renombra ni se borra.** El plugin crea notas nuevas. Solo modifica las existentes cuando usted lo indica: estado y fechas de una tarea, o enlaces de carpetas que faltan en una vista de proyecto. Solo el resumen diario se reescribe cada día.
- 🔁 **Siempre reversible.** El índice es solo un reflejo y se reconstruye a partir de la bóveda al iniciar.
- 👤 **Sin derechos de administrador.** Se instala por bóveda, también en portátiles corporativos gestionados.
- 🔓 **Abierto.** Código fuente con licencia MIT, pruebas automáticas en cada cambio.

---

**Buscar menos. Hacer más.**

*ICT-Techniker: su bóveda, sus proyectos, su visión general.*

<sub>Todas las capturas muestran datos ficticios; dentro de Obsidian la vista usa los colores y fuentes de su tema. Obsidian es una marca de Dynalist Inc.; ICT-Techniker es un proyecto independiente. Licencia: [MIT](LICENSE).</sub>
