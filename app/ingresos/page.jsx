"use client"

import { useState } from "react"
import { TrendingUp, DollarSign, Calendar, BarChart3, ArrowUp } from "lucide-react"
import Link from "next/link"
import styles from "./IngresosPage.module.css"

export default function IngresosPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("month")

  // Datos simulados de ingresos
  const stats = {
    totalRevenue: 484000,
    totalBookings: 85,
    averageBookingValue: 5694,
    growthRate: 12.5,
    topService: "Cancha de Fútbol",
    monthlyData: [
      { month: "Ene", revenue: 320000, bookings: 65 },
      { month: "Feb", revenue: 380000, bookings: 72 },
      { month: "Mar", revenue: 484000, bookings: 85 },
    ],
    serviceBreakdown: [
      { name: "Cancha de Fútbol", revenue: 360000, bookings: 45, percentage: 74.4 },
      { name: "Corte de Cabello", revenue: 70000, bookings: 28, percentage: 14.5 },
      { name: "Masaje Relajante", revenue: 54000, bookings: 12, percentage: 11.1 },
    ],
    dailyStats: [
      { day: "Lun", revenue: 68000, bookings: 12 },
      { day: "Mar", revenue: 72000, bookings: 14 },
      { day: "Mié", revenue: 65000, bookings: 11 },
      { day: "Jue", revenue: 78000, bookings: 15 },
      { day: "Vie", revenue: 85000, bookings: 16 },
      { day: "Sáb", revenue: 116000, bookings: 17 },
    ],
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.headerLeft}>
            <Link href="/" className={styles.backButton}>
              ← Volver al Dashboard
            </Link>
            <div>
              <h1 className={styles.title}>Análisis de Ingresos</h1>
              <p className={styles.subtitle}>Estadísticas detalladas de tu negocio</p>
            </div>
          </div>
          <div className={styles.periodSelector}>
            <button
              onClick={() => setSelectedPeriod("week")}
              className={`${styles.periodButton} ${selectedPeriod === "week" ? styles.active : ""}`}
            >
              Semana
            </button>
            <button
              onClick={() => setSelectedPeriod("month")}
              className={`${styles.periodButton} ${selectedPeriod === "month" ? styles.active : ""}`}
            >
              Mes
            </button>
            <button
              onClick={() => setSelectedPeriod("year")}
              className={`${styles.periodButton} ${selectedPeriod === "year" ? styles.active : ""}`}
            >
              Año
            </button>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        {/* Estadísticas principales */}
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statHeader}>
              <DollarSign className={styles.statIcon} />
              <div className={styles.growthIndicator}>
                <ArrowUp className={styles.growthIcon} />
                <span>+{stats.growthRate}%</span>
              </div>
            </div>
            <div className={styles.statNumber}>${stats.totalRevenue.toLocaleString()}</div>
            <p className={styles.statLabel}>Ingresos Totales</p>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statHeader}>
              <Calendar className={styles.statIcon} />
            </div>
            <div className={styles.statNumber}>{stats.totalBookings}</div>
            <p className={styles.statLabel}>Servicios Solicitados</p>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statHeader}>
              <BarChart3 className={styles.statIcon} />
            </div>
            <div className={styles.statNumber}>${stats.averageBookingValue.toLocaleString()}</div>
            <p className={styles.statLabel}>Valor Promedio por Reserva</p>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statHeader}>
              <TrendingUp className={styles.statIcon} />
            </div>
            <div className={styles.statNumber}>{stats.topService}</div>
            <p className={styles.statLabel}>Servicio Más Solicitado</p>
          </div>
        </div>

        {/* Gráfico de tendencias */}
        <div className={styles.chartSection}>
          <h2 className={styles.sectionTitle}>Tendencia de Ingresos</h2>
          <div className={styles.chartContainer}>
            <div className={styles.chart}>
              {stats.monthlyData.map((data, index) => (
                <div key={data.month} className={styles.chartBar}>
                  <div
                    className={styles.bar}
                    style={{
                      height: `${(data.revenue / Math.max(...stats.monthlyData.map((d) => d.revenue))) * 100}%`,
                    }}
                  ></div>
                  <span className={styles.barLabel}>{data.month}</span>
                  <span className={styles.barValue}>${(data.revenue / 1000).toFixed(0)}k</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Análisis por servicio */}
        <div className={styles.serviceAnalysis}>
          <h2 className={styles.sectionTitle}>Análisis por Servicio</h2>
          <div className={styles.serviceList}>
            {stats.serviceBreakdown.map((service, index) => (
              <div key={service.name} className={styles.serviceItem}>
                <div className={styles.serviceInfo}>
                  <h3 className={styles.serviceName}>{service.name}</h3>
                  <div className={styles.serviceStats}>
                    <span>{service.bookings} reservas</span>
                    <span>${service.revenue.toLocaleString()}</span>
                  </div>
                </div>
                <div className={styles.serviceProgress}>
                  <div className={styles.progressBar}>
                    <div className={styles.progressFill} style={{ width: `${service.percentage}%` }}></div>
                  </div>
                  <span className={styles.percentage}>{service.percentage}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Estadísticas por día de la semana */}
        <div className={styles.dailyStats}>
          <h2 className={styles.sectionTitle}>Rendimiento por Día</h2>
          <div className={styles.dailyGrid}>
            {stats.dailyStats.map((day) => (
              <div key={day.day} className={styles.dayCard}>
                <h3 className={styles.dayName}>{day.day}</h3>
                <div className={styles.dayRevenue}>${(day.revenue / 1000).toFixed(0)}k</div>
                <div className={styles.dayBookings}>{day.bookings} reservas</div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
