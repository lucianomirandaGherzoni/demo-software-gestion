"use client"

import { MessageCircle, TrendingUp, Clock, Users } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function WhatsAppStats() {
  const stats = {
    messagesThisWeek: [12, 15, 18, 22, 19, 25, 28],
    responseTime: "2.3 min",
    satisfactionRate: 96,
    activeChats: 23,
    totalMessages: 1247,
    automatedMessages: 892,
  }

  const recentActivity = [
    {
      type: "confirmation",
      client: "María García",
      service: "Corte de Cabello",
      time: "Hace 5 min",
      status: "delivered",
    },
    {
      type: "reminder",
      client: "Juan Pérez",
      service: "Cancha de Fútbol",
      time: "Hace 15 min",
      status: "read",
    },
    {
      type: "welcome",
      client: "Ana López",
      service: "Consulta Médica",
      time: "Hace 32 min",
      status: "delivered",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-2">Estadísticas de WhatsApp</h3>
        <p className="text-sm text-muted-foreground">Análisis del rendimiento de tu comunicación con clientes</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <MessageCircle className="h-8 w-8 text-green-600" />
              <div>
                <div className="text-2xl font-bold">{stats.totalMessages}</div>
                <p className="text-xs text-muted-foreground">Total Mensajes</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Clock className="h-8 w-8 text-blue-600" />
              <div>
                <div className="text-2xl font-bold">{stats.responseTime}</div>
                <p className="text-xs text-muted-foreground">Tiempo Respuesta</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-8 w-8 text-purple-600" />
              <div>
                <div className="text-2xl font-bold">{stats.satisfactionRate}%</div>
                <p className="text-xs text-muted-foreground">Satisfacción</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Users className="h-8 w-8 text-orange-600" />
              <div>
                <div className="text-2xl font-bold">{stats.activeChats}</div>
                <p className="text-xs text-muted-foreground">Chats Activos</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Mensajes por Día</CardTitle>
            <CardDescription>Actividad de la última semana</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-2 h-32">
              {stats.messagesThisWeek.map((count, index) => (
                <div key={index} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="bg-green-600 rounded-t w-full"
                    style={{ height: `${(count / Math.max(...stats.messagesThisWeek)) * 100}%` }}
                  ></div>
                  <span className="text-xs text-muted-foreground">{["L", "M", "X", "J", "V", "S", "D"][index]}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Actividad Reciente</CardTitle>
            <CardDescription>Últimos mensajes enviados</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center">
                      <MessageCircle className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <div className="text-sm font-medium">{activity.client}</div>
                      <div className="text-xs text-muted-foreground">
                        {activity.type === "confirmation" && "Confirmación"}
                        {activity.type === "reminder" && "Recordatorio"}
                        {activity.type === "welcome" && "Bienvenida"} • {activity.service}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-muted-foreground">{activity.time}</div>
                    <div className={`text-xs ${activity.status === "read" ? "text-blue-600" : "text-gray-500"}`}>
                      {activity.status === "read" ? "Leído" : "Entregado"}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Automation Performance */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Rendimiento de Automatizaciones</CardTitle>
          <CardDescription>Efectividad de los mensajes automáticos</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-green-600">892</div>
              <div className="text-sm text-muted-foreground">Mensajes Automáticos</div>
              <div className="text-xs text-muted-foreground mt-1">
                {Math.round((stats.automatedMessages / stats.totalMessages) * 100)}% del total
              </div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-blue-600">98%</div>
              <div className="text-sm text-muted-foreground">Tasa de Entrega</div>
              <div className="text-xs text-muted-foreground mt-1">Mensajes entregados exitosamente</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-purple-600">76%</div>
              <div className="text-sm text-muted-foreground">Tasa de Lectura</div>
              <div className="text-xs text-muted-foreground mt-1">Mensajes leídos por clientes</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
