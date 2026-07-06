# Cifrado del Bucket S3

## Objetivo

Documentar la configuración de cifrado en reposo aplicada al bucket `comercial-nova-media-elroy-vargas`, explicando el mecanismo utilizado y su justificación técnica dentro del proyecto.

## ¿Qué es el cifrado en reposo en S3?

El **cifrado en reposo (encryption at rest)** protege los datos almacenados físicamente en la infraestructura de AWS, de modo que, aunque un actor no autorizado accediera al medio de almacenamiento subyacente, no podría leer el contenido de los objetos sin las claves de cifrado correspondientes. Amazon S3 admite varios modelos de cifrado del lado del servidor (SSE):

| Modalidad | Descripción | Gestión de claves |
|---|---|---|
| **SSE-S3** | Cifrado con claves administradas íntegramente por S3 (AES-256) | AWS |
| **SSE-KMS** | Cifrado con claves administradas por AWS KMS, con auditoría de uso vía CloudTrail | AWS KMS (cliente puede definir política) |
| **SSE-C** | Cifrado con claves proporcionadas por el propio cliente en cada solicitud | Cliente |

## Modalidad aplicada en este proyecto: SSE-S3

El bucket `comercial-nova-media-elroy-vargas` utiliza **cifrado del lado del servidor con claves administradas por Amazon S3 (SSE-S3)**, basado en el algoritmo **AES-256**. Bajo esta configuración:

- Cada objeto cargado se cifra automáticamente antes de escribirse en disco, sin intervención adicional de la aplicación WordPress ni de las instancias EC2.
- El descifrado ocurre de forma transparente cuando un solicitante autorizado recupera el objeto (`GetObject`), sin impacto perceptible en la latencia de entrega.
- No se requiere gestionar, rotar ni pagar por claves adicionales, a diferencia de SSE-KMS.

## Justificación de la elección de SSE-S3 sobre SSE-KMS

| Criterio | SSE-S3 | SSE-KMS |
|---|---|---|
| Costo adicional | Ninguno | Costo por solicitud de cifrado/descifrado vía KMS |
| Complejidad de configuración | Mínima (por defecto) | Requiere política de la clave KMS y permisos IAM adicionales |
| Auditoría granular de uso de claves | No | Sí, mediante AWS CloudTrail |
| Adecuado para | Archivos estáticos de acceso público/semi-público como los de este proyecto | Datos sensibles que requieren control y trazabilidad estricta de acceso a claves |

Dado que los archivos almacenados en este bucket son activos de marketing de acceso público (logo, portada, catálogo, hoja de estilos) y no información sensible o regulada, **SSE-S3 resulta la opción más simple, económica y suficiente**, reservando SSE-KMS para escenarios que exijan auditoría granular sobre el uso de las claves de cifrado.

## Cifrado en tránsito

De forma complementaria al cifrado en reposo, todas las solicitudes hacia el bucket se realizan mediante **HTTPS/TLS**, garantizando que los objetos también viajen cifrados en tránsito entre S3, las instancias EC2 y los navegadores de los usuarios finales.

## Evidencia

> **Nota:** captura pendiente de anexar por el estudiante — `[CAPTURA_AQUI]` de la sección **Cifrado del lado del servidor (Configuración de cifrado predeterminada)** en la pestaña *Propiedades* del bucket, mostrando `SSE-S3 (Claves administradas por Amazon S3)` como método activo. Guardar como `evidencias/s3/cifrado.png` siguiendo la convención de nombres del proyecto.

## Referencias relacionadas

- [`01-introduccion-s3.md`](01-introduccion-s3.md)
- [`02-configuracion-bucket.md`](02-configuracion-bucket.md)
- [`05-politicas.md`](05-politicas.md)
- [`../seguridad/iam_minimo_privilegio.md`](../seguridad/iam_minimo_privilegio.md)
