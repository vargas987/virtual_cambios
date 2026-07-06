# Checklist de Capturas Obligatorias

## Objetivo

Consolidar en un único checklist todas las capturas de pantalla obligatorias exigidas por el caso de estudio, para verificación final antes de la entrega del repositorio.

## Checklist general

- [ ] `01-vpc-subredes.png` — VPC y subredes públicas/privadas.
- [ ] `02-security-groups.png` — Reglas de Security Groups.
- [ ] `03-ec2-running.png` — Instancias EC2 en ejecución.
- [ ] `04-rds-disponible.png` — Instancia RDS disponible.
- [ ] `05-s3-bucket.png` — Bucket S3 configurado.
- [ ] `s3/bucket-creado.jpg` — Bucket S3 de almacenamiento estático (`comercial-nova-media-elroy-vargas`). Ver [`s3/`](s3/).
- [ ] `s3/objetos-subidos.jpg` — Archivos estáticos cargados en el bucket.
- [ ] `s3/versionado.jpg` — Versionado habilitado en el bucket.
- [ ] `s3/cifrado.png` — Cifrado SSE-S3 habilitado (pendiente).
- [x] `s3/politica-bucket.jpg` — Bucket policy de acceso mínimo privilegio.
- [x] `s3/url-imagen-s3.jpg` — URL de imagen servida desde S3.
- [x] `s3/url-pdf-s3.jpg` — URL de PDF servido desde S3.
- [x] `s3/wordpress-s3.png` — WordPress integrado con S3.
- [x] `s3/entrada-publicada.png` — Entrada publicada con medios desde S3.
- [ ] `06-wordpress-instalacion.png` — Instalación de WordPress completada.
- [ ] `07-wordpress-admin.png` — Panel de administración de WordPress.
- [ ] `08-entrada-publicada.png` — Entrada de contenido publicada.
- [ ] `09-cloudwatch-dashboard.png` — Dashboard de CloudWatch.
- [ ] `10-cloudwatch-alarma.png` — Alarma configurada en CloudWatch.
- [ ] `11-costos.png` — Estimación de costos.

## Verificación de calidad de cada captura

- [ ] Se observa el nombre del estudiante en la captura o en el nombre del archivo.
- [ ] Se observa la hora del sistema operativo o del navegador.
- [ ] No se expone información sensible (credenciales, tokens, Access Keys).
- [ ] La imagen tiene resolución legible.

## Referencias relacionadas

- [`capturas_servicios/README.md`](capturas_servicios/README.md)
- [`s3/README.md`](s3/README.md)
- [`../aws/checklist_aws_academy.md`](../aws/checklist_aws_academy.md)
- [`pruebas_funcionamiento.md`](pruebas_funcionamiento.md)
