# Alertas Configuradas — CloudWatch

## Objetivo

Documentar las alarmas operacionales configuradas en CloudWatch, incluyendo el umbral, el periodo de evaluación, la acción disparada y la justificación de cada una.

## Plantilla de alarma

| Campo | Valor |
|---|---|
| **Nombre** | `alarma-cpu-alta-ec2` |
| **Métrica** | `CPUUtilization` (namespace `AWS/EC2`) |
| **Umbral** | Mayor a 70% |
| **Periodo** | 5 minutos, 2 periodos consecutivos |
| **Acción** | Notificación vía SNS al correo del equipo / disparo de política de Auto Scaling |
| **Justificación** | Un uso sostenido de CPU superior al 70% indica que las instancias actuales podrían no soportar la carga, siendo necesario escalar horizontalmente |
| **Evidencia** | `[CAPTURA_AQUI]` |

## Alarmas adicionales recomendadas

| Nombre | Métrica | Umbral | Periodo | Acción | Justificación |
|---|---|---|---|---|---|
| `alarma-rds-almacenamiento-bajo` | `FreeStorageSpace` (RDS) | Menor a 2 GB | 5 minutos | Notificación por correo/SNS | Prevenir que la base de datos quede sin espacio de almacenamiento disponible |
| `alarma-rds-cpu-alta` | `CPUUtilization` (RDS) | Mayor a 80% | 5 minutos, 2 periodos | Notificación por correo/SNS | Detectar cuellos de botella en el motor de base de datos antes de que afecten el servicio |
| `alarma-alb-errores-5xx` | `HTTPCode_Target_5XX_Count` (ALB) | Mayor a 10 en 5 minutos | 5 minutos | Notificación por correo/SNS | Detectar fallos de la aplicación WordPress de forma temprana |
| `alarma-statuscheck-ec2` | `StatusCheckFailed` (EC2) | Mayor o igual a 1 | 5 minutos | Notificación + posible reemplazo automático vía Auto Scaling | Detectar instancias no saludables que deben ser reemplazadas |

## Pasos para configurar una alarma en CloudWatch

1. Ir a **CloudWatch > Alarms > Create alarm**.
2. Seleccionar la métrica correspondiente (por ejemplo, `CPUUtilization` de la instancia o del Auto Scaling Group).
3. Definir el umbral estático (por ejemplo, "Greater than 70").
4. Configurar el periodo de evaluación (5 minutos, 2 de 2 periodos incumplidos).
5. Configurar la acción: notificación SNS y, opcionalmente, una acción de Auto Scaling.
6. Nombrar la alarma siguiendo la convención `alarma-[recurso]-[condicion]`.
7. Crear la alarma.

## Evidencia requerida

- `[CAPTURA_AQUI]` Configuración completa de `alarma-cpu-alta-ec2`, mostrando el umbral y el periodo.
- `[CAPTURA_AQUI]` Historial de la alarma en estado "ALARM" (si se llegó a disparar durante las pruebas).

## Referencias relacionadas

- [`dashboard_metricas.md`](dashboard_metricas.md)
- [`../arquitectura/justificacion_arquitectura.md`](../arquitectura/justificacion_arquitectura.md)
