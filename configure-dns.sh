#!/bin/bash

# Script para configurar DNS de Solvaktech
# Este script te guía paso a paso para configurar el DNS

echo "=== CONFIGURACIÓN DNS PARA SOLVAKTECH ==="
echo ""
echo "Este script te ayudará a configurar el DNS para eliminar la advertencia de Gmail."
echo ""

# Verificar si AWS CLI está instalado
if ! command -v aws &> /dev/null
then
    echo "❌ AWS CLI no está instalado."
    echo "Instálalo desde: https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html"
    exit 1
fi

echo "✅ AWS CLI detectado"
echo ""

# Mostrar configuración SPF
echo "📧 CONFIGURACIÓN SPF:"
echo "Agrega este registro TXT en tu DNS:"
echo "Tipo: TXT"
echo "Nombre: @ (o solvaktech.com)"
echo "Valor: v=spf1 include:amazonses.com ~all"
echo ""

# Mostrar configuración DKIM
echo "🔐 CONFIGURACIÓN DKIM:"
echo "1. Ve a AWS Console > Simple Email Service"
echo "2. Click en 'Verified identities'"
echo "3. Selecciona tu dominio"
echo "4. Ve a la pestaña 'DKIM'"
echo "5. Habilita DKIM"
echo "6. Copia los registros CNAME que te proporcione"
echo "7. Agrégarlos a tu DNS"
echo ""

# Mostrar configuración DMARC
echo "🛡️ CONFIGURACIÓN DMARC (Opcional):"
echo "Tipo: TXT"
echo "Nombre: _dmarc"
echo "Valor: v=DMARC1; p=quarantine; rua=mailto:dmarc@solvaktech.com"
echo ""

# Verificar dominio en AWS SES
echo "🌐 VERIFICAR DOMINIO EN AWS SES:"
echo "1. Ve a: https://console.aws.amazon.com/"
echo "2. Busca 'Simple Email Service'"
echo "3. Asegúrate de estar en US-EAST-1"
echo "4. Click 'Create identity'"
echo "5. Selecciona 'Domain'"
echo "6. Ingresa: solvaktech.com"
echo "7. Sigue las instrucciones de verificación"
echo ""

echo "✅ Una vez configurado todo, la advertencia de Gmail desaparecerá."
echo "📧 Los emails se verán completamente profesionales."
