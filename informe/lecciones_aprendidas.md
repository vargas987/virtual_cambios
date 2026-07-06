# Lecciones Aprendidas

## Objetivo

Documentar las lecciones aprendidas durante el desarrollo del caso de estudio, relacionadas con AWS, WordPress, RDS, S3, CloudWatch, costos y seguridad, con fines de reflexión académica y mejora continua.

## Sobre AWS en general

`[COMPLETAR: por ejemplo, la importancia de planificar la arquitectura antes de aprovisionar recursos, o la curva de aprendizaje de la consola de AWS.]`

## Sobre WordPress

`[COMPLETAR: por ejemplo, la relevancia de separar la capa de aplicación de la capa de datos para lograr escalabilidad horizontal.]`

## Sobre Amazon RDS

`[COMPLETAR: por ejemplo, la importancia de configurar correctamente la red privada y las reglas de Security Group antes de intentar la conexión desde la aplicación.]`

## Sobre Amazon S3

La incorporación de Amazon S3 como capa de almacenamiento estático demostró que desacoplar los archivos multimedia del ciclo de vida de las instancias EC2 simplifica notablemente la escalabilidad horizontal: al agregar o reemplazar instancias en el Auto Scaling Group, ninguna sincronización de archivos es necesaria, ya que ambas instancias WordPress consultan el mismo origen externo. También se aprendió que desactivar el Block Public Access no equivale a exponer el bucket por completo, siempre que se acompañe de una bucket policy explícita y mínima (`s3:GetObject` únicamente); la seguridad real depende de la política aplicada, no solo del interruptor de bloqueo público. Finalmente, se confirmó la utilidad de las políticas de ciclo de vida y del versionado para controlar el costo de almacenamiento a largo plazo, especialmente a medida que se acumulan versiones históricas de los objetos. Detalle completo en [`../almacenamiento_estatico/10-conclusiones.md`](../almacenamiento_estatico/10-conclusiones.md).

## Sobre Amazon CloudWatch

`[COMPLETAR: por ejemplo, el valor de definir alarmas antes de que ocurran incidentes, en lugar de reaccionar después de una caída del servicio.]`

## Sobre costos en la nube

`[COMPLETAR: por ejemplo, cómo pequeñas decisiones de dimensionamiento (rightsizing) pueden generar ahorros significativos a escala mensual.]`

## Sobre seguridad

`[COMPLETAR: por ejemplo, la importancia del principio de mínimo privilegio y de nunca exponer bases de datos directamente a Internet.]`

## Sobre el trabajo en equipo y la gestión del proyecto

`[COMPLETAR: por ejemplo, la importancia de documentar decisiones técnicas a medida que se toman, en lugar de al final del proyecto.]`

## Limitaciones del entorno académico

`[COMPLETAR: relacionar con las restricciones documentadas en ../aws/limitaciones_aws_academy.md y cómo se resolvieron o mitigaron.]`

## Referencias relacionadas

- [`../aws/limitaciones_aws_academy.md`](../aws/limitaciones_aws_academy.md)
- [`informe_final_base.md`](informe_final_base.md)
- [`../almacenamiento_estatico/10-conclusiones.md`](../almacenamiento_estatico/10-conclusiones.md)
