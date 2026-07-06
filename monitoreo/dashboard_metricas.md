# Dashboard de Métricas — CloudWatch

## Objetivo

Documentar la configuración del dashboard centralizado de CloudWatch que reúne las métricas clave de EC2, RDS y ALB para el monitoreo operativo de la solución WordPress.

## Métricas de Amazon EC2

| Métrica | Descripción | Utilidad |
|---|---|---|
| `CPUUtilization` | Porcentaje de uso de CPU de cada instancia | Detectar sobrecarga y disparar el Auto Scaling Group |
| `NetworkIn` | Tráfico de red entrante | Identificar picos de tráfico o posibles ataques |
| `NetworkOut` | Tráfico de red saliente | Monitorear el volumen de respuestas servidas |
| `StatusCheckFailed` | Fallos en las verificaciones de estado de la instancia | Detectar instancias no saludables que requieren reemplazo |

## Métricas de Amazon RDS

| Métrica | Descripción | Utilidad |
|---|---|---|
| `CPUUtilization` | Porcentaje de uso de CPU de la instancia de base de datos | Detectar cuellos de botella en el motor de base de datos |
| `FreeStorageSpace` | Espacio de almacenamiento libre | Prevenir quedarse sin espacio en disco |
| `DatabaseConnections` | Número de conexiones activas a la base de datos | Detectar saturación de conexiones o fugas de conexión en la aplicación |

## Métricas de Application Load Balancer (ALB)

| Métrica | Descripción | Utilidad |
|---|---|---|
| `RequestCount` | Número total de solicitudes procesadas | Medir el volumen de tráfico del portal |
| `TargetResponseTime` | Tiempo de respuesta de las instancias backend | Detectar degradación de rendimiento |
| `HTTPCode_Target_5XX_Count` | Cantidad de errores de servidor (5XX) devueltos por los targets | Detectar fallos en la aplicación WordPress |

## Métricas de Amazon S3

| Métrica | Descripción | Utilidad |
|---|---|---|
| `BucketSizeBytes` | Tamaño total del bucket `comercial-nova-media-elroy-vargas` | Anticipar el crecimiento del costo de almacenamiento |
| `NumberOfObjects` | Cantidad total de objetos (incluyendo versiones) | Detectar acumulación de versiones no vigentes sin lifecycle |

## Estructura sugerida del dashboard

1. **Fila superior:** widgets de `CPUUtilization` de EC2 (ambas instancias) y `CPUUtilization` de RDS.
2. **Fila intermedia:** `RequestCount` y `TargetResponseTime` del ALB.
3. **Fila inferior:** `FreeStorageSpace` y `DatabaseConnections` de RDS, junto con `HTTPCode_Target_5XX_Count`.
4. **Fila adicional:** `BucketSizeBytes` y `NumberOfObjects` del bucket S3 `comercial-nova-media-elroy-vargas`.

## Pasos para crear el dashboard

1. Ir a **CloudWatch > Dashboards > Create dashboard**.
2. Nombre: `dashboard-comercial-nova`.
3. Agregar widgets tipo "Line" o "Number" para cada métrica indicada.
4. Seleccionar el namespace correspondiente (`AWS/EC2`, `AWS/RDS`, `AWS/ApplicationELB`).
5. Guardar el dashboard.

## Evidencia requerida

- `[CAPTURA_AQUI]` Vista general del dashboard `dashboard-comercial-nova`.
- `[CAPTURA_AQUI]` Detalle de la métrica `CPUUtilization` de EC2 en un rango de tiempo con carga simulada.

## Referencias relacionadas

- [`alertas_configuradas.md`](alertas_configuradas.md)
- [`metricas_recomendadas.md`](metricas_recomendadas.md)
- [`evidencias_cloudwatch.md`](evidencias_cloudwatch.md)
