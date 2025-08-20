"use client"

import { useState } from "react"
import styles from "./ScheduleConfigDialog.module.css"

export default function ScheduleConfigDialog({ open, onOpenChange, service }) {
  const [schedule, setSchedule] = useState({
    monday: { enabled: true, start: "09:00", end: "18:00" },
    tuesday: { enabled: true, start: "09:00", end: "18:00" },
    wednesday: { enabled: true, start: "09:00", end: "18:00" },
    thursday: { enabled: true, start: "09:00", end: "18:00" },
    friday: { enabled: true, start: "09:00", end: "18:00" },
    saturday: { enabled: true, start: "10:00", end: "16:00" },
    sunday: { enabled: false, start: "10:00", end: "16:00" },
  })

  const dayNames = {
    monday: "Lunes",
    tuesday: "Martes",
    wednesday: "Miércoles",
    thursday: "Jueves",
    friday: "Viernes",
    saturday: "Sábado",
    sunday: "Domingo",
  }

  const handleDayToggle = (day) => {
    setSchedule((prev) => ({
      ...prev,
      [day]: { ...prev[day], enabled: !prev[day].enabled },
    }))
  }

  const handleTimeChange = (day, field, value) => {
    setSchedule((prev) => ({
      ...prev,
      [day]: { ...prev[day], [field]: value },
    }))
  }

  const handleSave = () => {
    console.log("[v0] Saving schedule:", schedule)
    onOpenChange()
  }

  if (!open) return null

  return (
    <div className={styles.overlay}>
      <div className={styles.dialog}>
        <div className={styles.header}>
          <h2>Configurar Horarios - {service?.name}</h2>
          <button onClick={onOpenChange} className={styles.closeButton}>
            ×
          </button>
        </div>

        <div className={styles.content}>
          <div className={styles.scheduleList}>
            {Object.entries(schedule).map(([day, config]) => (
              <div key={day} className={styles.dayRow}>
                <div className={styles.dayInfo}>
                  <label className={styles.dayToggle}>
                    <input type="checkbox" checked={config.enabled} onChange={() => handleDayToggle(day)} />
                    <span className={styles.dayName}>{dayNames[day]}</span>
                  </label>
                </div>

                {config.enabled && (
                  <div className={styles.timeInputs}>
                    <input
                      type="time"
                      value={config.start}
                      onChange={(e) => handleTimeChange(day, "start", e.target.value)}
                      className={styles.timeInput}
                    />
                    <span className={styles.timeSeparator}>-</span>
                    <input
                      type="time"
                      value={config.end}
                      onChange={(e) => handleTimeChange(day, "end", e.target.value)}
                      className={styles.timeInput}
                    />
                  </div>
                )}

                {!config.enabled && <div className={styles.closedLabel}>Cerrado</div>}
              </div>
            ))}
          </div>

          <div className={styles.actions}>
            <button onClick={onOpenChange} className={styles.cancelButton}>
              Cancelar
            </button>
            <button onClick={handleSave} className={styles.saveButton}>
              Guardar Horarios
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
