# Guía de Despliegue en AWS

## Opciones de Despliegue

### Opción 1: AWS Amplify (Recomendado para Next.js)

1. **Preparar el repositorio:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/tu-usuario/solvaktech-landing.git
   git push -u origin main
   ```

2. **Configurar AWS Amplify:**
   - Ve a AWS Amplify Console
   - Conecta tu repositorio de GitHub
   - Configura las variables de entorno:
     - `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
     - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
     - `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
     - `NEXT_PUBLIC_WHATSAPP_NUMBER`
     - `NEXT_PUBLIC_SITE_URL`

3. **Build settings:**
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm ci
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: .next
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
   ```

### Opción 2: AWS EC2 con Docker

1. **Crear instancia EC2:**
   - Ubuntu 20.04 LTS
   - t3.micro (gratis por 12 meses)
   - Security Group: HTTP (80), HTTPS (443), SSH (22)

2. **Instalar Docker:**
   ```bash
   sudo apt update
   sudo apt install docker.io
   sudo systemctl start docker
   sudo systemctl enable docker
   sudo usermod -aG docker ubuntu
   ```

3. **Desplegar la aplicación:**
   ```bash
   # Clonar el repositorio
   git clone https://github.com/tu-usuario/solvaktech-landing.git
   cd solvaktech-landing
   
   # Crear archivo .env
   nano .env.local
   # Agregar las variables de entorno
   
   # Construir y ejecutar
   docker build -t solvaktech-landing .
   docker run -d -p 3000:3000 --env-file .env.local solvaktech-landing
   ```

4. **Configurar Nginx (opcional):**
   ```bash
   sudo apt install nginx
   sudo nano /etc/nginx/sites-available/solvaktech
   ```
   
   ```nginx
   server {
       listen 80;
       server_name tu-dominio.com;
       
       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

### Opción 3: AWS ECS con Fargate

1. **Crear repositorio ECR:**
   ```bash
   aws ecr create-repository --repository-name solvaktech-landing
   ```

2. **Subir imagen:**
   ```bash
   aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin tu-account.dkr.ecr.us-east-1.amazonaws.com
   docker tag solvaktech-landing:latest tu-account.dkr.ecr.us-east-1.amazonaws.com/solvaktech-landing:latest
   docker push tu-account.dkr.ecr.us-east-1.amazonaws.com/solvaktech-landing:latest
   ```

3. **Crear task definition y service en ECS**

## Configuración de AWS SES

1. **Configurar AWS SES:**
   - Ve a AWS Console > Simple Email Service (SES)
   - Verifica tu dominio de email (ej: tu-dominio.com)
   - Verifica el email de destino (ej: contacto@tu-dominio.com)

2. **Crear IAM User:**
   - Ve a IAM > Users > Create User
   - Asigna permisos: `AmazonSESFullAccess`
   - Obtén Access Key ID y Secret Access Key

3. **Configurar variables de entorno:**
   ```env
   AWS_REGION=us-east-1
   AWS_ACCESS_KEY_ID=tu_access_key
   AWS_SECRET_ACCESS_KEY=tu_secret_key
   AWS_SES_FROM_EMAIL=noreply@tu-dominio.com
   AWS_SES_TO_EMAIL=contacto@tu-dominio.com
   ```

## Configuración de WhatsApp

1. **Obtener número de WhatsApp Business:**
   - Usa tu número personal o crea una cuenta de WhatsApp Business
   - Formato: +1234567890 (con código de país)

2. **Configurar en variables de entorno:**
   ```
   NEXT_PUBLIC_WHATSAPP_NUMBER=+1234567890
   ```

## Variables de Entorno Requeridas

Crea un archivo `.env.local` con:

```env
# AWS Configuration
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=tu_aws_access_key
AWS_SECRET_ACCESS_KEY=tu_aws_secret_key

# AWS SES Configuration
AWS_SES_FROM_EMAIL=noreply@tu-dominio.com
AWS_SES_TO_EMAIL=contacto@tu-dominio.com

# WhatsApp Configuration
NEXT_PUBLIC_WHATSAPP_NUMBER=+1234567890

# Site Configuration
NEXT_PUBLIC_SITE_URL=https://tu-dominio.com
```

## Comandos de Despliegue

```bash
# Instalar dependencias
npm install

# Construir para producción
npm run build

# Ejecutar en producción
npm start

# Con Docker
docker build -t solvaktech-landing .
docker run -p 3000:3000 solvaktech-landing
```

## Verificación Post-Despliegue

1. ✅ Formulario de contacto funciona
2. ✅ Chat de WhatsApp se abre correctamente
3. ✅ Emails llegan a tu bandeja de entrada
4. ✅ Responsive design funciona en móviles
5. ✅ SEO y meta tags están configurados
6. ✅ SSL/HTTPS está habilitado
