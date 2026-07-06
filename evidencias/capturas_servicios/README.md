# Capturas de Servicios — Convención de Nombres

## Objetivo

Establecer la convención de nombres para organizar las capturas de pantalla que evidencian el despliegue y funcionamiento de la solución, facilitando su revisión y trazabilidad.

## Convención de nombres de archivo

Todas las capturas deben guardarse en esta carpeta (`evidencias/capturas_servicios/`) siguiendo el siguiente formato numerado:

```
01-vpc-subredes.png
02-security-groups.png
03-ec2-running.png
04-rds-disponible.png
05-s3-bucket.png
06-wordpress-instalacion.png
07-wordpress-admin.png
08-entrada-publicada.png
09-cloudwatch-dashboard.png
10-cloudwatch-alarma.png
11-costos.png
```

## Detalle de cada captura

| Archivo | Contenido esperado |
|---|---|
| `01-vpc-subredes.png` | Mapa de recursos de la VPC con subredes públicas y privadas |
| `02-security-groups.png` | Reglas inbound/outbound de los Security Groups (ALB, EC2, RDS) |
| `03-ec2-running.png` | Instancias EC2 en estado *running* |
| `04-rds-disponible.png` | Instancia RDS en estado *available* |
| `05-s3-bucket.png` | Bucket S3 con configuración de acceso y versionado |
| `06-wordpress-instalacion.png` | Pantalla final del asistente de instalación de WordPress |
| `07-wordpress-admin.png` | Panel de administración de WordPress |
| `08-entrada-publicada.png` | Entrada de contenido publicada en el sitio |
| `09-cloudwatch-dashboard.png` | Dashboard de CloudWatch con métricas de EC2, RDS y ALB |
| `10-cloudwatch-alarma.png` | Configuración de la alarma operacional |
| `11-costos.png` | Estimación de costos (Pricing Calculator o Cost Explorer) |

## Requisitos de cada captura

- Debe mostrar de forma clara el **nombre del estudiante** y la **hora del sistema**.
- Debe evitar exponer información sensible (Access Keys, contraseñas, tokens de sesión).
- Formato recomendado: `.png` o `.jpg`, con resolución legible.

## Referencias relacionadas

- [`../checklist_capturas.md`](../checklist_capturas.md)
- [`../../aws/checklist_aws_academy.md`](../../aws/checklist_aws_academy.md)
