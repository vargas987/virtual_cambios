# Buenas Prácticas y Alineación con AWS Well-Architected Framework

## Objetivo

Documentar las buenas prácticas de seguridad, costo, operación y arquitectura aplicadas (y recomendadas como mejora futura) al bucket S3 de Comercial Nova, alineadas con los pilares del **AWS Well-Architected Framework**.

## Buenas prácticas aplicadas en este proyecto

| Práctica | Estado | Detalle |
|---|---|---|
| Nombre de bucket único y descriptivo | ✅ Aplicada | `comercial-nova-media-elroy-vargas` identifica claramente el proyecto y evita colisiones globales |
| Object Ownership *Bucket owner enforced* (ACLs deshabilitadas) | ✅ Aplicada | Simplifica el control de acceso, delegándolo completamente a políticas IAM y de bucket |
| Cifrado en reposo por defecto (SSE-S3) | ✅ Aplicada | Ver [`04-cifrado.md`](04-cifrado.md) |
| Versionado de objetos | ✅ Aplicada | Ver [`03-versionado.md`](03-versionado.md) |
| Política de mínimo privilegio en el acceso público | ✅ Aplicada | Solo `s3:GetObject`, sin `ListBucket` ni acciones de escritura para el público (ver [`05-politicas.md`](05-politicas.md)) |
| Rol IAM dedicado para EC2 con permisos acotados al bucket | ✅ Aplicada | Ver [`../seguridad/iam_minimo_privilegio.md`](../seguridad/iam_minimo_privilegio.md) |
| Región alineada con el resto de la arquitectura | ✅ Aplicada | `us-east-1`, evitando latencia y costos de transferencia entre regiones |
| Nomenclatura consistente de objetos | ✅ Aplicada | Prefijo `comercial_nova_s3_assets/` y nombres descriptivos por archivo |

## Buenas prácticas recomendadas como mejora futura

| Práctica | Justificación |
|---|---|
| Política de ciclo de vida (Lifecycle) hacia S3 Standard-IA / Glacier | Reduce el costo de objetos históricos o poco accedidos (ver [`../costos/optimizacion_costos.md`](../costos/optimizacion_costos.md)) |
| MFA Delete | Añade una capa adicional de protección contra eliminación accidental o maliciosa de versiones |
| Amazon CloudFront + Origin Access Control (OAC) | Permite cerrar el acceso público directo al bucket, sirviendo contenido únicamente a través de una CDN cacheada globalmente |
| AWS CloudTrail data events para S3 | Habilita auditoría detallada de cada operación `GetObject`/`PutObject` sobre el bucket |
| Etiquetado (tagging) de recursos | Facilita la atribución de costos y la gestión del ciclo de vida del proyecto |
| Replicación entre regiones (Cross-Region Replication) | Mejora la resiliencia ante un evento que afecte a una región completa |

## Alineación con los pilares de AWS Well-Architected Framework

### Excelencia operacional

La configuración del bucket se documentó exhaustivamente (nombre, región, políticas, versionado) en este repositorio, permitiendo reproducir o auditar el despliegue sin depender del conocimiento tácito de quien lo configuró.

### Seguridad

- Cifrado en reposo (SSE-S3) y en tránsito (HTTPS/TLS) habilitados.
- Acceso público restringido al mínimo necesario (`GetObject` únicamente) mediante bucket policy explícita, no por deshabilitación total del Block Public Access.
- Separación de responsabilidades entre el rol IAM de administración (EC2) y el acceso público de solo lectura.

### Fiabilidad

- Versionado habilitado como mecanismo de recuperación ante sobrescrituras o eliminaciones accidentales.
- Durabilidad de 11 nueves inherente al servicio, sin necesidad de configuración adicional de redundancia.
- Desacople de los archivos estáticos respecto al ciclo de vida de las instancias EC2 gestionadas por el Auto Scaling Group.

### Eficiencia de rendimiento

- Entrega de archivos estáticos directamente desde S3, sin intermediar las instancias EC2 que ejecutan PHP, reduciendo la carga de cómputo destinada a servir contenido estático.
- Preparado para incorporar CloudFront como capa de caché de baja latencia sin cambios estructurales.

### Optimización de costos

- Modelo de pago por uso real (almacenamiento + solicitudes + transferencia), sin sobre-aprovisionamiento de capacidad.
- Clase de almacenamiento Estándar adecuada al patrón de acceso actual, con ruta clara de migración a clases de menor costo mediante lifecycle (ver [`../costos/estimacion_costos.md`](../costos/estimacion_costos.md)).

### Sostenibilidad

Al no requerir instancias de cómputo ni discos dedicados para el almacenamiento de medios, S3 permite maximizar la utilización de la infraestructura compartida de AWS, reduciendo el sobreaprovisionamiento de recursos físicos frente a una alternativa basada en volúmenes EBS dimensionados para el peor caso.

## Referencias relacionadas

- [`04-cifrado.md`](04-cifrado.md)
- [`05-politicas.md`](05-politicas.md)
- [`08-beneficios.md`](08-beneficios.md)
- [`10-conclusiones.md`](10-conclusiones.md)
- [`../seguridad/iam_minimo_privilegio.md`](../seguridad/iam_minimo_privilegio.md)
