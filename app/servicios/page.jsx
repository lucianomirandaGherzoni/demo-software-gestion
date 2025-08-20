"use client"

import { useState } from "react"
import { Plus, Settings, BarChart3, Clock, DollarSign, Calendar } from "lucide-react"
import Link from "next/link"
import CreateServiceDialog from "../../components/CreateServiceDialog/CreateServiceDialog"
import EditServiceDialog from "../../components/EditServiceDialog/EditServiceDialog"
import ServiceStatsDialog from "../../components/ServiceStatsDialog/ServiceStatsDialog"
import ScheduleConfigDialog from "../../components/ScheduleConfigDialog/ScheduleConfigDialog"
import styles from "./ServiciosPage.module.css"

export default function ServiciosPage() {
  const [services, setServices] = useState([
    {
      id: 1,
      name: "Corte de Cabello",
      description: "Corte profesional con lavado incluido",
      duration: 45,
      price: 2500,
      category: "Peluquería",
      available: true,
      bookingsThisMonth: 28,
      revenue: 70000,
    },
    {
      id: 2,
      name: "Cancha de Fútbol",
      description: "Alquiler de cancha por hora",
      duration: 60,
      price: 8000,
      category: "Deportes",
      available: true,
      bookingsThisMonth: 45,
      revenue: 360000,
    },
    {
      id: 3,
      name: "Masaje Relajante",
      description: "Sesión de masajes terapéuticos",
      duration: 90,
      price: 4500,
      category: "Salud",
      available: false,
      bookingsThisMonth: 12,
      revenue: 54000,
    },
  ])

  const [dialogs, setDialogs] = useState({
    create: false,
    edit: false,
    stats: false,
    schedule: false,
  })

  const [selectedService, setSelectedService] = useState(null)

  const openDialog = (type, service = null) => {
    setSelectedService(service)
    setDialogs((prev) => ({ ...prev, [type]: true }))
  }

  const closeDialog = (type) => {
    setDialogs((prev) => ({ ...prev, [type]: false }))
    setSelectedService(null)
  }

  const handleCreateService = (serviceData) => {
    const newService = {
      id: Date.now(),
      ...serviceData,
      available: true,
      bookingsThisMonth: 0,
      revenue: 0,
    }
    setServices((prev) => [...prev, newService])
    closeDialog("create")
  }

  const handleEditService = (serviceData) => {
    setServices((prev) =>
      prev.map((service) => (service.id === selectedService.id ? { ...service, ...serviceData } : service)),
    )
    closeDialog("edit")
  }

  const toggleServiceAvailability = (serviceId) => {
    setServices((prev) =>
      prev.map((service) => (service.id === serviceId ? { ...service, available: !service.available } : service)),
    )
  }

  const totalServices = services.length
  const activeServices = services.filter((s) => s.available).length
  const totalRevenue = services.reduce((sum, s) => sum + s.revenue, 0)
  const totalBookings = services.reduce((sum, s) => sum + s.bookingsThisMonth, 0)

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.headerLeft}>
            <Link href="/" className={styles.backButton}>
              ← Volver al Dashboard
            </Link>
            <div>
              <h1 className={styles.title}>Gestión de Servicios</h1>
              <p className={styles.subtitle}>Administra tu catálogo de servicios</p>
            </div>
          </div>
          <button onClick={() => openDialog("create")} className={styles.createButton}>
            <Plus className={styles.buttonIcon} />
            Nuevo Servicio
          </button>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>{totalServices}</div>
            <p className={styles.statLabel}>Total Servicios</p>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>{activeServices}</div>
            <p className={styles.statLabel}>Servicios Activos</p>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>${totalRevenue.toLocaleString()}</div>
            <p className={styles.statLabel}>Ingresos del Mes</p>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>{totalBookings}</div>
            <p className={styles.statLabel}>Reservas del Mes</p>
          </div>
        </div>

        {services.length === 0 ? (
          <div className={styles.emptyState}>
            <Settings className={styles.emptyStateIcon} />
            <div className={styles.emptyStateContent}>
              <h3>No tienes servicios creados</h3>
              <p>Crea tu primer servicio para comenzar a recibir reservas</p>
            </div>
            <button onClick={() => openDialog("create")} className={styles.createButton}>
              <Plus className={styles.buttonIcon} />
              Crear Primer Servicio
            </button>
          </div>
        ) : (
          <div className={styles.servicesGrid}>
            {services.map((service) => (
              <div key={service.id} className={styles.serviceCard}>
                <div className={styles.cardHeader}>
                  <div>
                    <h3 className={styles.serviceName}>{service.name}</h3>
                    <p className={styles.serviceDescription}>{service.description}</p>
                  </div>
                  <span className={styles.categoryBadge}>{service.category}</span>
                </div>

                <div className={styles.serviceDetails}>
                  <div className={styles.serviceInfo}>
                    <Clock className={styles.infoIcon} />
                    <span>{service.duration} minutos</span>
                  </div>
                  <div className={styles.serviceInfo}>
                    <DollarSign className={styles.infoIcon} />
                    <span>${service.price.toLocaleString()}</span>
                  </div>
                  <div className={styles.serviceInfo}>
                    <Calendar className={styles.infoIcon} />
                    <span>{service.bookingsThisMonth} reservas este mes</span>
                  </div>
                </div>

                <div className={styles.monthlyStats}>
                  <div className={styles.monthlyStatsLabel}>Ingresos del mes</div>
                  <div className={styles.monthlyStatsValue}>${service.revenue.toLocaleString()}</div>
                </div>

                <div className={styles.actions}>
                  <div className={styles.actionRow}>
                    <button onClick={() => openDialog("edit", service)} className={styles.editButton}>
                      Editar
                    </button>
                    <button onClick={() => openDialog("stats", service)} className={styles.editButton}>
                      <BarChart3 className={styles.buttonIcon} />
                      Estadísticas
                    </button>
                  </div>
                  <div className={styles.actionRow}>
                    <button onClick={() => openDialog("schedule", service)} className={styles.editButton}>
                      <Clock className={styles.buttonIcon} />
                      Horarios
                    </button>
                    <button
                      onClick={() => toggleServiceAvailability(service.id)}
                      className={`${styles.toggleButton} ${service.available ? styles.active : styles.inactive}`}
                    >
                      {service.available ? "Desactivar" : "Activar"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <CreateServiceDialog
        open={dialogs.create}
        onOpenChange={() => closeDialog("create")}
        onCreateService={handleCreateService}
      />

      <EditServiceDialog
        open={dialogs.edit}
        onOpenChange={() => closeDialog("edit")}
        service={selectedService}
        onEditService={handleEditService}
      />

      <ServiceStatsDialog open={dialogs.stats} onOpenChange={() => closeDialog("stats")} service={selectedService} />

      <ScheduleConfigDialog
        open={dialogs.schedule}
        onOpenChange={() => closeDialog("schedule")}
        service={selectedService}
        onUpdateSchedule={(scheduleData) => {
          console.log("Schedule updated:", scheduleData)
          closeDialog("schedule")
        }}
      />
    </div>
  )
}
