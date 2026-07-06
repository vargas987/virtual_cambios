# Evidencia de Publicación de Contenido

## Objetivo

Proveer una plantilla estandarizada para documentar la evidencia de funcionamiento de WordPress, desde la instalación hasta la publicación de contenido, cumpliendo con el requisito académico de mostrar el nombre del estudiante y la hora del sistema en cada captura.

## 1. Pantalla de instalación completada

- **Descripción:** captura del mensaje final del asistente de instalación de WordPress ("Éxito").
- **URL de acceso:** `[URL_WORDPRESS]/wp-admin/install.php`
- **Captura de evidencia:** `[CAPTURA_AQUI]`
- **Resultado esperado:** mensaje de instalación exitosa con botón de acceso a "Iniciar sesión".

## 2. Panel de administrador

- **Descripción:** captura del escritorio (*dashboard*) de WordPress tras iniciar sesión con el usuario administrador.
- **URL de acceso:** `[URL_WORDPRESS]/wp-admin/`
- **Captura de evidencia:** `[CAPTURA_AQUI]`
- **Resultado esperado:** panel de administración visible, mostrando el nombre del sitio y el usuario conectado.

## 3. Entrada publicada

- **Descripción:** captura de una entrada (post) nueva creada y publicada desde el panel de administración.
- **Título de la entrada de prueba:** `[TITULO_ENTRADA_PRUEBA]`
- **URL de la entrada:** `[URL_WORDPRESS]/[SLUG_ENTRADA]`
- **Captura de evidencia:** `[CAPTURA_AQUI]`
- **Resultado esperado:** la entrada se visualiza correctamente en el sitio público, confirmando que el contenido persiste en la base de datos RDS.

## 4. Carga de imagen o archivo multimedia

- **Descripción:** captura de la biblioteca de medios mostrando un archivo cargado exitosamente.
- **Captura de evidencia:** `[CAPTURA_AQUI]`
- **Resultado esperado:** el archivo se almacena correctamente y es accesible desde la entrada publicada.

## 5. Registro consolidado de evidencias

| N.º | Evidencia | Estudiante | Fecha y hora | Estado |
|---|---|---|---|---|
| 1 | Instalación completada | `[NOMBRE_ESTUDIANTE]` | `[FECHA]` | `[CAPTURA_AQUI]` |
| 2 | Panel de administrador | `[NOMBRE_ESTUDIANTE]` | `[FECHA]` | `[CAPTURA_AQUI]` |
| 3 | Entrada publicada | `[NOMBRE_ESTUDIANTE]` | `[FECHA]` | `[CAPTURA_AQUI]` |
| 4 | Carga de imagen | `[NOMBRE_ESTUDIANTE]` | `[FECHA]` | `[CAPTURA_AQUI]` |

> Cada captura debe mostrar de forma visible el reloj del sistema operativo y, cuando sea posible, el nombre de usuario o sesión del estudiante, conforme a lo exigido en el enunciado del caso de estudio.

## Referencias relacionadas

- [`pruebas_wordpress.md`](pruebas_wordpress.md)
- [`integracion_s3_estatico.md`](integracion_s3_estatico.md)
- [`../evidencias/pruebas_funcionamiento.md`](../evidencias/pruebas_funcionamiento.md)
- [`../evidencias/capturas_servicios/README.md`](../evidencias/capturas_servicios/README.md)
- [`../evidencias/s3/README.md`](../evidencias/s3/README.md)
