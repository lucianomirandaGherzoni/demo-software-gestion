"use client"

import { useState } from "react"
import { Calendar, Clock, ArrowLeft } from "lucide-react"
import styles from "./TimeSlotSelector.module.css"

export default function TimeSlotSelector({ service, onTimeSelect, onBack }) {
  const [selectedDate, setSelectedDate] = useState("")
  const [selectedTime, setSelectedTime] = useState("")

  // Generate next 7 days
  const generateDates = () => {
    const dates = []
    const today = new Date()

    for (let i = 0; i < 7; i++) {
      const date = new Date(today)
      date.setDate(today.getDate() + i)
      dates.push({
        date: date.toISOString().split("T")[0],
        display: date.toLocaleDateString("es-AR", {
          weekday: "short",
          day: "numeric",
          month: "short",
        }),
        isToday: i === 0,
      })
    }
    return dates
  }

  // Generate time slots
  const generateTimeSlots = () => {
    const slots = []
    const startHour = 9
    const endHour = 18
    const interval = 30 // minutes

    for (let hour = startHour; hour < endHour; hour++) {
      for (let minute = 0; minute < 60; minute += interval) {
        const time = `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`
        slots.push({
          time,
          available: Math.random() > 0.3, // 70% availability simulation
        })
      }
    }
    return slots
  }

  const dates = generateDates()
  const timeSlots = generateTimeSlots()

  const handleDateSelect = (date) => {
    setSelectedDate(date)
    setSelectedTime("") // Reset time when date changes
  }

  const handleTimeSelect = (time) => {
    setSelectedTime(time)
  }

  const handleConfirm = () => {
    if (selectedDate && selectedTime) {
      const dateObj = new Date(selectedDate)
      const formattedDate = dateObj.toLocaleDateString("es-AR", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
      onTimeSelect(formattedDate, selectedTime)
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>
          <Calendar className={styles.sectionIcon} />
          Selecciona una fecha
        </h3>
        <div className={styles.dateGrid}>
          {dates.map((dateItem) => (
            <button
              key={dateItem.date}
              onClick={() => handleDateSelect(dateItem.date)}
              className={`${styles.dateButton} ${
                selectedDate === dateItem.date ? styles.selected : ""
              } ${dateItem.isToday ? styles.today : ""}`}
            >
              <span className={styles.dateDisplay}>{dateItem.display}</span>
              {dateItem.isToday && <span className={styles.todayLabel}>Hoy</span>}
            </button>
          ))}
        </div>
      </div>

      {selectedDate && (
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>
            <Clock className={styles.sectionIcon} />
            Selecciona un horario
          </h3>
          <div className={styles.timeGrid}>
            {timeSlots.map((slot) => (
              <button
                key={slot.time}
                onClick={() => handleTimeSelect(slot.time)}
                disabled={!slot.available}
                className={`${styles.timeButton} ${
                  selectedTime === slot.time ? styles.selected : ""
                } ${!slot.available ? styles.unavailable : ""}`}
              >
                {slot.time}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className={styles.actions}>
        <button onClick={onBack} className={styles.backButton}>
          <ArrowLeft className={styles.buttonIcon} />
          Volver
        </button>
        <button onClick={handleConfirm} disabled={!selectedDate || !selectedTime} className={styles.confirmButton}>
          Continuar
        </button>
      </div>
    </div>
  )
}
