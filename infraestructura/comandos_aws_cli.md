# Comandos de Referencia — AWS CLI

## Objetivo

Recopilar comandos de AWS CLI útiles para listar, verificar y auditar los recursos desplegados para el proyecto Comercial Nova. Todos los comandos usan placeholders que deben reemplazarse por los valores reales del entorno.

> **Requisito previo:** tener AWS CLI configurado con `aws configure` y credenciales temporales de AWS Academy (Access Key, Secret Key y Session Token).

## EC2

Listar instancias EC2 del proyecto:

```bash
aws ec2 describe-instances \
  --filters "Name=tag:Project,Values=comercial-nova" \
  --query "Reservations[].Instances[].{ID:InstanceId,Estado:State.Name,IP:PublicIpAddress,AZ:Placement.AvailabilityZone}" \
  --output table \
  --region [REGION_AWS]
```

Verificar el estado de un Security Group:

```bash
aws ec2 describe-security-groups \
  --group-ids [ID_SECURITY_GROUP] \
  --region [REGION_AWS]
```

## S3

Listar buckets disponibles:

```bash
aws s3 ls
```

Listar el contenido del bucket del proyecto:

```bash
aws s3 ls s3://[NOMBRE_BUCKET]/ --recursive
```

Verificar el estado de versionado del bucket:

```bash
aws s3api get-bucket-versioning --bucket [NOMBRE_BUCKET]
```

## RDS

Listar instancias RDS y su estado:

```bash
aws rds describe-db-instances \
  --query "DBInstances[].{ID:DBInstanceIdentifier,Estado:DBInstanceStatus,Endpoint:Endpoint.Address}" \
  --output table \
  --region [REGION_AWS]
```

Verificar la ventana de respaldo automático:

```bash
aws rds describe-db-instances \
  --db-instance-identifier [ID_INSTANCIA_RDS] \
  --query "DBInstances[0].{VentanaBackup:PreferredBackupWindow,RetencionDias:BackupRetentionPeriod}" \
  --region [REGION_AWS]
```

## CloudWatch

Listar alarmas configuradas:

```bash
aws cloudwatch describe-alarms \
  --query "MetricAlarms[].{Nombre:AlarmName,Estado:StateValue,Metrica:MetricName}" \
  --output table \
  --region [REGION_AWS]
```

Consultar métricas de CPU de una instancia EC2:

```bash
aws cloudwatch get-metric-statistics \
  --namespace AWS/EC2 \
  --metric-name CPUUtilization \
  --dimensions Name=InstanceId,Value=[ID_INSTANCIA_EC2] \
  --start-time [FECHA_INICIO] \
  --end-time [FECHA_FIN] \
  --period 300 \
  --statistics Average \
  --region [REGION_AWS]
```

## Elastic Load Balancing

Listar balanceadores de carga:

```bash
aws elbv2 describe-load-balancers \
  --query "LoadBalancers[].{Nombre:LoadBalancerName,DNS:DNSName,Estado:State.Code}" \
  --output table \
  --region [REGION_AWS]
```

Verificar el estado de salud de los targets:

```bash
aws elbv2 describe-target-health \
  --target-group-arn [ARN_TARGET_GROUP] \
  --region [REGION_AWS]
```

## Auto Scaling

Listar Auto Scaling Groups:

```bash
aws autoscaling describe-auto-scaling-groups \
  --query "AutoScalingGroups[].{Nombre:AutoScalingGroupName,Deseado:DesiredCapacity,Minimo:MinSize,Maximo:MaxSize}" \
  --output table \
  --region [REGION_AWS]
```

## IAM

Listar políticas adjuntas a un rol:

```bash
aws iam list-attached-role-policies --role-name [NOMBRE_ROL]
```

## Buenas prácticas de uso de estos comandos

- Nunca incluir Access Keys ni Session Tokens en este archivo ni en ningún commit del repositorio.
- Ejecutar los comandos únicamente con credenciales temporales otorgadas por AWS Academy.
- Usar `--region [REGION_AWS]` de forma explícita para evitar operar sobre una región incorrecta.
