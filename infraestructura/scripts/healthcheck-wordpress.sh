#!/bin/bash
# ==========================================================================
# Script de verificacion de disponibilidad (healthcheck) de WordPress
# Proyecto: Comercial Nova - Caso de Estudio WordPress en AWS
#
# Verifica, mediante curl, que el sitio WordPress responda correctamente.
# Util para pruebas manuales o como base de un chequeo automatizado.
#
# IMPORTANTE: Reemplazar el placeholder de la URL antes de ejecutar.
# ==========================================================================

set -euo pipefail

# --------------------------------------------------------------------------
# Variable de configuracion (placeholder - reemplazar por valor real)
# --------------------------------------------------------------------------
WP_URL="[URL_WORDPRESS]"

echo ">> Verificando disponibilidad de ${WP_URL}..."

HTTP_STATUS=$(curl -s -o /dev/null -w "%{http_code}" "${WP_URL}")

if [ "${HTTP_STATUS}" -eq 200 ]; then
  echo ">> OK: el sitio respondio con codigo HTTP ${HTTP_STATUS}."
  exit 0
else
  echo ">> ERROR: el sitio respondio con codigo HTTP ${HTTP_STATUS}."
  exit 1
fi
