# Políticas de Bucket y Control de Acceso

## Objetivo

Detallar la política de acceso (bucket policy) aplicada al bucket `comercial-nova-media-elroy-vargas`, la configuración de bloqueo de acceso público, y su alineación con el principio de mínimo privilegio exigido por el examen.

## Bloqueo de acceso público (Block Public Access)

| Configuración | Estado |
|---|---|
| Bloquear *todo* el acceso público (a nivel de bucket) | **Desactivado** |

Por defecto, AWS recomienda mantener activado el bloqueo total de acceso público en todos los buckets. En este proyecto se **desactivó deliberadamente y de forma acotada**, ya que el caso de estudio requiere que WordPress sirva imágenes, PDFs y hojas de estilo directamente desde URLs públicas de S3 para los visitantes del sitio.

> **Decisión de diseño:** en lugar de dejar el bucket completamente abierto, el acceso público se restringe **exclusivamente mediante una bucket policy explícita** que autoriza únicamente la acción de lectura (`s3:GetObject`) sobre los objetos, sin conceder capacidad de listar el bucket, escribir, eliminar objetos ni modificar su configuración a terceros no autenticados.

## Política de bucket (Bucket Policy) aplicada

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadStaticAssets",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::comercial-nova-media-elroy-vargas/*"
    }
  ]
}
```

### Explicación de la política

- **`Sid: PublicReadStaticAssets`**: identificador descriptivo del propósito de la regla, facilitando su auditoría.
- **`Effect: Allow`** y **`Principal: "*"`**: permite el acceso a cualquier solicitante, lo cual es intencional y aceptable porque el recurso autorizado son archivos de marketing públicos por naturaleza (logo, portada, catálogo, CSS).
- **`Action: s3:GetObject`**: la única acción permitida es la lectura de objetos individuales. No se incluyen `s3:ListBucket`, `s3:PutObject` ni `s3:DeleteObject`, por lo que un visitante externo puede **ver una imagen si conoce su URL exacta, pero no puede enumerar el contenido del bucket ni modificarlo**.
- **`Resource: "arn:aws:s3:::comercial-nova-media-elroy-vargas/*"`**: el permiso se limita a los objetos dentro de este bucket específico (el comodín `/*` aplica solo a las claves de objeto, no a la configuración del bucket en sí).

## Relación con el principio de mínimo privilegio

Esta política ejemplifica el principio de mínimo privilegio aplicado a un escenario de **acceso público controlado**:

| Aspecto | Aplicación en este bucket |
|---|---|
| Acción mínima necesaria | Solo `GetObject`, nunca `List`, `Put` o `Delete` para el público |
| Alcance del recurso | Únicamente los objetos de este bucket, no otros buckets de la cuenta |
| Separación de responsabilidades | La carga y administración de archivos se realiza exclusivamente desde la consola de S3 o mediante el rol IAM `role-ec2-wordpress`, nunca desde el público |
| Complemento con IAM | El rol de instancia EC2 mantiene permisos adicionales de `PutObject`/`ListBucket` para la gestión de medios, documentados en [`../seguridad/iam_minimo_privilegio.md`](../seguridad/iam_minimo_privilegio.md) |

## Alternativa considerada: Orígenes de acceso mediante CloudFront

Como mejora futura (ver [`10-conclusiones.md`](10-conclusiones.md)), se documenta la posibilidad de reemplazar el acceso público directo por una distribución de **Amazon CloudFront** con **Origin Access Control (OAC)**, manteniendo el bucket completamente privado y sirviendo el contenido únicamente a través de la CDN. Esta alternativa no se implementó en la presente entrega por estar fuera del alcance mínimo exigido por el examen, pero queda documentada como una evolución natural de la arquitectura.

## Evidencia

![Política de bucket](../evidencias/s3/politica-bucket.jpg)

*Pestaña "Permisos" del bucket `comercial-nova-media-elroy-vargas`, mostrando "Bloquear todo el acceso público: Desactivado" y la política JSON `PublicReadStaticAssets` que habilita únicamente `s3:GetObject`.*

## Referencias relacionadas

- [`02-configuracion-bucket.md`](02-configuracion-bucket.md)
- [`06-integracion-wordpress.md`](06-integracion-wordpress.md)
- [`../seguridad/iam_minimo_privilegio.md`](../seguridad/iam_minimo_privilegio.md)
