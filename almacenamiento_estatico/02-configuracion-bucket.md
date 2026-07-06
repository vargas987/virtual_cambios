# Configuración del Bucket S3

## Objetivo

Documentar paso a paso la creación y configuración del bucket `comercial-nova-media-elroy-vargas`, utilizado como repositorio de archivos estáticos para el portal WordPress de Comercial Nova.

## Datos del bucket creado

| Propiedad | Valor |
|---|---|
| Nombre del bucket | `comercial-nova-media-elroy-vargas` |
| Región de AWS | `us-east-1` (EE.UU. Este - Norte de Virginia) |
| ARN | `arn:aws:s3:::comercial-nova-media-elroy-vargas` |
| Fecha de creación | 6 Jul 2026, 6:24:16 AM -05 |
| Propietario del objeto (Object Ownership) | Controlado por el bucket (ACLs deshabilitadas) |
| Prefijo de organización interna | `comercial_nova_s3_assets/` |

## Pasos de creación

1. Ingresar a la consola de **Amazon S3** desde la cuenta de AWS Academy (`voclabs/user5166588=elroyvargas@upeu.edu.pe`).
2. Seleccionar **Buckets de uso general → Crear bucket**.
3. Asignar el nombre `comercial-nova-media-elroy-vargas`, verificando su disponibilidad global (los nombres de bucket son únicos en todo S3, no solo en la cuenta).
4. Seleccionar la región **us-east-1**, consistente con la región del resto de los recursos de Comercial Nova (VPC, EC2, RDS), para minimizar la latencia y evitar cargos de transferencia entre regiones.
5. Mantener **ACLs deshabilitadas** (Object Ownership: *Bucket owner enforced*), la configuración recomendada por AWS para nuevos buckets, delegando el control de acceso exclusivamente a políticas de bucket e IAM.
6. Configurar el **Bloqueo de acceso público (Block Public Access)** según el análisis de la sección de políticas (ver [`05-politicas.md`](05-politicas.md)): se desactivó el bloqueo total para permitir la lectura pública controlada de los objetos estáticos mediante una bucket policy explícita, sin exponer la configuración administrativa del bucket.
7. Habilitar el **versionado de bucket** (ver [`03-versionado.md`](03-versionado.md)).
8. Mantener el **cifrado del lado del servidor (SSE-S3)** habilitado por defecto (ver [`04-cifrado.md`](04-cifrado.md)).
9. Crear el bucket y validar su existencia en el listado de **Buckets de uso general**.

## Organización interna de los objetos

Dentro del bucket se creó el prefijo `comercial_nova_s3_assets/`, donde se cargaron los cuatro archivos estáticos del proyecto:

| Archivo | Tipo | Tamaño | Última modificación |
|---|---|---|---|
| `logo-comercial-nova.png` | Imagen PNG | 5.8 KB | 6 Jul 2026, 7:33:23 AM -05 |
| `portada-comercial-nova.jpg` | Imagen JPG | 35.8 KB | 6 Jul 2026, 7:33:23 AM -05 |
| `catalogo-comercial-nova.pdf` | Documento PDF | 2.1 KB | 6 Jul 2026, 7:33:22 AM -05 |
| `estilos-demo-comercial-nova.css` | Hoja de estilos CSS | 276.0 B | 6 Jul 2026, 7:33:22 AM -05 |

Todos los objetos se cargaron con la clase de almacenamiento **Estándar (S3 Standard)**, adecuada para archivos de acceso frecuente como los medios de un sitio web activo.

## Validación de la configuración

Tras la creación, se verificó en la pestaña **Propiedades** del bucket:

- Control de versiones de bucket: **Habilitada**.
- Región de AWS: **EE.UU. Este (Norte de Virginia) us-east-1**.
- ARN: `arn:aws:s3:::comercial-nova-media-elroy-vargas`.

## Evidencia

![Bucket creado](../evidencias/s3/bucket-creado.jpg)

*Vista general del bucket `comercial-nova-media-elroy-vargas` en la consola de Amazon S3, mostrando el prefijo `comercial_nova_s3_assets/` con los objetos cargados.*

## Referencias relacionadas

- [`01-introduccion-s3.md`](01-introduccion-s3.md)
- [`03-versionado.md`](03-versionado.md)
- [`04-cifrado.md`](04-cifrado.md)
- [`05-politicas.md`](05-politicas.md)
- [`../aws/inventario_recursos_aws.md`](../aws/inventario_recursos_aws.md)
