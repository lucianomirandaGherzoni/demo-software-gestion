"use client"

import styles from "./ServiceStatsDialog.module.css"

export default function ServiceStatsDialog({ open, onOpenChange, service }) {
  if (!open || !service) return null

  const mockStats = {
    totalBookings: 45,
    thisMonth: 12,
    revenue: 1350,
    avgRating: 4.8,
    popularTimes: ["10:00", "14:00", "16:00"],
    weeklyBookings: [8, 12, 6, 15, 9, 18, 7],
  }

  return (
    <div className={styles.overlay}>
      <div className={styles.dialog}>
        <div className={styles.header}>
          <h2>Estadísticas - {service.name}</h2>
          <button onClick={onOpenChange} className={styles.closeButton}>
            ×
          </button>
        </div>

        <div className={styles.content}>
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <div className={styles.statValue}>{mockStats.totalBookings}</div>
              <div className={styles.statLabel}>Total Reservas</div>
            </div>

            <div className={styles.statCard}>
              <div className={styles.statValue}>{mockStats.thisMonth}</div>
              <div className={styles.statLabel}>Este Mes</div>
            </div>

            <div className={styles.statCard}>
              <div className={styles.statValue}>${mockStats.revenue}</div>
              <div className={styles.statLabel}>Ingresos</div>
            </div>

            <div className={styles.statCard}>
              <div className={styles.statValue}>{mockStats.avgRating}</div>
              <div className={styles.statLabel}>Calificación</div>
            </div>
          </div>

          <div className={styles.section}>
            <h3>Horarios Más Populares</h3>
            <div className={styles.timeSlots}>
              {mockStats.popularTimes.map((time, index) => (
                <div key={index} className={styles.timeSlot}>
                  {time}
                </div>
              ))}
            </div>
          </div>

          <div className={styles.section}>
            <h3>Reservas por Día (Última Semana)</h3>
            <div className={styles.chart}>
              {mockStats.weeklyBookings.map((bookings, index) => (
                <div key={index} className={styles.chartBar}>
                  <div className={styles.bar} style={{ height: `${(bookings / 20) * 100}%` }} />
                  <div className={styles.barLabel}>{bookings}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
