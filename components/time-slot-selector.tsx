"use client"

import { useState } from "react"
import { Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface TimeSlotSelectorProps {
  service: any
  onTimeSelect: (date: string, time: string) => void
  onBack: () => void
}

export function TimeSlotSelector({ service, onTimeSelect, onBack }: TimeSlotSelectorProps) {
  const [selectedDate, setSelectedDate] = useState("")
  const [currentWeek, setCurrentWeek] = useState(0)

  // Generate next 14 days
  const generateDates = () => {
    const dates = []
    const today = new Date()

    for (let i = 0; i < 14; i++) {
      const date = new Date(today)
      date.setDate(today.getDate() + i)
      dates.push({
        date: date.toISOString().split("T")[0],
        display: date.toLocaleDateString("es-ES", {
          weekday: "short",
          day: "numeric",
          month: "short",
        }),
        dayName: date.toLocaleDateString("es-ES", { weekday: "long" }),
        isToday: i === 0,
      })
    }
    return dates
  }

  // Generate available time slots
  const generateTimeSlots = () => {
    const slots = []
    const startHour = 9
    const endHour = 18
    const duration = service.duration

    for (let hour = startHour; hour < endHour; hour++) {
      for (let minute = 0; minute < 60; minute += duration) {
        if (hour * 60 + minute + duration <= endHour * 60) {
          const time = `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`
          slots.push({
            time,
            available: Math.random() > 0.3, // Mock availability
          })
        }
      }
    }
    return slots
  }

  const dates = generateDates()
  const timeSlots = generateTimeSlots()

  return (
    <div className="space-y-6">
      <div className="flex gap-3">
        <Button variant="outline" onClick={onBack}>
          Cambiar Servicio
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Date Selection */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Selecciona una Fecha
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-2">
              {dates.map((dateItem) => (
                <Button
                  key={dateItem.date}
                  variant={selectedDate === dateItem.date ? "default" : "outline"}
                  className="h-auto p-3 flex flex-col items-start"
                  onClick={() => setSelectedDate(dateItem.date)}
                >
                  <div className="font-medium">{dateItem.display}</div>
                  {dateItem.isToday && <div className="text-xs text-muted-foreground">Hoy</div>}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Time Selection */}
        <Card>
          <CardHeader>
            <CardTitle>Horarios Disponibles</CardTitle>
            {selectedDate && (
              <p className="text-sm text-muted-foreground">
                {dates.find((d) => d.date === selectedDate)?.dayName} {selectedDate}
              </p>
            )}
          </CardHeader>
          <CardContent>
            {!selectedDate ? (
              <div className="text-center py-8 text-muted-foreground">Primero selecciona una fecha</div>
            ) : (
              <div className="grid grid-cols-3 gap-2">
                {timeSlots.map((slot) => (
                  <Button
                    key={slot.time}
                    variant="outline"
                    size="sm"
                    disabled={!slot.available}
                    onClick={() => onTimeSelect(selectedDate, slot.time)}
                    className="bg-transparent"
                  >
                    {slot.time}
                  </Button>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
