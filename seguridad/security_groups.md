# Security Groups

## Objetivo

Documentar las reglas de entrada (inbound) y salida (outbound) de cada Security Group utilizado en la arquitectura, garantizando que el tráfico permitido sea el mínimo necesario entre capas.

## SG-ALB (Application Load Balancer)

### Inbound

| Puerto | Protocolo | Origen | Descripción |
|---|---|---|---|
| 80 | TCP | `0.0.0.0/0` | Tráfico HTTP desde Internet |
| 443 | TCP | `0.0.0.0/0` | Tráfico HTTPS desde Internet (si se configura certificado SSL/TLS) |

### Outbound

| Puerto | Protocolo | Destino | Descripción |
|---|---|---|---|
| 80 | TCP | `sg-ec2` | Reenvío de tráfico hacia las instancias EC2 |

## SG-EC2 (Instancias WordPress)

### Inbound

| Puerto | Protocolo | Origen | Descripción |
|---|---|---|---|
| 80 | TCP | `sg-alb` | Tráfico HTTP únicamente desde el balanceador |
| 22 | TCP | `[IP_PUBLICA_EC2]/32` (IP del estudiante) | Acceso SSH restringido |

### Outbound

| Puerto | Protocolo | Destino | Descripción |
|---|---|---|---|
| 3306 | TCP | `sg-rds` | Conexión a la base de datos RDS |
| 443 | TCP | `0.0.0.0/0` | Acceso a S3 y actualizaciones de paquetes vía HTTPS |

## SG-RDS (Amazon RDS)

### Inbound

| Puerto | Protocolo | Origen | Descripción |
|---|---|---|---|
| 3306 | TCP | `sg-ec2` | Conexión exclusiva desde las instancias de aplicación |

### Outbound

| Puerto | Protocolo | Destino | Descripción |
|---|---|---|---|
| Todos | Todos | `0.0.0.0/0` (regla por defecto) | Tráfico de salida estándar de RDS; puede restringirse aún más si se requiere |

## Principios de diseño aplicados

1. **Ningún Security Group permite tráfico irrestricto de entrada salvo el ALB en los puertos web (80/443).**
2. **El acceso SSH a EC2 está limitado a la IP pública del estudiante**, evitando exposición global del puerto 22.
3. **RDS nunca es accesible directamente desde Internet**; solo acepta conexiones desde el Security Group de las instancias EC2.
4. **La comunicación entre capas se referencia por Security Group (no por IP o CIDR)**, lo cual mantiene las reglas válidas aunque cambien las direcciones IP internas.

## Evidencia requerida

- `[CAPTURA_AQUI]` Reglas inbound/outbound de `sg-alb`.
- `[CAPTURA_AQUI]` Reglas inbound/outbound de `sg-ec2`.
- `[CAPTURA_AQUI]` Reglas inbound/outbound de `sg-rds`.
