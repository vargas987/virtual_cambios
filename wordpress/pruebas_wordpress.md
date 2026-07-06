# Pruebas Funcionales de WordPress

## Objetivo

Documentar las pruebas realizadas para validar el correcto funcionamiento de WordPress desplegado en AWS, incluyendo acceso, autenticación, publicación de contenido y persistencia de datos en RDS.

## Tabla de pruebas

| N.º | Prueba | Procedimiento | Resultado esperado | Resultado obtenido | Evidencia | Estado |
|---|---|---|---|---|---|---|
| 1 | Acceso al sitio | Ingresar a `[URL_WORDPRESS]` desde el navegador | El sitio carga correctamente sin errores 5XX | `[COMPLETAR]` | `[CAPTURA_AQUI]` | `[ ]` Pendiente / `[ ]` Aprobado |
| 2 | Login admin | Ingresar a `[URL_WORDPRESS]/wp-admin/` con credenciales del administrador | Acceso exitoso al panel de administración | `[COMPLETAR]` | `[CAPTURA_AQUI]` | `[ ]` Pendiente / `[ ]` Aprobado |
| 3 | Publicación de entrada | Crear y publicar una entrada de prueba desde el panel | La entrada se visualiza en el sitio público | `[COMPLETAR]` | `[CAPTURA_AQUI]` | `[ ]` Pendiente / `[ ]` Aprobado |
| 4 | Carga de imagen | Subir una imagen desde la biblioteca de medios | La imagen se almacena y se muestra correctamente | `[COMPLETAR]` | `[CAPTURA_AQUI]` | `[ ]` Pendiente / `[ ]` Aprobado |
| 5 | Conexión a RDS | Verificar conexión desde EC2 mediante cliente MySQL | Conexión exitosa al endpoint de RDS | `[COMPLETAR]` | `[CAPTURA_AQUI]` | `[ ]` Pendiente / `[ ]` Aprobado |
| 6 | Persistencia de datos | Reiniciar la instancia EC2 y verificar que el contenido publicado sigue disponible | El contenido persiste tras el reinicio, confirmando que los datos están en RDS y no en la instancia local | `[COMPLETAR]` | `[CAPTURA_AQUI]` | `[ ]` Pendiente / `[ ]` Aprobado |
| 7 | Balanceo de carga | Acceder repetidamente al ALB y verificar en logs/CloudWatch que ambas instancias EC2 reciben tráfico | El tráfico se distribuye entre las instancias registradas | `[COMPLETAR]` | `[CAPTURA_AQUI]` | `[ ]` Pendiente / `[ ]` Aprobado |
| 8 | Escalado automático | Generar carga de CPU simulada y observar el Auto Scaling Group | Se lanza una nueva instancia EC2 al superar el umbral configurado | `[COMPLETAR]` | `[CAPTURA_AQUI]` | `[ ]` Pendiente / `[ ]` Aprobado |

## Criterios de aceptación

- Todas las pruebas críticas (1, 2, 3, 5, 6) deben estar en estado **Aprobado** antes de considerar el despliegue como funcional.
- Las pruebas de alta disponibilidad y escalabilidad (7 y 8) deben documentarse con evidencia aun si el comportamiento observado difiere del esperado, indicando la causa.

## Referencias relacionadas

- [`evidencia_publicacion_contenido.md`](evidencia_publicacion_contenido.md)
- [`../evidencias/pruebas_funcionamiento.md`](../evidencias/pruebas_funcionamiento.md)
