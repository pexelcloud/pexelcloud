import { NextRequest, NextResponse } from 'next/server'
import { SESClient, SendEmailCommand } from '@aws-sdk/client-ses'

// Configuración de AWS SES
const sesClient = new SESClient({
  region: process.env.AWS_REGION || 'us-east-1',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
  },
})

export async function POST(request: NextRequest) {
  try {
    const { name, email, company, phone, service, message } = await request.json()

    // Validar datos requeridos
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Faltan campos requeridos' },
        { status: 400 }
      )
    }

    // Crear el contenido del email
    const emailContent = `
Nuevo mensaje de contacto desde PexelCloud Landing Page

Datos del contacto:
- Nombre: ${name}
- Email: ${email}
- Empresa: ${company || 'No especificada'}
- Teléfono: ${phone || 'No especificado'}
- Servicio de interés: ${service || 'No especificado'}

Mensaje:
${message}

---
Enviado desde: ${process.env.NEXT_PUBLIC_SITE_URL || 'PexelCloud Landing Page'}
Fecha: ${new Date().toLocaleString('es-ES')}
    `.trim()

    // Configurar el comando de envío
    const command = new SendEmailCommand({
      Source: process.env.AWS_SES_FROM_EMAIL || 'noreply@pexelcloud.com',
      Destination: {
        ToAddresses: [process.env.AWS_SES_TO_EMAIL || 'contacto@pexelcloud.com'],
      },
      ReplyToAddresses: [process.env.AWS_SES_FROM_EMAIL || 'noreply@pexelcloud.com'],
      Message: {
        Subject: {
          Data: `[${new Date().toLocaleDateString()}] Nuevo mensaje de ${name} - PexelCloud`,
          Charset: 'UTF-8',
        },
        Body: {
          Text: {
            Data: emailContent,
            Charset: 'UTF-8',
          },
          Html: {
            Data: `
              <html>
                <head>
                  <meta charset="UTF-8">
                  <meta name="X-Mailer" content="PexelCloud Contact Form">
                </head>
                <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
                  <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
                    <h2 style="color: #E35201; border-bottom: 2px solid #E35201; padding-bottom: 10px;">Nuevo mensaje de contacto desde PexelCloud</h2>
                  <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <h3>Datos del contacto:</h3>
                    <p><strong>Nombre:</strong> ${name}</p>
                    <p><strong>Email:</strong> ${email}</p>
                    <p><strong>Empresa:</strong> ${company || 'No especificada'}</p>
                    <p><strong>Teléfono:</strong> ${phone || 'No especificado'}</p>
                    <p><strong>Servicio de interés:</strong> ${service || 'No especificado'}</p>
                  </div>
                  <div style="background-color: #e9ecef; padding: 15px; border-radius: 8px;">
                    <h3>Mensaje:</h3>
                    <p style="white-space: pre-wrap;">${message}</p>
                  </div>
                    <hr style="margin: 20px 0;">
                    <p style="color: #6c757d; font-size: 12px;">
                      Enviado desde: ${process.env.NEXT_PUBLIC_SITE_URL || 'PexelCloud Landing Page'}<br>
                      Fecha: ${new Date().toLocaleString('es-ES')}
                    </p>
                  </div>
                </body>
              </html>
            `,
            Charset: 'UTF-8',
          },
        },
      },
    })

    // Enviar el email principal
    const result = await sesClient.send(command)

    // Enviar email de confirmación al usuario
    const confirmationCommand = new SendEmailCommand({
      Source: process.env.AWS_SES_FROM_EMAIL || 'noreply@pexelcloud.com',
      Destination: {
        ToAddresses: [email],
      },
      ReplyToAddresses: [process.env.AWS_SES_TO_EMAIL || 'contacto@pexelcloud.com'],
      Message: {
        Subject: {
          Data: `¡Gracias por contactarnos, ${name}! - PexelCloud`,
          Charset: 'UTF-8',
        },
        Body: {
          Text: {
            Data: `
¡Hola ${name}!

Gracias por contactar con PexelCloud. Hemos recibido tu mensaje y nos pondremos en contacto contigo pronto.

Detalles de tu consulta:
- Servicio de interés: ${service || 'No especificado'}
- Mensaje: ${message}

Nuestro equipo revisará tu solicitud y te responderemos en menos de 24 horas.

¿Sabías que ofrecemos?
✅ Consultoría inicial gratuita
✅ Respuesta en menos de 24 horas
✅ Soporte técnico 24/7
✅ Garantía de satisfacción

Mientras tanto, puedes:
- Visitar nuestro sitio: ${process.env.NEXT_PUBLIC_SITE_URL || 'https://pexelcloud.com'}
- Contactarnos por WhatsApp
- Seguirnos en redes sociales

¡Gracias por confiar en PexelCloud!

Equipo PexelCloud
            `.trim(),
            Charset: 'UTF-8',
          },
          Html: {
            Data: `
              <html>
                <head>
                  <meta charset="UTF-8">
                  <meta name="X-Mailer" content="PexelCloud Contact Form">
                </head>
                <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
                  <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
                    <div style="text-align: center; margin-bottom: 30px;">
                      <h1 style="color: #E35201; margin: 0;">¡Gracias por contactarnos, ${name}!</h1>
                      <p style="color: #666; margin: 10px 0;">Hemos recibido tu mensaje</p>
                    </div>
                    
                    <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
                      <h3 style="color: #E35201; margin-top: 0;">Detalles de tu consulta:</h3>
                      <p><strong>Servicio de interés:</strong> ${service || 'No especificado'}</p>
                      <p><strong>Mensaje:</strong></p>
                      <div style="background-color: #e9ecef; padding: 15px; border-radius: 8px; margin: 10px 0;">
                        <p style="white-space: pre-wrap; margin: 0;">${message}</p>
                      </div>
                    </div>

                    <div style="background-color: #E35201; color: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
                      <h3 style="margin-top: 0;">¿Qué sigue ahora?</h3>
                      <p>Nuestro equipo revisará tu solicitud y te responderemos en menos de 24 horas.</p>
                    </div>

                    <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
                      <h3 style="color: #E35201; margin-top: 0;">¿Sabías que ofrecemos?</h3>
                      <ul style="margin: 0; padding-left: 20px;">
                        <li>✅ Consultoría inicial gratuita</li>
                        <li>✅ Respuesta en menos de 24 horas</li>
                        <li>✅ Soporte técnico 24/7</li>
                        <li>✅ Garantía de satisfacción</li>
                      </ul>
                    </div>

                    <div style="text-align: center; margin: 30px 0;">
                      <h3 style="color: #E35201;">Mientras tanto, puedes:</h3>
                      <p>• Visitar nuestro sitio: <a href="${process.env.NEXT_PUBLIC_SITE_URL || 'https://pexelcloud.com'}" style="color: #E35201;">pexelcloud.com</a></p>
                      <p>• Contactarnos por WhatsApp</p>
                      <p>• Seguirnos en redes sociales</p>
                    </div>

                    <div style="text-align: center; margin: 30px 0; padding: 20px; background-color: #f8f9fa; border-radius: 8px;">
                      <h2 style="color: #E35201; margin: 0;">¡Gracias por confiar en PexelCloud!</h2>
                      <p style="margin: 10px 0; color: #666;">Equipo PexelCloud</p>
                    </div>

                    <hr style="margin: 20px 0;">
                    <p style="color: #6c757d; font-size: 12px; text-align: center;">
                      Este es un email automático de confirmación.<br>
                      Si tienes alguna pregunta, responde a este email.
                    </p>
                  </div>
                </body>
              </html>
            `,
            Charset: 'UTF-8',
          },
        },
      },
    })

    // Enviar email de confirmación
    await sesClient.send(confirmationCommand)

    return NextResponse.json({
      success: true,
      messageId: result.MessageId,
      message: 'Email enviado exitosamente',
    })
  } catch (error: any) {
    console.error('Error sending email:', error)
    
    // Manejar errores específicos de SES
    if (error.name === 'MessageRejected') {
      return NextResponse.json(
        { 
          error: 'Email no verificado. Por favor, verifica el email en AWS SES.',
          details: error.message
        },
        { status: 400 }
      )
    }
    
    return NextResponse.json(
      { 
        error: 'Error interno del servidor',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined
      },
      { status: 500 }
    )
  }
}
