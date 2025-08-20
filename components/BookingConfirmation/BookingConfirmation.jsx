"use client"

import { useState } from "react"
import { Check, Calendar, Clock, DollarSign, User, Phone, MessageCircle, RotateCcw } from "lucide-react"
import styles from "./BookingConfirmation.module.css"

export default function BookingConfirmation({ service, date, time, clientData, businessInfo, onNewBooking }) {
  const [bookingId] = useState(() => Math.random().toString(36).substr(2, 9).toUpperCase())

  const sendWhatsAppConfirmation = () => {
    const message = `¡Hola! Confirmo mi reserva:
    
📅 Servicio: ${service.name}
📅 Fecha: ${date}
⏰ Hora: ${time}
👤 Cliente: ${clientData.name}
📞 Teléfono: ${clientData.phone}
🆔 Reserva: ${bookingId}

${clientData.notes ? `📝 Notas: ${clientData.notes}` : ""}

¡Gracias!`

    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${businessInfo.phone.replace(/\D/g, "")}?text=${encodedMessage}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <div className={styles.container}>
      <div className={styles.successHeader}>
        <div className={styles.successIcon}>
          <Check className={styles.checkIcon} />
        </div>
        <h2 className={styles.successTitle}>¡Reserva Confirmada!</h2>
        <p className={styles.successMessage}>
          Tu reserva ha sido confirmada exitosamente. Recibirás un recordatorio antes de tu cita.
        </p>
      </div>

      <div className={styles.bookingDetails}>
        <div className={styles.bookingCard}>
          <div className={styles.cardHeader}>
            <h3 className={styles.cardTitle}>Detalles de tu Reserva</h3>
            <div className={styles.bookingId}>
              <span className={styles.idLabel}>ID:</span>
              <span className={styles.idValue}>{bookingId}</span>
            </div>
          </div>

          <div className={styles.detailsList}>
            <div className={styles.detailItem}>
              <div className={styles.detailIcon}>
                <Calendar className={styles.icon} />
              </div>
              <div className={styles.detailContent}>
                <span className={styles.detailLabel}>Servicio</span>
                <span className={styles.detailValue}>{service.name}</span>
                <span className={styles.detailSubtext}>{service.description}</span>
              </div>
            </div>

            <div className={styles.detailItem}>
              <div className={styles.detailIcon}>
                <Clock className={styles.icon} />
              </div>
              <div className={styles.detailContent}>
                <span className={styles.detailLabel}>Fecha y Hora</span>
                <span className={styles.detailValue}>{date}</span>
                <span className={styles.detailSubtext}>
                  {time} • {service.duration} minutos
                </span>
              </div>
            </div>

            <div className={styles.detailItem}>
              <div className={styles.detailIcon}>
                <DollarSign className={styles.icon} />
              </div>
              <div className={styles.detailContent}>
                <span className={styles.detailLabel}>Precio</span>
                <span className={styles.detailValue}>${service.price.toLocaleString()}</span>
                <span className={styles.detailSubtext}>Pago en el lugar</span>
              </div>
            </div>

            <div className={styles.detailItem}>
              <div className={styles.detailIcon}>
                <User className={styles.icon} />
              </div>
              <div className={styles.detailContent}>
                <span className={styles.detailLabel}>Cliente</span>
                <span className={styles.detailValue}>{clientData.name}</span>
                <span className={styles.detailSubtext}>
                  <Phone className={styles.phoneIcon} />
                  {clientData.phone}
                </span>
              </div>
            </div>

            {clientData.notes && (
              <div className={styles.detailItem}>
                <div className={styles.detailIcon}>
                  <MessageCircle className={styles.icon} />
                </div>
                <div className={styles.detailContent}>
                  <span className={styles.detailLabel}>Notas</span>
                  <span className={styles.detailValue}>{clientData.notes}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className={styles.businessCard}>
          <h3 className={styles.cardTitle}>Información del Negocio</h3>
          <div className={styles.businessInfo}>
            <h4 className={styles.businessName}>{businessInfo.name}</h4>
            <p className={styles.businessDescription}>{businessInfo.description}</p>
            <div className={styles.businessContact}>
              <div className={styles.contactItem}>
                <Phone className={styles.contactIcon} />
                <span>{businessInfo.phone}</span>
              </div>
              <div className={styles.contactItem}>
                <span>📍 {businessInfo.address}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.actions}>
        <button onClick={sendWhatsAppConfirmation} className={styles.whatsappButton}>
          <MessageCircle className={styles.buttonIcon} />
          Enviar por WhatsApp
        </button>
        <button onClick={onNewBooking} className={styles.newBookingButton}>
          <RotateCcw className={styles.buttonIcon} />
          Nueva Reserva
        </button>
      </div>

      <div className={styles.footer}>
        <p className={styles.footerText}>
          💡 <strong>Importante:</strong> Llega 10 minutos antes de tu cita. Si necesitas cancelar o reprogramar,
          contáctanos con al menos 2 horas de anticipación.
        </p>
      </div>
    </div>
  )
}
