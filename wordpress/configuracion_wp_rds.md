# Configuración de WordPress con Amazon RDS

## Objetivo

Explicar cómo configurar el archivo `wp-config.php` para que WordPress se conecte correctamente a la instancia de Amazon RDS (MySQL/MariaDB), aplicando buenas prácticas de seguridad.

## Datos requeridos antes de configurar

Antes de editar `wp-config.php`, se debe contar con los siguientes datos, obtenidos desde la consola de RDS:

| Variable | Descripción | Ejemplo (placeholder) |
|---|---|---|
| `DB_NAME` | Nombre de la base de datos creada para WordPress | `wordpress_db` |
| `DB_USER` | Usuario de la base de datos con permisos sobre `DB_NAME` | `[USUARIO_DB]` |
| `DB_PASSWORD` | Contraseña del usuario de base de datos | `[PASSWORD_DB]` |
| `DB_HOST` | Endpoint de la instancia RDS | `[ENDPOINT_RDS]` |

> **Importante:** nunca se deben registrar contraseñas reales en el repositorio. Utilizar siempre los placeholders indicados y completar los valores reales únicamente en el entorno desplegado.

## Edición de wp-config.php

```php
define( 'DB_NAME', '[NOMBRE_DB]' );
define( 'DB_USER', '[USUARIO_DB]' );
define( 'DB_PASSWORD', '[PASSWORD_DB]' );
define( 'DB_HOST', '[ENDPOINT_RDS]' );
define( 'DB_CHARSET', 'utf8mb4' );
define( 'DB_COLLATE', '' );
```

## Claves de seguridad únicas (Authentication Unique Keys and Salts)

WordPress recomienda generar claves únicas de seguridad para cada instalación. Estas se pueden generar desde:

```
https://api.wordpress.org/secret-key/1.1/salt/
```

Y deben reemplazar el bloque correspondiente en `wp-config.php`:

```php
define( 'AUTH_KEY',         '[GENERAR_CLAVE_UNICA]' );
define( 'SECURE_AUTH_KEY',  '[GENERAR_CLAVE_UNICA]' );
define( 'LOGGED_IN_KEY',    '[GENERAR_CLAVE_UNICA]' );
define( 'NONCE_KEY',        '[GENERAR_CLAVE_UNICA]' );
define( 'AUTH_SALT',        '[GENERAR_CLAVE_UNICA]' );
define( 'SECURE_AUTH_SALT', '[GENERAR_CLAVE_UNICA]' );
define( 'LOGGED_IN_SALT',   '[GENERAR_CLAVE_UNICA]' );
define( 'NONCE_SALT',       '[GENERAR_CLAVE_UNICA]' );
```

## Prueba de conectividad desde EC2 hacia RDS

Antes de completar la instalación de WordPress, se recomienda validar la conectividad de red desde la instancia EC2 hacia RDS:

```bash
mysql -h [ENDPOINT_RDS] -u [USUARIO_DB] -p
```

Si la conexión es exitosa, se confirma que:

- El Security Group de RDS permite el tráfico en el puerto 3306 desde el Security Group de EC2.
- Las credenciales de acceso son correctas.
- La instancia RDS se encuentra en estado *available*.

## Buenas prácticas aplicadas

1. **Separación de capas:** la base de datos reside en una subred privada, inaccesible directamente desde Internet.
2. **Credenciales no expuestas:** las contraseñas reales nunca se registran en el repositorio ni en archivos versionados.
3. **Usuario de base de datos específico:** se crea un usuario de MySQL exclusivo para WordPress, evitando el uso del usuario administrador maestro de RDS en la aplicación.
4. **Cifrado en tránsito:** se recomienda habilitar SSL/TLS para la conexión entre EC2 y RDS cuando el motor lo permita.
5. **Backups automáticos:** habilitados en RDS con una ventana de mantenimiento definida (ver [`../seguridad/hardening_basico.md`](../seguridad/hardening_basico.md)).

## Evidencia requerida

- `[CAPTURA_AQUI]` Consola de RDS mostrando el endpoint de la instancia.
- `[CAPTURA_AQUI]` Resultado de la prueba de conexión desde EC2 (terminal).
- `[CAPTURA_AQUI]` Fragmento de `wp-config.php` con los placeholders (sin credenciales reales).
