# Flujo de una Solicitud de Usuario

## Objetivo

Describir, paso a paso, el recorrido que sigue una solicitud HTTP desde que el usuario ingresa al portal WordPress de Comercial Nova hasta que recibe la respuesta en su navegador.

## Flujo detallado

1. **Resolución de nombre / IP**
   El usuario escribe la URL del portal (`[URL_WORDPRESS]`) o la IP/DNS del balanceador (`[DNS_ALB]`) en su navegador. Si se usa Route 53 (opcional), el DNS resuelve hacia el DNS público del Application Load Balancer.

2. **Salida a Internet**
   La solicitud viaja por Internet hasta llegar al **Internet Gateway** asociado a la VPC de Comercial Nova.

3. **Llegada al Application Load Balancer (ALB)**
   El ALB, ubicado en las subredes públicas, recibe la solicitud en el puerto 80 (HTTP) o 443 (HTTPS). El **Security Group del ALB** valida que el tráfico entrante esté permitido (puertos 80/443 desde cualquier origen).

4. **Evaluación del Target Group**
   El ALB consulta el estado de salud (*health check*) de las instancias EC2 registradas en el Target Group y selecciona una instancia saludable, distribuyendo la carga entre las zonas de disponibilidad AZ-A y AZ-B.

5. **Reenvío a la instancia EC2**
   La solicitud se reenvía a la instancia EC2 seleccionada, ubicada en la subred privada. El **Security Group de EC2** permite el tráfico únicamente si proviene del Security Group del ALB (puerto 80).

6. **Procesamiento en el servidor web**
   Apache o Nginx recibe la solicitud y la entrega al intérprete de PHP, que ejecuta el código de WordPress.

7. **Consulta a la base de datos**
   WordPress, a través de `wp-config.php`, se conecta a la instancia de **Amazon RDS** (MySQL/MariaDB) usando el endpoint privado. El **Security Group de RDS** solo permite conexiones en el puerto 3306 provenientes del Security Group de EC2.

8. **Recuperación de contenido multimedia (si aplica)**
   Si la página solicitada incluye imágenes u otros medios almacenados externamente, WordPress puede recuperar dichos archivos desde el bucket de **Amazon S3** mediante el rol IAM asignado a la instancia.

9. **Generación de la respuesta**
   WordPress construye la página HTML final combinando el contenido de la base de datos, los medios y la plantilla del tema activo.

10. **Retorno de la respuesta**
    La respuesta HTML viaja de vuelta desde la instancia EC2 hacia el ALB, y de este hacia el navegador del usuario a través de Internet.

11. **Registro de métricas**
    Durante todo el proceso, **CloudWatch** recopila métricas de latencia, códigos de respuesta, uso de CPU y conexiones a base de datos, las cuales alimentan el dashboard de monitoreo y las alarmas configuradas.

## Diagrama resumido (Mermaid)

```mermaid
sequenceDiagram
    participant U as Usuario / Navegador
    participant I as Internet Gateway
    participant A as ALB
    participant E as EC2 (WordPress)
    participant R as RDS (MySQL/MariaDB)
    participant S as S3 (medios)
    participant C as CloudWatch

    U->>I: Solicitud HTTP/HTTPS
    I->>A: Reenvía tráfico
    A->>E: Distribuye a instancia saludable
    E->>R: Consulta de datos (wp-config.php)
    R-->>E: Resultado de la consulta
    E->>S: Solicitud de medios (si aplica)
    S-->>E: Archivo multimedia
    E-->>A: Página HTML generada
    A-->>U: Respuesta al navegador
    E-->>C: Métricas de CPU / latencia
    R-->>C: Métricas de conexiones / almacenamiento
    A-->>C: Métricas de request count / 5XX
```

## Evidencia requerida

- `[CAPTURA_AQUI]` Captura del navegador mostrando el sitio WordPress cargado correctamente.
- `[CAPTURA_AQUI]` Captura de los logs de acceso del ALB o de CloudWatch mostrando la solicitud procesada.
