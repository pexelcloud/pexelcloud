# 🚀 Guía de Deployment - PexelCloud

## Configuración AWS

### 1. Crear bucket S3
```bash
aws s3 mb s3://pexelcloud-static
aws s3 website s3://pexelcloud-static --index-document index.html --error-document 404.html
```

### 2. Configurar política del bucket
```bash
aws s3api put-bucket-policy --bucket pexelcloud-static --policy file://aws-config/s3-policy.json
```

### 3. Crear distribución CloudFront
- Usar el archivo `aws-config/cloudfront-config.json` como referencia
- Configurar certificado SSL para `pexelcloud.com`
- Configurar origen: `pexelcloud-static.s3.amazonaws.com`

### 4. Configurar Route 53
- Crear registro A apuntando a la distribución CloudFront
- Configurar CNAME para `www.pexelcloud.com`

## Configuración GitHub Secrets

Configurar los siguientes secrets en GitHub:

- `AWS_ACCESS_KEY_ID`: Tu access key de AWS
- `AWS_SECRET_ACCESS_KEY`: Tu secret key de AWS
- `S3_BUCKET_NAME`: `pexelcloud-static`
- `CLOUDFRONT_DISTRIBUTION_ID`: ID de tu distribución CloudFront

## Deployment

### Automático (GitHub Actions)
- Push a `main` branch → Deploy automático

### Manual
```bash
npm run deploy
```

## URLs resultantes

- **Landing page**: https://pexelcloud.com
- **Página QR**: https://pexelcloud.com/qr

## Estructura de archivos generados

```
out/
├── index.html          # Landing page principal
├── qr/
│   └── index.html      # Página QR
├── _next/              # Assets de Next.js
└── ...                 # Otros archivos estáticos
```

## Troubleshooting

### Error 404 en /qr
- Verificar que CloudFront esté configurado para manejar SPA
- Verificar que los archivos se subieron correctamente a S3

### Error de certificado SSL
- Verificar que el certificado esté configurado en ACM
- Verificar que el dominio esté validado

### Cache de CloudFront
- Usar invalidación manual: `aws cloudfront create-invalidation --distribution-id YOUR_ID --paths "/*"`
- O esperar el TTL configurado
