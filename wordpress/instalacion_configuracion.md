# Instalación y Configuración de WordPress en EC2

## Objetivo

Documentar el procedimiento paso a paso para instalar y configurar WordPress sobre una instancia EC2 con Amazon Linux, incluyendo el servidor web Apache, PHP y la conexión a la base de datos RDS.

## Requisitos previos

- Instancia EC2 en ejecución (Amazon Linux 2023) dentro de la subred privada o pública según la fase de pruebas.
- Security Group que permita el puerto 80 (HTTP) desde el ALB y el puerto 22 (SSH) solo desde la IP del estudiante.
- Endpoint de la instancia RDS ya creada y disponible: `[ENDPOINT_RDS]`.
- Acceso SSH a la instancia mediante par de llaves (`.pem`).

## Paso 1: Conexión a la instancia EC2

```bash
ssh -i "[NOMBRE_LLAVE].pem" ec2-user@[IP_PUBLICA_EC2]
```

> Reemplazar `[NOMBRE_LLAVE]` e `[IP_PUBLICA_EC2]` por los valores reales de la instancia. No compartir el archivo `.pem` en el repositorio.

## Paso 2: Actualización del sistema operativo

```bash
sudo dnf update -y
```

Mantener el sistema operativo actualizado reduce vulnerabilidades conocidas (ver [`seguridad/hardening_basico.md`](../seguridad/hardening_basico.md)).

## Paso 3: Instalación de Apache, PHP y extensiones necesarias

```bash
sudo dnf install -y httpd php php-mysqlnd php-fpm php-gd php-json php-mbstring wget unzip
```

- `httpd`: servidor web Apache.
- `php` y `php-mysqlnd`: soporte de PHP y conector para MySQL/MariaDB.
- `php-gd`, `php-json`, `php-mbstring`: extensiones requeridas por WordPress.

## Paso 4: Habilitar e iniciar Apache

```bash
sudo systemctl enable httpd
sudo systemctl start httpd
```

Verificar el estado del servicio:

```bash
sudo systemctl status httpd
```

## Paso 5: Descarga e instalación de WordPress

```bash
cd /tmp
wget https://wordpress.org/latest.tar.gz
tar -xzf latest.tar.gz
sudo cp -r wordpress/* /var/www/html/
```

## Paso 6: Configuración de permisos

```bash
sudo chown -R apache:apache /var/www/html
sudo find /var/www/html -type d -exec chmod 755 {} \;
sudo find /var/www/html -type f -exec chmod 644 {} \;
```

Estos permisos permiten que Apache administre los archivos sin otorgar privilegios excesivos.

## Paso 7: Configuración del archivo wp-config.php

Copiar el archivo de ejemplo y editarlo:

```bash
cd /var/www/html
sudo cp wp-config-sample.php wp-config.php
sudo nano wp-config.php
```

Ver el detalle de las variables de conexión a la base de datos en [`configuracion_wp_rds.md`](configuracion_wp_rds.md).

## Paso 8: Reinicio de Apache y prueba de acceso

```bash
sudo systemctl restart httpd
```

Acceder desde el navegador a:

```
http://[IP_PUBLICA_EC2]/
```

o, si ya existe el balanceador configurado:

```
http://[DNS_ALB]/
```

Debe mostrarse el asistente de instalación de WordPress (`wp-admin/install.php`).

## Paso 9: Asistente de instalación de WordPress

1. Seleccionar el idioma.
2. Completar el nombre del sitio, usuario administrador, contraseña (usar una contraseña segura, no incluirla en el repositorio) y correo electrónico.
3. Confirmar la instalación.
4. Iniciar sesión en el panel de administración: `http://[DNS_ALB]/wp-admin/`.

## Consideraciones de seguridad

- No utilizar el usuario `admin` como nombre de administrador; usar un nombre menos predecible.
- No almacenar contraseñas reales en ningún archivo del repositorio.
- Restringir el acceso SSH únicamente a la IP del estudiante o mediante AWS Systems Manager Session Manager cuando esté disponible.

## Evidencia requerida

- `[CAPTURA_AQUI]` Pantalla del asistente de instalación completado.
- `[CAPTURA_AQUI]` Panel de administración de WordPress tras iniciar sesión.

## Referencias relacionadas

- [`configuracion_wp_rds.md`](configuracion_wp_rds.md)
- [`../infraestructura/scripts/install-wordpress-amazon-linux.sh`](../infraestructura/scripts/install-wordpress-amazon-linux.sh)
- [`../seguridad/hardening_basico.md`](../seguridad/hardening_basico.md)
