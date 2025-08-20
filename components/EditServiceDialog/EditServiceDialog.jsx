"use client"

import { useState, useEffect } from "react"
import styles from "./EditServiceDialog.module.css"

export default function EditServiceDialog({ open, onOpenChange, onEditService, service }) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    duration: 30,
    price: 0,
    category: "general",
  })

  useEffect(() => {
    if (service) {
      setFormData({
        name: service.name || "",
        description: service.description || "",
        duration: service.duration || 30,
        price: service.price || 0,
        category: service.category || "general",
      })
    }
  }, [service])

  const handleSubmit = (e) => {
    e.preventDefault()
    onEditService({ ...service, ...formData })
    onOpenChange()
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: name === "duration" || name === "price" ? Number(value) : value,
    }))
  }

  if (!open) return null

  return (
    <div className={styles.overlay}>
      <div className={styles.dialog}>
        <div className={styles.header}>
          <h2>Editar Servicio</h2>
          <button onClick={onOpenChange} className={styles.closeButton}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label htmlFor="name">Nombre del Servicio</label>
            <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
          </div>

          <div className={styles.field}>
            <label htmlFor="description">Descripción</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
            />
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="duration">Duración (minutos)</label>
              <input
                type="number"
                id="duration"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                min="15"
                step="15"
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="price">Precio ($)</label>
              <input
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleChange}
                min="0"
                step="0.01"
                required
              />
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="category">Categoría</label>
            <select id="category" name="category" value={formData.category} onChange={handleChange}>
              <option value="general">General</option>
              <option value="belleza">Belleza</option>
              <option value="deportes">Deportes</option>
              <option value="salud">Salud</option>
              <option value="educacion">Educación</option>
              <option value="otros">Otros</option>
            </select>
          </div>

          <div className={styles.actions}>
            <button type="button" onClick={onOpenChange} className={styles.cancelButton}>
              Cancelar
            </button>
            <button type="submit" className={styles.saveButton}>
              Guardar Cambios
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
