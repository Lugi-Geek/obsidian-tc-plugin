# ICT-Techniker: instalar y activar el plugin de Obsidian

[Deutsch](INSTALLATION.md) · [English](INSTALLATION_EN.md) · **Español**

ICT-Techniker es un plugin de la comunidad para Obsidian. Se instala por bóveda y después se activa en los ajustes de Obsidian. No se necesitan derechos de administrador, ni Python, ni otros plugins.

| | |
|---|---|
| ID del plugin | `ict-techniker` |
| Carpeta de destino | `<bóveda>/.obsidian/plugins/ict-techniker/` |
| Archivos necesarios | `main.js`, `manifest.json`, `styles.css` |

## Contenido

1. [Requisitos](#1-requisitos)
2. [Descargar los archivos del plugin](#2-descargar-los-archivos-del-plugin)
3. [Encontrar la carpeta de plugins en la bóveda](#3-encontrar-la-carpeta-de-plugins-en-la-bóveda)
4. [Copiar los archivos](#4-copiar-los-archivos)
5. [Activar el plugin](#5-activar-el-plugin)
6. [Instalación en iPhone, iPad y Android](#6-instalación-en-iphone-ipad-y-android)
7. [Alternativa: instalación con BRAT](#7-alternativa-instalación-con-brat)
8. [Alternativa: script de instalación para macOS y Windows](#8-alternativa-script-de-instalación-para-macos-y-windows)
9. [Actualizar](#9-actualizar)
10. [Desinstalar](#10-desinstalar)
11. [Solución de problemas](#11-solución-de-problemas)

---

## 1. Requisitos

- Obsidian está instalado (escritorio: macOS, Windows, Linux · móvil: iPhone, iPad, Android).
- Existe una bóveda que se ha abierto al menos una vez en Obsidian. Solo entonces contiene la carpeta `.obsidian`.
- **Opcional:** el plugin de la comunidad **Dataview** muestra una consulta de las tareas abiertas en las vistas de proyecto. ICT-Techniker **no** necesita Dataview.

## 2. Descargar los archivos del plugin

1. Abra la página [Releases](https://github.com/Lugi-Geek/obsidian-tc-plugin/releases/latest).
2. En **Assets** de la versión más reciente, descargue estos tres archivos:
   - `main.js`
   - `manifest.json`
   - `styles.css`

Estos tres archivos son todo el plugin. No se incluye ningún `data.json`: Obsidian lo crea la primera vez que se guardan los ajustes.

## 3. Encontrar la carpeta de plugins en la bóveda

La carpeta `.obsidian` empieza por un punto y por eso está oculta en Finder y en el Explorador.

**La forma más sencilla (todos los sistemas):** en Obsidian abra **Ajustes → Plugins de la comunidad** y pulse el **icono de carpeta** junto a **Plugins instalados**. Obsidian abre la carpeta `.obsidian/plugins` de la bóveda actual. Si esa sección sigue bloqueada, haga antes la sección 5, paso 2.

**A mano:**

| Sistema | Mostrar carpetas ocultas | Ruta habitual |
|---|---|---|
| macOS | Pulse `⌘ Cmd` + `⇧ Mayús` + `.` en Finder | `~/Documents/<bóveda>/.obsidian/plugins/` |
| Windows | Explorador → **Vista** → **Mostrar** → **Elementos ocultos** | `C:\Users\<nombre>\Documents\<bóveda>\.obsidian\plugins\` |
| Linux | Pulse `Ctrl` + `H` en el gestor de archivos | `~/<bóveda>/.obsidian/plugins/` |

Si la carpeta `plugins` todavía no existe, créela.

## 4. Copiar los archivos

1. Dentro de `.obsidian/plugins/`, cree una carpeta nueva llamada **`ict-techniker`**. El nombre debe coincidir exactamente con el ID del plugin.
2. Copie en ella los tres archivos de la sección 2.

La bóveda queda así:

```
<bóveda>/
└── .obsidian/
    └── plugins/
        └── ict-techniker/
            ├── main.js
            ├── manifest.json
            └── styles.css
```

Importante: coloque los archivos directamente en `ict-techniker/`, no en otra subcarpeta (por ejemplo, después de descomprimir un ZIP).

## 5. Activar el plugin

| | | |
|---|---|---|
| **1. Abrir los ajustes**<br>[<img src="bilder/aktivieren/aktivieren-1-einstellungen_en.png" width="260" alt="Abrir los ajustes">](bilder/aktivieren/aktivieren-1-einstellungen_en.png) | **2. Activar los plugins de la comunidad**<br>[<img src="bilder/aktivieren/aktivieren-2-community_en.png" width="260" alt="Activar los plugins de la comunidad">](bilder/aktivieren/aktivieren-2-community_en.png) | **3. Activar ICT-Techniker**<br>[<img src="bilder/aktivieren/aktivieren-3-einschalten_en.png" width="260" alt="Activar ICT-Techniker">](bilder/aktivieren/aktivieren-3-einschalten_en.png) |
| **4. Icono del maletín: abrir la vista**<br>[<img src="bilder/aktivieren/aktivieren-4-ansicht_en.png" width="260" alt="Icono del maletín: abrir la vista">](bilder/aktivieren/aktivieren-4-ansicht_en.png) | **5. Ajustar la configuración**<br>[<img src="bilder/aktivieren/aktivieren-5-einstellungen_en.png" width="260" alt="Ajustar la configuración">](bilder/aktivieren/aktivieren-5-einstellungen_en.png) | |

**Paso 1: abrir los ajustes.** Pulse el engranaje abajo a la izquierda o `Ctrl` + `,` (macOS: `⌘ Cmd` + `,`).

**Paso 2: activar los plugins de la comunidad.** Elija **Plugins de la comunidad** a la izquierda (según la versión de Obsidian, también «Complementos de la comunidad»). La primera vez, pulse **Activar plugins de la comunidad**. En versiones antiguas el botón se llama **Desactivar el modo restringido**. Confirme el aviso de seguridad que muestra Obsidian.

**Paso 3: activar ICT-Techniker.** En **Plugins instalados**, active el interruptor junto a **ICT-Techniker**. Si el plugin no aparece, pulse el icono **Recargar plugins** (flecha circular) o reinicie Obsidian.

**Paso 4: abrir la vista.** Pulse el icono del maletín ◆ en la barra lateral izquierda. O abra la paleta de comandos con `Ctrl` + `P` (macOS: `⌘ Cmd` + `P`) y escriba «ICT-Techniker».

**Paso 5: ajustar la configuración.** En **Ajustes → ICT-Techniker** (al final de la lista de la izquierda), elija idioma, carpetas y resumen diario. Las carpetas y plantillas se crean en el idioma elegido.

Las capturas muestran la interfaz en inglés; los diálogos de Obsidian aparecen simplificados.

## 6. Instalación en iPhone, iPad y Android

Los plugins de la comunidad también funcionan en Obsidian móvil, pero copiar archivos en la carpeta oculta `.obsidian` desde el teléfono es incómodo. Estas vías funcionan:

- **Sincronizar la bóveda (recomendado):** instale y active el plugin en el ordenador y lleve la bóveda al dispositivo móvil con Obsidian Sync, iCloud u otro servicio. Con Obsidian Sync, active **Plugins de la comunidad instalados** y **Lista de plugins de la comunidad activos** en **Ajustes → Sync**. Después active los plugins de la comunidad en el móvil como en la sección 5.
- **BRAT en el dispositivo:** vea la sección 7.
- **Android a mano:** con un gestor de archivos que muestre carpetas ocultas, copie los tres archivos a `<bóveda>/.obsidian/plugins/ict-techniker/` y reinicie Obsidian.

## 7. Alternativa: instalación con BRAT

[BRAT](https://github.com/TfTHacker/obsidian42-brat) es un plugin de la comunidad que instala otros plugins directamente desde un repositorio de GitHub y los mantiene actualizados.

1. En **Ajustes → Plugins de la comunidad → Explorar**, busque **BRAT**, instálelo y actívelo.
2. Abra la paleta de comandos y ejecute **BRAT: Add a beta plugin for testing**.
3. Escriba `Lugi-Geek/obsidian-tc-plugin` como repositorio y confirme.
4. BRAT descarga `main.js`, `manifest.json` y `styles.css` de la versión más reciente. Después active **ICT-Techniker** como en la sección 5, paso 3.

Las actualizaciones se obtienen con el comando **BRAT: Check for updates to all beta plugins**.

## 8. Alternativa: script de instalación para macOS y Windows

La carpeta [`install/`](install/) contiene scripts que hacen los pasos 2 a 4 automáticamente:

| Sistema | Archivo | Inicio |
|---|---|---|
| macOS | `ICT-Techniker-installieren-Mac.command` | Clic derecho → **Abrir** |
| Windows | `ICT-Techniker-installieren-Windows.bat` | Doble clic |

El script muestra sus bóvedas y usted elige una por número. Copia el plugin a `.obsidian/plugins/ict-techniker/`, lo añade a la lista de plugins activos y no modifica los ajustes existentes. Si hay un archivo `ict-techniker-*.zip` junto al script, instala sin Internet; si no, descarga la versión desde GitHub. Los mensajes del script están en alemán.

Después recargue Obsidian. Si los plugins de la comunidad nunca se activaron en esta bóveda, haga una vez la sección 5, paso 2.

## 9. Actualizar

- **Manual:** descargue los tres archivos de la nueva versión y sobrescriba los antiguos en `.obsidian/plugins/ict-techniker/`. No borre `data.json`, contiene sus ajustes. Después recargue Obsidian o desactive y vuelva a activar el plugin.
- **BRAT:** ejecute **BRAT: Check for updates to all beta plugins**.
- **Script:** vuelva a ejecutar el script de instalación.

Una actualización no modifica sus notas.

## 10. Desinstalar

1. Abra **Ajustes → Plugins de la comunidad**.
2. Desactive el interruptor junto a **ICT-Techniker**.
3. Pulse el icono de papelera **Desinstalar**. O borre la carpeta `.obsidian/plugins/ict-techniker/`.

Todos los proyectos, tareas y actas se quedan en su bóveda como archivos Markdown.

## 11. Solución de problemas

| Problema | Solución |
|---|---|
| ICT-Techniker no aparece en **Plugins instalados** | Compruebe que los archivos están directamente en `.obsidian/plugins/ict-techniker/` y que `manifest.json` está ahí. Pulse **Recargar plugins** o reinicie Obsidian. |
| Error «Failed to load plugin» | `main.js` está incompleto o es de otra versión que `manifest.json`. Descargue de nuevo los tres archivos de la misma versión. |
| No aparece el icono del maletín ◆ | Compruebe que el plugin está activado. La vista también se abre desde la paleta de comandos. |
| No se ve la carpeta `.obsidian` | Muestre las carpetas ocultas (sección 3) o use el icono de carpeta en Obsidian. |
| En un segundo dispositivo o bóveda faltan mis ajustes | Es lo esperado: los ajustes son por bóveda. Copie solo los tres archivos del plugin, nunca un `data.json` de otra bóveda. |
| Una vista de proyecto muestra un bloque de código en lugar de una tabla | Es la consulta opcional de Dataview. Instale Dataview o ignore el bloque. |
