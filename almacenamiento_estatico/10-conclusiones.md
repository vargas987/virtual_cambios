# Conclusiones del Almacenamiento Estático en S3

## Objetivo

Cerrar la documentación del componente de almacenamiento estático resumiendo los beneficios obtenidos, las lecciones aprendidas, las limitaciones encontradas y la proyección de escalabilidad futura de esta parte de la arquitectura.

## Beneficios obtenidos

1. **Separación efectiva de responsabilidades:** los archivos estáticos de Comercial Nova (logo, portada, catálogo y CSS de demostración) quedaron completamente desacoplados del ciclo de vida de las instancias EC2, reforzando el diseño de alta disponibilidad ya existente en la arquitectura (ALB + 2 instancias WordPress).
2. **Integración funcional validada:** se comprobó de extremo a extremo que WordPress puede referenciar y servir contenido directamente desde URLs de Amazon S3, con los tres tipos de activos exigidos por el examen (imagen, PDF y logo) accesibles públicamente.
3. **Seguridad por diseño:** el acceso público se habilitó de forma explícita y acotada (`s3:GetObject` únicamente), evitando tanto un bucket completamente abierto como uno completamente inaccesible que hubiera impedido cumplir el requisito de integración.
4. **Protección de datos incorporada:** el versionado y el cifrado SSE-S3 quedaron activos desde el momento de la creación del bucket, sin costo ni complejidad operativa adicional relevante.

## Lecciones aprendidas

- **La unicidad global del nombre de bucket** obliga a planificar convenciones de nombres desde el inicio del proyecto (en este caso, incorporar un identificador del estudiante evitó colisiones con buckets de otros equipos usando el mismo caso de estudio).
- **Desactivar el Block Public Access no es sinónimo de inseguridad**, siempre que se acompañe de una bucket policy explícita y mínima; la seguridad efectiva depende de la política aplicada, no únicamente del interruptor de bloqueo público.
- **El versionado tiene implicancias de costo a largo plazo** si no se combina con una política de ciclo de vida, ya que las versiones no vigentes de los objetos continúan ocupando espacio facturable indefinidamente.
- **La integración manual de URLs es viable para un alcance académico acotado**, pero evidenció la necesidad de automatización (plugins de offloading) para cualquier escenario con un volumen de medios mayor al de esta demostración.

## Limitaciones identificadas

| Limitación | Contexto |
|---|---|
| Entorno de AWS Academy | Algunas configuraciones avanzadas (como AWS KMS con claves administradas por el cliente, o Amazon CloudFront con dominios personalizados) pueden estar restringidas por los permisos del laboratorio; ver [`../aws/limitaciones_aws_academy.md`](../aws/limitaciones_aws_academy.md) |
| Ausencia de CDN | Al no incorporarse CloudFront en esta entrega, la latencia de entrega de los archivos depende directamente de la distancia del usuario final a la región `us-east-1` |
| Integración manual con WordPress | El reemplazo de URLs se realizó de forma manual para los archivos de demostración, lo cual no escala eficientemente a un volumen de medios de producción |
| MFA Delete deshabilitado | Se prioriza la simplicidad operativa del laboratorio sobre una capa adicional de protección contra eliminación de versiones |

## Escalabilidad futura

1. **Amazon CloudFront:** incorporar una distribución CDN delante del bucket, cerrando el acceso público directo mediante Origin Access Control (OAC) y reduciendo la latencia de entrega global mediante los *edge locations* de AWS.
2. **Automatización con plugin de offloading:** adoptar un plugin de WordPress que sincronice automáticamente la biblioteca de medios completa hacia S3, eliminando la edición manual de URLs.
3. **Política de ciclo de vida (Lifecycle):** transicionar automáticamente versiones antiguas y objetos de baja frecuencia de acceso hacia S3 Standard-IA o Glacier, conforme el volumen de medios de Comercial Nova crezca.
4. **Replicación entre regiones:** para una operación multi-región de Comercial Nova, replicar el bucket hacia una segunda región mejoraría la resiliencia ante incidentes regionales.
5. **Integración con AWS WAF y CloudFront:** en caso de habilitar una CDN, sumar reglas de WAF sobre la distribución protegería contra abuso o *scraping* masivo del contenido estático.

## Cierre

La incorporación de Amazon S3 como capa de almacenamiento estático completa el requisito diferenciador de esta variante del examen final, demostrando de forma práctica cómo desacoplar el contenido multimedia de la capa de cómputo en una arquitectura WordPress de alta disponibilidad, sin comprometer la seguridad, el costo ni la simplicidad operativa del proyecto.

## Referencias relacionadas

- [`08-beneficios.md`](08-beneficios.md)
- [`09-buenas-practicas.md`](09-buenas-practicas.md)
- [`../informe/lecciones_aprendidas.md`](../informe/lecciones_aprendidas.md)
- [`../aws/limitaciones_aws_academy.md`](../aws/limitaciones_aws_academy.md)
