# Configuración Completa de AWS para Solvaktech

## 🚀 Servicios AWS Utilizados

### 1. **AWS SES (Simple Email Service)** - Para emails
### 2. **AWS Amplify/EC2/ECS** - Para hosting
### 3. **AWS Route 53** - Para DNS (opcional)
### 4. **AWS Certificate Manager** - Para SSL (opcional)

---

## 📧 Configuración de AWS SES

### Paso 1: Configurar SES en AWS Console

1. **Ir a AWS Console > Simple Email Service (SES)**
2. **Verificar tu dominio:**
   - Ve a "Verified identities"
   - Click "Create identity"
   - Selecciona "Domain"
   - Ingresa tu dominio (ej: solvaktech.com)
   - Sigue las instrucciones para verificar DNS

3. **Verificar email de destino:**
   - Click "Create identity"
   - Selecciona "Email address"
   - Ingresa: contacto@tu-dominio.com
   - Verifica el email

### Paso 2: Crear IAM User para SES

1. **Ir a IAM > Users > Create user**
2. **Nombre:** `solvaktech-ses-user`
3. **Permisos:** Attach policies directly
4. **Política:** `AmazonSESFullAccess`
5. **Crear Access Key:**
   - Security credentials > Create access key
   - Application running outside AWS
   - Guardar Access Key ID y Secret Access Key

### Paso 3: Configurar Variables de Entorno

Crear archivo `.env.local`:

```env
# AWS Configuration
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=AKIA...tu_access_key
AWS_SECRET_ACCESS_KEY=tu_secret_key

# AWS SES Configuration
AWS_SES_FROM_EMAIL=noreply@tu-dominio.com
AWS_SES_TO_EMAIL=contacto@tu-dominio.com

# WhatsApp Configuration
NEXT_PUBLIC_WHATSAPP_NUMBER=+1234567890

# Site Configuration
NEXT_PUBLIC_SITE_URL=https://tu-dominio.com
```

---

## 🌐 Configuración de Hosting

### Opción A: AWS Amplify (Recomendado)

1. **Preparar repositorio:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/tu-usuario/solvaktech-landing.git
   git push -u origin main
   ```

2. **En AWS Amplify Console:**
   - Connect repository
   - Seleccionar tu repositorio
   - Build settings (automático)
   - Environment variables:
     - `AWS_REGION`
     - `AWS_ACCESS_KEY_ID`
     - `AWS_SECRET_ACCESS_KEY`
     - `AWS_SES_FROM_EMAIL`
     - `AWS_SES_TO_EMAIL`
     - `NEXT_PUBLIC_WHATSAPP_NUMBER`
     - `NEXT_PUBLIC_SITE_URL`

### Opción B: AWS EC2

1. **Crear instancia EC2:**
   - Ubuntu 20.04 LTS
   - t3.micro (gratis 12 meses)
   - Security Group: HTTP(80), HTTPS(443), SSH(22)

2. **Instalar Docker:**
   ```bash
   sudo apt update
   sudo apt install docker.io
   sudo systemctl start docker
   sudo systemctl enable docker
   sudo usermod -aG docker ubuntu
   ```

3. **Desplegar:**
   ```bash
   git clone https://github.com/tu-usuario/solvaktech-landing.git
   cd solvaktech-landing
   
   # Crear .env.local con las variables
   nano .env.local
   
   # Construir y ejecutar
   docker build -t solvaktech-landing .
   docker run -d -p 3000:3000 --env-file .env.local solvaktech-landing
   ```

### Opción C: AWS ECS con Fargate

1. **Crear repositorio ECR:**
   ```bash
   aws ecr create-repository --repository-name solvaktech-landing
   ```

2. **Subir imagen:**
   ```bash
   aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin tu-account.dkr.ecr.us-east-1.amazonaws.com
   docker build -t solvaktech-landing .
   docker tag solvaktech-landing:latest tu-account.dkr.ecr.us-east-1.amazonaws.com/solvaktech-landing:latest
   docker push tu-account.dkr.ecr.us-east-1.amazonaws.com/solvaktech-landing:latest
   ```

3. **Crear Task Definition y Service en ECS**

---

## 🔧 Scripts de Despliegue

### Despliegue Automático

```bash
# Amplify
./deploy.sh amplify

# EC2
./deploy.sh ec2

# ECS
./deploy.sh ecs
```

### Comandos Manuales

```bash
# Instalar dependencias
npm install

# Construir proyecto
npm run build

# Ejecutar en desarrollo
npm run dev

# Ejecutar en producción
npm start

# Con Docker
docker build -t solvaktech-landing .
docker run -p 3000:3000 --env-file .env.local solvaktech-landing
```

---

## 📋 Checklist de Configuración

### AWS SES
- [ ] Dominio verificado en SES
- [ ] Email de destino verificado
- [ ] IAM User creado con permisos SES
- [ ] Access Keys obtenidas
- [ ] Variables de entorno configuradas

### Hosting
- [ ] Repositorio en GitHub
- [ ] Amplify/EC2/ECS configurado
- [ ] Variables de entorno en hosting
- [ ] Dominio configurado (opcional)
- [ ] SSL certificado (opcional)

### Funcionalidades
- [ ] Formulario de contacto funciona
- [ ] Emails llegan a tu bandeja
- [ ] Chat de WhatsApp funciona
- [ ] Responsive design verificado
- [ ] Performance optimizado

---

## 🚨 Solución de Problemas

### Error: "Email not verified"
- Verifica que el email de destino esté verificado en SES
- Verifica que el dominio esté verificado si usas dominio personalizado

### Error: "Access Denied"
- Verifica que el IAM User tenga permisos `AmazonSESFullAccess`
- Verifica que las Access Keys sean correctas

### Error: "Rate limit exceeded"
- SES tiene límites en sandbox mode
- Solicita salir del sandbox mode en AWS Console

### Error: "Module not found"
- Ejecuta `npm install` para instalar dependencias
- Verifica que todas las dependencias estén en package.json

---

## 💰 Costos Estimados

### AWS SES
- **Gratis:** 62,000 emails/mes
- **Después:** $0.10 por 1,000 emails

### AWS Amplify
- **Gratis:** 1,000 build minutes/mes
- **Después:** $0.01 por build minute

### AWS EC2
- **Gratis:** t3.micro por 12 meses
- **Después:** ~$8.50/mes

### AWS ECS
- **Fargate:** ~$15-30/mes dependiendo del uso

---

## 📞 Soporte

Para problemas técnicos:
- **AWS Documentation:** https://docs.aws.amazon.com/
- **SES Guide:** https://docs.aws.amazon.com/ses/
- **Amplify Guide:** https://docs.aws.amazon.com/amplify/

¡Tu landing page está lista para AWS! 🎉
