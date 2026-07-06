# Guía de Aprovisionamiento Manual en AWS

## Objetivo

Proveer una guía clara y secuencial, orientada a un estudiante que utiliza **AWS Academy**, para aprovisionar manualmente todos los recursos necesarios de la arquitectura de WordPress: VPC, subredes, Internet Gateway, tablas de rutas, Security Groups, RDS, S3, EC2, ALB, Target Group y Auto Scaling.

## Orden recomendado de creación

1. VPC y subredes
2. Internet Gateway y tablas de rutas
3. Security Groups
4. Amazon S3
5. Amazon RDS
6. Amazon EC2 (instancia base / AMI)
7. Application Load Balancer y Target Group
8. Auto Scaling Group
9. CloudWatch (dashboard y alarmas)

---

## 1. Crear la VPC

1. Ir a **VPC > Your VPCs > Create VPC**.
2. Seleccionar "VPC only".
3. Nombre: `vpc-comercial-nova`.
4. CIDR IPv4: `10.0.0.0/16`.
5. Crear.

> Si AWS Academy restringe la creación de VPC personalizadas, usar la VPC por defecto y documentarlo en [`../aws/limitaciones_aws_academy.md`](../aws/limitaciones_aws_academy.md).

## 2. Crear subredes

Crear 4 subredes dentro de `vpc-comercial-nova`:

| Nombre | CIDR | Zona de disponibilidad | Tipo |
|---|---|---|---|
| `subnet-publica-a` | `10.0.1.0/24` | AZ-A | Pública |
| `subnet-publica-b` | `10.0.2.0/24` | AZ-B | Pública |
| `subnet-privada-a` | `10.0.11.0/24` | AZ-A | Privada |
| `subnet-privada-b` | `10.0.12.0/24` | AZ-B | Privada |

## 3. Crear el Internet Gateway

1. Ir a **VPC > Internet Gateways > Create internet gateway**.
2. Nombre: `igw-comercial-nova`.
3. Crear y luego **Attach to VPC**, seleccionando `vpc-comercial-nova`.

## 4. Configurar tablas de rutas

1. Crear tabla de rutas `rt-publica`, asociarla a `subnet-publica-a` y `subnet-publica-b`.
2. Agregar ruta `0.0.0.0/0` → `igw-comercial-nova`.
3. Crear tabla de rutas `rt-privada`, asociarla a `subnet-privada-a` y `subnet-privada-b`.
4. No agregar ruta a Internet (o usar NAT Gateway si se requiere salida saliente, documentando el costo adicional).

## 5. Crear Security Groups

Ver el detalle completo de reglas en [`../seguridad/security_groups.md`](../seguridad/security_groups.md). Resumen:

| Security Group | Puerto | Origen |
|---|---|---|
| `sg-alb` | 80, 443 | `0.0.0.0/0` |
| `sg-ec2` | 80 | `sg-alb` |
| `sg-ec2` | 22 | IP del estudiante `[IP_PUBLICA_EC2]/32` |
| `sg-rds` | 3306 | `sg-ec2` |

## 6. Crear el bucket S3

1. Ir a **S3 > Create bucket**.
2. Nombre único: `[NOMBRE_BUCKET]`.
3. Bloquear todo acceso público (dejar las 4 opciones de "Block Public Access" activadas).
4. Habilitar versionado en la pestaña **Properties**.
5. Configurar regla de ciclo de vida (Lifecycle) según [`../costos/optimizacion_costos.md`](../costos/optimizacion_costos.md).

## 7. Crear la instancia RDS

1. Ir a **RDS > Create database**.
2. Método: "Standard create".
3. Motor: MySQL o MariaDB.
4. Plantilla: "Free tier" (si aplica en AWS Academy) o "Dev/Test".
5. Identificador: `db-comercial-nova`.
6. Usuario maestro: `[USUARIO_DB]`, contraseña gestionada de forma segura (no almacenar en el repositorio).
7. Clase de instancia: `db.t3.micro`.
8. En "Connectivity": seleccionar `vpc-comercial-nova`, subredes privadas, y **no** acceso público.
9. Security Group: `sg-rds`.
10. Habilitar "Enable automated backups" con la ventana de respaldo deseada.
11. Crear base de datos.

## 8. Crear las instancias EC2

1. Ir a **EC2 > Launch Instance**.
2. AMI: Amazon Linux 2023.
3. Tipo de instancia: `t3.micro`.
4. Subred: `subnet-privada-a` (instancia 1) y `subnet-privada-b` (instancia 2), o pública si se realizan pruebas iniciales directas.
5. Security Group: `sg-ec2`.
6. Par de llaves: crear o usar uno existente (no compartir el `.pem`).
7. En "User data" (opcional), pegar el contenido de [`scripts/install-wordpress-amazon-linux.sh`](scripts/install-wordpress-amazon-linux.sh) para automatizar la instalación.
8. Lanzar ambas instancias.

## 9. Crear el Application Load Balancer

1. Ir a **EC2 > Load Balancers > Create Load Balancer > Application Load Balancer**.
2. Nombre: `alb-comercial-nova`.
3. Esquema: "Internet-facing".
4. Subredes: `subnet-publica-a` y `subnet-publica-b`.
5. Security Group: `sg-alb`.
6. Crear un **Target Group** tipo "Instances", protocolo HTTP puerto 80, health check en `/`.
7. Registrar las dos instancias EC2 en el Target Group.
8. Finalizar la creación del ALB, asociando el listener al Target Group.

## 10. Configurar Auto Scaling Group

1. Crear una **Launch Template** basada en la configuración de la instancia EC2 (AMI, tipo, Security Group, user data del script de instalación).
2. Ir a **Auto Scaling Groups > Create Auto Scaling group**.
3. Nombre: `asg-comercial-nova`.
4. Seleccionar la Launch Template creada.
5. Subredes: `subnet-privada-a` y `subnet-privada-b`.
6. Asociar al Target Group del ALB.
7. Configurar capacidad: mínimo 2, deseado 2, máximo 4.
8. Crear política de escalado por CPU (objetivo 70%, ver [`../monitoreo/alertas_configuradas.md`](../monitoreo/alertas_configuradas.md)).

## 11. Configurar CloudWatch

Ver el detalle en [`../monitoreo/dashboard_metricas.md`](../monitoreo/dashboard_metricas.md) y [`../monitoreo/alertas_configuradas.md`](../monitoreo/alertas_configuradas.md).

## Evidencia requerida por paso

Cada paso de esta guía debe respaldarse con una captura de pantalla, nombrada según la convención definida en [`../evidencias/capturas_servicios/README.md`](../evidencias/capturas_servicios/README.md).
