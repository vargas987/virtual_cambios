#!/bin/bash
# ==========================================================================
# Script de instalacion de WordPress sobre Ubuntu Server
# Proyecto: Comercial Nova - Caso de Estudio WordPress en AWS
#
# Uso: ejecutar como root o con sudo en una instancia EC2 recien lanzada.
# Puede utilizarse tambien como "User data" al momento de lanzar la instancia.
#
# IMPORTANTE: Reemplazar los placeholders antes de ejecutar. No incluir
# credenciales reales en este archivo ni en el repositorio.
# ==========================================================================

set -euo pipefail

# --------------------------------------------------------------------------
# Variables de configuracion (placeholders - reemplazar por valores reales)
# --------------------------------------------------------------------------
DB_NAME="[NOMBRE_DB]"
DB_USER="[USUARIO_DB]"
DB_PASSWORD="[PASSWORD_DB]"
DB_HOST="[ENDPOINT_RDS]"
WP_PATH="/var/www/html"

echo ">> Actualizando paquetes del sistema..."
apt-get update -y
apt-get upgrade -y

echo ">> Instalando Apache, PHP y extensiones necesarias..."
apt-get install -y apache2 php php-mysql libapache2-mod-php php-gd php-json php-mbstring wget unzip

echo ">> Habilitando e iniciando Apache..."
systemctl enable apache2
systemctl start apache2

echo ">> Descargando WordPress..."
cd /tmp
wget -q https://wordpress.org/latest.tar.gz
tar -xzf latest.tar.gz

echo ">> Copiando archivos de WordPress a ${WP_PATH}..."
cp -r wordpress/* "${WP_PATH}/"

echo ">> Configurando wp-config.php..."
cd "${WP_PATH}"
cp wp-config-sample.php wp-config.php
sed -i "s/database_name_here/${DB_NAME}/" wp-config.php
sed -i "s/username_here/${DB_USER}/" wp-config.php
sed -i "s/password_here/${DB_PASSWORD}/" wp-config.php
sed -i "s/localhost/${DB_HOST}/" wp-config.php

echo ">> Ajustando permisos de archivos..."
chown -R www-data:www-data "${WP_PATH}"
find "${WP_PATH}" -type d -exec chmod 755 {} \;
find "${WP_PATH}" -type f -exec chmod 644 {} \;

echo ">> Reiniciando Apache..."
systemctl restart apache2

echo ">> Instalacion base completada. Continuar con el asistente web de WordPress."
