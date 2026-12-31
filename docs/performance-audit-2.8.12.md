# Auditoría de rendimiento 2.8.12

## Método

Agente 2.8.11 instalado frente a 2.8.12 instalado. Tres ventanas de 30 segundos, muestreo por PID cada segundo. No se incluyeron procesos de compilación. Se repitió la medición posterior con el agente ya iniciado. La carga global y la actividad de otros programas no estuvieron controladas.

| Agente en reposo | 2.8.11 | 2.8.12 estabilizado |
| --- | ---: | ---: |
| RAM residente media | 81,0 MiB | 58,4 MiB |
| Memoria privada media | 29,4 MiB | 15,6 MiB |
| CPU por ventana de 30 s | 0–0,094 s | 0,094–0,156 s |
| Hilos al finalizar cada ventana | 11–16 | 10 |
| Handles al finalizar cada ventana | 401–411 | 367 |

La CPU no mejoró de forma demostrable. En una muestra posterior no hubo actividad GPU positiva para el PID del agente. La memoria depende también de la antigüedad y del conjunto de trabajo del proceso. Noventa segundos permiten observar tendencias cortas y no descartan fugas a largo plazo.

## Navegador

Prueba sintética en navegador real con 1, 5 y 20 documentos iframe. Cada documento contiene 100 botones. Se cambió el título de un botón ajeno al dictado 40 veces por documento. Tres repeticiones por variante, con la misma carga y detector anterior extraído del userscript 2.8.11.

| Documentos | Tiempo mediano antes | Después | Lecturas de geometría antes | Después |
| --- | ---: | ---: | ---: | ---: |
| 1 | 3,7 ms | 0,2 ms | 41 | 1 |
| 5 | 16,6 ms | 0,6 ms | 205 | 5 |
| 20 | 69,2 ms | 1,9 ms | 820 | 20 |

La prueba mide el detector y el DOM, sin Tampermonkey ni tráfico real de ChatGPT. No permite atribuir CPU, GPU o RAM del navegador completo a la extensión. Se mantiene la observación de cambios de controles relevantes para detectar dictado.

## Cambios

- Se omiten cambios de atributos en botones ajenos al dictado, conservando el seguimiento de controles previamente relevantes.
- Se evita publicar estados idénticos en Tampermonkey y actualizar controles de ajustes cuando su estado no cambia.
- Una pestaña secundaria no puede restaurar una sesión iniciada por otra.
- El estado del agente se construye directamente sin serialización y lectura JSON intermedias. Se libera el objeto Process utilizado para consultar la sesión.
- Se mantienen los temporizadores de recuperación y de transición de volumen necesarios durante sesiones.

## Arquitectura

NAudio ya expone notificaciones WASAPI mediante RegisterEventClient. Microsoft documenta IAudioSessionEvents para cambios de volumen, estado y desconexión. Una sustitución del sondeo activo requiere validar el origen de los cambios durante fades y cambios de dispositivo. Se conserva la supervisión actual hasta disponer de pruebas físicas suficientes.

windows-rs ofrece acceso a Win32, COM y WinRT. Una migración a Rust requeriría mantener la interfaz y la integración MSI y validar los mismos casos de audio. No hay un benchmark que demuestre una ventaja de esa migración. Native AOT también cambia el modelo de despliegue. No se ha migrado la tecnología.

Fuentes [Audio Session Events](https://learn.microsoft.com/en-us/windows/win32/coreaudio/audio-session-events), [notificaciones de dispositivo](https://learn.microsoft.com/en-us/windows/win32/coreaudio/relevant-device-notifications-for-stream-routing), [windows-rs](https://github.com/microsoft/windows-rs), [Native AOT](https://learn.microsoft.com/en-us/dotnet/core/deploying/native-aot/).

## Validación y recuperación

107 pruebas JavaScript, pruebas .NET, filtro MSI y validación ICE aprobados. MSI 2.8.12 instalado. Tampermonkey mostró el contenido 2.8.12 en su almacenamiento local. No se publicó ninguna release.

La copia 2.8.11, su MSI, configuración y programa están en `phase2-rollback` dentro de la carpeta de auditoría. Para volver, desinstalar 2.8.12, instalar el MSI 2.8.11 de la copia y restaurar el userscript guardado mediante Tampermonkey. Conservar la configuración actual salvo necesidad de recuperar la copia.

Los CSV por PID y el script benchmark-agent.ps1 están en la carpeta de auditoría. scripts/benchmark-detector.cjs y scripts/browser-benchmark.cjs permiten repetir las pruebas sintéticas con el userscript anterior como argumento.

Pendientes de comprobación física el micrófono, dispositivos de salida, restauración con audio real y sesiones consecutivas. No se han medido fugas durante horas, latencia real de audio, ni memoria GPU o GC del navegador por extensión.
