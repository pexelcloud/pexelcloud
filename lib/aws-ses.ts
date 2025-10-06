// AWS SES Integration para envío de emails
// Esta función se ejecuta en el servidor (API Route)

export interface EmailData {
  name: string
  email: string
  company?: string
  phone?: string
  service?: string
  message: string
}

export async function sendEmailWithSES(emailData: EmailData) {
  try {
    // Esta función se llamará desde una API Route
    const response = await fetch('/api/send-email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(emailData),
    })

    if (!response.ok) {
      throw new Error('Error al enviar el email')
    }

    return await response.json()
  } catch (error) {
    console.error('Error sending email:', error)
    throw error
  }
}
