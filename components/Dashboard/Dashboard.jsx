"use client"

import { useState } from "react"
import { Calendar, Clock, Users, DollarSign, Plus, Settings, MessageCircle, TrendingUp } from "lucide-react"
import Link from "next/link"
import WhatsAppFloatButton from "../WhatsAppFloatButton/WhatsAppFloatButton"
import styles from "./Dashboard.module.css"

export default function Dashboard() {
  const [stats] = useState({
    totalReservas: 24,
    reservasHoy: 8,
    ingresosMes: 15600,
    serviciosActivos: 6,
  })

  const [proximasReservas] = useState([
    { id: 1, cliente: "María García", servicio: "Corte y Peinado", hora: "10:00", telefono: "+54911234567" },
    { id: 2, cliente: "Juan Pérez", servicio: "Cancha de Fútbol", hora: "14:30", telefono: "+54911234568" },
    { id: 3, cliente: "Ana López", servicio: "Masaje Relajante", hora: "16:00", telefono: "+54911234569" },
  ])

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <h1 className={styles.title}>Panel de Control</h1>
          <p className={styles.subtitle}>Gestiona tus servicios y reservas</p>
        </div>
        <nav className={styles.nav}>
          <Link href="/servicios" className={styles.navLink}>
            <Settings className={styles.navIcon} />
            Servicios
          </Link>
          <Link href="/ingresos" className={styles.navLink}>
            <TrendingUp className={styles.navIcon} />
            Ingresos
          </Link>
          <Link href="/whatsapp" className={styles.navLink}>
            <MessageCircle className={styles.navIcon} />
            WhatsApp
          </Link>
        </nav>
      </header>

      <main className={styles.main}>
        <section className={styles.statsSection}>
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <div className={styles.statHeader}>
                <h3 className={styles.statTitle}>Total Reservas</h3>
                <Calendar className={styles.statIcon} />
              </div>
              <p className={styles.statValue}>{stats.totalReservas}</p>
              <p className={styles.statChange}>+12% vs mes anterior</p>
            </div>

            <div className={styles.statCard}>
              <div className={styles.statHeader}>
                <h3 className={styles.statTitle}>Reservas Hoy</h3>
                <Clock className={styles.statIcon} />
              </div>
              <p className={styles.statValue}>{stats.reservasHoy}</p>
              <p className={styles.statChange}>+3 vs ayer</p>
            </div>

            <div className={styles.statCard}>
              <div className={styles.statHeader}>
                <h3 className={styles.statTitle}>Ingresos del Mes</h3>
                <DollarSign className={styles.statIcon} />
              </div>
              <p className={styles.statValue}>${stats.ingresosMes.toLocaleString()}</p>
              <p className={styles.statChange}>+8% vs mes anterior</p>
            </div>

            <div className={styles.statCard}>
              <div className={styles.statHeader}>
                <h3 className={styles.statTitle}>Servicios Activos</h3>
                <Users className={styles.statIcon} />
              </div>
              <p className={styles.statValue}>{stats.serviciosActivos}</p>
              <p className={styles.statChange}>2 nuevos esta semana</p>
            </div>
          </div>
        </section>

        <section className={styles.actionsSection}>
          <h2 className={styles.sectionTitle}>Acciones Rápidas</h2>
          <div className={styles.actionsGrid}>
            <Link href="/servicios" className={styles.actionCard}>
              <Plus className={styles.actionIcon} />
              <h3 className={styles.actionTitle}>Crear Servicio</h3>
              <p className={styles.actionDescription}>Agrega un nuevo servicio a tu catálogo</p>
            </Link>

            <Link href="/reservar" className={styles.actionCard}>
              <Calendar className={styles.actionIcon} />
              <h3 className={styles.actionTitle}>Ver Reservas</h3>
              <p className={styles.actionDescription}>Gestiona las reservas de tus clientes</p>
            </Link>

            <Link href="/ingresos" className={styles.actionCard}>
              <TrendingUp className={styles.actionIcon} />
              <h3 className={styles.actionTitle}>Análisis de Ingresos</h3>
              <p className={styles.actionDescription}>Revisa estadísticas y tendencias</p>
            </Link>

            <Link href="/whatsapp" className={styles.actionCard}>
              <MessageCircle className={styles.actionIcon} />
              <h3 className={styles.actionTitle}>Centro WhatsApp</h3>
              <p className={styles.actionDescription}>Gestiona mensajes y templates</p>
            </Link>
          </div>
        </section>

        <section className={styles.reservasSection}>
          <h2 className={styles.sectionTitle}>Próximas Reservas</h2>
          <div className={styles.reservasList}>
            {proximasReservas.map((reserva) => (
              <div key={reserva.id} className={styles.reservaCard}>
                <div className={styles.reservaInfo}>
                  <h4 className={styles.reservaCliente}>{reserva.cliente}</h4>
                  <p className={styles.reservaServicio}>{reserva.servicio}</p>
                  <p className={styles.reservaHora}>{reserva.hora}</p>
                </div>
                <a
                  href={`https://wa.me/${reserva.telefono.replace("+", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.whatsappButton}
                >
                  <MessageCircle className={styles.whatsappIcon} />
                  Contactar
                </a>
              </div>
            ))}
          </div>
        </section>
      </main>

      <WhatsAppFloatButton />
    </div>
  )
}
