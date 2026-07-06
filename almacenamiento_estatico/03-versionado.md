# Versionado del Bucket S3

## Objetivo

Explicar el funcionamiento del versionado de objetos en Amazon S3, la razón de su habilitación en el bucket `comercial-nova-media-elroy-vargas`, y su rol dentro de la estrategia de protección de datos del proyecto.

## ¿Qué es el versionado en S3?

El **versionado (bucket versioning)** es una característica que permite conservar, recuperar y restaurar todas las versiones históricas de un objeto almacenado en un bucket. Cuando el versionado está habilitado:

- Cada operación `PutObject` sobre una clave existente **no sobrescribe** el objeto anterior; en su lugar, crea una nueva versión con un identificador único (`VersionId`), conservando la versión previa.
- Una operación `DeleteObject` no elimina físicamente el objeto; en su lugar, inserta un **marcador de eliminación (delete marker)** que oculta la versión actual, pudiendo revertirse eliminando dicho marcador.
- Es posible listar, descargar o restaurar cualquier versión anterior de un objeto en cualquier momento.

## Estado configurado en el proyecto

| Propiedad | Valor |
|---|---|
| Control de versiones de bucket | **Habilitada** |
| Eliminación de Multi-Factor Authentication (MFA Delete) | Deshabilitada |

> **Nota técnica:** MFA Delete añadiría una capa adicional de seguridad exigiendo autenticación multifactor para cambiar la configuración de versionado o eliminar permanentemente versiones de objetos. En este proyecto académico se mantiene deshabilitada por simplicidad operativa del laboratorio de AWS Academy, pero se documenta como una mejora recomendada para un entorno de producción (ver [`09-buenas-practicas.md`](09-buenas-practicas.md)).

## ¿Por qué se habilitó el versionado?

1. **Protección ante sobrescrituras accidentales:** si el equipo de marketing de Comercial Nova reemplaza por error el logo o la portada del sitio con un archivo incorrecto, la versión anterior permanece recuperable.
2. **Protección ante eliminaciones accidentales:** un `DeleteObject` no destruye el archivo original; puede revertirse eliminando el marcador de eliminación correspondiente.
3. **Trazabilidad de cambios:** permite auditar cuándo cambió un activo estático (por ejemplo, una nueva versión del catálogo en PDF).
4. **Prerrequisito para políticas de ciclo de vida avanzadas:** varias reglas de lifecycle (como expirar versiones no vigentes) solo aplican sobre buckets versionados.

## Comportamiento de las URLs con versionado habilitado

Un aspecto importante para la integración con WordPress: cuando se referencia un objeto mediante su URL pública sin especificar un `versionId`, S3 siempre entrega la **versión más reciente (current version)**. Esto significa que el versionado no afecta las URLs ya embebidas en las entradas de WordPress; estas continúan resolviendo hacia la última versión cargada, mientras el historial de versiones anteriores queda disponible para fines de auditoría o recuperación.

## Evidencia

![Versionado habilitado](../evidencias/s3/versionado.jpg)

*Panel de propiedades del bucket `comercial-nova-media-elroy-vargas` mostrando "Control de versiones de bucket: Habilitada", con fecha de creación 6 Jul 2026 6:24:16 AM -05.*

## Referencias relacionadas

- [`01-introduccion-s3.md`](01-introduccion-s3.md)
- [`04-cifrado.md`](04-cifrado.md)
- [`09-buenas-practicas.md`](09-buenas-practicas.md)
- [`../costos/optimizacion_costos.md`](../costos/optimizacion_costos.md)
