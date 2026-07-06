# Integración de WordPress con Archivos Estáticos en Amazon S3

## Objetivo

Documentar, desde la perspectiva de configuración de WordPress, el capítulo de integración con Amazon S3 como repositorio de archivos estáticos, complementando la instalación y configuración base descritas en [`instalacion_configuracion.md`](instalacion_configuracion.md) y [`configuracion_wp_rds.md`](configuracion_wp_rds.md).

## Contexto

Mientras que `configuracion_wp_rds.md` documenta la conexión de WordPress a su base de datos, este capítulo documenta la segunda integración externa de la aplicación: la entrega de contenido multimedia estático (imágenes, documentos y hojas de estilo) desde el bucket `comercial-nova-media-elroy-vargas`, en lugar del directorio local `wp-content/uploads/`.

## Datos de conexión con Amazon S3

| Parámetro | Valor |
|---|---|
| Bucket | `comercial-nova-media-elroy-vargas` |
| Región | `us-east-1` |
| Prefijo de objetos | `comercial_nova_s3_assets/` |
| Formato de URL | `https://comercial-nova-media-elroy-vargas.s3.us-east-1.amazonaws.com/comercial_nova_s3_assets/<archivo>` |
| Autenticación requerida para lectura pública | Ninguna (bucket policy de lectura pública controlada) |

## Uso de imágenes

Las imágenes del sitio (logotipo e imagen de portada) se referencian directamente mediante su URL pública de S3 en los bloques de imagen del editor de WordPress, en lugar de subirlas a la biblioteca de medios local:

```html
<img src="https://comercial-nova-media-elroy-vargas.s3.us-east-1.amazonaws.com/comercial_nova_s3_assets/logo-comercial-nova.png" alt="Logo Comercial Nova">
```

```html
<img src="https://comercial-nova-media-elroy-vargas.s3.us-east-1.amazonaws.com/comercial_nova_s3_assets/portada-comercial-nova.jpg" alt="Portada Comercial Nova">
```

## Uso de PDFs

El catálogo de servicios se referencia como un enlace de descarga/visualización directa hacia el objeto PDF alojado en S3:

```html
<a href="https://comercial-nova-media-elroy-vargas.s3.us-east-1.amazonaws.com/comercial_nova_s3_assets/catalogo-comercial-nova.pdf" target="_blank">
  Descargar catálogo de servicios
</a>
```

Al abrir el enlace, el navegador renderiza el PDF directamente desde S3, sin que la solicitud pase por las instancias EC2 de WordPress.

## Uso de CSS

Como demostración adicional de la capacidad de S3 para servir cualquier tipo de activo estático, se cargó una hoja de estilos de demostración (`estilos-demo-comercial-nova.css`), referenciable mediante una etiqueta `<link>` estándar:

```html
<link rel="stylesheet" href="https://comercial-nova-media-elroy-vargas.s3.us-east-1.amazonaws.com/comercial_nova_s3_assets/estilos-demo-comercial-nova.css">
```

## URLs de S3 utilizadas (resumen)

| Archivo | Tipo | URL |
|---|---|---|
| `logo-comercial-nova.png` | Imagen | `https://comercial-nova-media-elroy-vargas.s3.us-east-1.amazonaws.com/comercial_nova_s3_assets/logo-comercial-nova.png` |
| `portada-comercial-nova.jpg` | Imagen | `https://comercial-nova-media-elroy-vargas.s3.us-east-1.amazonaws.com/comercial_nova_s3_assets/portada-comercial-nova.jpg` |
| `catalogo-comercial-nova.pdf` | Documento | `https://comercial-nova-media-elroy-vargas.s3.us-east-1.amazonaws.com/comercial_nova_s3_assets/catalogo-comercial-nova.pdf` |
| `estilos-demo-comercial-nova.css` | Hoja de estilos | `https://comercial-nova-media-elroy-vargas.s3.us-east-1.amazonaws.com/comercial_nova_s3_assets/estilos-demo-comercial-nova.css` |

## Entrada de contenido publicada

La entrada **"Comercial Nova con Archivos estáticos en Amazon S3"** integra los tres tipos de activos exigidos por el examen (imagen, PDF y un tercer asset adicional — la hoja de estilos), validando el funcionamiento extremo a extremo de la integración WordPress → S3.

## Buenas prácticas aplicadas en esta integración

1. **Sin credenciales embebidas en el HTML:** las URLs son de lectura pública gobernada por la bucket policy (ver [`../almacenamiento_estatico/05-politicas.md`](../almacenamiento_estatico/05-politicas.md)), por lo que no fue necesario incrustar ninguna clave de acceso en el contenido ni en el tema de WordPress.
2. **Separación de la capa de medios:** al no residir estos archivos en `wp-content/uploads/`, se reduce el tamaño de los volúmenes EBS de las instancias EC2 y se simplifica cualquier futura migración o clonación del servidor.
3. **Consistencia entre ambas instancias EC2:** al estar los archivos en S3 (y no en el disco local de una única instancia), ambas instancias WordPress detrás del ALB sirven exactamente el mismo contenido estático sin necesidad de sincronización.

## Referencias relacionadas

- [`../almacenamiento_estatico/06-integracion-wordpress.md`](../almacenamiento_estatico/06-integracion-wordpress.md)
- [`../almacenamiento_estatico/07-evidencias.md`](../almacenamiento_estatico/07-evidencias.md)
- [`instalacion_configuracion.md`](instalacion_configuracion.md)
- [`configuracion_wp_rds.md`](configuracion_wp_rds.md)
- [`evidencia_publicacion_contenido.md`](evidencia_publicacion_contenido.md)
