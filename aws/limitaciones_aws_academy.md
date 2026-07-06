# Limitaciones de AWS Academy

## Objetivo

Registrar las restricciones del entorno de laboratorio de AWS Academy que puedan haber afectado el diseño o la implementación de la arquitectura, junto con la alternativa aplicada y su justificación.

## Plantilla de registro de limitaciones

| Servicio limitado | Evidencia | Impacto | Alternativa aplicada | Justificación |
|---|---|---|---|---|
| Creación de VPC personalizada | `[CAPTURA_AQUI]` | `[COMPLETAR: por ejemplo, permisos IAM insuficientes para crear VPC]` | Uso de la VPC por defecto de la cuenta de laboratorio | `[COMPLETAR]` |
| Creación de roles IAM personalizados | `[CAPTURA_AQUI]` | `[COMPLETAR: por ejemplo, el laboratorio solo permite usar el rol `LabRole` preexistente]` | Uso del rol `LabRole` proporcionado por AWS Academy | `[COMPLETAR]` |
| NAT Gateway | `[CAPTURA_AQUI]` | `[COMPLETAR: por ejemplo, costo adicional no cubierto por el crédito del laboratorio]` | Uso de subredes públicas para recursos que requieren salida a Internet, documentando el riesgo | `[COMPLETAR]` |
| Route 53 / dominio propio | `[CAPTURA_AQUI]` | `[COMPLETAR: por ejemplo, no se dispone de un dominio registrado]` | Uso del DNS público generado automáticamente por el ALB | `[COMPLETAR]` |
| Certificado SSL (ACM) | `[CAPTURA_AQUI]` | `[COMPLETAR: por ejemplo, requiere validación de dominio propio]` | Acceso mediante HTTP en el entorno de laboratorio, documentando la limitación | `[COMPLETAR]` |
| Duración limitada de la sesión de laboratorio | `[CAPTURA_AQUI]` | Los recursos se eliminan automáticamente al finalizar la sesión o el curso | Documentación exhaustiva mediante capturas de pantalla como evidencia permanente | Es la única forma de preservar evidencia una vez expirado el laboratorio |

## Recomendaciones generales

1. Verificar los servicios disponibles en el catálogo de AWS Academy antes de iniciar el diseño detallado de la arquitectura.
2. Revisar los límites de presupuesto (budget) asignados al laboratorio para evitar interrupciones a mitad del despliegue.
3. Documentar cualquier mensaje de error relacionado con permisos IAM, ya que constituye evidencia válida de una limitación del entorno académico y no un error de diseño.

## Referencias relacionadas

- [`../arquitectura/diagrama_arquitectura.md`](../arquitectura/diagrama_arquitectura.md)
- [`checklist_aws_academy.md`](checklist_aws_academy.md)
