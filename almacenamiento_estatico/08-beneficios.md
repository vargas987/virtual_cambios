# Beneficios de Amazon S3 frente al Almacenamiento Local

## Objetivo

Contrastar el uso de Amazon S3 como almacenamiento estático frente a la alternativa de servir esos mismos archivos desde el disco local (EBS) de las instancias EC2 que ejecutan WordPress, evidenciando las ventajas técnicas y de negocio obtenidas.

## Comparación general

| Dimensión | Almacenamiento local (EBS en EC2) | Amazon S3 |
|---|---|---|
| Durabilidad | Depende de un único volumen EBS por instancia; requiere snapshots manuales para redundancia | 99.999999999 % (11 nueves) de durabilidad de diseño, con redundancia automática entre múltiples dispositivos y AZ |
| Disponibilidad | Ligada al estado de la instancia EC2; si la instancia falla, los archivos no están disponibles | 99.99 % de disponibilidad de diseño, independiente del estado de las instancias EC2 |
| Escalabilidad de almacenamiento | Limitada al tamaño aprovisionado del volumen EBS; requiere redimensionar manualmente | Prácticamente ilimitada; crece de forma transparente sin intervención |
| Consistencia entre instancias | Cada instancia EC2 tendría su propia copia local, generando inconsistencias entre servidores en un escenario con ALB + 2 instancias | Un único origen de verdad accesible por todas las instancias y por los usuarios finales por igual |
| Costo por GB | Mayor costo relativo por GB-mes en EBS gp3 (~$0.08/GB-mes) frente a S3 Standard (~$0.023/GB-mes) | Notablemente más económico para archivos de acceso no crítico en latencia de disco |
| Recuperación ante fallos | Requiere restaurar snapshots de EBS y volver a asociarlos a una instancia | Los objetos persisten independientemente del ciclo de vida de las instancias EC2 |
| Escalabilidad horizontal (ALB + Auto Scaling) | Cada nueva instancia lanzada por el Auto Scaling Group necesitaría sincronizar los archivos localmente | Cualquier instancia nueva accede de inmediato a los mismos archivos sin sincronización adicional |
| Versionado nativo | No disponible de forma nativa en EBS para archivos individuales | Versionado de objetos incorporado (ver [`03-versionado.md`](03-versionado.md)) |
| Acceso público controlado | Requeriría exponer la propia instancia EC2 o el ALB para servir estos archivos | Acceso directo vía HTTPS sin pasar por las instancias EC2, reduciendo su carga |

## Impacto directo en la arquitectura de Comercial Nova

1. **Desacople de la capa de cómputo:** al servir los archivos estáticos desde S3 en lugar del disco local de cada instancia EC2, el Auto Scaling Group puede añadir o eliminar instancias sin preocuparse por sincronizar archivos de medios entre ellas — un problema real en la arquitectura de 2 instancias EC2 detrás del ALB.
2. **Reducción de carga en EC2:** las solicitudes de imágenes, PDFs y CSS se resuelven directamente contra S3, sin consumir CPU, memoria ni ancho de banda de las instancias que ejecutan PHP/WordPress.
3. **Resiliencia ante reemplazo de instancias:** si una instancia EC2 es reemplazada por el Auto Scaling Group (por ejemplo, tras un fallo de *health check*), los archivos estáticos en S3 no se ven afectados en absoluto.
4. **Base para una futura CDN:** al estar los archivos ya en S3 con URLs públicas estables, la arquitectura queda lista para incorporar Amazon CloudFront como capa de caché global sin cambios estructurales adicionales (ver [`10-conclusiones.md`](10-conclusiones.md)).

## Beneficios adicionales relevantes para el negocio

- **Menor superficie de mantenimiento:** no hay sistema operativo, parches ni capacidad de disco que administrar para el almacenamiento de medios.
- **Pago por uso real:** Comercial Nova solo paga por los GB efectivamente almacenados y las solicitudes realizadas, sin sobre-aprovisionar espacio en disco "por si acaso".
- **Preparado para picos de tráfico:** un incremento súbito de visitas al catálogo o a las imágenes del sitio no compromete el rendimiento de las instancias EC2 que sirven el HTML dinámico.

## Referencias relacionadas

- [`01-introduccion-s3.md`](01-introduccion-s3.md)
- [`09-buenas-practicas.md`](09-buenas-practicas.md)
- [`../costos/comparacion_inicial_vs_optimizada.md`](../costos/comparacion_inicial_vs_optimizada.md)
