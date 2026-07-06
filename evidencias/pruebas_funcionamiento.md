# Pruebas de Funcionamiento

## Objetivo

Consolidar las pruebas de funcionamiento realizadas sobre la solución completa, documentando procedimiento, resultado esperado, resultado obtenido y evidencia asociada.

## Tabla de pruebas

| Prueba | Procedimiento | Resultado esperado | Resultado obtenido | Evidencia | Estado |
|---|---|---|---|---|---|
| Acceso al portal vía ALB | Ingresar a `[DNS_ALB]` desde el navegador | El sitio WordPress carga correctamente | `[COMPLETAR]` | `[CAPTURA_AQUI]` | `[ ]` Pendiente / `[ ]` Aprobado |
| Login de administrador | Ingresar a `[DNS_ALB]/wp-admin/` con credenciales de administrador | Acceso exitoso al panel | `[COMPLETAR]` | `[CAPTURA_AQUI]` | `[ ]` Pendiente / `[ ]` Aprobado |
| Publicación de contenido | Crear y publicar una entrada de prueba | La entrada se visualiza en el sitio público | `[COMPLETAR]` | `[CAPTURA_AQUI]` | `[ ]` Pendiente / `[ ]` Aprobado |
| Conexión EC2-RDS | Verificar conexión desde consola de la instancia EC2 | Conexión exitosa a la base de datos | `[COMPLETAR]` | `[CAPTURA_AQUI]` | `[ ]` Pendiente / `[ ]` Aprobado |
| Carga y recuperación en S3 | Subir un archivo de prueba al bucket y luego descargarlo | El archivo se sube y se recupera correctamente | `[COMPLETAR]` | `[CAPTURA_AQUI]` | `[ ]` Pendiente / `[ ]` Aprobado |
| Balanceo de carga | Realizar múltiples solicitudes al DNS del ALB y revisar logs/CloudWatch | El tráfico se distribuye entre ambas instancias EC2 | `[COMPLETAR]` | `[CAPTURA_AQUI]` | `[ ]` Pendiente / `[ ]` Aprobado |
| Escalado automático | Simular carga de CPU y observar el Auto Scaling Group | Se agrega una nueva instancia al superar el umbral | `[COMPLETAR]` | `[CAPTURA_AQUI]` | `[ ]` Pendiente / `[ ]` Aprobado |
| Alarma de CPU | Simular carga sostenida de CPU en una instancia EC2 | La alarma `alarma-cpu-alta-ec2` cambia a estado `ALARM` | `[COMPLETAR]` | `[CAPTURA_AQUI]` | `[ ]` Pendiente / `[ ]` Aprobado |
| Persistencia de datos ante reinicio | Reiniciar una instancia EC2 y verificar el contenido publicado | El contenido permanece disponible (persistido en RDS) | `[COMPLETAR]` | `[CAPTURA_AQUI]` | `[ ]` Pendiente / `[ ]` Aprobado |
| Restricción de acceso a RDS | Intentar conectarse a RDS desde un origen distinto a `sg-ec2` | La conexión debe ser rechazada | `[COMPLETAR]` | `[CAPTURA_AQUI]` | `[ ]` Pendiente / `[ ]` Aprobado |

## Criterio de cierre

El proyecto se considera funcional cuando todas las pruebas marcadas como críticas (acceso al portal, login, publicación de contenido, conexión EC2-RDS y persistencia de datos) se encuentran en estado **Aprobado**.

## Referencias relacionadas

- [`../wordpress/pruebas_wordpress.md`](../wordpress/pruebas_wordpress.md)
- [`checklist_capturas.md`](checklist_capturas.md)
