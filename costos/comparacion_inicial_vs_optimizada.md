# Comparación: Arquitectura Inicial vs. Arquitectura Optimizada

## Objetivo

Comparar la arquitectura inicial propuesta (sin optimizaciones de costo) frente a la arquitectura optimizada (aplicando las acciones descritas en [`optimizacion_costos.md`](optimizacion_costos.md)), evaluando costo, disponibilidad, seguridad, escalabilidad y mantenimiento.

## Tabla comparativa

| Criterio | Arquitectura inicial | Arquitectura optimizada |
|---|---|---|
| **Costo mensual estimado** | ≈ $51.54 USD (sin ajustes de ciclo de vida ni apagado programado) | ≈ $35 - $40 USD (aplicando S3 Lifecycle, rightsizing y apagado en pruebas) |
| **Disponibilidad** | Alta, con 2 EC2 en distintas zonas y ALB | Igual o mayor, sin cambios en la redundancia de producción |
| **Seguridad** | Buena, con Security Groups y subredes segmentadas | Igual, ya que las optimizaciones de costo no afectan los controles de seguridad |
| **Escalabilidad** | Auto Scaling Group sin límites ajustados de forma fina | Auto Scaling Group con límites de capacidad máxima definidos, evitando escalado descontrolado |
| **Mantenimiento** | Backups de RDS con retención por defecto (posible sobrecosto) | Backups con retención ajustada a la necesidad real del negocio |
| **Almacenamiento S3** | Todos los objetos en clase Standard indefinidamente | Objetos antiguos migrados automáticamente a Standard-IA y Glacier |

## Análisis

La arquitectura optimizada **no reduce las capacidades técnicas** de disponibilidad, seguridad o escalabilidad respecto a la arquitectura inicial; su objetivo es eliminar gasto innecesario mediante:

1. Ajuste del tamaño de cómputo a la demanda real (rightsizing).
2. Reglas automáticas de ciclo de vida en S3.
3. Límites de capacidad razonables en el Auto Scaling Group.
4. Ajuste de la política de retención de backups en RDS.

En consecuencia, la relación costo-beneficio mejora sin sacrificar ninguno de los requisitos técnicos obligatorios del caso de estudio.

## Evidencia requerida

- `[CAPTURA_AQUI]` Comparación de costos antes y después, generada en AWS Cost Explorer (si el laboratorio lo permite) o en la Pricing Calculator.

## Referencias relacionadas

- [`estimacion_costos.md`](estimacion_costos.md)
- [`optimizacion_costos.md`](optimizacion_costos.md)
