# Auditoría de ChatDuck 2.8.11

## Alcance

Proyecto de referencia `public-release-staging-289`, revisión base `92a5758`. Instalación de Windows en `%LOCALAPPDATA%\Programs\ChatGPTAudioDuckingTM` y datos en `%LOCALAPPDATA%\ChatDuck`. Tampermonkey en el perfil Default de Brave. Se conservó la configuración y el emparejamiento.

## Hallazgos y cambios

- Cada documento ejecutaba dos intervalos aun sin sesión. Ahora el latido existe solo durante el dictado en la pestaña propietaria. La recuperación utiliza un temporizador de vencimiento únicamente durante una sesión.
- Cada latido volvía a distribuir el estado y provocaba trabajo de control en las demás pestañas. Se ignoran las actualizaciones de latido de la misma sesión.
- Las pestañas de ChatGPT consultaban el agente cada cinco segundos. La interfaz de ajustes conserva su consulta mientras permanece abierta.
- El agente despertaba cada 500 ms sin sesión. Ahora espera una señal al comenzar la sesión. Durante una sesión mantiene la supervisión de volumen y recuperación.
- El detector consultaba geometría de todos los botones y publicaba estados repetidos. Ahora filtra controles relevantes antes de leer geometría y publica cambios de estado.
- La compilación fallaba porque la prueba del instalador exigía un ProductCode de 2.8.8 ausente en este equipo. Ahora valida el producto instalado cuando existe y conserva las comprobaciones del filtro.

## Medición

Agente de Windows en reposo, sin dictado, 20 muestras separadas por un segundo. Las demás aplicaciones permanecieron abiertas. Los procesos tenían distinta antigüedad y las condiciones del navegador no estuvieron completamente controladas.

| Métrica | 2.8.9 antes | 2.8.11 después |
| --- | ---: | ---: |
| Memoria residente inicial | 87,4 MB | 59,3 MB |
| Memoria privada final | 35,4 MB | 16,2 MB |
| CPU acumulada durante la muestra | 0 s | 0,03125 s |
| Hilos finales | 16 | 10 |
| Identificadores finales | 485 | 366 |

No se detectó utilización positiva de GPU del agente en la muestra posterior. La granularidad de CPU y la duración impiden concluir una mejora de CPU. La memoria residente depende también de la antigüedad del proceso. No se aisló el consumo de ChatDuck dentro de los procesos compartidos de Brave ni se realizó una prueba prolongada de fugas. Los CSV están en la carpeta de trabajo de la auditoría.

## Validación

106 pruebas JavaScript, pruebas de protocolo, volumen y regresiones .NET, 10 comprobaciones del filtro MSI y validación ICE. Se verificaron los binarios y el userscript extraídos del MSI. La instalación terminó con código 0, el agente respondió a una petición autenticada con versión 2.8.11 y Tampermonkey mostró la versión 2.8.11 habilitada. La configuración de Windows conservó su hash.

Las pruebas de integración simulan el dictado y la restauración de medios. Queda pendiente una prueba real con micrófono y reproductores activos. Se mantienen los observadores DOM necesarios para detectar controles y medios, el sondeo durante ajustes abiertos y las transiciones de volumen durante sesiones.

## Recuperación

La copia del MSI 2.8.9, el programa instalado, los datos de usuario y el userscript anterior está en la carpeta `rollback` de la auditoría. Para volver atrás, desinstalar ChatDuck Windows Agent 2.8.11 mediante Aplicaciones instaladas e instalar el MSI 2.8.9 de la copia. Conservar los datos actuales salvo que se necesite recuperar la copia. En Tampermonkey restaurar `installed-browser.user.js` desde la copia mediante el editor o la importación local. No restaurar íntegramente el perfil de Brave mientras esté abierto.

La compilación procede de cambios locales sin commit. El identificador de revisión incluido en el binario corresponde a la revisión base.
