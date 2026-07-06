# Evidencias por Servicio — EC2, S3, RDS, CloudWatch, ALB, Auto Scaling, IAM

## Objetivo

Proveer una plantilla organizada para documentar la evidencia de configuración y funcionamiento de cada servicio de AWS utilizado en el proyecto.

## Amazon EC2

- **Evidencia de instancias en ejecución:** `[CAPTURA_AQUI]`
- **Evidencia de Security Group asociado:** `[CAPTURA_AQUI]`
- **Evidencia de acceso SSH exitoso (terminal):** `[CAPTURA_AQUI]`

## Amazon S3

- **Evidencia del bucket creado (`comercial-nova-media-elroy-vargas`, `us-east-1`):** [`../evidencias/s3/bucket-creado.jpg`](../evidencias/s3/bucket-creado.jpg)
- **Evidencia de versionado habilitado:** [`../evidencias/s3/versionado.jpg`](../evidencias/s3/versionado.jpg)
- **Evidencia de la bucket policy de acceso controlado (Block Public Access ajustado + política de mínimo privilegio):** [`../evidencias/s3/politica-bucket.jpg`](../evidencias/s3/politica-bucket.jpg)
- **Evidencia de carga y recuperación de archivos de prueba (imagen y PDF servidos vía URL de S3):** [`../evidencias/s3/url-imagen-s3.jpg`](../evidencias/s3/url-imagen-s3.jpg), [`../evidencias/s3/url-pdf-s3.jpg`](../evidencias/s3/url-pdf-s3.jpg)
- **Evidencia de cifrado del bucket (SSE-S3):** `[CAPTURA_AQUI]` — pendiente, ver [`../almacenamiento_estatico/04-cifrado.md`](../almacenamiento_estatico/04-cifrado.md)
- **Documentación ampliada:** ver [`../almacenamiento_estatico/`](../almacenamiento_estatico/) y [`../evidencias/s3/README.md`](../evidencias/s3/README.md)

## Amazon RDS

- **Evidencia de la instancia en estado "available":** `[CAPTURA_AQUI]`
- **Evidencia de la configuración de red privada (sin acceso público):** `[CAPTURA_AQUI]`
- **Evidencia de la ventana de backup automático:** `[CAPTURA_AQUI]`
- **Evidencia de conexión exitosa desde EC2:** `[CAPTURA_AQUI]`

## Amazon CloudWatch

- **Evidencia del dashboard completo:** `[CAPTURA_AQUI]`
- **Evidencia de la alarma configurada y su umbral:** `[CAPTURA_AQUI]`
- **Evidencia del historial de estados de la alarma:** `[CAPTURA_AQUI]`

## Application Load Balancer

- **Evidencia del Target Group con instancias saludables:** `[CAPTURA_AQUI]`
- **Evidencia del listener configurado (puerto 80/443):** `[CAPTURA_AQUI]`

## Auto Scaling Group

- **Evidencia de la configuración de capacidad (mínimo, deseado, máximo):** `[CAPTURA_AQUI]`
- **Evidencia de la política de escalado por CPU:** `[CAPTURA_AQUI]`
- **Evidencia de un evento de escalado (si se generó carga de prueba):** `[CAPTURA_AQUI]`

## IAM

- **Evidencia del rol `role-ec2-wordpress` asignado a las instancias EC2:** `[CAPTURA_AQUI]`
- **Evidencia de la política JSON de mínimo privilegio:** `[CAPTURA_AQUI]`

## Registro consolidado de evidencias

| Servicio | Evidencia | Estudiante | Fecha y hora |
|---|---|---|---|
| EC2 | Instancias en ejecución | `[NOMBRE_ESTUDIANTE]` | `[FECHA]` |
| S3 | Bucket y versionado | `[NOMBRE_ESTUDIANTE]` | `[FECHA]` |
| RDS | Instancia disponible | `[NOMBRE_ESTUDIANTE]` | `[FECHA]` |
| CloudWatch | Dashboard y alarma | `[NOMBRE_ESTUDIANTE]` | `[FECHA]` |
| ALB | Target Group saludable | `[NOMBRE_ESTUDIANTE]` | `[FECHA]` |
| Auto Scaling | Configuración de capacidad | `[NOMBRE_ESTUDIANTE]` | `[FECHA]` |
| IAM | Rol y política | `[NOMBRE_ESTUDIANTE]` | `[FECHA]` |

## Referencias relacionadas

- [`inventario_recursos_aws.md`](inventario_recursos_aws.md)
- [`../evidencias/capturas_servicios/README.md`](../evidencias/capturas_servicios/README.md)
