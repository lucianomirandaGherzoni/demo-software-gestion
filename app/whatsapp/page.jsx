"use client"

import { ArrowLeft, MessageCircle, Settings, Users, BarChart3 } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import styles from "./WhatsAppPage.module.css"

export default function WhatsAppPage() {
  const [activeTab, setActiveTab] = useState("templates")

  const businessInfo = {
    name: "TurnosApp",
    phone: "+54 9 11 1234-5678",
    address: "Av. Corrientes 1234, CABA",
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.headerLeft}>
            <Link href="/" className={styles.backButton}>
              <ArrowLeft className={styles.backIcon} />
              Volver
            </Link>
            <div>
              <h1 className={styles.title}>Centro de WhatsApp</h1>
              <p className={styles.subtitle}>Gestiona la comunicación con tus clientes</p>
            </div>
          </div>
          <div className={styles.statusIndicator}>
            <div className={styles.statusDot}></div>
            <span className={styles.statusText}>Conectado</span>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        {/* Stats Overview */}
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statContent}>
              <MessageCircle className={`${styles.statIcon} ${styles.greenIcon}`} />
              <div>
                <div className={styles.statNumber}>156</div>
                <p className={styles.statLabel}>Mensajes Enviados</p>
              </div>
            </div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statContent}>
              <Users className={`${styles.statIcon} ${styles.blueIcon}`} />
              <div>
                <div className={styles.statNumber}>89</div>
                <p className={styles.statLabel}>Clientes Contactados</p>
              </div>
            </div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statContent}>
              <BarChart3 className={`${styles.statIcon} ${styles.purpleIcon}`} />
              <div>
                <div className={styles.statNumber}>94%</div>
                <p className={styles.statLabel}>Tasa de Respuesta</p>
              </div>
            </div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statContent}>
              <Settings className={`${styles.statIcon} ${styles.orangeIcon}`} />
              <div>
                <div className={styles.statNumber}>12</div>
                <p className={styles.statLabel}>Automatizaciones</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className={styles.tabsContainer}>
          <button
            className={`${styles.tab} ${activeTab === "templates" ? styles.activeTab : styles.inactiveTab}`}
            onClick={() => setActiveTab("templates")}
          >
            <MessageCircle className={styles.tabIcon} />
            Templates
          </button>
          <button
            className={`${styles.tab} ${activeTab === "stats" ? styles.activeTab : styles.inactiveTab}`}
            onClick={() => setActiveTab("stats")}
          >
            <BarChart3 className={styles.tabIcon} />
            Estadísticas
          </button>
          <button
            className={`${styles.tab} ${activeTab === "settings" ? styles.activeTab : styles.inactiveTab}`}
            onClick={() => setActiveTab("settings")}
          >
            <Settings className={styles.tabIcon} />
            Configuración
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === "templates" && (
          <div className={styles.tabContent}>
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <h3 className={styles.cardTitle}>Templates de WhatsApp</h3>
                <p className={styles.cardDescription}>Mensajes predefinidos para diferentes situaciones</p>
              </div>
              <div className={styles.cardContent}>
                <div className={styles.templateGrid}>
                  <div className={styles.templateCard}>
                    <h4 className={styles.templateTitle}>Confirmación de Reserva</h4>
                    <p className={styles.templateText}>
                      ¡Hola! Tu reserva ha sido confirmada para el [FECHA] a las [HORA]. Servicio: [SERVICIO]. ¡Te
                      esperamos!
                    </p>
                    <button className={styles.templateButton}>Usar Template</button>
                  </div>
                  <div className={styles.templateCard}>
                    <h4 className={styles.templateTitle}>Recordatorio 24h</h4>
                    <p className={styles.templateText}>
                      Hola [NOMBRE], te recordamos tu cita mañana [FECHA] a las [HORA]. ¿Confirmas tu asistencia?
                    </p>
                    <button className={styles.templateButton}>Usar Template</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "stats" && (
          <div className={styles.tabContent}>
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <h3 className={styles.cardTitle}>Estadísticas de WhatsApp</h3>
                <p className={styles.cardDescription}>Análisis de la comunicación con clientes</p>
              </div>
              <div className={styles.cardContent}>
                <div className={styles.statsDetailGrid}>
                  <div className={styles.statsDetail}>
                    <h4>Mensajes por Día</h4>
                    <div className={styles.statsChart}>
                      <div className={styles.chartBar} style={{ height: "60%" }}></div>
                      <div className={styles.chartBar} style={{ height: "80%" }}></div>
                      <div className={styles.chartBar} style={{ height: "45%" }}></div>
                      <div className={styles.chartBar} style={{ height: "90%" }}></div>
                      <div className={styles.chartBar} style={{ height: "70%" }}></div>
                    </div>
                  </div>
                  <div className={styles.statsDetail}>
                    <h4>Tipos de Mensaje</h4>
                    <div className={styles.messageTypes}>
                      <div className={styles.messageType}>
                        <span>Confirmaciones</span>
                        <span>45%</span>
                      </div>
                      <div className={styles.messageType}>
                        <span>Recordatorios</span>
                        <span>35%</span>
                      </div>
                      <div className={styles.messageType}>
                        <span>Consultas</span>
                        <span>20%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "settings" && (
          <div className={styles.tabContent}>
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <h3 className={styles.cardTitle}>Configuración de WhatsApp</h3>
                <p className={styles.cardDescription}>Personaliza la integración de WhatsApp para tu negocio</p>
              </div>
              <div className={styles.cardContent}>
                <div className={styles.settingsGrid}>
                  <div className={styles.settingsSection}>
                    <h4 className={styles.sectionTitle}>Información del Negocio</h4>
                    <div className={styles.settingsField}>
                      <label className={styles.fieldLabel}>Nombre del Negocio</label>
                      <div className={styles.fieldValue}>{businessInfo.name}</div>
                    </div>
                    <div className={styles.settingsField}>
                      <label className={styles.fieldLabel}>Teléfono de WhatsApp</label>
                      <div className={styles.fieldValue}>{businessInfo.phone}</div>
                    </div>
                    <div className={styles.settingsField}>
                      <label className={styles.fieldLabel}>Dirección</label>
                      <div className={styles.fieldValue}>{businessInfo.address}</div>
                    </div>
                  </div>

                  <div className={styles.settingsSection}>
                    <h4 className={styles.sectionTitle}>Automatizaciones</h4>
                    <div className={styles.automationsList}>
                      <div className={styles.automationItem}>
                        <div>
                          <div className={styles.automationTitle}>Confirmación automática</div>
                          <div className={styles.automationDesc}>Enviar confirmación al reservar</div>
                        </div>
                        <div className={`${styles.statusDot} ${styles.active}`}></div>
                      </div>
                      <div className={styles.automationItem}>
                        <div>
                          <div className={styles.automationTitle}>Recordatorio 24h</div>
                          <div className={styles.automationDesc}>Recordar turno 1 día antes</div>
                        </div>
                        <div className={`${styles.statusDot} ${styles.active}`}></div>
                      </div>
                      <div className={styles.automationItem}>
                        <div>
                          <div className={styles.automationTitle}>Seguimiento post-servicio</div>
                          <div className={styles.automationDesc}>Pedir feedback después del turno</div>
                        </div>
                        <div className={`${styles.statusDot} ${styles.inactive}`}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
