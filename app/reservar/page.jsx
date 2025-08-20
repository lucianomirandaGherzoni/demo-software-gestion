"use client"

import { useState } from "react"
import { Calendar, Clock, DollarSign, Phone, ArrowRight, Check } from "lucide-react"
import ServiceSelector from "../../components/ServiceSelector/ServiceSelector"
import TimeSlotSelector from "../../components/TimeSlotSelector/TimeSlotSelector"
import BookingConfirmation from "../../components/BookingConfirmation/BookingConfirmation"
import WhatsAppFloatButton from "../../components/WhatsAppFloatButton/WhatsAppFloatButton"
import styles from "./ReservarPage.module.css"

// Mock business data
const businessInfo = {
  name: "Estudio Profesional",
  description: "Tu lugar de confianza para servicios de calidad",
  phone: "+54 9 11 1234-5678",
  address: "Av. Corrientes 1234, CABA",
}

const mockServices = [
  {
    id: 1,
    name: "Corte de Cabello",
    description: "Corte profesional con lavado incluido",
    duration: 45,
    price: 2500,
    category: "Peluquería",
    available: true,
  },
  {
    id: 2,
    name: "Cancha de Fútbol",
    description: "Cancha de césped sintético para 10 jugadores",
    duration: 90,
    price: 8000,
    category: "Deportes",
    available: true,
  },
  {
    id: 3,
    name: "Consulta Médica",
    description: "Consulta médica general",
    duration: 30,
    price: 5000,
    category: "Salud",
    available: true,
  },
]

export default function BookingPage() {
  const [step, setStep] = useState(1)
  const [selectedService, setSelectedService] = useState(null)
  const [selectedDate, setSelectedDate] = useState("")
  const [selectedTime, setSelectedTime] = useState("")
  const [clientData, setClientData] = useState({
    name: "",
    phone: "",
    notes: "",
  })
  const [bookingConfirmed, setBookingConfirmed] = useState(false)

  const handleServiceSelect = (service) => {
    setSelectedService(service)
    setStep(2)
  }

  const handleTimeSelect = (date, time) => {
    setSelectedDate(date)
    setSelectedTime(time)
    setStep(3)
  }

  const handleBookingSubmit = (e) => {
    e.preventDefault()
    if (!clientData.name || !clientData.phone) return

    setBookingConfirmed(true)
    setStep(4)
  }

  const handleInputChange = (field, value) => {
    setClientData((prev) => ({ ...prev, [field]: value }))
  }

  const resetBooking = () => {
    setStep(1)
    setSelectedService(null)
    setSelectedDate("")
    setSelectedTime("")
    setClientData({ name: "", phone: "", notes: "" })
    setBookingConfirmed(false)
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <h1 className={styles.businessName}>{businessInfo.name}</h1>
          <p className={styles.businessDescription}>{businessInfo.description}</p>
          <div className={styles.businessInfo}>
            <span className={styles.businessPhone}>
              <Phone className={styles.phoneIcon} />
              {businessInfo.phone}
            </span>
            <span className={styles.businessAddress}>{businessInfo.address}</span>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.progressSteps}>
          {[
            { num: 1, label: "Servicio", active: step >= 1, completed: step > 1 },
            { num: 2, label: "Horario", active: step >= 2, completed: step > 2 },
            { num: 3, label: "Datos", active: step >= 3, completed: step > 3 },
            { num: 4, label: "Confirmación", active: step >= 4, completed: false },
          ].map((stepItem, index) => (
            <div key={stepItem.num} className={styles.stepContainer}>
              <div className={styles.stepItem}>
                <div
                  className={`${styles.stepNumber} ${stepItem.completed ? styles.completed : stepItem.active ? styles.active : styles.inactive}`}
                >
                  {stepItem.completed ? <Check className={styles.checkIcon} /> : stepItem.num}
                </div>
                <span className={`${styles.stepLabel} ${stepItem.active ? styles.activeLabel : styles.inactiveLabel}`}>
                  {stepItem.label}
                </span>
              </div>
              {index < 3 && <ArrowRight className={styles.arrowIcon} />}
            </div>
          ))}
        </div>

        {step === 1 && (
          <div className={styles.stepContent}>
            <div className={styles.stepHeader}>
              <h2 className={styles.stepTitle}>Selecciona un Servicio</h2>
              <p className={styles.stepDescription}>Elige el servicio que deseas reservar</p>
            </div>
            <ServiceSelector services={mockServices} onServiceSelect={handleServiceSelect} />
          </div>
        )}

        {step === 2 && selectedService && (
          <div className={styles.stepContent}>
            <div className={styles.stepHeader}>
              <h2 className={styles.stepTitle}>Selecciona Fecha y Hora</h2>
              <p className={styles.stepDescription}>
                Servicio: <span className={styles.highlight}>{selectedService.name}</span> • Duración:{" "}
                {selectedService.duration} min • Precio: ${selectedService.price.toLocaleString()}
              </p>
            </div>
            <TimeSlotSelector service={selectedService} onTimeSelect={handleTimeSelect} onBack={() => setStep(1)} />
          </div>
        )}

        {step === 3 && (
          <div className={styles.stepContent}>
            <div className={styles.stepHeader}>
              <h2 className={styles.stepTitle}>Completa tus Datos</h2>
              <p className={styles.stepDescription}>Información necesaria para confirmar tu reserva</p>
            </div>

            <div className={styles.formGrid}>
              <div className={styles.summaryCard}>
                <h3 className={styles.cardTitle}>Resumen de tu Reserva</h3>
                <div className={styles.summaryItems}>
                  <div className={styles.summaryItem}>
                    <div className={styles.summaryIcon}>
                      <Clock className={styles.icon} />
                    </div>
                    <div className={styles.summaryText}>
                      <div className={styles.summaryLabel}>{selectedService.name}</div>
                      <div className={styles.summaryValue}>{selectedService.description}</div>
                    </div>
                  </div>
                  <div className={styles.summaryItem}>
                    <div className={styles.summaryIcon}>
                      <Calendar className={styles.icon} />
                    </div>
                    <div className={styles.summaryText}>
                      <div className={styles.summaryLabel}>{selectedDate}</div>
                      <div className={styles.summaryValue}>
                        {selectedTime} • {selectedService.duration} min
                      </div>
                    </div>
                  </div>
                  <div className={styles.summaryItem}>
                    <div className={styles.summaryIcon}>
                      <DollarSign className={styles.icon} />
                    </div>
                    <div className={styles.summaryText}>
                      <div className={styles.summaryLabel}>${selectedService.price.toLocaleString()}</div>
                      <div className={styles.summaryValue}>Precio del servicio</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.formCard}>
                <h3 className={styles.cardTitle}>Tus Datos</h3>
                <form onSubmit={handleBookingSubmit} className={styles.form}>
                  <div className={styles.formGroup}>
                    <label htmlFor="name" className={styles.label}>
                      Nombre Completo *
                    </label>
                    <input
                      id="name"
                      type="text"
                      placeholder="Tu nombre completo"
                      value={clientData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      required
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="phone" className={styles.label}>
                      Teléfono *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="+54 9 11 1234-5678"
                      value={clientData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      required
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="notes" className={styles.label}>
                      Notas adicionales (opcional)
                    </label>
                    <textarea
                      id="notes"
                      placeholder="Alguna información adicional..."
                      value={clientData.notes}
                      onChange={(e) => handleInputChange("notes", e.target.value)}
                      rows={3}
                      className={styles.textarea}
                    />
                  </div>

                  <div className={styles.formActions}>
                    <button type="button" onClick={() => setStep(2)} className={styles.backButton}>
                      Volver
                    </button>
                    <button type="submit" className={styles.submitButton}>
                      Confirmar Reserva
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {step === 4 && bookingConfirmed && (
          <BookingConfirmation
            service={selectedService}
            date={selectedDate}
            time={selectedTime}
            clientData={clientData}
            businessInfo={businessInfo}
            onNewBooking={resetBooking}
          />
        )}
      </main>

      <WhatsAppFloatButton
        businessPhone="+54 9 11 1234-5678"
        businessName="Estudio Profesional"
        welcomeMessage="¡Hola! ¿Necesitas ayuda con tu reserva?"
      />
    </div>
  )
}
