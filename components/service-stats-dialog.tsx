"use client"

import { BarChart3, Calendar, DollarSign, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface ServiceStatsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  service: any
}

export function ServiceStatsDialog({ open, onOpenChange, service }: ServiceStatsDialogProps) {
  if (!service) return null

  // Mock additional stats data
  const stats = {
    weeklyBookings: [12, 15, 18, 22, 19, 25, 28],
    averageRating: 4.8,
    totalClients: 156,
    repeatClients: 89,
    peakHours: ["14:00", "15:00", "16:00"],
    monthlyGrowth: 12.5,
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Estadísticas: {service.name}
          </DialogTitle>
          <DialogDescription>Análisis detallado del rendimiento de tu servicio</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Overview Cards */}
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Este Mes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{service.bookingsThisMonth}</div>
                <p className="text-xs text-muted-foreground">reservas confirmadas</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <DollarSign className="h-4 w-4" />
                  Ingresos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${service.revenue.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">facturación mensual</p>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Stats */}
          <div className="grid grid-cols-1 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Rendimiento General</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Clientes totales</span>
                  <span className="font-medium">{stats.totalClients}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Clientes recurrentes</span>
                  <span className="font-medium">
                    {stats.repeatClients} ({Math.round((stats.repeatClients / stats.totalClients) * 100)}%)
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Calificación promedio</span>
                  <span className="font-medium">⭐ {stats.averageRating}/5.0</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Crecimiento mensual</span>
                  <span className="font-medium text-green-600 flex items-center gap-1">
                    <TrendingUp className="h-4 w-4" />+{stats.monthlyGrowth}%
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Horarios Populares</CardTitle>
                <CardDescription>Horas con mayor demanda</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  {stats.peakHours.map((hour, index) => (
                    <div key={index} className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                      {hour}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-end">
            <Button onClick={() => onOpenChange(false)}>Cerrar</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
