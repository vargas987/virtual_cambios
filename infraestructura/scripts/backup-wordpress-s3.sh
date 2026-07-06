#!/bin/bash
# ==========================================================================
# Script de respaldo de WordPress hacia Amazon S3
# Proyecto: Comercial Nova - Caso de Estudio WordPress en AWS
#
# Comprime los archivos de WordPress y los sube a un bucket S3 mediante
# AWS CLI. Pensado para ejecutarse manualmente o mediante una tarea
# programada (cron) en la instancia EC2.
#
# IMPORTANTE: Reemplazar los placeholders antes de ejecutar. Requiere que
# la instancia EC2 cuente con un rol IAM con permisos de escritura sobre
# el bucket indicado (ver seguridad/iam_minimo_privilegio.md).
# ==========================================================================

set -euo pipefail

# --------------------------------------------------------------------------
# Variables de configuracion (placeholders - reemplazar por valores reales)
# --------------------------------------------------------------------------
BUCKET_NAME="[NOMBRE_BUCKET]"
BACKUP_DIR="/tmp/backups"
WP_PATH="/var/www/html"
FECHA=$(date +"%Y-%m-%d_%H-%M-%S")
ARCHIVO_BACKUP="wordpress_backup_${FECHA}.tar.gz"

echo ">> Creando directorio de respaldo temporal..."
mkdir -p "${BACKUP_DIR}"

echo ">> Comprimiendo archivos de WordPress..."
tar -czf "${BACKUP_DIR}/${ARCHIVO_BACKUP}" -C "${WP_PATH}" .

echo ">> Subiendo respaldo a S3 (s3://${BUCKET_NAME}/backups/)..."
aws s3 cp "${BACKUP_DIR}/${ARCHIVO_BACKUP}" "s3://${BUCKET_NAME}/backups/${ARCHIVO_BACKUP}"

echo ">> Eliminando archivo temporal local..."
rm -f "${BACKUP_DIR}/${ARCHIVO_BACKUP}"

echo ">> Respaldo completado: s3://${BUCKET_NAME}/backups/${ARCHIVO_BACKUP}"
