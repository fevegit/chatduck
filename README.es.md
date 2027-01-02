<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/chatduck-logo-on-dark.svg">
    <img src="docs/images/chatduck-logo-on-light.svg" width="420" alt="ChatDuck">
  </picture>
</p>

<p align="center">Pausa o baja tu contenido multimedia mientras dictas a ChatGPT y lo restaura al terminar.</p>

<p align="center">
  <a href="https://raw.githubusercontent.com/fevegit/chatduck/main/ChatGPT-Audio-Ducking.user.js"><strong>Instalar userscript</strong></a> ·
  <a href="https://github.com/fevegit/chatduck/releases/download/v2.8.14/ChatDuck-Windows-Agent-2.8.14-x64.msi"><strong>Descargar Agente de Windows</strong></a> ·
  <a href="https://github.com/fevegit/chatduck/releases/tag/v2.8.14">v2.8.14</a> ·
  <a href="LICENSE">Licencia MIT</a> ·
  <a href="README.md">English</a>
</p>

ChatDuck es un userscript de código abierto que coordina la reproducción multimedia con el dictado por voz de ChatGPT. Funciona por sí solo en el navegador. Un Agente de Windows opcional lo amplía a algunas aplicaciones de escritorio.

## Funcionalidades

- Pausa o atenúa audio y vídeo HTML5 en el navegador.
- Ajusta el volumen durante el dictado.
- Permite reglas y exclusiones por sitio web.
- Controla sesiones multimedia seleccionadas de Windows, incluidas sesiones compatibles de Spotify y Plex, mediante el agente.
- Restaura el estado de reproducción anterior al terminar el dictado.

## Instalación

1. Instala [Tampermonkey](https://www.tampermonkey.net/) en un navegador de escritorio.
2. [Instala el userscript](https://raw.githubusercontent.com/fevegit/chatduck/main/ChatGPT-Audio-Ducking.user.js) y confirma en Tampermonkey.
3. Abre **ChatGPT Audio Ducking → Open ChatDuck settings** desde el menú de Tampermonkey.
4. Para aplicaciones de escritorio, instala el [Agente de Windows](https://github.com/fevegit/chatduck/releases/download/v2.8.14/ChatDuck-Windows-Agent-2.8.14-x64.msi), ejecútalo y emparéjalo desde los ajustes de ChatDuck.

El agente requiere Windows 10 versión 1809 o posterior (x64) y .NET 10 Desktop Runtime (x64). El MSI **no está firmado**; cada release incluye sumas SHA-256. Para desinstalar cualquiera de los componentes, consulta la [guía de desinstalación](docs/UNINSTALL.md).

## Limitaciones

- No admite reproducción basada solo en Web Audio, shadow roots cerrados ni reproductores propios sin contenido HTML controlable.
- ChatGPT y los sitios de comunicación quedan excluidos del control por defecto.
- La alternativa opcional de silenciar la pestaña silencia la pestaña completa.
- En aplicaciones de escritorio, la pausa requiere soporte de teclas multimedia y la atenuación, una sesión de audio accesible. El agente no cambia el volumen maestro de Windows.

## Capturas

<table>
  <tr>
    <th width="50%">General</th>
    <th width="50%">Web</th>
  </tr>
  <tr>
    <td><img src="docs/images/chatduck-2.8.14-settings-general-dark-en.webp" alt="Ajustes generales: modo de atenuación y volumen durante el dictado"></td>
    <td><img src="docs/images/chatduck-2.8.14-settings-browser-dark-en.webp" alt="Ajustes web: control universal, exclusiones y reglas por sitio"></td>
  </tr>
</table>

<p align="center">
  <img src="docs/images/chatduck-2.8.14-settings-windows-dark-es.webp" width="576" alt="Ajustes de Windows con el agente conectado y dos aplicaciones activadas"><br>
  <sub>Agente de Windows conectado</sub>
</p>

<sub>ChatDuck 2.8.14. General y Web muestran la interfaz de la versión (en inglés) con ajustes de ejemplo; la vista Windows es una captura con el agente conectado.</sub>

## Rendimiento

Una muestra en reposo de 14 segundos del Agente 2.8.14 en el equipo de mantenimiento:

| Componente | CPU | Memoria residente | Memoria privada | GPU |
| --- | ---: | ---: | ---: | --- |
| Agente de Windows | 0,000 % | 51,9 MiB | 35,4 MiB | Sin contador activo de motor 3D/cómputo |
| Userscript | Sin atribución | Sin atribución | Sin atribución | Sin atribución |

No es una prueba durante reproducción o dictado, y otros equipos pueden diferir. Los contadores del navegador no separan un userscript de los procesos compartidos. Consulta las [notas de medición](docs/performance-audit-2.8.14.md) (en inglés).

## Privacidad

ChatDuck no incluye analítica, telemetría, cuentas ni servicios de control remoto. El userscript no solicita acceso al micrófono ni a la cámara. El agente se comunica por loopback, autentica las órdenes tras el emparejamiento y guarda su configuración localmente. Consulta [Privacidad](docs/PRIVACY.md), [Permisos](docs/PERMISSIONS.md) y [Seguridad](docs/SECURITY.md).

## Contribuir

Este es un proyecto personal desarrollado con ayuda de IA principalmente para mi propio uso y compartido públicamente para que otras personas también puedan aprovecharlo. Trabajo de forma independiente en varios proyectos, con tiempo y recursos de IA limitados. Mi prioridad es que el software sea útil y funcional, aunque algunos detalles puedan quedar sin pulir. No se garantizan actualizaciones periódicas, soporte dedicado ni mantenimiento continuo.

Si encuentras un error, tienes una idea para una funcionalidad útil o haces alguna mejora para tu propio uso, puedes compartirla mediante una issue o una pull request para que otras personas también se beneficien. Las contribuciones son totalmente voluntarias y siempre bienvenidas. Las revisaré cuando me sea posible antes de fusionarlas.

Lee la [guía de desarrollo](docs/DEVELOPMENT.md) antes de hacer cambios.

## Licencia

[MIT](LICENSE). Los componentes de terceros conservan sus avisos y condiciones. ChatDuck es gratuito; el [apoyo en Ko-fi](https://ko-fi.com/fevee) es voluntario y no desbloquea nada.
