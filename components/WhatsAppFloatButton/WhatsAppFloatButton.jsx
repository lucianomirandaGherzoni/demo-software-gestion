"use client"

import { useState } from "react"
import { MessageCircle, X } from "lucide-react"
import styles from "./WhatsAppFloatButton.module.css"

export default function WhatsAppFloatButton() {
  const [isOpen, setIsOpen] = useState(false)
  const [phoneNumber] = useState("+5491123456789")

  const quickMessages = [
    "Hola, quiero consultar sobre los servicios disponibles",
    "Me gustaría reservar un turno",
    "Necesito cancelar mi reserva",
    "Quiero información sobre precios",
  ]

  const sendMessage = (message) => {
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${phoneNumber.replace("+", "")}?text=${encodedMessage}`
    window.open(whatsappUrl, "_blank")
    setIsOpen(false)
  }

  return (
    <>
      <div className={`${styles.container} ${isOpen ? styles.open : ""}`}>
        {isOpen && (
          <div className={styles.messagePanel}>
            <div className={styles.header}>
              <h3 className={styles.title}>¿En qué podemos ayudarte?</h3>
              <button onClick={() => setIsOpen(false)} className={styles.closeButton}>
                <X className={styles.closeIcon} />
              </button>
            </div>
            <div className={styles.messageList}>
              {quickMessages.map((message, index) => (
                <button key={index} onClick={() => sendMessage(message)} className={styles.messageButton}>
                  {message}
                </button>
              ))}
            </div>
            <div className={styles.footer}>
              <p className={styles.footerText}>O escríbenos directamente:</p>
              <button onClick={() => sendMessage("")} className={styles.directButton}>
                <MessageCircle className={styles.directIcon} />
                Abrir WhatsApp
              </button>
            </div>
          </div>
        )}

        <button onClick={() => setIsOpen(!isOpen)} className={styles.floatButton} aria-label="Abrir WhatsApp">
          <MessageCircle className={styles.buttonIcon} />
        </button>
      </div>

      {isOpen && <div className={styles.overlay} onClick={() => setIsOpen(false)} />}
    </>
  )
}
