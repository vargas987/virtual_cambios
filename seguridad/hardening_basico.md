# Endurecimiento Básico (Hardening)

## Objetivo

Documentar las medidas básicas de endurecimiento aplicadas a la infraestructura de Comercial Nova para reducir la superficie de ataque y mejorar la postura de seguridad general del proyecto.

## Recomendaciones aplicadas

### 1. Actualización de paquetes del sistema operativo

Mantener actualizado el sistema operativo de las instancias EC2 reduce el riesgo de explotación de vulnerabilidades conocidas.

```bash
sudo dnf update -y   # Amazon Linux
sudo apt-get update && sudo apt-get upgrade -y   # Ubuntu
```

### 2. Restricción de acceso SSH

- El puerto 22 solo se habilita desde la IP pública específica del estudiante (`[IP_PUBLICA_EC2]/32`), nunca desde `0.0.0.0/0`.
- Cuando esté disponible en el laboratorio, se recomienda usar **AWS Systems Manager Session Manager** en lugar de SSH tradicional, eliminando la necesidad de exponer el puerto 22.

### 3. Uso de claves seguras

- Utilizar pares de llaves (`.pem`) generados por AWS, nunca contraseñas simples para acceso SSH.
- No compartir el archivo `.pem` por canales inseguros ni subirlo al repositorio (ver [`.gitignore`](../.gitignore)).

### 4. Desactivar el acceso público innecesario

- El bucket S3 permanece con "Block Public Access" habilitado en su totalidad.
- La instancia RDS se configura sin acceso público (`Publicly accessible: No`).
- Las instancias EC2 no exponen puertos adicionales a los estrictamente necesarios (80 y 22 controlado).

### 5. Mantener WordPress actualizado

- Actualizar el núcleo de WordPress, temas y plugins de forma periódica desde el panel de administración.
- Eliminar plugins y temas no utilizados para reducir la superficie de ataque.

### 6. Respaldos periódicos

- Ejecutar el script [`../infraestructura/scripts/backup-wordpress-s3.sh`](../infraestructura/scripts/backup-wordpress-s3.sh) de forma periódica para respaldar los archivos del sitio.
- Mantener habilitados los backups automáticos de RDS con una ventana de mantenimiento definida.

### 7. No exponer RDS directamente

- RDS se ubica en subred privada, sin ruta directa a Internet.
- El Security Group `sg-rds` solo permite conexiones desde `sg-ec2` (ver [`security_groups.md`](security_groups.md)).

### 8. Cifrado

- Habilitar cifrado en reposo en el volumen de almacenamiento de RDS cuando el laboratorio lo permita.
- Habilitar HTTPS en el ALB mediante un certificado de AWS Certificate Manager (ACM) cuando se disponga de un dominio propio.

## Resumen de controles

| Control | Aplicado | Evidencia |
|---|---|---|
| Actualización de SO | Sí | `[CAPTURA_AQUI]` |
| SSH restringido por IP | Sí | `[CAPTURA_AQUI]` |
| Bloqueo de acceso público en S3 | Sí | `[CAPTURA_AQUI]` |
| RDS sin acceso público | Sí | `[CAPTURA_AQUI]` |
| Backups automáticos de RDS | Sí | `[CAPTURA_AQUI]` |
| WordPress actualizado | Sí | `[CAPTURA_AQUI]` |
| Cifrado en reposo/tránsito | Según disponibilidad del laboratorio | `[CAPTURA_AQUI]` |

## Referencias relacionadas

- [`matriz_accesos.md`](matriz_accesos.md)
- [`iam_minimo_privilegio.md`](iam_minimo_privilegio.md)
- [`../aws/limitaciones_aws_academy.md`](../aws/limitaciones_aws_academy.md)
