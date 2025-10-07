#!/bin/bash

# Script de despliegue para AWS
# Uso: ./deploy.sh [amplify|ec2|ecs]

set -e

DEPLOY_TYPE=${1:-amplify}

echo "🚀 Iniciando despliegue de Solvaktech Landing Page..."

# Verificar que las variables de entorno estén configuradas
check_env() {
    if [ ! -f ".env.local" ]; then
        echo "❌ Error: Archivo .env.local no encontrado"
        echo "📝 Crea el archivo .env.local con las variables necesarias"
        echo "📖 Consulta aws-deploy.md para más información"
        exit 1
    fi
    echo "✅ Variables de entorno configuradas"
}

# Instalar dependencias
install_deps() {
    echo "📦 Instalando dependencias..."
    npm install
    echo "✅ Dependencias instaladas"
}

# Construir proyecto
build_project() {
    echo "🔨 Construyendo proyecto..."
    npm run build
    echo "✅ Proyecto construido"
}

# Despliegue en Amplify
deploy_amplify() {
    echo "🌐 Desplegando en AWS Amplify..."
    echo "📝 Asegúrate de haber configurado Amplify con tu repositorio"
    echo "📝 Configura las variables de entorno en la consola de Amplify"
    echo "✅ Despliegue en Amplify configurado"
}

# Despliegue en EC2
deploy_ec2() {
    echo "🖥️ Preparando para despliegue en EC2..."
    
    # Crear imagen Docker
    echo "🐳 Construyendo imagen Docker..."
    docker build -t solvaktech-landing .
    
    echo "📝 Para desplegar en EC2:"
    echo "1. Sube el código a tu instancia EC2"
    echo "2. Ejecuta: docker run -d -p 3000:3000 --env-file .env.local solvaktech-landing"
    echo "3. Configura Nginx como proxy reverso"
    echo "✅ Imagen Docker creada"
}

# Despliegue en ECS
deploy_ecs() {
    echo "☁️ Preparando para despliegue en ECS..."
    
    # Obtener información de la cuenta
    AWS_ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)
    AWS_REGION=${AWS_REGION:-us-east-1}
    
    echo "📝 Para desplegar en ECS:"
    echo "1. Crea un repositorio ECR:"
    echo "   aws ecr create-repository --repository-name solvaktech-landing"
    echo ""
    echo "2. Sube la imagen:"
    echo "   aws ecr get-login-password --region $AWS_REGION | docker login --username AWS --password-stdin $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com"
    echo "   docker tag solvaktech-landing:latest $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/solvaktech-landing:latest"
    echo "   docker push $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/solvaktech-landing:latest"
    echo ""
    echo "3. Crea task definition y service en ECS"
    echo "✅ Preparación para ECS completada"
}

# Función principal
main() {
    echo "🎯 Tipo de despliegue: $DEPLOY_TYPE"
    
    check_env
    install_deps
    build_project
    
    case $DEPLOY_TYPE in
        amplify)
            deploy_amplify
            ;;
        ec2)
            deploy_ec2
            ;;
        ecs)
            deploy_ecs
            ;;
        *)
            echo "❌ Tipo de despliegue no válido: $DEPLOY_TYPE"
            echo "📝 Opciones disponibles: amplify, ec2, ecs"
            exit 1
            ;;
    esac
    
    echo ""
    echo "🎉 ¡Despliegue preparado exitosamente!"
    echo "📖 Consulta aws-deploy.md para instrucciones detalladas"
    echo "📧 No olvides configurar EmailJS y WhatsApp"
}

# Ejecutar función principal
main
