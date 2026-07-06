# Introducción a Amazon S3

## Objetivo

Explicar qué es Amazon Simple Storage Service (S3), cómo se estructura internamente, y justificar técnicamente su elección como capa de almacenamiento estático para el portal WordPress de Comercial Nova.

## ¿Qué es Amazon S3?

Amazon S3 (**Simple Storage Service**) es un servicio de almacenamiento de objetos totalmente administrado, diseñado para almacenar y recuperar cualquier cantidad de datos desde cualquier lugar con acceso a Internet. A diferencia del almacenamiento en bloque (EBS) o en archivos (EFS), S3 no expone un sistema de archivos jerárquico real: cada elemento almacenado es un **objeto** identificado por una **clave (key)** dentro de un contenedor lógico llamado **bucket**.

S3 es un servicio **serverless**: no existen instancias que administrar, parchear ni escalar. AWS gestiona íntegramente la infraestructura subyacente, la redundancia de los datos y la disponibilidad del servicio.

## ¿Por qué se eligió Amazon S3 para este caso de estudio?

| Criterio | Justificación |
|---|---|
| Desacoplamiento de capas | Separa los archivos estáticos (imágenes, PDFs, CSS) del ciclo de vida de las instancias EC2, permitiendo que estas se reemplacen, escalen o fallen sin pérdida de medios |
| Durabilidad | Ofrece una durabilidad de diseño del 99.999999999 % (11 nueves), muy superior a la de un disco EBS individual |
| Disponibilidad | Disponibilidad de diseño del 99.99 % para la clase S3 Standard, sin necesidad de configuración adicional |
| Costo | Modelo de pago por uso (GB almacenado, solicitudes y transferencia), sensiblemente más económico que escalar volúmenes EBS para el mismo propósito |
| Escalabilidad automática | No requiere aprovisionar capacidad; el bucket crece de forma transparente con la demanda |
| Integración nativa con WordPress | WordPress admite fácilmente referenciar URLs externas de S3 en el contenido de sus entradas y en sus hojas de estilo |
| Alineación con el examen final | El requisito D del examen exige explícitamente un bucket S3 para archivos estáticos con evidencia de integración con WordPress |

## Arquitectura de Amazon S3

### Buckets

Un **bucket** es el contenedor de nivel superior para los objetos almacenados en S3. Su nombre debe ser único a nivel global (no solo dentro de la cuenta), lo que explica por qué el bucket de este proyecto se nombró `comercial-nova-media-elroy-vargas`, incorporando un identificador propio del estudiante para evitar colisiones de nombre con otros buckets ya existentes en AWS.

Cada bucket está asociado a una única región de AWS; en este proyecto, `us-east-1` (N. Virginia), la misma región donde reside el resto de la arquitectura de Comercial Nova.

### Objetos

Un **objeto** es la unidad fundamental almacenada en S3, compuesto por:

- **Datos**: el contenido binario del archivo (imagen, PDF, CSS, etc.).
- **Clave (key)**: la ruta lógica que identifica al objeto dentro del bucket (por ejemplo, `comercial_nova_s3_assets/logo-comercial-nova.png`).
- **Metadatos**: información asociada como el tipo de contenido (`Content-Type`), la fecha de última modificación y las etiquetas.
- **Versión**: identificador único de versión, si el versionado está habilitado en el bucket.

S3 no tiene carpetas reales; los prefijos como `comercial_nova_s3_assets/` son simplemente parte de la clave del objeto, y la consola de AWS los representa visualmente como carpetas por conveniencia.

### URLs de acceso

Cada objeto puede accederse mediante una URL HTTPS con el siguiente formato virtual-hosted:

```
https://<nombre-bucket>.s3.<region>.amazonaws.com/<clave-del-objeto>
```

Aplicado a este proyecto:

```
https://comercial-nova-media-elroy-vargas.s3.us-east-1.amazonaws.com/comercial_nova_s3_assets/logo-comercial-nova.png
```

Estas URLs son las que se embebieron directamente en el contenido de WordPress (ver [`06-integracion-wordpress.md`](06-integracion-wordpress.md)).

### Versionado

Mecanismo que permite conservar múltiples variantes de un mismo objeto dentro del bucket, protegiendo contra sobrescrituras y eliminaciones accidentales. Detallado en [`03-versionado.md`](03-versionado.md).

### Lifecycle (ciclo de vida)

Conjunto de reglas que automatizan la transición de objetos entre clases de almacenamiento (Standard, Standard-IA, Glacier) o su eliminación, en función de su antigüedad. Se detalla su rol en la optimización de costos en [`08-beneficios.md`](08-beneficios.md), [`09-buenas-practicas.md`](09-buenas-practicas.md) y en [`../costos/optimizacion_costos.md`](../costos/optimizacion_costos.md).

### Cifrado

S3 permite cifrar los objetos en reposo de forma transparente. En este proyecto se utiliza **SSE-S3** (cifrado del lado del servidor administrado por S3). Ver detalle en [`04-cifrado.md`](04-cifrado.md).

### Costo

Modelo de facturación basado en tres componentes: almacenamiento (GB-mes), solicitudes (PUT/GET/LIST) y transferencia de salida de datos. Ver el análisis específico en [`../costos/estimacion_costos.md`](../costos/estimacion_costos.md).

### Disponibilidad y durabilidad

| Métrica | Valor de diseño (S3 Standard) | Significado práctico |
|---|---|---|
| Durabilidad | 99.999999999 % (11 nueves) anual | La probabilidad de pérdida de un objeto es prácticamente nula, gracias a la replicación automática entre múltiples dispositivos y al menos tres zonas de disponibilidad |
| Disponibilidad | 99.99 % | El servicio está diseñado para estar operativo y accesible casi la totalidad del tiempo, sin intervención del usuario |

## Diagrama conceptual de la arquitectura interna de S3

```mermaid
flowchart TD
    subgraph Bucket["Bucket: comercial-nova-media-elroy-vargas (us-east-1)"]
        direction LR
        O1["Objeto: logo-comercial-nova.png"]
        O2["Objeto: portada-comercial-nova.jpg"]
        O3["Objeto: catalogo-comercial-nova.pdf"]
        O4["Objeto: estilos-demo-comercial-nova.css"]
    end

    Bucket --> V["Versionado: Habilitado"]
    Bucket --> C["Cifrado: SSE-S3 (AES-256)"]
    Bucket --> P["Bucket Policy: lectura pública controlada (GetObject)"]
    Bucket --> BPA["Block Public Access: ajustado para exponer solo objetos, no configuración"]
```

## Referencias relacionadas

- [`02-configuracion-bucket.md`](02-configuracion-bucket.md)
- [`06-integracion-wordpress.md`](06-integracion-wordpress.md)
- [`../arquitectura/diagrama_arquitectura.md`](../arquitectura/diagrama_arquitectura.md)
