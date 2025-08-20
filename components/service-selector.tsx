"use client"

import { Clock, DollarSign } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface ServiceSelectorProps {
  services: any[]
  onServiceSelect: (service: any) => void
}

export function ServiceSelector({ services, onServiceSelect }: ServiceSelectorProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {services.map((service) => (
        <Card key={service.id} className="cursor-pointer hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-lg">{service.name}</CardTitle>
                <CardDescription className="mt-1">{service.description}</CardDescription>
              </div>
              <Badge variant="outline">{service.category}</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                {service.duration} minutos
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <DollarSign className="h-4 w-4" />${service.price.toLocaleString()}
              </div>

              <Button className="w-full mt-4" onClick={() => onServiceSelect(service)} disabled={!service.available}>
                {service.available ? "Seleccionar" : "No Disponible"}
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
