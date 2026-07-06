# Métricas Recomendadas y su Importancia

## Objetivo

Explicar el significado y la relevancia de cada métrica monitoreada dentro de la arquitectura, de modo que el equipo comprenda por qué se seleccionaron y cómo interpretarlas.

## EC2

### CPUUtilization

Representa el porcentaje de uso del procesador de la instancia. Es la métrica principal para decisiones de escalado, ya que un uso sostenido y elevado indica que la instancia está cerca de su capacidad máxima de procesamiento.

### NetworkIn / NetworkOut

Miden el volumen de datos que entra y sale de la instancia. Permiten detectar patrones anómalos de tráfico, como picos repentinos que podrían indicar una campaña exitosa o, en el peor caso, un intento de ataque.

### StatusCheckFailed

Indica si la instancia falló en las verificaciones de estado del sistema o de la instancia (hardware/hipervisor). Un valor distinto de cero requiere atención inmediata, ya que la instancia podría no estar respondiendo.

## RDS

### CPUUtilization (RDS)

Similar a la métrica de EC2, pero aplicada al motor de base de datos. Un uso elevado y sostenido puede indicar consultas ineficientes o la necesidad de una instancia de mayor capacidad.

### FreeStorageSpace

Mide el espacio de almacenamiento disponible en la instancia de base de datos. Es crítica porque, si el almacenamiento se agota, la base de datos deja de aceptar escrituras, afectando directamente la disponibilidad del sitio.

### DatabaseConnections

Indica cuántas conexiones activas existen hacia la base de datos. Un crecimiento descontrolado puede señalar fugas de conexión en la aplicación o un aumento genuino de la demanda.

## Application Load Balancer

### RequestCount

Cuenta el número total de solicitudes recibidas por el balanceador. Es un indicador directo del volumen de tráfico del portal.

### TargetResponseTime

Mide el tiempo que tardan las instancias backend en responder al ALB. Un incremento sostenido puede anticipar problemas de rendimiento antes de que se conviertan en una caída del servicio.

### HTTPCode_Target_5XX_Count

Cuenta la cantidad de respuestas con error de servidor (5XX). Es la métrica más directa para detectar fallos de la aplicación WordPress o de su conexión con la base de datos.

## Amazon S3

### BucketSizeBytes

Mide el tamaño total en bytes de los objetos almacenados en el bucket `comercial-nova-media-elroy-vargas`. Es la métrica base para anticipar el crecimiento del costo de almacenamiento a medida que se cargan más medios desde WordPress.

### NumberOfObjects

Indica la cantidad total de objetos (incluyendo versiones, si el versionado está habilitado) presentes en el bucket. Un crecimiento inesperado puede señalar acumulación de versiones no vigentes sin una política de lifecycle, tal como se discute en [`../costos/optimizacion_costos.md`](../costos/optimizacion_costos.md).

### Métricas de solicitudes (Request metrics)

Al habilitarse, permiten observar el volumen de operaciones `GetObject`, `PutObject`, `4xxErrors` y `5xxErrors` sobre el bucket. Son especialmente relevantes para detectar intentos de acceso no autorizados (incremento de `4xxErrors`, por ejemplo `403 Forbidden` ante intentos de listar el bucket) o fallos en la entrega de contenido estático a los usuarios (`5xxErrors`).

> **Nota:** las métricas de solicitudes y las métricas a nivel de bucket con menor latencia de publicación (1 minuto) corresponden a la categoría de métricas adicionales de S3 y pueden generar un costo incremental menor; las métricas diarias básicas (`BucketSizeBytes`, `NumberOfObjects`) se incluyen sin costo adicional en CloudWatch.

## Relación entre métricas y decisiones operativas

| Métrica | Decisión que habilita |
|---|---|
| `CPUUtilization` (EC2) | Escalar horizontalmente mediante Auto Scaling |
| `FreeStorageSpace` (RDS) | Ampliar el almacenamiento de la base de datos o depurar datos |
| `HTTPCode_Target_5XX_Count` | Investigar errores de aplicación o de conexión a base de datos |
| `StatusCheckFailed` | Reemplazar instancia no saludable |
| `DatabaseConnections` | Revisar el pool de conexiones de la aplicación |
| `NumberOfObjects` (S3) | Evaluar la necesidad de una política de lifecycle sobre versiones antiguas |
| `4xxErrors` (S3) | Revisar la bucket policy ante accesos denegados inesperados |

## Referencias relacionadas

- [`dashboard_metricas.md`](dashboard_metricas.md)
- [`alertas_configuradas.md`](alertas_configuradas.md)
- [`../almacenamiento_estatico/README.md`](../almacenamiento_estatico/README.md)
