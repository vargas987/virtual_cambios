# Optimización de Costos

## Objetivo

Proponer y justificar acciones concretas de optimización de costos para la arquitectura de WordPress desplegada en AWS, sin comprometer la disponibilidad, seguridad ni el rendimiento del portal.

## Acciones de optimización propuestas

### 1. Rightsizing de instancias EC2

Revisar periódicamente las métricas de `CPUUtilization` y `NetworkIn/Out` (ver [`../monitoreo/metricas_recomendadas.md`](../monitoreo/metricas_recomendadas.md)) para determinar si el tipo de instancia `t3.micro` es adecuado o si se puede optar por un tipo aún más pequeño en entornos de prueba, o si se requiere aumentar el tamaño en producción real. Evitar el sobre-aprovisionamiento de recursos que no se utilizan.

**Impacto esperado:** reducción directa del costo de cómputo al ajustar el tipo de instancia a la carga real observada.

### 2. Apagado programado en ambientes de prueba

En ambientes de desarrollo o pruebas (no en producción), configurar el apagado automático de instancias EC2 fuera del horario académico o laboral, mediante reglas de Amazon EventBridge o scripts programados.

**Impacto esperado:** puede reducir hasta un 60-70% del costo de cómputo en ambientes no productivos, al pagar solo por las horas efectivamente utilizadas.

### 3. S3 Lifecycle hacia Infrequent Access / Glacier

Configurar una política de ciclo de vida en el bucket S3 que mueva automáticamente los objetos de respaldo con más de 30 días de antigüedad hacia la clase de almacenamiento **S3 Standard-IA**, y los de más de 90 días hacia **S3 Glacier**.

**Impacto esperado:** reducción significativa del costo de almacenamiento de respaldos y logs históricos que rara vez se consultan.

**Aplicación al bucket `comercial-nova-media-elroy-vargas`:** actualmente el bucket almacena únicamente los 4 activos estáticos activos del sitio (logo, portada, catálogo y CSS), por lo que no se configuró todavía una regla de lifecycle. Se recomienda incorporarla cuando el volumen de medios crezca, definiendo, por ejemplo, que las **versiones no vigentes** de los objetos (generadas por el versionado habilitado, ver [`../almacenamiento_estatico/03-versionado.md`](../almacenamiento_estatico/03-versionado.md)) expiren automáticamente a los 60-90 días, evitando el crecimiento indefinido del costo de almacenamiento por versiones históricas acumuladas.

### 3.1. Control de costo por versionado sin lifecycle

El versionado habilitado en el bucket (ver [`../almacenamiento_estatico/03-versionado.md`](../almacenamiento_estatico/03-versionado.md)) protege contra sobrescrituras y eliminaciones accidentales, pero **cada nueva versión de un objeto se sigue facturando** hasta que se elimina explícitamente o expira por una regla de lifecycle. Se recomienda monitorear periódicamente el número de versiones acumuladas por objeto mediante **S3 Storage Lens**, evitando sorpresas de costo a medida que el catálogo de medios de Comercial Nova crezca.

### 4. Optimización de backups de RDS

Ajustar el periodo de retención de backups automáticos de RDS al mínimo necesario según la política de la empresa (por ejemplo, 7 días en lugar de 35), y evitar snapshots manuales innecesarios que generan costo adicional de almacenamiento.

**Impacto esperado:** reducción del costo de almacenamiento de snapshots sin sacrificar la capacidad de recuperación ante incidentes recientes.

### 5. Revisión de métricas y logs de CloudWatch

Evitar la creación de métricas personalizadas de alta frecuencia o logs verbosos innecesarios, ya que CloudWatch factura por la cantidad de métricas y por el volumen de logs ingeridos y almacenados.

**Impacto esperado:** control del costo de observabilidad, manteniendo únicamente las métricas y alarmas realmente necesarias para la operación.

### 6. Uso de Auto Scaling controlado

Configurar límites razonables de capacidad máxima en el Auto Scaling Group (por ejemplo, máximo 4 instancias) para evitar un escalado descontrolado ante picos de tráfico anómalos o ataques, lo cual podría generar un costo inesperado.

**Impacto esperado:** balance entre disponibilidad ante picos de demanda y control del gasto máximo posible.

## Resumen de acciones y su impacto

| Acción | Componente afectado | Impacto estimado en el costo |
|---|---|---|
| Rightsizing EC2 | Cómputo | Medio-alto |
| Apagado programado en pruebas | Cómputo | Alto (ambientes no productivos) |
| S3 Lifecycle a IA/Glacier | Almacenamiento | Medio |
| Optimización de backups RDS | Base de datos | Bajo-medio |
| Revisión de métricas CloudWatch | Monitoreo | Bajo |
| Límites en Auto Scaling | Cómputo | Control de gasto máximo |

## Evidencia requerida

- `[CAPTURA_AQUI]` Configuración de la regla de ciclo de vida (Lifecycle) del bucket S3.
- `[CAPTURA_AQUI]` Configuración de límites del Auto Scaling Group.

## Referencias relacionadas

- [`estimacion_costos.md`](estimacion_costos.md)
- [`comparacion_inicial_vs_optimizada.md`](comparacion_inicial_vs_optimizada.md)
