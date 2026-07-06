# Almacenamiento Estático en Amazon S3 — Comercial Nova

## Objetivo

Documentar de manera completa y profesional la implementación de **Amazon S3** como capa de almacenamiento estático para el portal WordPress de **Comercial Nova**, cubriendo desde los fundamentos del servicio hasta la evidencia de integración funcional con WordPress, en el marco del Examen Final (Variante WordPress + Amazon S3) del curso Virtualización de Servicios Tecnológicos.

## Alcance de esta carpeta

Esta carpeta extiende la documentación existente del repositorio (arquitectura, WordPress, seguridad, monitoreo y costos) incorporando el componente de almacenamiento estático exigido por la variante del examen, sin modificar ni reemplazar el contenido ya elaborado en el caso de estudio anterior.

## Datos generales de la implementación

| Campo | Valor |
|---|---|
| Nombre del bucket | `comercial-nova-media-elroy-vargas` |
| Región | `us-east-1` (US East - N. Virginia) |
| Fecha de creación | 6 Jul 2026, 6:24:16 AM -05 |
| Versionado | Habilitado |
| Cifrado | SSE-S3 (AES-256) habilitado por defecto |
| Bloqueo de acceso público | Desactivado a nivel de bucket, con política de acceso restringida por recurso |
| Cuenta AWS Academy | `voclabs/user5166588=elroyvargas@upeu.edu.pe` |
| Prefijo de objetos | `comercial_nova_s3_assets/` |
| Archivos cargados | 4 (`.png`, `.jpg`, `.pdf`, `.css`) |
| Entrada publicada en WordPress | *Comercial Nova con Archivos estáticos en Amazon S3* |

## Índice de documentos

| Documento | Contenido |
|---|---|
| [`01-introduccion-s3.md`](01-introduccion-s3.md) | Qué es Amazon S3, arquitectura del servicio y justificación de su elección |
| [`02-configuracion-bucket.md`](02-configuracion-bucket.md) | Creación y configuración del bucket `comercial-nova-media-elroy-vargas` |
| [`03-versionado.md`](03-versionado.md) | Habilitación y funcionamiento del versionado de objetos |
| [`04-cifrado.md`](04-cifrado.md) | Cifrado en reposo mediante SSE-S3 |
| [`05-politicas.md`](05-politicas.md) | Bucket policy, control de acceso y mínimo privilegio |
| [`06-integracion-wordpress.md`](06-integracion-wordpress.md) | Integración de WordPress con URLs de Amazon S3 |
| [`07-evidencias.md`](07-evidencias.md) | Evidencias fotográficas consolidadas del almacenamiento estático |
| [`08-beneficios.md`](08-beneficios.md) | Ventajas de S3 frente al almacenamiento local en EC2 |
| [`09-buenas-practicas.md`](09-buenas-practicas.md) | Buenas prácticas de seguridad, costo y AWS Well-Architected Framework |
| [`10-conclusiones.md`](10-conclusiones.md) | Conclusiones, lecciones aprendidas y escalabilidad futura |

## Arquitectura (resumen)

```mermaid
flowchart LR
    U["Usuarios"] --> ALB["Application Load Balancer"]
    ALB --> EC2["EC2 WordPress<br/>(2 instancias)"]
    EC2 --> RDS[("Amazon RDS<br/>MySQL")]
    EC2 -->|"URLs públicas HTTPS"| S3["Amazon S3<br/>comercial-nova-media-elroy-vargas"]
    Nav["Navegador del usuario"] -->|"Descarga directa de medios"| S3
```

WordPress continúa sirviendo el HTML dinámico desde EC2 y los datos desde RDS, pero delega la entrega de imágenes, PDFs y hojas de estilo estáticas directamente al bucket S3, cuyas URLs quedan embebidas en el contenido publicado.

Ver el detalle ampliado del flujo en [`../arquitectura/diagrama_arquitectura.md`](../arquitectura/diagrama_arquitectura.md).

## Evidencias

Las capturas de pantalla que sustentan esta implementación se encuentran en [`../evidencias/s3/`](../evidencias/s3/), catalogadas y descritas en [`07-evidencias.md`](07-evidencias.md).

## Referencias relacionadas

- [`../README.md`](../README.md)
- [`../wordpress/integracion_s3_estatico.md`](../wordpress/integracion_s3_estatico.md)
- [`../seguridad/iam_minimo_privilegio.md`](../seguridad/iam_minimo_privilegio.md)
- [`../costos/estimacion_costos.md`](../costos/estimacion_costos.md)
- [`../monitoreo/metricas_recomendadas.md`](../monitoreo/metricas_recomendadas.md)
