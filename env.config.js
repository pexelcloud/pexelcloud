// Configuración de variables de entorno para AWS
// Copia este archivo como .env.local y reemplaza los valores

module.exports = {
  // AWS Configuration
  AWS_REGION: 'us-east-1',
  AWS_ACCESS_KEY_ID: 'your_aws_access_key',
  AWS_SECRET_ACCESS_KEY: 'your_aws_secret_key',
  
  // AWS SES Configuration
  AWS_SES_FROM_EMAIL: 'noreply@yourdomain.com',
  AWS_SES_TO_EMAIL: 'contacto@yourdomain.com',
  
  // WhatsApp Configuration
  WHATSAPP_NUMBER: '+1234567890',
  
  // Site Configuration
  SITE_URL: 'https://yourdomain.com'
}
