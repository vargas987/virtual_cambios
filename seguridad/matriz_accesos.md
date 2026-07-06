# Matriz de Accesos

## Objetivo

Documentar de forma clara qué actores tienen acceso a qué recursos dentro de la arquitectura, con qué permisos, y cuál es el riesgo asociado y el control mitigante aplicado.

## Matriz de accesos

| Actor | Recurso | Permiso | Justificación | Riesgo | Control |
|---|---|---|---|---|---|
| Administrador AWS (estudiante) | Consola AWS Academy | Acceso completo dentro del laboratorio | Necesario para aprovisionar y configurar todos los servicios del caso de estudio | Uso indebido o eliminación accidental de recursos | Uso exclusivo de la cuenta de laboratorio, sin compartir credenciales |
| Rol de instancia EC2 (`role-ec2-wordpress`) | Bucket S3 `[NOMBRE_BUCKET]` | Lectura y escritura limitada a la carpeta `backups/` y `media/` | WordPress necesita almacenar medios y respaldos en S3 | Acceso excesivo si la política es demasiado permisiva | Política IAM de mínimo privilegio (ver [`iam_minimo_privilegio.md`](iam_minimo_privilegio.md)) |
| Instancia EC2 (WordPress) | Amazon RDS | Conexión en puerto 3306 con usuario de aplicación | La aplicación WordPress requiere leer y escribir en la base de datos | Acceso no autorizado a la base de datos | Security Group `sg-rds` que solo permite tráfico desde `sg-ec2`; usuario de base de datos con privilegios limitados a la base `wordpress_db` |
| Amazon CloudWatch | Métricas de EC2, RDS y ALB | Lectura de métricas y creación de alarmas | Permite observabilidad centralizada sin acceso directo a los recursos | Exposición de información operativa sensible | Acceso restringido a usuarios con rol de monitoreo dentro del laboratorio |
| Usuario administrador de WordPress | Panel de administración (`wp-admin`) | Control total sobre el contenido del sitio | Gestión de contenido, plugins y configuración del portal | Comprometer la cuenta permite control total del sitio | Contraseña robusta, usuario no predecible, actualizaciones constantes |
| Estudiante (acceso SSH) | Instancia EC2 | Acceso SSH puerto 22 | Necesario para instalación y mantenimiento del servidor | Ataques de fuerza bruta o acceso no autorizado | Restricción por IP de origen específica o uso de AWS Systems Manager Session Manager |

## Principios aplicados

1. **Mínimo privilegio:** cada actor cuenta únicamente con los permisos estrictamente necesarios para cumplir su función.
2. **Separación de funciones:** el acceso administrativo de AWS es independiente del acceso administrativo de WordPress.
3. **Trazabilidad:** los accesos relevantes quedan registrados mediante CloudWatch Logs y el historial de acciones de AWS Academy.

## Evidencia requerida

- `[CAPTURA_AQUI]` Política IAM asociada al rol `role-ec2-wordpress`.
- `[CAPTURA_AQUI]` Reglas de Security Group de RDS mostrando el origen restringido.
