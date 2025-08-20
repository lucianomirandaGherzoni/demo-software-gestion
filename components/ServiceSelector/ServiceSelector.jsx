"use client"

import { Clock, DollarSign } from "lucide-react"
import styles from "./ServiceSelector.module.css"

export default function ServiceSelector({ services, onServiceSelect }) {
  return (
    <div className={styles.container}>
      {services.map((service) => (
        <div
          key={service.id}
          onClick={() => onServiceSelect(service)}
          className={`${styles.serviceCard} ${!service.available ? styles.disabled : ""}`}
        >
          <div className={styles.serviceHeader}>
            <h3 className={styles.serviceName}>{service.name}</h3>
            <span className={styles.serviceCategory}>{service.category}</span>
          </div>
          <p className={styles.serviceDescription}>{service.description}</p>
          <div className={styles.serviceDetails}>
            <div className={styles.serviceDetail}>
              <Clock className={styles.detailIcon} />
              <span>{service.duration} min</span>
            </div>
            <div className={styles.serviceDetail}>
              <DollarSign className={styles.detailIcon} />
              <span>${service.price.toLocaleString()}</span>
            </div>
          </div>
          {!service.available && (
            <div className={styles.unavailableOverlay}>
              <span>No disponible</span>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
