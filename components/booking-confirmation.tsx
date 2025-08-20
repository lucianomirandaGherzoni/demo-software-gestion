"use client"

import { Check, Calendar, Clock, DollarSign, User, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface BookingConfirmationProps {
  service: any
  date: string
  time: string
  clientData: any
  businessInfo: any
  onNewBooking: () => void
}

export function BookingConfirmation({
  service,
  date,
  time,
  clientData,
  businessInfo,
  onNewBooking,
}: BookingConfirmationProps) {
  const handleWhatsAppContact = () => {
    const message = `Hola! Acabo de reservar un turno:
    
Servicio: ${service.name}
Fecha: ${date}
Hora: ${time}
Cliente: ${clientData.name}
Teléfono: ${clientData.phone}
${clientData.notes ? `Notas: ${clientData.notes}` : ""}

¡Gracias!`

    const whatsappUrl = `https://wa.me/${businessInfo.phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center">
        <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Check className="h-8 w-8 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-green-600 mb-2">¡Reserva Confirmada!</h2>
        <p className="text-muted-foreground">
          Tu turno ha sido reservado exitosamente. Recibirás una confirmación por WhatsApp.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Detalles de tu Reserva</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="font-medium">{service.name}</div>
                <div className="text-sm text-muted-foreground">{service.duration} minutos</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Calendar className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="font-medium">{date}</div>
                <div className="text-sm text-muted-foreground">{time}</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <User className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="font-medium">{clientData.name}</div>
                <div className="text-sm text-muted-foreground">{clientData.phone}</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <DollarSign className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="font-medium">${service.price.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">Total a pagar</div>
              </div>
            </div>
          </div>

          {clientData.notes && (
            <div className="border-t pt-4">
              <div className="text-sm font-medium mb-1">Notas adicionales:</div>
              <div className="text-sm text-muted-foreground">{clientData.notes}</div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex flex-col sm:flex-row gap-3">
        <Button onClick={handleWhatsAppContact} className="flex-1">
          <MessageCircle className="h-4 w-4 mr-2" />
          Contactar por WhatsApp
        </Button>
        <Button variant="outline" onClick={onNewBooking} className="flex-1 bg-transparent">
          Hacer otra Reserva
        </Button>
      </div>

      <div className="text-center text-sm text-muted-foreground">
        <p>¿Necesitas cancelar o modificar tu reserva?</p>
        <p>Contactanos por WhatsApp: {businessInfo.phone}</p>
      </div>
    </div>
  )
}
