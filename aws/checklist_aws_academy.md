# Checklist de Entrega — AWS Academy

## Objetivo

Consolidar el checklist mínimo de capturas exigido por el caso de estudio para el uso de AWS Academy, asegurando que cada evidencia muestre claramente el nombre del estudiante y la hora del sistema.

## Checklist de capturas obligatorias

- [ ] Captura de VPC y subredes creadas (públicas y privadas).
- [ ] Captura de instancias EC2 en ejecución, con sus Security Groups visibles.
- [ ] Captura de reglas de Security Groups (ALB, EC2, RDS).
- [x] Captura del bucket S3 con su configuración principal (bloqueo de acceso público, versionado).
- [x] Captura de los objetos cargados en el bucket S3 desde WordPress (imagen, PDF y otro asset).
- [x] Captura de la URL de imagen/PDF sirviéndose directamente desde el bucket S3.
- [x] Captura de la entrada de WordPress publicada con medios embebidos desde S3.
- [ ] Captura de la instancia RDS disponible y de la prueba de conexión desde EC2/aplicación.
- [ ] Captura del sitio WordPress en ejecución (página principal).
- [ ] Captura del panel de administrador de WordPress (`wp-admin`).
- [ ] Captura de al menos una entrada publicada en el sitio.
- [ ] Captura del dashboard de CloudWatch con métricas de EC2, RDS y ALB.
- [ ] Captura de la alarma configurada en CloudWatch, mostrando su umbral.
- [ ] Captura del resumen de costos estimados (Pricing Calculator o Cost Explorer).

## Requisito transversal

> **Todas las capturas deben mostrar de forma clara el nombre del estudiante y la hora del sistema operativo**, conforme a lo exigido en el enunciado del caso de estudio. Se recomienda mantener visible la barra de tareas del sistema operativo o el reloj del navegador al momento de capturar la pantalla.

## Convención de nombres de archivo

Ver el detalle completo en [`../evidencias/capturas_servicios/README.md`](../evidencias/capturas_servicios/README.md).

## Buenas prácticas para AWS Academy

- Priorizar los servicios elegibles dentro del laboratorio asignado; no todos los servicios de AWS están disponibles.
- Verificar los límites de presupuesto y cuota del entorno antes de desplegar recursos adicionales.
- Apagar o eliminar recursos no utilizados al finalizar cada sesión de trabajo, para evitar sobrecostos dentro del crédito del laboratorio.
- Registrar cualquier restricción del laboratorio que haya afectado el diseño en [`limitaciones_aws_academy.md`](limitaciones_aws_academy.md).

## Referencias relacionadas

- [`limitaciones_aws_academy.md`](limitaciones_aws_academy.md)
- [`../evidencias/checklist_capturas.md`](../evidencias/checklist_capturas.md)
