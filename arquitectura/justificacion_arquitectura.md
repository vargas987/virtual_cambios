# Justificación de la Arquitectura

## Objetivo

Explicar las decisiones técnicas detrás de la selección de cada servicio de AWS utilizado en la solución de WordPress para Comercial Nova, así como el razonamiento en torno a disponibilidad, escalabilidad, seguridad y costos.

## 1. Amazon EC2 para la capa de WordPress

Se seleccionó EC2 en lugar de un servicio totalmente gestionado (como Lightsail o Elastic Beanstalk) porque:

- Permite control total sobre el sistema operativo, el stack Apache/Nginx + PHP y la configuración de WordPress.
- Es compatible con AWS Academy, donde los servicios más abstractos (Elastic Beanstalk, Fargate) pueden tener restricciones de permisos IAM.
- Facilita la integración directa con Auto Scaling Group y Application Load Balancer.
- Permite aplicar endurecimiento (hardening) a nivel de sistema operativo.

## 2. Amazon RDS (MySQL/MariaDB) para la base de datos

Se optó por RDS en lugar de instalar MySQL directamente en una instancia EC2 porque:

- RDS gestiona automáticamente parches de seguridad, backups y mantenimiento del motor de base de datos.
- Permite habilitar respaldo automático (*automated backups*) con una ventana configurable, reduciendo el riesgo de pérdida de datos.
- Al ubicarse en una subred privada, elimina la exposición directa a Internet, disminuyendo la superficie de ataque.
- Es compatible con arquitecturas Multi-AZ para alta disponibilidad, mejorando la resiliencia frente a fallos de zona.

## 3. Amazon S3 para medios y respaldos

S3 se utiliza como repositorio de:

- Archivos multimedia subidos por los usuarios de WordPress (imágenes, documentos).
- Respaldos periódicos del sitio (código y base de datos exportada).
- Logs de aplicación o del servidor web.

Se eligió S3 por su durabilidad (11 nueves), su integración nativa con políticas IAM de mínimo privilegio, y la posibilidad de aplicar reglas de ciclo de vida (lifecycle) para mover objetos antiguos a clases de almacenamiento más económicas (S3 Standard-IA o Glacier).

## 4. Application Load Balancer (ALB) para distribución de tráfico

El ALB se seleccionó frente a un Network Load Balancer porque:

- Opera en la capa 7 (HTTP/HTTPS), lo cual es ideal para aplicaciones web como WordPress.
- Permite realizar *health checks* HTTP sobre una ruta específica (por ejemplo `/wp-login.php` o `/`).
- Distribuye el tráfico entre instancias EC2 ubicadas en distintas zonas de disponibilidad, eliminando el punto único de fallo.

## 5. Auto Scaling Group para escalabilidad

Se configura un Auto Scaling Group con una política simple basada en el uso de CPU porque:

- Permite que la infraestructura reaccione automáticamente ante incrementos de tráfico (por ejemplo, campañas de marketing o picos estacionales).
- Reduce el costo operativo en horarios de baja demanda, al disminuir el número de instancias activas.
- Se integra directamente con el ALB, registrando y retirando instancias del Target Group de forma automática.

## 6. Amazon CloudWatch para monitoreo

CloudWatch se utiliza porque:

- Ofrece métricas nativas de EC2, RDS y ALB sin necesidad de agentes adicionales complejos.
- Permite crear dashboards centralizados para visualizar el estado de toda la arquitectura.
- Permite configurar alarmas operacionales (por ejemplo, CPU alta) que disparan notificaciones o acciones automáticas.

## 7. IAM y Security Groups para seguridad

- **IAM:** se definen roles y políticas de mínimo privilegio para que las instancias EC2 solo puedan acceder al bucket S3 específico del proyecto, sin permisos administrativos amplios.
- **Security Groups:** actúan como firewalls a nivel de instancia, permitiendo únicamente el tráfico estrictamente necesario entre capas (Internet → ALB → EC2 → RDS).

## Justificación general por criterio

### Disponibilidad

La distribución de instancias EC2 en dos zonas de disponibilidad distintas, combinada con el ALB y (cuando el laboratorio lo permite) RDS Multi-AZ, elimina puntos únicos de fallo. Si una zona de disponibilidad presenta una interrupción, el tráfico continúa siendo atendido por la zona restante.

### Escalabilidad

El Auto Scaling Group permite que la capa de cómputo crezca o se reduzca de forma automática según la demanda real, medida a través de la métrica de utilización de CPU. Esto evita tanto el sobre-aprovisionamiento (costos innecesarios) como el sub-aprovisionamiento (degradación del servicio).

### Seguridad

La arquitectura aplica defensa en profundidad: segmentación de red (subredes públicas y privadas), control de tráfico por Security Groups, principio de mínimo privilegio en IAM, y ausencia de acceso público directo a S3 y RDS.

### Costos

El uso de instancias de tipo `t3.micro`, el almacenamiento S3 con políticas de ciclo de vida, y el Auto Scaling Group ajustado a la demanda real, permiten mantener un costo mensual controlado y predecible, evitando el gasto de recursos ociosos.

## Evidencia requerida

- `[CAPTURA_AQUI]` Configuración del Auto Scaling Group con la política de escalado por CPU.
- `[CAPTURA_AQUI]` Configuración del Target Group del ALB.
- `[CAPTURA_AQUI]` Panel de IAM mostrando el rol asignado a las instancias EC2.
