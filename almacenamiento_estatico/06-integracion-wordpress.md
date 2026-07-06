# Integración de WordPress con Amazon S3

## Objetivo

Describir el proceso mediante el cual el portal WordPress de Comercial Nova fue configurado para servir archivos estáticos (imágenes, PDF y CSS) directamente desde el bucket `comercial-nova-media-elroy-vargas`, y documentar la entrada de contenido publicada como evidencia funcional.

## Resumen del proceso

1. Se creó el bucket `comercial-nova-media-elroy-vargas` en `us-east-1` con versionado y cifrado SSE-S3 habilitados (ver [`02-configuracion-bucket.md`](02-configuracion-bucket.md)).
2. Se cargaron cuatro archivos estáticos representativos de un caso de uso real de WordPress bajo el prefijo `comercial_nova_s3_assets/`.
3. Se configuró la bucket policy de lectura pública controlada (ver [`05-politicas.md`](05-politicas.md)) para que las URLs de S3 fueran accesibles públicamente desde el HTML servido por WordPress.
4. Desde el editor de contenido de WordPress, se reemplazaron las referencias de medios que normalmente apuntarían a `wp-content/uploads/` por las **URLs absolutas de Amazon S3** correspondientes a cada archivo.
5. Se publicó una entrada de blog dedicada, titulada **"Comercial Nova con Archivos estáticos en Amazon S3"**, que embebe los tres tipos de activos (imagen, PDF y logo) servidos desde S3.
6. Se validó desde el navegador que cada URL resuelve correctamente y entrega el archivo esperado con el código de respuesta `200 OK`.

## Archivos integrados y sus URLs de S3

| Archivo | Tipo | Uso en WordPress | URL pública de S3 |
|---|---|---|---|
| `logo-comercial-nova.png` | Imagen PNG | Logotipo embebido en la entrada publicada | `https://comercial-nova-media-elroy-vargas.s3.us-east-1.amazonaws.com/comercial_nova_s3_assets/logo-comercial-nova.png` |
| `portada-comercial-nova.jpg` | Imagen JPG | Imagen destacada / de portada de la entrada | `https://comercial-nova-media-elroy-vargas.s3.us-east-1.amazonaws.com/comercial_nova_s3_assets/portada-comercial-nova.jpg` |
| `catalogo-comercial-nova.pdf` | Documento PDF | Enlace de descarga del catálogo de servicios | `https://comercial-nova-media-elroy-vargas.s3.us-east-1.amazonaws.com/comercial_nova_s3_assets/catalogo-comercial-nova.pdf` |
| `estilos-demo-comercial-nova.css` | Hoja de estilos CSS | Hoja de estilos de demostración cargada externamente | `https://comercial-nova-media-elroy-vargas.s3.us-east-1.amazonaws.com/comercial_nova_s3_assets/estilos-demo-comercial-nova.css` |

## Entrada publicada de evidencia

| Campo | Valor |
|---|---|
| Título de la entrada | **Comercial Nova con Archivos estáticos en Amazon S3** |
| Contenido embebido | Imagen servida desde S3, PDF servido desde S3, logo servido desde S3 |
| Resultado | Todos los elementos cargan correctamente desde las URLs del bucket, confirmando la integración extremo a extremo |

## Enfoque de integración utilizado

Para este proyecto se optó por un **reemplazo manual de URLs** dentro del contenido de la entrada (edición directa del bloque HTML/imagen en el editor de WordPress), en lugar de instalar un plugin de *offloading* automático (como *WP Offload Media*). Esta decisión se tomó por dos razones:

1. **Simplicidad y control total** sobre qué archivos se sirven desde S3, adecuado para el alcance acotado del examen (una entrada de demostración con tres tipos de activos).
2. **Independencia de plugins de terceros**, evitando dependencias adicionales no cubiertas por el entorno de AWS Academy.

### Alternativa recomendada para producción

Para un sitio en producción con un volumen alto de medios, se recomienda automatizar este flujo mediante un plugin de *offloading* (por ejemplo, WP Offload Media o similar) que reescriba automáticamente todas las URLs de la biblioteca de medios hacia S3 al momento de la carga, eliminando la necesidad de edición manual por cada archivo. Esta mejora se documenta como trabajo futuro en [`10-conclusiones.md`](10-conclusiones.md).

## Flujo de integración (diagrama)

```mermaid
sequenceDiagram
    participant Admin as Administrador WordPress
    participant S3 as Amazon S3 (bucket)
    participant WP as WordPress (EC2)
    participant User as Visitante del sitio

    Admin->>S3: Carga logo, portada, catálogo y CSS
    S3-->>Admin: Confirmación de carga (200 OK)
    Admin->>WP: Crea entrada y referencia URLs de S3
    WP->>WP: Publica entrada "Comercial Nova con Archivos estáticos en Amazon S3"
    User->>WP: Solicita la entrada publicada
    WP-->>User: HTML con referencias a URLs de S3
    User->>S3: Descarga directa de imagen / PDF / CSS
    S3-->>User: Objeto servido (200 OK)
```

## Validación de funcionamiento

- La imagen del logo (`logo-comercial-nova.png`) se visualizó correctamente al acceder directamente a su URL de S3 desde el navegador.
- El catálogo (`catalogo-comercial-nova.pdf`) se abrió correctamente en el visor de PDF del navegador al acceder a su URL de S3.
- Ambas pruebas confirman que la bucket policy de lectura pública funciona como se esperaba, sin requerir autenticación adicional del visitante.

## Evidencia

![URL de imagen servida desde S3](../evidencias/s3/url-imagen-s3.jpg)

*Logo `logo-comercial-nova.png` cargando correctamente desde su URL pública de Amazon S3.*

![URL de PDF servido desde S3](../evidencias/s3/url-pdf-s3.jpg)

*Catálogo `catalogo-comercial-nova.pdf` visualizándose correctamente desde su URL pública de Amazon S3.*

![Editor de WordPress integrado con S3](../evidencias/s3/wordpress-s3.png)

*Editor de la entrada "Comercial Nova con Archivos estáticos en Amazon S3" en `wp-admin`, construida con los archivos servidos desde el bucket.*

![Entrada publicada con medios desde S3](../evidencias/s3/entrada-publicada.png)

*Entrada "Comercial Nova con Archivos estáticos en Amazon S3" publicada y visible en el sitio (`alb-wordpress-nova-...elb.amazonaws.com`), mostrando la portada, el logo y el enlace de descarga del catálogo, todos servidos desde Amazon S3.*

## Referencias relacionadas

- [`05-politicas.md`](05-politicas.md)
- [`07-evidencias.md`](07-evidencias.md)
- [`../wordpress/integracion_s3_estatico.md`](../wordpress/integracion_s3_estatico.md)
- [`../wordpress/evidencia_publicacion_contenido.md`](../wordpress/evidencia_publicacion_contenido.md)
