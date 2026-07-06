# Evidencias — Almacenamiento Estático en Amazon S3

## Objetivo

Reunir en una carpeta dedicada las capturas de pantalla que evidencian la configuración y el funcionamiento del bucket S3 `comercial-nova-media-elroy-vargas`, complementando el checklist general en [`../checklist_capturas.md`](../checklist_capturas.md) y la narrativa técnica en [`../../almacenamiento_estatico/07-evidencias.md`](../../almacenamiento_estatico/07-evidencias.md).

## Convención de nombres de archivo

```
00-acceso-consola-aws.jpg
bucket-creado.jpg
objetos-subidos.jpg
objetos-subidos-detalle.jpg
versionado.jpg
cifrado.png                    [PENDIENTE]
politica-bucket.jpg
politica-bucket-detalle.png
url-imagen-s3.jpg
url-pdf-s3.jpg
wordpress-s3.png
entrada-publicada.png
```

## Detalle de cada captura

| Archivo | Contenido | Estado |
|---|---|---|
| `00-acceso-consola-aws.jpg` | Página de inicio de la consola de AWS con S3 entre los servicios visitados recientemente | ✅ |
| `bucket-creado.jpg` | Bucket `comercial-nova-media-elroy-vargas` creado en `us-east-1`, con bloqueo público y versionado visibles | ✅ |
| `objetos-subidos.jpg` | Los 4 objetos cargados (`.pdf`, `.css`, `.png`, `.jpg`) bajo el prefijo `comercial_nova_s3_assets/` | ✅ |
| `objetos-subidos-detalle.jpg` | Vista complementaria de la carpeta de objetos | ✅ |
| `versionado.jpg` | Propiedades del bucket mostrando "Control de versiones de bucket: Habilitada" | ✅ |
| `cifrado.png` | Cifrado del lado del servidor (SSE-S3 / AES-256) en la pestaña Propiedades | ⏳ Pendiente |
| `politica-bucket.jpg` | Bucket policy `PublicReadStaticAssets` y estado del bloqueo de acceso público | ✅ |
| `politica-bucket-detalle.png` | Vista complementaria de permisos y política JSON del bucket | ✅ |
| `url-imagen-s3.jpg` | Imagen `logo-comercial-nova.png` cargando desde su URL pública de S3 | ✅ |
| `url-pdf-s3.jpg` | PDF `catalogo-comercial-nova.pdf` renderizando desde su URL pública de S3 | ✅ |
| `wordpress-s3.png` | Editor de WordPress (`wp-admin/post-new.php`) construyendo la entrada con archivos de S3 | ✅ |
| `entrada-publicada.png` | Entrada "Comercial Nova con Archivos estáticos en Amazon S3" publicada y visible en el sitio | ✅ |

## Requisitos de cada captura

- Debe mostrar de forma clara el **identificador de la cuenta/usuario** (visible en la esquina superior derecha de la consola de AWS: `voclabs/user5166588=elroyvargas@upeu.edu.pe`) y la **hora del sistema o de la operación**, conforme a la regla de evidencia del examen.
- No debe exponer credenciales, Access Keys ni tokens de sesión.
- Formato recomendado: `.jpg` o `.png`, con resolución legible.

## Referencias relacionadas

- [`../checklist_capturas.md`](../checklist_capturas.md)
- [`../../almacenamiento_estatico/07-evidencias.md`](../../almacenamiento_estatico/07-evidencias.md)
- [`../../aws/evidencias_ec2_s3_rds_cloudwatch.md`](../../aws/evidencias_ec2_s3_rds_cloudwatch.md)
