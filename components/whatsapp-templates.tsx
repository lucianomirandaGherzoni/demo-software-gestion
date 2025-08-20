"use client"

import { Copy, MessageCircle, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"

interface WhatsAppTemplatesProps {
  businessName: string
  businessPhone: string
}

export function WhatsAppTemplates({ businessName, businessPhone }: WhatsAppTemplatesProps) {
  const [customMessage, setCustomMessage] = useState("")

  const templates = [
    {
      id: "booking_confirmation",
      title: "Confirmación de Reserva",
      description: "Mensaje automático cuando se confirma una reserva",
      template: `¡Hola {clientName}! 👋

Tu reserva ha sido confirmada:

🗓️ Servicio: {serviceName}
📅 Fecha: {date}
⏰ Hora: {time}
💰 Precio: ${"{price}"}

📍 Dirección: {address}

Si necesitas cancelar o modificar tu turno, responde a este mensaje.

¡Te esperamos!
${businessName}`,
    },
    {
      id: "reminder_24h",
      title: "Recordatorio 24h",
      description: "Recordatorio enviado 24 horas antes del turno",
      template: `¡Hola {clientName}! 🔔

Te recordamos que mañana tienes tu turno:

🗓️ {serviceName}
📅 {date} a las {time}
📍 {address}

Si no puedes asistir, por favor avísanos con anticipación.

¡Nos vemos mañana!
${businessName}`,
    },
    {
      id: "welcome_new_client",
      title: "Bienvenida Nuevo Cliente",
      description: "Mensaje de bienvenida para clientes nuevos",
      template: `¡Bienvenido/a a ${businessName}! 🎉

Gracias por elegirnos. Estamos aquí para brindarte el mejor servicio.

📋 Puedes ver nuestros servicios y reservar turnos en: {bookingLink}
📞 Para consultas urgentes, llámanos al: {phone}
⏰ Horarios de atención: Lun-Vie 9:00-18:00

¡Esperamos verte pronto!`,
    },
    {
      id: "cancellation_notice",
      title: "Aviso de Cancelación",
      description: "Notificación cuando se cancela un turno",
      template: `Hola {clientName},

Tu turno del {date} a las {time} para {serviceName} ha sido cancelado.

Si deseas reagendar, puedes:
• Responder a este mensaje
• Usar nuestro sistema de reservas: {bookingLink}
• Llamarnos al {phone}

¡Esperamos verte pronto!
${businessName}`,
    },
  ]

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const sendWhatsAppMessage = (message: string) => {
    const whatsappUrl = `https://wa.me/${businessPhone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-2">Templates de WhatsApp</h3>
        <p className="text-sm text-muted-foreground">
          Plantillas predefinidas para comunicarte con tus clientes de manera profesional
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {templates.map((template) => (
          <Card key={template.id}>
            <CardHeader>
              <CardTitle className="text-base">{template.title}</CardTitle>
              <CardDescription>{template.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-muted/50 p-3 rounded-lg">
                <pre className="text-xs whitespace-pre-wrap font-mono">{template.template}</pre>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => copyToClipboard(template.template)}
                  className="flex-1 bg-transparent"
                >
                  <Copy className="h-4 w-4 mr-2" />
                  Copiar
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => sendWhatsAppMessage(template.template)}
                  className="flex-1 bg-transparent"
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Probar
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Custom Message */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Mensaje Personalizado</CardTitle>
          <CardDescription>Crea y envía un mensaje personalizado</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Escribe tu mensaje personalizado aquí..."
            value={customMessage}
            onChange={(e) => setCustomMessage(e.target.value)}
            rows={4}
          />
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => copyToClipboard(customMessage)}
              disabled={!customMessage.trim()}
              className="flex-1 bg-transparent"
            >
              <Copy className="h-4 w-4 mr-2" />
              Copiar
            </Button>
            <Button
              onClick={() => sendWhatsAppMessage(customMessage)}
              disabled={!customMessage.trim()}
              className="flex-1"
            >
              <Send className="h-4 w-4 mr-2" />
              Enviar por WhatsApp
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
