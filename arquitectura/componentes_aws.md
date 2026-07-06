# Componentes de AWS Utilizados

## Objetivo

Detallar cada servicio de AWS empleado en la solución, su función dentro de la arquitectura, la configuración sugerida, la evidencia requerida para sustentar su implementación y la justificación técnica de su uso.

## Tabla de componentes

| Servicio | Función | Configuración sugerida | Evidencia requerida | Justificación |
|---|---|---|---|---|
| **Amazon VPC** | Aislar la red del proyecto | CIDR `10.0.0.0/16`, 2 subredes públicas y 2 privadas en distintas AZ | Captura del mapa de recursos de la VPC | Segmentación de red y control de tráfico entre capas |
| **Internet Gateway** | Permitir tráfico entrante/saliente a Internet | Adjunto a la VPC, asociado a tabla de rutas pública | Captura de la tabla de rutas con ruta `0.0.0.0/0` | Punto de entrada único y controlado hacia la VPC |
| **Route Tables** | Enrutar tráfico interno y externo | Tabla pública con ruta a IGW; tabla privada sin ruta directa a Internet | Captura de asociación de subredes a cada tabla | Aislamiento de las subredes privadas |
| **Security Groups** | Firewall a nivel de instancia | SG-ALB (80/443 desde Internet), SG-EC2 (80 desde SG-ALB, 22 desde IP del estudiante), SG-RDS (3306 desde SG-EC2) | Captura de reglas inbound/outbound de cada SG | Control de tráfico mínimo necesario entre capas |
| **Amazon EC2** | Alojar el stack de WordPress | 2 instancias `t3.micro`, Amazon Linux 2023, Apache/Nginx + PHP 8.x | Captura de instancias en estado *running* | Cómputo flexible y compatible con Auto Scaling |
| **Amazon RDS (MySQL/MariaDB)** | Base de datos de WordPress | Instancia `db.t3.micro`, subred privada, backup automático habilitado | Captura de la instancia en estado *available* y ventana de backup | Motor de base de datos gestionado, reduce carga operativa |
| **Amazon S3** | Medios, respaldos y logs | Bucket privado `[NOMBRE_BUCKET]`, versionado habilitado, política de ciclo de vida | Captura del bucket y su configuración de acceso | Almacenamiento duradero y económico fuera de la VPC |
| **Application Load Balancer** | Distribuir tráfico HTTP/HTTPS | Listener en puerto 80/443, Target Group con health check en `/` | Captura del Target Group con targets *healthy* | Alta disponibilidad y balanceo de carga entre EC2 |
| **Auto Scaling Group** | Escalar la capa de cómputo | Mínimo 2, deseado 2, máximo 4 instancias; política por CPU > 70% | Captura de la configuración del ASG y su política de escalado | Escalabilidad automática ante cambios de demanda |
| **IAM (roles y políticas)** | Control de acceso y permisos | Rol de instancia EC2 con acceso exclusivo al bucket S3 del proyecto | Captura de la política JSON adjunta al rol | Principio de mínimo privilegio |
| **Amazon CloudWatch** | Monitoreo y alertas | Dashboard con métricas de EC2, RDS y ALB; alarma de CPU alta | Captura del dashboard y de la alarma configurada | Observabilidad y respuesta operativa temprana |
| **AWS Cost Explorer / Pricing Calculator** | Análisis de costos | Estimación mensual por servicio | Captura o exportación de la estimación | Control y optimización de la inversión en la nube |

## Notas de uso en AWS Academy

Algunos de estos servicios pueden tener restricciones de permisos IAM dentro del laboratorio de AWS Academy (por ejemplo, creación de VPC personalizada o ciertas acciones de IAM). Cualquier limitación identificada debe documentarse en [`aws/limitaciones_aws_academy.md`](../aws/limitaciones_aws_academy.md), incluyendo la alternativa aplicada.
