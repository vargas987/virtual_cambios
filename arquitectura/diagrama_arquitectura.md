# Diagrama de Arquitectura

## Objetivo

Representar de forma visual y textual la arquitectura propuesta en AWS para el despliegue de WordPress de **Comercial Nova**, mostrando la segmentación de red, los componentes de cómputo, base de datos, almacenamiento y monitoreo, así como el flujo de tráfico entre zonas de disponibilidad.

## Descripción textual de la arquitectura

La solución se despliega sobre una **VPC** propia con dos zonas de disponibilidad (AZ-A y AZ-B) para garantizar alta disponibilidad. Cada zona contiene una **subred pública** y una **subred privada**:

- **Subredes públicas (AZ-A y AZ-B):** alojan el **Application Load Balancer (ALB)**, que recibe el tráfico HTTP/HTTPS proveniente de Internet a través del **Internet Gateway**.
- **Subredes privadas (AZ-A y AZ-B):** alojan las instancias **EC2** con el stack de WordPress (Apache/Nginx + PHP) y la instancia **Amazon RDS** (MySQL/MariaDB). Estas subredes no tienen ruta directa a Internet, lo que reduce la superficie de ataque.
- El **Auto Scaling Group** administra las instancias EC2 distribuidas entre ambas zonas, agregando o eliminando instancias según la métrica de CPU.
- El bucket **S3** almacena medios, respaldos y logs, fuera de la VPC pero accedido mediante políticas IAM restringidas.
- **CloudWatch** recopila métricas de EC2, RDS y ALB, y dispara alarmas operacionales.
- Los **Security Groups** controlan el tráfico permitido entre capas: Internet → ALB, ALB → EC2, EC2 → RDS.

## Diagrama (Mermaid)

```mermaid
flowchart TD
    Usuario["Usuario / Navegador"] --> Internet["Internet"]
    Internet --> IGW["Internet Gateway"]

    subgraph VPC["VPC - Comercial Nova (10.0.0.0/16)"]
        IGW --> ALB["Application Load Balancer<br/>(Subredes Públicas)"]

        subgraph AZA["Zona de Disponibilidad A"]
            SubPubA["Subred Pública A"]
            SubPrivA["Subred Privada A"]
            EC2A["EC2 WordPress #1<br/>Apache/Nginx + PHP"]
            SubPrivA --> EC2A
        end

        subgraph AZB["Zona de Disponibilidad B"]
            SubPubB["Subred Pública B"]
            SubPrivB["Subred Privada B"]
            EC2B["EC2 WordPress #2<br/>Apache/Nginx + PHP"]
            SubPrivB --> EC2B
        end

        ALB -->|"SG-ALB: 80/443 desde Internet"| SubPubA
        ALB -->|"SG-ALB: 80/443 desde Internet"| SubPubB
        SubPubA --> ALB
        ALB -->|"SG-EC2: 80 solo desde ALB"| EC2A
        ALB -->|"SG-EC2: 80 solo desde ALB"| EC2B

        EC2A -->|"SG-RDS: 3306 solo desde SG-EC2"| RDS[("Amazon RDS<br/>MySQL/MariaDB<br/>Multi-AZ")]
        EC2B -->|"SG-RDS: 3306 solo desde SG-EC2"| RDS

        ASG["Auto Scaling Group<br/>(política por CPU)"] -.-> EC2A
        ASG -.-> EC2B
    end

    EC2A -->|"HTTPS / IAM Role"| S3["Amazon S3<br/>Medios / Backups / Logs"]
    EC2B -->|"HTTPS / IAM Role"| S3

    EC2A --> CW["Amazon CloudWatch<br/>Dashboard + Alarmas"]
    EC2B --> CW
    RDS --> CW
    ALB --> CW

    CW --> SNS["Notificación operacional<br/>(correo / SNS)"]
```

## Elementos clave representados

| Elemento | Representación en el diagrama | Justificación |
|---|---|---|
| VPC | Contenedor principal | Aislamiento lógico de red del proyecto |
| Subred pública | AZ-A y AZ-B | Aloja el ALB, único punto de entrada desde Internet |
| Subred privada | AZ-A y AZ-B | Aloja EC2 y RDS, sin exposición directa a Internet |
| Internet Gateway | Punto de entrada | Permite tráfico entrante/saliente de la VPC |
| ALB | Distribuidor de tráfico | Balancea carga entre instancias EC2 en ambas zonas |
| Auto Scaling Group | Gestión de instancias | Ajusta la cantidad de EC2 según demanda de CPU |
| RDS | Base de datos gestionada | Motor de datos de WordPress, en subred privada |
| S3 | Almacenamiento externo | Medios, backups y logs fuera de la VPC |
| CloudWatch | Observabilidad | Métricas y alarmas de EC2, RDS y ALB |

## Flujo específico de almacenamiento estático (Amazon S3)

Como extensión de la arquitectura para la variante WordPress + Amazon S3, el siguiente diagrama resume el recorrido simplificado de una solicitud que involucra contenido estático, desde el usuario hasta el bucket S3:

```mermaid
flowchart LR
    Usuarios["Usuarios"] --> ALB["Application Load Balancer"]
    ALB --> EC2["EC2 WordPress<br/>(2 instancias)"]
    EC2 --> RDS[("Amazon RDS<br/>MySQL")]
    EC2 -->|"URLs públicas HTTPS<br/>(GetObject)"| S3["Amazon S3<br/>comercial-nova-media-elroy-vargas"]
```

**Explicación del flujo:**

1. El **usuario** solicita una página del portal a través del **Application Load Balancer**.
2. El ALB distribuye la solicitud hacia una de las dos **instancias EC2** con WordPress, saludable según el health check del Target Group.
3. WordPress consulta **Amazon RDS** para obtener el contenido dinámico de la entrada solicitada (texto, metadatos, referencias a medios).
4. El HTML generado incluye **URLs públicas de Amazon S3** (bucket `comercial-nova-media-elroy-vargas`) para las imágenes, el PDF y la hoja de estilos de la entrada.
5. El **navegador del usuario** descarga estos archivos estáticos **directamente desde S3**, sin que dicha descarga transite nuevamente por el ALB ni por las instancias EC2, reduciendo la carga de la capa de cómputo.

El detalle completo de la configuración del bucket, su política de acceso y la integración con WordPress se documenta en [`../almacenamiento_estatico/`](../almacenamiento_estatico/).

## Evidencia requerida

- `[CAPTURA_AQUI]` Captura del mapa de recursos de la VPC (VPC Resource Map) mostrando subredes públicas y privadas.
- `[CAPTURA_AQUI]` Captura de la consola de EC2 mostrando ambas instancias en zonas de disponibilidad distintas.
- `[CAPTURA_AQUI]` Captura del Target Group del ALB con los dos targets en estado *healthy*.
- Evidencias del bucket S3 y su integración con WordPress: ver [`../evidencias/s3/README.md`](../evidencias/s3/README.md).

> **Nota:** Si el laboratorio de AWS Academy no permite crear una VPC personalizada, documentar esta limitación en `aws/limitaciones_aws_academy.md` y utilizar la VPC por defecto, ajustando el diagrama en consecuencia.
