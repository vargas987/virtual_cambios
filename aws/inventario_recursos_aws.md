# Inventario de Recursos AWS

## Objetivo

Registrar de forma centralizada todos los recursos de AWS desplegados para el proyecto Comercial Nova, facilitando su trazabilidad, auditoría y eventual limpieza al finalizar el laboratorio.

## Plantilla de inventario

| Nombre del recurso | ID | Región | Zona de disponibilidad | Tipo | Estado | Propósito | Evidencia |
|---|---|---|---|---|---|---|---|
| `vpc-comercial-nova` | `[ID_VPC]` | `[REGION_AWS]` | N/A | VPC | `[COMPLETAR]` | Aislamiento de red del proyecto | `[CAPTURA_AQUI]` |
| `subnet-publica-a` | `[ID_SUBNET]` | `[REGION_AWS]` | AZ-A | Subred pública | `[COMPLETAR]` | Alojar el ALB | `[CAPTURA_AQUI]` |
| `subnet-publica-b` | `[ID_SUBNET]` | `[REGION_AWS]` | AZ-B | Subred pública | `[COMPLETAR]` | Alojar el ALB | `[CAPTURA_AQUI]` |
| `subnet-privada-a` | `[ID_SUBNET]` | `[REGION_AWS]` | AZ-A | Subred privada | `[COMPLETAR]` | Alojar EC2 y RDS | `[CAPTURA_AQUI]` |
| `subnet-privada-b` | `[ID_SUBNET]` | `[REGION_AWS]` | AZ-B | Subred privada | `[COMPLETAR]` | Alojar EC2 y RDS | `[CAPTURA_AQUI]` |
| `igw-comercial-nova` | `[ID_IGW]` | `[REGION_AWS]` | N/A | Internet Gateway | `[COMPLETAR]` | Salida/entrada a Internet | `[CAPTURA_AQUI]` |
| EC2 WordPress #1 | `[ID_INSTANCIA_EC2]` | `[REGION_AWS]` | AZ-A | `t3.micro` | `[COMPLETAR]` | Servidor WordPress | `[CAPTURA_AQUI]` |
| EC2 WordPress #2 | `[ID_INSTANCIA_EC2]` | `[REGION_AWS]` | AZ-B | `t3.micro` | `[COMPLETAR]` | Servidor WordPress | `[CAPTURA_AQUI]` |
| `db-comercial-nova` | `[ID_INSTANCIA_RDS]` | `[REGION_AWS]` | AZ-A | `db.t3.micro` | `[COMPLETAR]` | Base de datos MySQL/MariaDB | `[CAPTURA_AQUI]` |
| `comercial-nova-media-elroy-vargas` | N/A (nombre único global) | `us-east-1` | N/A | Bucket S3 | Activo | Almacenamiento estático de medios (imágenes, PDF, CSS) para WordPress | [`../evidencias/s3/bucket-creado.jpg`](../evidencias/s3/bucket-creado.jpg) |
| `alb-comercial-nova` | `[ARN_ALB]` | `[REGION_AWS]` | AZ-A / AZ-B | Application Load Balancer | `[COMPLETAR]` | Distribución de tráfico | `[CAPTURA_AQUI]` |
| `asg-comercial-nova` | N/A | `[REGION_AWS]` | AZ-A / AZ-B | Auto Scaling Group | `[COMPLETAR]` | Escalabilidad automática | `[CAPTURA_AQUI]` |
| `dashboard-comercial-nova` | N/A | `[REGION_AWS]` | N/A | CloudWatch Dashboard | `[COMPLETAR]` | Monitoreo centralizado | `[CAPTURA_AQUI]` |
| `role-ec2-wordpress` | `[ARN_ROL]` | Global (IAM) | N/A | Rol IAM | `[COMPLETAR]` | Acceso EC2 a S3 con mínimo privilegio | `[CAPTURA_AQUI]` |

## Uso de este inventario

- Debe actualizarse cada vez que se cree, modifique o elimine un recurso.
- Sirve como base para el checklist de limpieza al finalizar el laboratorio de AWS Academy, evitando cargos por recursos huérfanos.

## Referencias relacionadas

- [`evidencias_ec2_s3_rds_cloudwatch.md`](evidencias_ec2_s3_rds_cloudwatch.md)
- [`checklist_aws_academy.md`](checklist_aws_academy.md)
