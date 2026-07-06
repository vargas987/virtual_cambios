# Evidencias de CloudWatch

## Objetivo

Plantilla para insertar y organizar las capturas de pantalla del dashboard de métricas y de las alarmas configuradas en CloudWatch.

## 1. Dashboard general

- **Descripción:** vista completa del dashboard `dashboard-comercial-nova` mostrando todos los widgets configurados.
- **Captura de evidencia:** `[CAPTURA_AQUI]`
- **Fecha y hora de la captura:** `[FECHA]`
- **Estudiante responsable:** `[NOMBRE_ESTUDIANTE]`

## 2. Métrica de CPU de EC2

- **Descripción:** gráfico de `CPUUtilization` mostrando un periodo de carga normal y, de ser posible, un periodo de carga elevada (prueba de estrés).
- **Captura de evidencia:** `[CAPTURA_AQUI]`

## 3. Métrica de RDS

- **Descripción:** gráfico de `FreeStorageSpace` y `DatabaseConnections` de la instancia RDS.
- **Captura de evidencia:** `[CAPTURA_AQUI]`

## 4. Métrica del ALB

- **Descripción:** gráfico de `RequestCount` y `TargetResponseTime` del Application Load Balancer.
- **Captura de evidencia:** `[CAPTURA_AQUI]`

## 5. Alarma configurada

- **Descripción:** configuración de `alarma-cpu-alta-ec2`, mostrando el umbral, periodo y acción asociada.
- **Captura de evidencia:** `[CAPTURA_AQUI]`

## 6. Historial de estados de la alarma

- **Descripción:** historial mostrando los cambios de estado de la alarma (`OK`, `ALARM`, `INSUFFICIENT_DATA`).
- **Captura de evidencia:** `[CAPTURA_AQUI]`

## 7. Métrica del bucket S3

- **Descripción:** gráfico de `BucketSizeBytes` y `NumberOfObjects` del bucket `comercial-nova-media-elroy-vargas`.
- **Captura de evidencia:** `[CAPTURA_AQUI]`

## Registro consolidado

| N.º | Evidencia | Estudiante | Fecha y hora |
|---|---|---|---|
| 1 | Dashboard general | `[NOMBRE_ESTUDIANTE]` | `[FECHA]` |
| 2 | Métrica CPU EC2 | `[NOMBRE_ESTUDIANTE]` | `[FECHA]` |
| 3 | Métricas RDS | `[NOMBRE_ESTUDIANTE]` | `[FECHA]` |
| 4 | Métricas ALB | `[NOMBRE_ESTUDIANTE]` | `[FECHA]` |
| 5 | Alarma configurada | `[NOMBRE_ESTUDIANTE]` | `[FECHA]` |
| 6 | Historial de alarma | `[NOMBRE_ESTUDIANTE]` | `[FECHA]` |
| 7 | Métrica del bucket S3 | `[NOMBRE_ESTUDIANTE]` | `[FECHA]` |

## Referencias relacionadas

- [`dashboard_metricas.md`](dashboard_metricas.md)
- [`alertas_configuradas.md`](alertas_configuradas.md)
- [`../evidencias/capturas_servicios/README.md`](../evidencias/capturas_servicios/README.md)
- [`../evidencias/s3/README.md`](../evidencias/s3/README.md)
