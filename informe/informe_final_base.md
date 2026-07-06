# Informe Final — Implementación de WordPress en AWS

## Carátula

**Universidad Peruana Unión**
**Escuela Profesional de Ingeniería de Sistemas**
**Curso:** Virtualización de Servicios Tecnológicos
**Título del proyecto:** Examen Final (Variante WordPress + Amazon S3) - Implementación de WordPress en AWS con Almacenamiento Estático en S3
**Empresa del caso de estudio:** Comercial Nova
**Integrantes:** `[NOMBRE_ESTUDIANTE]` — `[CODIGO]`
**Docente:** `[COMPLETAR]`
**Fecha:** `[FECHA]`

---

## Resumen ejecutivo

El presente informe documenta la implementación de una solución de WordPress en la nube de AWS para la empresa Comercial Nova, cubriendo los componentes de cómputo, red, almacenamiento, base de datos, seguridad, alta disponibilidad, monitoreo y análisis de costos. La solución fue diseñada y desplegada utilizando el entorno de laboratorio de AWS Academy, aplicando buenas prácticas de arquitectura cloud y principios de seguridad de mínimo privilegio.

## Introducción

Comercial Nova es una empresa en crecimiento que requiere modernizar su presencia digital mediante un portal web corporativo basado en WordPress. Este informe presenta el proceso de diseño, implementación y validación de dicha solución en AWS, actuando el equipo redactor como consultor de infraestructura cloud.

## Contexto del caso

`[COMPLETAR: describir brevemente la necesidad de negocio de Comercial Nova, referenciando el enunciado original del caso de estudio.]`

## Objetivos

### Objetivo general

Implementar una solución funcional de WordPress en AWS para Comercial Nova, considerando cómputo, red, almacenamiento, base de datos, seguridad, monitoreo y control de costos.

### Objetivos específicos

- Desplegar instancias EC2 para alojar WordPress en alta disponibilidad.
- Configurar una arquitectura de red segmentada mediante VPC, subredes públicas y privadas.
- Instalar y configurar Apache, PHP y WordPress conectado a una base de datos RDS.
- Implementar Application Load Balancer y Auto Scaling Group.
- Aplicar controles de seguridad (IAM, Security Groups, cifrado).
- Configurar monitoreo mediante CloudWatch.
- Analizar y optimizar los costos de la solución.
- Implementar un bucket de Amazon S3 para el almacenamiento estático de archivos multimedia, integrado con WordPress.

## Requerimientos técnicos

`[COMPLETAR: resumir los requisitos técnicos obligatorios del caso — cómputo, red, almacenamiento, base de datos, HA, seguridad, monitoreo y costos — referenciando la carpeta arquitectura/.]`

## Arquitectura propuesta

Ver el detalle completo en [`../arquitectura/diagrama_arquitectura.md`](../arquitectura/diagrama_arquitectura.md) y [`../arquitectura/justificacion_arquitectura.md`](../arquitectura/justificacion_arquitectura.md).

**Figura 1.** Arquitectura propuesta para la implementación de WordPress en AWS. `[CAPTURA_AQUI]`

## Servicios AWS utilizados

Ver la tabla completa en [`../arquitectura/componentes_aws.md`](../arquitectura/componentes_aws.md).

## Implementación paso a paso

Ver el detalle completo en [`../infraestructura/aprovisionamiento_manual.md`](../infraestructura/aprovisionamiento_manual.md) y en [`../wordpress/instalacion_configuracion.md`](../wordpress/instalacion_configuracion.md).

## Almacenamiento estático en Amazon S3

Ver el detalle completo en la carpeta [`../almacenamiento_estatico/`](../almacenamiento_estatico/), que documenta la creación del bucket `comercial-nova-media-elroy-vargas`, su versionado, cifrado SSE-S3, bucket policy de mínimo privilegio y la integración funcional con WordPress mediante la entrada publicada "Comercial Nova con Archivos estáticos en Amazon S3".

## Seguridad

Ver el detalle completo en la carpeta [`../seguridad/`](../seguridad/), incluyendo la matriz de accesos, las reglas de Security Groups, la política IAM de mínimo privilegio y las medidas de hardening aplicadas.

## Alta disponibilidad y escalabilidad

La solución distribuye dos instancias EC2 en distintas zonas de disponibilidad, integradas a un Application Load Balancer y a un Auto Scaling Group con política de escalado por CPU. Ver justificación técnica completa en [`../arquitectura/justificacion_arquitectura.md`](../arquitectura/justificacion_arquitectura.md).

## Monitoreo

Ver el detalle completo en la carpeta [`../monitoreo/`](../monitoreo/), incluyendo el dashboard de métricas y las alarmas configuradas.

## Costos

Ver el detalle completo en la carpeta [`../costos/`](../costos/), incluyendo la estimación mensual, las acciones de optimización propuestas y la comparación entre la arquitectura inicial y la optimizada.

## Pruebas

Ver el detalle completo en [`../evidencias/pruebas_funcionamiento.md`](../evidencias/pruebas_funcionamiento.md) y [`../wordpress/pruebas_wordpress.md`](../wordpress/pruebas_wordpress.md).

## Resultados

`[COMPLETAR: describir los resultados obtenidos tras las pruebas — sitio funcional, HA validada, monitoreo activo, costos estimados, etc.]`

## Limitaciones de AWS Academy

Ver el detalle completo en [`../aws/limitaciones_aws_academy.md`](../aws/limitaciones_aws_academy.md).

## Lecciones aprendidas

Ver el detalle completo en [`lecciones_aprendidas.md`](lecciones_aprendidas.md).

## Conclusiones

`[COMPLETAR: redactar de 3 a 5 conclusiones relacionadas con los objetivos planteados.]`

## Recomendaciones

`[COMPLETAR: redactar recomendaciones técnicas para una eventual puesta en producción real, fuera del entorno de laboratorio.]`

## Referencias

- Documentación oficial de AWS: https://docs.aws.amazon.com
- Documentación oficial de WordPress: https://wordpress.org/support/
- AWS Pricing Calculator: https://calculator.aws
- `[COMPLETAR: agregar otras fuentes consultadas]`

## Anexos

- Anexo A: Capturas de pantalla completas (ver [`../evidencias/capturas_servicios/`](../evidencias/capturas_servicios/)).
- Anexo B: Scripts de instalación y respaldo (ver [`../infraestructura/scripts/`](../infraestructura/scripts/)).
- Anexo C: Estimación de costos en formato CSV (ver [`../costos/estimacion_costos.csv`](../costos/estimacion_costos.csv)).
- Anexo D: Evidencias del almacenamiento estático en S3 (ver [`../evidencias/s3/`](../evidencias/s3/)).
