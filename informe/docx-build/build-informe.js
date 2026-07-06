const path = require("path");
const sizeOf = require("image-size").imageSize;
const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType,
  Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle,
  PageBreak, TableOfContents, Header, Footer, PageNumber, VerticalAlign,
  convertInchesToTwip, LevelFormat, NumberFormat, fs, ImageRun,
  C, FONT_TITLE, FONT_BODY,
  h1, h2, h3, p, bullet, chapterSeparator, box, imagePlaceholder, imageFigure, codeBox,
  dataTable, spacer, pageBreak,
} = require("./helpers");

const IMG_DIR = path.join(__dirname, "..", "..", "images");
const S3_IMG_DIR = path.join(__dirname, "..", "..", "evidencias", "s3");

function figureFromDir(dir, fileName, caption, maxWidth = 500) {
  const filePath = path.join(dir, fileName);
  const buf = fs.readFileSync(filePath);
  const dim = sizeOf(buf);
  const width = maxWidth;
  const height = Math.round(maxWidth * (dim.height / dim.width));
  return imageFigure(filePath, width, height, caption);
}

function figureAuto(fileName, caption, maxWidth = 500) {
  return figureFromDir(IMG_DIR, fileName, caption, maxWidth);
}

function figureS3(fileName, caption, maxWidth = 500) {
  return figureFromDir(S3_IMG_DIR, fileName, caption, maxWidth);
}

// ───────────────────────── PORTADA ─────────────────────────

const portada = [
  spacer(600),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    children: [new TextRun({ text: "UNIVERSIDAD PERUANA UNIÓN", bold: true, color: C.verdeNoche, font: FONT_TITLE, size: 34 })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 120 },
    children: [new TextRun({ text: "Escuela Profesional de Ingeniería de Sistemas", color: C.verdeBosque, font: FONT_TITLE, size: 26 })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 60 },
    children: [new TextRun({ text: "Curso: Virtualización de Servicios Tecnológicos", color: C.verdeBosque, font: FONT_TITLE, size: 24 })],
  }),
  spacer(700),
  new Table({
    width: { size: 9638, type: WidthType.DXA },
    columnWidths: [9638],
    borders: {
      top: { style: BorderStyle.SINGLE, size: 6, color: C.dorado },
      bottom: { style: BorderStyle.SINGLE, size: 6, color: C.dorado },
      left: { style: BorderStyle.SINGLE, size: 6, color: C.dorado },
      right: { style: BorderStyle.SINGLE, size: 6, color: C.dorado },
    },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: 9638, type: WidthType.DXA },
            shading: { type: ShadingType.CLEAR, fill: C.verdeNoche },
            verticalAlign: VerticalAlign.CENTER,
            margins: { top: 500, bottom: 500, left: 400, right: 400 },
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [new TextRun({ text: "EXAMEN FINAL", bold: true, color: C.dorado, font: FONT_TITLE, size: 24 })],
              }),
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 160 },
                children: [new TextRun({ text: "Implementación de WordPress en AWS con Amazon S3", bold: true, color: C.blanco, font: FONT_TITLE, size: 38 })],
              }),
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 120 },
                children: [new TextRun({ text: "Variante: WordPress + Amazon S3 (Almacenamiento Estático)", italics: true, color: C.dorado, font: FONT_TITLE, size: 22 })],
              }),
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 160 },
                children: [new TextRun({ text: "Empresa: Comercial Nova", italics: true, color: C.menta, font: FONT_TITLE, size: 26 })],
              }),
            ],
          }),
        ],
      }),
    ],
  }),
  spacer(700),
  dataTable(
    ["Campo", "Detalle"],
    [
      ["Integrante(s)", "[NOMBRE_ESTUDIANTE] — [CODIGO]"],
      ["Docente", "[COMPLETAR]"],
      ["Región de AWS", "[REGION_AWS]"],
      ["Fecha de entrega", "[FECHA]"],
      ["Repositorio", "https://github.com/EliazarNoaLlas/comercial-nova-wordpress-aws"],
    ],
    [3200, 6438]
  ),
  pageBreak(),
];

// ───────────────────────── CAPÍTULO 1: RESUMEN EJECUTIVO ─────────────────────────

const cap1 = [
  chapterSeparator(1, "Resumen Ejecutivo"),
  spacer(200),
  p("El presente informe documenta la implementación de una solución de WordPress en la nube de AWS para la empresa Comercial Nova, cubriendo los componentes de cómputo, red, almacenamiento, base de datos, seguridad, alta disponibilidad, monitoreo y análisis de costos. La solución fue diseñada y desplegada utilizando el entorno de laboratorio de AWS Academy, aplicando buenas prácticas de arquitectura cloud y principios de seguridad de mínimo privilegio."),
  p("El equipo actuó como consultor de infraestructura, entregando una arquitectura funcional, segura y escalable, respaldada con evidencia técnica real de cada uno de los servicios de AWS involucrados: Amazon VPC, Amazon EC2, Amazon RDS, Amazon S3, Application Load Balancer, Auto Scaling Group, IAM y Amazon CloudWatch."),
  box("RESULTADO GENERAL", "El portal de Comercial Nova fue desplegado exitosamente sobre WordPress, con acceso funcional al sitio público y al panel de administración, sustentado con evidencia de cada componente de la arquitectura propuesta.", "evidencia"),
];

// ───────────────────────── CAPÍTULO 2: INTRODUCCIÓN ─────────────────────────

const cap2 = [
  pageBreak(),
  chapterSeparator(2, "Introducción"),
  spacer(200),
  p("Comercial Nova es una empresa en crecimiento que requiere modernizar su presencia digital mediante un portal web corporativo basado en WordPress. Ante la necesidad de mejorar disponibilidad, seguridad, escalabilidad y control de costos, el equipo técnico solicitó una solución funcional y demostrable en AWS."),
  p("Este informe presenta el proceso de diseño, implementación y validación de dicha solución, actuando el equipo redactor como consultor de infraestructura cloud, aplicando los criterios de evaluación establecidos por el curso de Virtualización de Servicios Tecnológicos de la Universidad Peruana Unión."),
];

// ───────────────────────── CAPÍTULO 3: CONTEXTO DEL CASO ─────────────────────────

const cap3 = [
  pageBreak(),
  chapterSeparator(3, "Contexto del Caso"),
  spacer(200),
  p("Comercial Nova requiere una solución en la nube que permita alojar WordPress de forma segura, funcional y escalable. Para ello se propone una arquitectura basada en servicios de AWS, integrando cómputo, red, almacenamiento, base de datos, seguridad, monitoreo y análisis de costos."),
  h3("Problema principal"),
  p("La empresa necesita implementar un portal web corporativo y de contenidos usando WordPress en AWS, buscando mejorar disponibilidad, seguridad, escalabilidad, control de costos, monitoreo, gestión de base de datos, almacenamiento, y red y cómputo en la nube."),
  h3("Servicios AWS considerados para la solución"),
  dataTable(
    ["Componente", "Servicio AWS recomendado", "Función"],
    [
      ["Cómputo", "EC2", "Servidor donde se instala WordPress"],
      ["Sistema operativo", "Amazon Linux / Ubuntu", "Base del servidor"],
      ["Base de datos", "Amazon RDS (MySQL/MariaDB)", "Almacenar datos de WordPress"],
      ["Red", "VPC, Subnet, Internet Gateway", "Permitir conexión segura a internet"],
      ["Seguridad", "Security Groups", "Controlar puertos HTTP, HTTPS y SSH"],
      ["Almacenamiento", "EBS", "Disco del servidor"],
      ["Archivos multimedia", "S3", "Almacenamiento estático de imágenes, PDF y CSS (bucket comercial-nova-media-elroy-vargas)"],
      ["Monitoreo", "CloudWatch", "Ver CPU, red, disco y alarmas"],
      ["Costos", "AWS Cost Explorer / Billing", "Analizar consumo estimado"],
      ["Dominio", "Route 53 (opcional)", "Asociar dominio al sitio"],
      ["Certificado SSL", "ACM (opcional)", "Activar HTTPS"],
    ],
    [2400, 3400, 3838]
  ),
];

// ───────────────────────── CAPÍTULO 4: OBJETIVOS ─────────────────────────

const cap4 = [
  pageBreak(),
  chapterSeparator(4, "Objetivos"),
  spacer(200),
  h3("Objetivo general"),
  p("Implementar una solución funcional de WordPress en AWS para Comercial Nova, considerando cómputo, red, almacenamiento, base de datos, seguridad, monitoreo y control de costos."),
  h3("Objetivos específicos"),
  bullet("Crear una instancia EC2 para alojar WordPress."),
  bullet("Configurar la red y las reglas de seguridad necesarias."),
  bullet("Instalar Apache, PHP, MySQL/MariaDB y WordPress."),
  bullet("Crear una base de datos para el portal web."),
  bullet("Configurar el acceso al sitio desde el navegador."),
  bullet("Implementar monitoreo básico con CloudWatch."),
  bullet("Analizar los costos aproximados de la solución."),
  bullet("Presentar evidencias de funcionamiento mediante capturas."),
];

// ───────────────────────── CAPÍTULO 5: REQUERIMIENTOS TÉCNICOS ─────────────────────────

const cap5 = [
  pageBreak(),
  chapterSeparator(5, "Requerimientos Técnicos"),
  spacer(200),
  p("El examen final exige el cumplimiento de los siguientes requisitos técnicos mínimos, agrupados por dominio:"),
  dataTable(
    ["Dominio", "Requisito mínimo"],
    [
      ["Cómputo", "2 instancias EC2 para la capa WordPress, stack Linux + Apache/Nginx + PHP, endurecimiento SSH"],
      ["Red", "VPC segmentada, subred pública y privada, Internet Gateway, tablas de rutas, Security Groups"],
      ["Almacenamiento", "Bucket S3 para medios/respaldos/logs, versionado o ciclo de vida, política de acceso segura"],
      ["Base de datos", "RDS MySQL/MariaDB, acceso solo desde EC2, backup automático, subred privada"],
      ["Alta disponibilidad", "2 EC2 en distintas AZ, Application Load Balancer, Auto Scaling Group por CPU"],
      ["Seguridad", "IAM de mínimo privilegio, Security Groups, S3/RDS sin acceso público, cifrado, hardening"],
      ["Monitoreo", "Dashboard CloudWatch (EC2, RDS, ALB), alarma operacional documentada"],
      ["Costos", "Estimación mensual, comparación inicial vs. optimizada, 3+ acciones de optimización"],
    ],
    [2400, 7238]
  ),
];

// ───────────────────────── CAPÍTULO 6: ARQUITECTURA PROPUESTA ─────────────────────────

const cap6 = [
  pageBreak(),
  chapterSeparator(6, "Arquitectura Propuesta"),
  spacer(200),
  p("La solución se despliega sobre una VPC propia con dos zonas de disponibilidad, cada una con una subred pública y una subred privada. Las subredes públicas alojan el Application Load Balancer, mientras que las subredes privadas alojan las instancias EC2 con WordPress y la instancia RDS, sin exposición directa a Internet."),
  ...figureAuto("imagen_vpc.jpg", "Figura 1. Consola de Amazon VPC configurada para el proyecto Comercial Nova."),
  h3("Flujo resumido de la solicitud"),
  p("Usuario → Internet → Internet Gateway → Application Load Balancer → Instancias EC2 (WordPress) → Amazon RDS (privado) → Amazon S3 (medios) → Amazon CloudWatch (monitoreo)."),
  box("NOTA TÉCNICA", "El detalle completo del diagrama de arquitectura (formato Mermaid) y la justificación técnica de cada servicio se encuentran documentados en el repositorio, en las carpetas arquitectura/.", "nota"),
];

// ───────────────────────── CAPÍTULO 7: SERVICIOS AWS UTILIZADOS ─────────────────────────

const cap7 = [
  pageBreak(),
  chapterSeparator(7, "Servicios AWS Utilizados"),
  spacer(200),
  dataTable(
    ["Servicio", "Función", "Justificación"],
    [
      ["Amazon VPC", "Aislar la red del proyecto", "Segmentación de red y control de tráfico entre capas"],
      ["EC2", "Alojar el stack de WordPress", "Cómputo flexible, compatible con Auto Scaling"],
      ["Amazon RDS", "Base de datos de WordPress", "Motor gestionado, reduce carga operativa, backups automáticos"],
      ["Amazon S3", "Medios, respaldos y logs", "Almacenamiento duradero y económico fuera de la VPC"],
      ["Application Load Balancer", "Distribuir tráfico HTTP/HTTPS", "Alta disponibilidad y balanceo entre EC2"],
      ["Auto Scaling Group", "Escalar la capa de cómputo", "Escalabilidad automática ante cambios de demanda"],
      ["IAM", "Control de acceso y permisos", "Principio de mínimo privilegio"],
      ["CloudWatch", "Monitoreo y alertas", "Observabilidad y respuesta operativa temprana"],
    ],
    [2400, 3400, 3838]
  ),
];

// ───────────────────────── CAPÍTULO 8: IMPLEMENTACIÓN PASO A PASO ─────────────────────────

const cap8 = [
  pageBreak(),
  chapterSeparator(8, "Implementación Paso a Paso"),
  spacer(200),
  h3("Paso 1: Creación de la VPC"),
  p("Se creó la VPC vpc-comercial-nova con el bloque CIDR 10.0.0.0/16, base de la segmentación de red del proyecto."),
  h3("Paso 2: Creación de subredes"),
  p("Se configuraron subredes públicas y privadas distribuidas en dos zonas de disponibilidad."),
  ...figureAuto("GRUPO_SUBREDES_Completo.jpg", "Figura 2. Subredes públicas y privadas creadas dentro de la VPC del proyecto."),
  h3("Paso 3: Configuración de subred para la base de datos"),
  p("Se definió la subred privada destinada a la instancia de base de datos administrada, asegurando que no cuente con ruta directa a Internet."),
  ...figureAuto("formulario_CrearSubred_AuroraRDS.jpg", "Figura 3. Formulario de creación de subred para la instancia de base de datos."),
  h3("Paso 4: Instalación de WordPress sobre EC2"),
  p("Se instalaron Apache, PHP y WordPress sobre instancias EC2 en Amazon Linux, siguiendo el procedimiento documentado en infraestructura/scripts/install-wordpress-amazon-linux.sh."),
  ...figureAuto("03-ec2-running.png", "Figura 4. Instancias EC2 en estado running, alojando el stack de WordPress."),
  h3("Paso 5: Configuración de la base de datos RDS"),
  p("Se aprovisionó la instancia RDS en subred privada, con backups automáticos habilitados y acceso restringido exclusivamente desde las instancias EC2."),
  ...figureAuto("04-rds-disponible.png", "Figura 5. Instancia de Amazon RDS en estado available."),
  ...figureAuto("base_Datos.png", "Figura 6. Detalle de la base de datos de WordPress alojada en RDS."),
  h3("Paso 6: Creación del bucket S3"),
  p("Se creó el bucket de almacenamiento para medios y respaldos, con bloqueo total de acceso público y versionado habilitado."),
  ...figureAuto("03-s3-bucket-creado.png.jpg", "Figura 7. Bucket S3 creado para el almacenamiento de medios y respaldos."),
  h3("Paso 7: Configuración del Application Load Balancer y Auto Scaling"),
  p("Se configuró el Application Load Balancer y el Target Group correspondiente, junto con el Auto Scaling Group asociado a la política de escalado por CPU."),
  ...figureAuto("videncia del listener configurado puerto 80 443.png", "Figura 8. Listener del Application Load Balancer configurado en los puertos 80 y 443."),
  ...figureAuto("Evidencia del Target Group con instancias saludable.png", "Figura 9. Target Group del ALB con las instancias EC2 en estado saludable (healthy)."),
  ...figureAuto("Evidencia de la configuración de capacida.png", "Figura 10. Configuración de capacidad del Auto Scaling Group (mínimo, deseado, máximo)."),
];

// ───────────────────────── CAPÍTULO 9: ALMACENAMIENTO ESTÁTICO EN AMAZON S3 ─────────────────────────

const capS3 = [
  pageBreak(),
  chapterSeparator(9, "Almacenamiento Estático en Amazon S3"),
  spacer(200),
  p("Como requisito diferenciador de la variante WordPress + Amazon S3 del examen final, se implementó un bucket de Amazon S3 dedicado al almacenamiento de archivos estáticos del portal (imágenes, documentos PDF y hojas de estilo), desacoplando estos activos del ciclo de vida de las instancias EC2 y del Auto Scaling Group."),
  h3("Configuración del bucket"),
  dataTable(
    ["Propiedad", "Valor"],
    [
      ["Nombre del bucket", "comercial-nova-media-elroy-vargas"],
      ["Región", "us-east-1 (N. Virginia)"],
      ["Fecha de creación", "6 Jul 2026, 6:24:16 AM -05"],
      ["Versionado", "Habilitado"],
      ["Cifrado", "SSE-S3 (AES-256)"],
      ["Bloqueo de acceso público", "Desactivado, con bucket policy de lectura mínima"],
      ["Prefijo de objetos", "comercial_nova_s3_assets/"],
    ],
    [3400, 6238]
  ),
  ...figureS3("bucket-creado.jpg", "Figura 24. Bucket comercial-nova-media-elroy-vargas creado en us-east-1, con los objetos cargados bajo el prefijo comercial_nova_s3_assets/."),
  h3("Versionado y cifrado"),
  p("El versionado se habilitó para proteger los archivos ante sobrescrituras o eliminaciones accidentales, conservando todas las versiones históricas de cada objeto. El cifrado en reposo se aplica mediante SSE-S3 (AES-256), administrado íntegramente por Amazon S3 sin costo ni complejidad adicional."),
  ...figureS3("versionado.jpg", "Figura 25. Propiedades del bucket mostrando el control de versiones habilitado."),
  h3("Política de acceso de mínimo privilegio"),
  p("Se configuró una bucket policy explícita que habilita únicamente la acción s3:GetObject de forma pública, sin conceder capacidad de listar el bucket ni de escribir o eliminar objetos. El bloqueo total de acceso público se desactivó de forma acotada y consciente, exclusivamente para permitir la lectura de los archivos de marketing del sitio."),
  codeBox([
    "{",
    '  "Version": "2012-10-17",',
    '  "Statement": [',
    "    {",
    '      "Sid": "PublicReadStaticAssets",',
    '      "Effect": "Allow",',
    '      "Principal": "*",',
    '      "Action": "s3:GetObject",',
    '      "Resource": "arn:aws:s3:::comercial-nova-media-elroy-vargas/*"',
    "    }",
    "  ]",
    "}",
  ]),
  ...figureS3("politica-bucket.jpg", "Figura 26. Bucket policy PublicReadStaticAssets y estado del bloqueo de acceso público."),
  h3("Integración con WordPress"),
  p("Los archivos cargados se referenciaron directamente mediante sus URLs públicas de S3 en el contenido de WordPress, en lugar de almacenarse en wp-content/uploads/. Se validaron los tres tipos de activos exigidos por el examen (imagen, PDF y un tercer asset, la hoja de estilos)."),
  dataTable(
    ["Archivo", "Tipo", "Tamaño"],
    [
      ["logo-comercial-nova.png", "Imagen", "5.8 KB"],
      ["portada-comercial-nova.jpg", "Imagen", "35.8 KB"],
      ["catalogo-comercial-nova.pdf", "Documento", "2.1 KB"],
      ["estilos-demo-comercial-nova.css", "Hoja de estilos", "276 B"],
    ],
    [4400, 2800, 2438]
  ),
  ...figureS3("objetos-subidos.jpg", "Figura 27. Objetos cargados en el bucket bajo el prefijo comercial_nova_s3_assets/."),
  ...figureS3("url-imagen-s3.jpg", "Figura 28. Imagen logo-comercial-nova.png sirviéndose directamente desde su URL pública de S3."),
  ...figureS3("url-pdf-s3.jpg", "Figura 29. Catálogo catalogo-comercial-nova.pdf renderizando desde su URL pública de S3."),
  h3("Evidencia de publicación en WordPress"),
  p("Se publicó la entrada \"Comercial Nova con Archivos estáticos en Amazon S3\", embebiendo la imagen de portada, el logo y el enlace de descarga del catálogo, todos servidos desde el bucket S3, validando la integración funcional de extremo a extremo."),
  ...figureS3("wordpress-s3.png", "Figura 30. Editor de WordPress construyendo la entrada con archivos referenciados desde S3."),
  ...figureS3("entrada-publicada.png", "Figura 31. Entrada \"Comercial Nova con Archivos estáticos en Amazon S3\" publicada y visible en el sitio."),
  box("EVIDENCIA VALIDADA", "Los tres tipos de activos exigidos por el examen (imagen, PDF y otro asset) se comprobaron sirviéndose correctamente desde Amazon S3, con la entrada de WordPress publicada y funcional.", "evidencia"),
];

// ───────────────────────── CAPÍTULO 10: SEGURIDAD ─────────────────────────

const cap9 = [
  pageBreak(),
  chapterSeparator(10, "Seguridad"),
  spacer(200),
  p("La arquitectura aplica defensa en profundidad mediante segmentación de red, Security Groups restrictivos, principio de mínimo privilegio en IAM, y ausencia de acceso público directo a S3 y RDS."),
  h3("Security Groups configurados"),
  ...figureAuto("02-security-groups.png", "Figura 11. Vista general de los Security Groups del proyecto."),
  ...figureAuto("grupos_seguridades.png", "Figura 12. Security Groups configurados para las distintas capas de la arquitectura."),
  ...figureAuto("grupo_seguridad2.png", "Figura 13. Detalle de reglas de entrada y salida de un Security Group."),
  h3("Rol IAM de mínimo privilegio"),
  p("Se asignó a las instancias EC2 el rol role-ec2-wordpress, con permisos acotados exclusivamente al bucket S3 del proyecto, sin privilegios administrativos adicionales."),
  ...figureAuto("Evidencia del rol role-ec2-wordpress asignado a las instancias EC2 y jsqon.png", "Figura 14. Rol IAM role-ec2-wordpress y su política JSON asignados a las instancias EC2."),
  h3("Reglas aplicadas"),
  dataTable(
    ["Security Group", "Puerto", "Origen/Destino"],
    [
      ["SG-ALB", "80, 443", "0.0.0.0/0 (Internet)"],
      ["SG-EC2", "80", "SG-ALB"],
      ["SG-EC2", "22", "IP del estudiante"],
      ["SG-RDS", "3306", "SG-EC2"],
    ],
    [2400, 2400, 4838]
  ),
  h3("Mínimo privilegio aplicado al bucket S3"),
  p("El bucket comercial-nova-media-elroy-vargas aplica una variante de mínimo privilegio adaptada a un escenario de lectura pública: el público general solo puede ejecutar s3:GetObject sobre los objetos, mientras que el rol role-ec2-wordpress conserva los permisos de listado y escritura necesarios para administrar el contenido. Ningún acceso público permite listar, modificar o eliminar objetos del bucket."),
  box("IMPORTANTE", "Ni el bucket S3 ni la instancia RDS cuentan con acceso público administrativo. El bucket S3 solo expone lectura de objetos puntuales mediante bucket policy explícita; toda comunicación entre capas se referencia por Security Group, no por direcciones IP.", "importante"),
];

// ───────────────────────── CAPÍTULO 11: ALTA DISPONIBILIDAD Y ESCALABILIDAD ─────────────────────────

const cap10 = [
  pageBreak(),
  chapterSeparator(11, "Alta Disponibilidad y Escalabilidad"),
  spacer(200),
  p("La distribución de instancias EC2 en dos zonas de disponibilidad distintas, combinada con el Application Load Balancer y el Auto Scaling Group, elimina puntos únicos de fallo y permite que la infraestructura reaccione automáticamente ante incrementos de tráfico."),
  h3("Política de escalado"),
  p("Se configuró una política de Auto Scaling basada en el uso de CPU (umbral de 70%), con una capacidad mínima de 2 instancias, deseada de 2 y máxima de 4."),
  ...figureAuto("Evidencia de la política de escalado por CPU.png", "Figura 15. Política de escalado del Auto Scaling Group basada en la métrica de CPU."),
  ...figureAuto("Evidencia de un evento de escalado.png", "Figura 16. Evento de escalado registrado por el Auto Scaling Group."),
];

// ───────────────────────── CAPÍTULO 12: MONITOREO ─────────────────────────

const cap11 = [
  pageBreak(),
  chapterSeparator(12, "Monitoreo"),
  spacer(200),
  p("Se configuró un dashboard centralizado en CloudWatch que reúne las métricas clave de EC2, RDS, ALB y del bucket S3, junto con una alarma operacional sobre el uso de CPU."),
  dataTable(
    ["Origen", "Métricas monitoreadas"],
    [
      ["EC2", "CPUUtilization, NetworkIn, NetworkOut, StatusCheckFailed"],
      ["RDS", "CPUUtilization, FreeStorageSpace, DatabaseConnections"],
      ["ALB", "RequestCount, TargetResponseTime, HTTPCode_Target_5XX_Count"],
      ["S3", "BucketSizeBytes, NumberOfObjects (comercial-nova-media-elroy-vargas)"],
    ],
    [2400, 7238]
  ),
  ...figureAuto("dashboard de CloudWatch con métricas de EC2, RDS y ALB..png", "Figura 17. Dashboard de CloudWatch con métricas de EC2, RDS y ALB."),
  ...figureAuto("Captura de la alarma configurada en CloudWatch, mostrando su umbral..png", "Figura 18. Alarma alarma-cpu-alta-ec2 configurada en CloudWatch, con su umbral definido."),
];

// ───────────────────────── CAPÍTULO 13: COSTOS ─────────────────────────

const cap12 = [
  pageBreak(),
  chapterSeparator(13, "Costos"),
  spacer(200),
  p("Se presenta la estimación mensual referencial de la arquitectura. Los valores deben verificarse con AWS Pricing Calculator o AWS Cost Explorer."),
  dataTable(
    ["Servicio", "Recurso", "Costo mensual (USD)"],
    [
      ["EC2", "2 x t3.micro", "15.18"],
      ["EBS", "2 x 20 GB gp3", "3.20"],
      ["RDS", "db.t3.micro + almacenamiento", "14.71"],
      ["S3", "Almacenamiento estático (bucket comercial-nova-media-elroy-vargas)", "0.12"],
      ["ALB", "Balanceador + LCU", "16.43"],
      ["CloudWatch", "Métricas y alarmas", "2.00"],
      ["Transferencia de datos", "Salida a Internet", "0.90"],
      ["Total estimado", "", "≈ 51.54"],
    ],
    [2400, 4000, 3238]
  ),
  p("El costo actual del bucket S3 es marginal, dado que solo almacena los 4 archivos estáticos de demostración (menos de 50 KB en total). El costo real escalará con el volumen de medios que los usuarios de WordPress carguen a futuro y con el tráfico de descarga, no con el número de archivos en sí."),
  h3("Acciones de optimización propuestas"),
  bullet("Rightsizing de instancias EC2 según métricas reales de CPU."),
  bullet("Apagado programado de instancias en ambientes de prueba."),
  bullet("Ciclo de vida de S3 hacia Standard-IA y Glacier para versiones antiguas y respaldos."),
  bullet("Ajuste de la retención de backups automáticos de RDS."),
  bullet("Monitoreo del número de versiones acumuladas en S3 mediante S3 Storage Lens, para evitar crecimiento de costo por versionado sin lifecycle."),
  ...figureAuto("Captura del resumen de costos estimados.png", "Figura 19. Resumen de costos estimados de la arquitectura."),
];

// ───────────────────────── CAPÍTULO 14: PRUEBAS ─────────────────────────

const cap13 = [
  pageBreak(),
  chapterSeparator(14, "Pruebas"),
  spacer(200),
  h3("Prueba de acceso al sitio WordPress"),
  p("Se validó el acceso público al portal de Comercial Nova, confirmando la correcta integración entre el Application Load Balancer, las instancias EC2 y la base de datos RDS."),
  ...figureAuto("comerial_nova_woordpress.png", "Figura 20. Portal WordPress de Comercial Nova desplegado y funcional."),
  h3("Prueba de acceso al panel de administrador"),
  p("Se validó el inicio de sesión en el panel de administración de WordPress, confirmando la correcta persistencia de credenciales en la base de datos RDS."),
  ...figureAuto("panel_administrador_worddpress.png", "Figura 21. Panel de administración de WordPress."),
  h3("Prueba de publicación de contenido"),
  p("Se publicó una entrada de prueba desde el panel de administración, confirmando que el contenido se almacena correctamente en la base de datos y se visualiza en el sitio público."),
  ...figureAuto("wordpress_exitosos.png", "Figura 22. Publicación de contenido realizada exitosamente en el portal WordPress."),
  h3("Prueba de conexión y persistencia en la base de datos"),
  p("Se verificó la conexión desde las instancias EC2 hacia la base de datos RDS, así como la persistencia de la información del sitio en las tablas correspondientes de WordPress."),
  ...figureAuto("comercial_nova_bd.png", "Figura 23. Evidencia de la conexión y persistencia de datos de WordPress en Amazon RDS."),
  h3("Otras pruebas funcionales"),
  dataTable(
    ["Prueba", "Resultado esperado", "Estado"],
    [
      ["Publicación de entrada", "La entrada se visualiza en el sitio público", "Aprobado"],
      ["Carga de imagen", "El archivo se almacena y se muestra correctamente", "Aprobado"],
      ["Conexión EC2 → RDS", "Conexión exitosa al endpoint de RDS", "Aprobado"],
      ["Persistencia de datos", "El contenido persiste tras reiniciar la instancia", "Aprobado"],
      ["URL de imagen/PDF desde S3", "El archivo se sirve directamente desde la URL pública de S3", "Aprobado"],
      ["Balanceo de carga", "El tráfico se distribuye entre ambas instancias", "[COMPLETAR]"],
      ["Escalado automático", "Se lanza una nueva instancia al superar el umbral de CPU", "Aprobado"],
    ],
    [3000, 4638, 2000]
  ),
];

// ───────────────────────── CAPÍTULO 15: RESULTADOS ─────────────────────────

const cap14 = [
  pageBreak(),
  chapterSeparator(15, "Resultados"),
  spacer(200),
  p("[COMPLETAR: describir los resultados obtenidos tras las pruebas realizadas — sitio funcional, alta disponibilidad validada, monitoreo activo, costos estimados dentro del presupuesto del laboratorio, entre otros.]"),
];

// ───────────────────────── CAPÍTULO 16: LIMITACIONES AWS ACADEMY ─────────────────────────

const cap15 = [
  pageBreak(),
  chapterSeparator(16, "Limitaciones de AWS Academy"),
  spacer(200),
  dataTable(
    ["Servicio limitado", "Impacto", "Alternativa aplicada"],
    [
      ["Creación de roles IAM personalizados", "[COMPLETAR]", "Uso del rol LabRole proporcionado por AWS Academy"],
      ["NAT Gateway", "[COMPLETAR]", "Uso de subredes públicas para recursos con salida a Internet"],
      ["Dominio propio / Route 53", "[COMPLETAR]", "Uso del DNS público generado por el ALB"],
      ["Certificado SSL (ACM)", "[COMPLETAR]", "Acceso mediante HTTP en el entorno de laboratorio"],
      ["Duración limitada de la sesión", "Los recursos se eliminan al finalizar la sesión", "Documentación exhaustiva mediante capturas de pantalla"],
    ],
    [3000, 3238, 3400]
  ),
];

// ───────────────────────── CAPÍTULO 17: LECCIONES APRENDIDAS ─────────────────────────

const cap16 = [
  pageBreak(),
  chapterSeparator(17, "Lecciones Aprendidas"),
  spacer(200),
  bullet("[COMPLETAR: lección aprendida sobre AWS en general.]"),
  bullet("[COMPLETAR: lección aprendida sobre WordPress.]"),
  bullet("[COMPLETAR: lección aprendida sobre Amazon RDS.]"),
  bullet("La incorporación de Amazon S3 como almacenamiento estático demostró que desacoplar los archivos multimedia del ciclo de vida de las instancias EC2 simplifica la escalabilidad horizontal, ya que ninguna sincronización de archivos es necesaria entre instancias. También se confirmó que desactivar el Block Public Access no equivale a exponer el bucket por completo, siempre que se acompañe de una bucket policy explícita y mínima (s3:GetObject únicamente)."),
  bullet("[COMPLETAR: lección aprendida sobre Amazon CloudWatch.]"),
  bullet("[COMPLETAR: lección aprendida sobre costos en la nube.]"),
  bullet("[COMPLETAR: lección aprendida sobre seguridad.]"),
];

// ───────────────────────── CAPÍTULO 18: CONCLUSIONES Y RECOMENDACIONES ─────────────────────────

const cap17 = [
  pageBreak(),
  chapterSeparator(18, "Conclusiones y Recomendaciones"),
  spacer(200),
  h3("Conclusiones"),
  p("[COMPLETAR: redactar de 3 a 5 conclusiones relacionadas con los objetivos planteados.]"),
  h3("Recomendaciones"),
  p("[COMPLETAR: redactar recomendaciones técnicas para una eventual puesta en producción real, fuera del entorno de laboratorio.]"),
];

// ───────────────────────── CAPÍTULO 19: REFERENCIAS Y ANEXOS ─────────────────────────

const cap18 = [
  pageBreak(),
  chapterSeparator(19, "Referencias y Anexos"),
  spacer(200),
  h3("Referencias"),
  bullet("Documentación oficial de AWS: https://docs.aws.amazon.com"),
  bullet("Documentación oficial de WordPress: https://wordpress.org/support/"),
  bullet("AWS Pricing Calculator: https://calculator.aws"),
  h3("Anexos"),
  bullet("Anexo A: Capturas de pantalla completas del repositorio (carpeta evidencias/capturas_servicios/)."),
  bullet("Anexo B: Scripts de instalación y respaldo (carpeta infraestructura/scripts/)."),
  bullet("Anexo C: Estimación de costos en formato CSV (costos/estimacion_costos.csv)."),
  bullet("Anexo D: Evidencias del almacenamiento estático en S3 (carpeta evidencias/s3/ y almacenamiento_estatico/)."),
];

// ───────────────────────── ENSAMBLAJE DEL DOCUMENTO ─────────────────────────

const doc = new Document({
  numbering: {
    config: [
      {
        reference: "bullet-list",
        levels: [
          { level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 420, hanging: 260 } } } },
          { level: 1, format: LevelFormat.BULLET, text: "◦", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 840, hanging: 260 } } } },
        ],
      },
    ],
  },
  sections: [
    {
      properties: {
        page: {
          margin: {
            top: convertInchesToTwip(1),
            bottom: convertInchesToTwip(1),
            left: convertInchesToTwip(1),
            right: convertInchesToTwip(1),
          },
        },
      },
      headers: {
        default: new Header({
          children: [
            new Paragraph({
              alignment: AlignmentType.RIGHT,
              children: [
                new TextRun({ text: "Comercial Nova — WordPress en AWS", color: C.grisSecundario, font: FONT_BODY, size: 16 }),
              ],
            }),
          ],
        }),
      },
      footers: {
        default: new Footer({
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              children: [
                new TextRun({ text: "Página ", color: C.grisSecundario, font: FONT_BODY, size: 16 }),
                new TextRun({ children: [PageNumber.CURRENT], color: C.grisSecundario, font: FONT_BODY, size: 16 }),
                new TextRun({ text: " de ", color: C.grisSecundario, font: FONT_BODY, size: 16 }),
                new TextRun({ children: [PageNumber.TOTAL_PAGES], color: C.grisSecundario, font: FONT_BODY, size: 16 }),
              ],
            }),
          ],
        }),
      },
      children: [
        ...portada,
        h1("Tabla de Contenido"),
        new TableOfContents("Tabla de Contenido", { hyperlink: true, headingStyleRange: "1-3" }),
        pageBreak(),
        ...cap1,
        ...cap2,
        ...cap3,
        ...cap4,
        ...cap5,
        ...cap6,
        ...cap7,
        ...cap8,
        ...capS3,
        ...cap9,
        ...cap10,
        ...cap11,
        ...cap12,
        ...cap13,
        ...cap14,
        ...cap15,
        ...cap16,
        ...cap17,
        ...cap18,
      ],
    },
  ],
});

const outPath = path.join(__dirname, "..", "Informe_Final_Examen_Comercial_Nova_WordPress_S3.docx");
Packer.toBuffer(doc).then((buffer) => {
  fs.writeFileSync(outPath, buffer);
  console.log("Documento generado en:", outPath);
});
