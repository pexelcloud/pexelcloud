#!/bin/bash

# Script de deployment para PexelCloud
# Uso: ./scripts/deploy.sh

set -e

echo "🚀 Iniciando deployment de PexelCloud..."

# Verificar que las variables de entorno estén configuradas
if [ -z "$AWS_ACCESS_KEY_ID" ] || [ -z "$AWS_SECRET_ACCESS_KEY" ] || [ -z "$S3_BUCKET_NAME" ]; then
    echo "❌ Error: Variables de entorno AWS no configuradas"
    echo "Necesitas configurar:"
    echo "- AWS_ACCESS_KEY_ID"
    echo "- AWS_SECRET_ACCESS_KEY"
    echo "- S3_BUCKET_NAME"
    echo "- CLOUDFRONT_DISTRIBUTION_ID"
    exit 1
fi

# Build del proyecto
echo "📦 Construyendo proyecto..."
npm run build

# Verificar que el build fue exitoso
if [ ! -d "out" ]; then
    echo "❌ Error: El directorio 'out' no existe. El build falló."
    exit 1
fi

# Deploy a S3
echo "☁️ Subiendo archivos a S3..."
aws s3 sync ./out/ s3://$S3_BUCKET_NAME --delete

# Copiar archivos específicos para SPA
echo "🔧 Configurando rutas SPA..."
aws s3 cp ./out/qr/index.html s3://$S3_BUCKET_NAME/qr/
aws s3 cp ./out/qr/index.html s3://$S3_BUCKET_NAME/qr/index.html

# Invalidar CloudFront si está configurado
if [ ! -z "$CLOUDFRONT_DISTRIBUTION_ID" ]; then
    echo "🔄 Invalidando cache de CloudFront..."
    aws cloudfront create-invalidation --distribution-id $CLOUDFRONT_DISTRIBUTION_ID --paths "/*"
fi

echo "✅ Deployment completado exitosamente!"
echo "🌐 Sitio disponible en: https://pexelcloud.com"
echo "📱 QR disponible en: https://pexelcloud.com/qr"
