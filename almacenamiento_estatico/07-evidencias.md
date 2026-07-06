# Evidencias del Almacenamiento Estático en S3

## Objetivo

Consolidar en un único documento todas las evidencias fotográficas que sustentan la implementación del bucket S3 y su integración con WordPress, complementando el checklist general de [`../evidencias/checklist_capturas.md`](../evidencias/checklist_capturas.md).

## Catálogo de evidencias

### 1. Acceso a la consola de AWS

![Acceso a la consola de AWS](../evidencias/s3/00-acceso-consola-aws.jpg)

*Página de inicio de la consola de AWS de la cuenta de laboratorio (`voclabs/user5166588=elroyvargas@upeu.edu.pe`), con el servicio S3 visible entre los "Visitados recientemente", confirmando la sesión activa del estudiante.*

### 2. Bucket creado

![Bucket creado](../evidencias/s3/bucket-creado.jpg)

*Bucket `comercial-nova-media-elroy-vargas` en la región `us-east-1`, con el prefijo `comercial_nova_s3_assets/` visible dentro de la pestaña "Objetos".*

### 3. Objetos subidos

![Objetos subidos](../evidencias/s3/objetos-subidos.jpg)

*Los cuatro archivos estáticos cargados dentro del prefijo `comercial_nova_s3_assets/`: `catalogo-comercial-nova.pdf`, `estilos-demo-comercial-nova.css`, `logo-comercial-nova.png` y `portada-comercial-nova.jpg`, cada uno con su tamaño y fecha de carga (6 Jul 2026).*

![Detalle adicional de objetos subidos](../evidencias/s3/objetos-subidos-detalle.jpg)

*Vista complementaria de la carpeta de objetos, confirmando la persistencia de los cuatro archivos tras la carga.*

### 4. Versionado habilitado

![Versionado habilitado](../evidencias/s3/versionado.jpg)

*Pestaña "Propiedades" del bucket mostrando "Control de versiones de bucket: Habilitada", junto con el ARN y la fecha de creación del bucket.*

### 5. Cifrado del bucket

> **Pendiente:** `[CAPTURA_AQUI]` — captura de la sección "Cifrado del lado del servidor" en Propiedades del bucket, mostrando SSE-S3 (AES-256) activo. Guardar como `evidencias/s3/cifrado.png`.

### 6. Política del bucket (acceso público controlado)

![Política de bucket](../evidencias/s3/politica-bucket.jpg)

*Pestaña "Permisos" mostrando "Bloquear todo el acceso público: Desactivado" y la bucket policy JSON `PublicReadStaticAssets`, que habilita únicamente `s3:GetObject` sobre los objetos del bucket.*

### 7. URL de imagen servida desde S3

![URL de imagen desde S3](../evidencias/s3/url-imagen-s3.jpg)

*Navegador mostrando el logotipo `logo-comercial-nova.png` cargado directamente desde su URL pública de Amazon S3 (`comercial-nova-media-elroy-vargas.s3.us-east-1.amazonaws.com`).*

### 8. URL de PDF servido desde S3

![URL de PDF desde S3](../evidencias/s3/url-pdf-s3.jpg)

*Navegador mostrando el catálogo `catalogo-comercial-nova.pdf` renderizado desde su URL pública de Amazon S3.*

### 9. WordPress integrado con S3

![WordPress integrado con S3](../evidencias/s3/wordpress-s3.png)

*Editor de WordPress (`wp-admin/post-new.php`) construyendo la entrada "Comercial Nova con Archivos estáticos en Amazon S3", referenciando los archivos alojados en el bucket.*

### 10. Entrada publicada con medios desde S3

![Entrada publicada](../evidencias/s3/entrada-publicada.png)

*Entrada "Comercial Nova con Archivos estáticos en Amazon S3" publicada y visible en el sitio, mostrando la imagen de portada, el logo y el enlace de descarga del catálogo, todos cargados desde Amazon S3.*

## Registro consolidado

| N.º | Evidencia | Archivo | Estado |
|---|---|---|---|
| 1 | Acceso a consola AWS | `00-acceso-consola-aws.jpg` | ✅ Disponible |
| 2 | Bucket creado | `bucket-creado.jpg` | ✅ Disponible |
| 3 | Objetos subidos | `objetos-subidos.jpg` / `objetos-subidos-detalle.jpg` | ✅ Disponible |
| 4 | Versionado habilitado | `versionado.jpg` | ✅ Disponible |
| 5 | Cifrado del bucket | `cifrado.png` | ⏳ Pendiente |
| 6 | Política de bucket | `politica-bucket.jpg` / `politica-bucket-detalle.png` | ✅ Disponible |
| 7 | URL de imagen desde S3 | `url-imagen-s3.jpg` | ✅ Disponible |
| 8 | URL de PDF desde S3 | `url-pdf-s3.jpg` | ✅ Disponible |
| 9 | WordPress integrado con S3 | `wordpress-s3.png` | ✅ Disponible |
| 10 | Entrada publicada | `entrada-publicada.png` | ✅ Disponible |

> Todas las capturas disponibles muestran de forma visible el identificador de la cuenta de laboratorio del estudiante (`voclabs/user5166588=elroyvargas@upeu.edu.pe`) en la esquina superior derecha de la consola de AWS, cumpliendo el requisito de trazabilidad exigido por el examen.

## Referencias relacionadas

- [`../evidencias/s3/`](../evidencias/s3/)
- [`../evidencias/checklist_capturas.md`](../evidencias/checklist_capturas.md)
- [`06-integracion-wordpress.md`](06-integracion-wordpress.md)
