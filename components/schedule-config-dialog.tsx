"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Calendar, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

interface ScheduleConfigDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  service: any
  onUpdateSchedule: (scheduleData: any) => void
}

const daysOfWeek = [
  { key: "monday", label: "Lunes" },
  { key: "tuesday", label: "Martes" },
  { key: "wednesday", label: "Miércoles" },
  { key: "thursday", label: "Jueves" },
  { key: "friday", label: "Viernes" },
  { key: "saturday", label: "Sábado" },
  { key: "sunday", label: "Domingo" },
]

export function ScheduleConfigDialog({ open, onOpenChange, service, onUpdateSchedule }: ScheduleConfigDialogProps) {
  const [schedule, setSchedule] = useState<any>({})

  useEffect(() => {
    if (service?.schedule) {
      setSchedule(service.schedule)
    }
  }, [service])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onUpdateSchedule(schedule)
  }

  const updateDaySchedule = (day: string, field: string, value: any) => {
    setSchedule((prev: any) => ({
      ...prev,
      [day]: {
        ...prev[day],
        [field]: value,
      },
    }))
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Configurar Horarios: {service?.name}
          </DialogTitle>
          <DialogDescription>Define los horarios de disponibilidad para este servicio</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-4 max-h-[400px] overflow-y-auto">
            {daysOfWeek.map((day) => (
              <div key={day.key} className="border rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium">{day.label}</Label>
                  <Switch
                    checked={schedule[day.key]?.enabled || false}
                    onCheckedChange={(checked) => updateDaySchedule(day.key, "enabled", checked)}
                  />
                </div>

                {schedule[day.key]?.enabled && (
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <Label className="text-xs text-muted-foreground">Apertura</Label>
                      <Input
                        type="time"
                        value={schedule[day.key]?.start || ""}
                        onChange={(e) => updateDaySchedule(day.key, "start", e.target.value)}
                        className="text-sm"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs text-muted-foreground">Cierre</Label>
                      <Input
                        type="time"
                        value={schedule[day.key]?.end || ""}
                        onChange={(e) => updateDaySchedule(day.key, "end", e.target.value)}
                        className="text-sm"
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit">
              <Clock className="h-4 w-4 mr-2" />
              Guardar Horarios
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
