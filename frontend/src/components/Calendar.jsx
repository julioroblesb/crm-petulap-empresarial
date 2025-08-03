import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Calendar as CalendarIcon, Clock, Plus, Filter, Users, Phone, Mail, MapPin, Edit, Trash2 } from 'lucide-react'
import { formatDate, formatDateTime } from '@/lib/utils'

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [view, setView] = useState('month') // month, week, day
  const [events, setEvents] = useState([])
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [filters, setFilters] = useState({
    tipo: 'all',
    vendedor: 'all'
  })
  const [formData, setFormData] = useState({
    titulo: '',
    descripcion: '',
    fecha: '',
    hora: '',
    duracion: '60',
    tipo: 'reunion',
    cliente: '',
    vendedor: '',
    ubicacion: '',
    notas: ''
  })

  // Eventos simulados (en producción vendrían de la API)
  useEffect(() => {
    const mockEvents = [
      {
        id: 1,
        titulo: 'Reunión con cliente ABC',
        descripcion: 'Presentación de propuesta comercial',
        fecha: '2024-01-15',
        hora: '10:00',
        duracion: 90,
        tipo: 'reunion',
        cliente: 'Juan Pérez',
        vendedor: 'María García',
        ubicacion: 'Oficina principal',
        estado: 'programada'
      },
      {
        id: 2,
        titulo: 'Llamada de seguimiento',
        descripcion: 'Seguimiento post-venta cliente XYZ',
        fecha: '2024-01-15',
        hora: '14:30',
        duracion: 30,
        tipo: 'llamada',
        cliente: 'Ana López',
        vendedor: 'Carlos Rodríguez',
        estado: 'completada'
      },
      {
        id: 3,
        titulo: 'Demostración producto',
        descripcion: 'Demo de nuevas funcionalidades',
        fecha: '2024-01-16',
        hora: '09:00',
        duracion: 120,
        tipo: 'demo',
        cliente: 'Empresa DEF',
        vendedor: 'Laura Martín',
        ubicacion: 'Virtual - Zoom',
        estado: 'programada'
      }
    ]
    setEvents(mockEvents)
  }, [])

  // Generar días del mes actual
  const generateCalendarDays = () => {
    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const startDate = new Date(firstDay)
    startDate.setDate(startDate.getDate() - firstDay.getDay())
    
    const days = []
    const current = new Date(startDate)
    
    for (let i = 0; i < 42; i++) {
      days.push(new Date(current))
      current.setDate(current.getDate() + 1)
    }
    
    return days
  }

  // Obtener eventos para una fecha específica
  const getEventsForDate = (date) => {
    const dateStr = date.toISOString().split('T')[0]
    return events.filter(event => event.fecha === dateStr)
  }

  // Manejar cambios en el formulario
  const handleFormChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  // Crear nuevo evento
  const handleCreateEvent = () => {
    const newEvent = {
      id: events.length + 1,
      ...formData,
      duracion: parseInt(formData.duracion),
      estado: 'programada'
    }
    setEvents(prev => [...prev, newEvent])
    setIsCreateDialogOpen(false)
    resetForm()
  }

  // Resetear formulario
  const resetForm = () => {
    setFormData({
      titulo: '',
      descripcion: '',
      fecha: '',
      hora: '',
      duracion: '60',
      tipo: 'reunion',
      cliente: '',
      vendedor: '',
      ubicacion: '',
      notas: ''
    })
  }

  // Navegar entre meses
  const navigateMonth = (direction) => {
    setCurrentDate(prev => {
      const newDate = new Date(prev)
      newDate.setMonth(prev.getMonth() + direction)
      return newDate
    })
  }

  // Obtener color por tipo de evento
  const getEventColor = (tipo) => {
    const colors = {
      reunion: 'bg-blue-100 text-blue-800 border-blue-200',
      llamada: 'bg-green-100 text-green-800 border-green-200',
      demo: 'bg-purple-100 text-purple-800 border-purple-200',
      seguimiento: 'bg-orange-100 text-orange-800 border-orange-200',
      tarea: 'bg-gray-100 text-gray-800 border-gray-200'
    }
    return colors[tipo] || colors.tarea
  }

  const calendarDays = generateCalendarDays()
  const currentMonth = currentDate.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Calendario</h1>
          <p className="text-gray-600">Gestiona tus citas y seguimientos</p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={filters.tipo} onValueChange={(value) => setFilters({...filters, tipo: value})}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los tipos</SelectItem>
              <SelectItem value="reunion">Reuniones</SelectItem>
              <SelectItem value="llamada">Llamadas</SelectItem>
              <SelectItem value="demo">Demos</SelectItem>
              <SelectItem value="seguimiento">Seguimientos</SelectItem>
            </SelectContent>
          </Select>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Nueva Cita
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Programar Nueva Cita</DialogTitle>
                <DialogDescription>
                  Crea un nuevo evento en el calendario
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="titulo">Título *</Label>
                    <Input
                      id="titulo"
                      value={formData.titulo}
                      onChange={(e) => handleFormChange('titulo', e.target.value)}
                      placeholder="Título del evento"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tipo">Tipo</Label>
                    <Select value={formData.tipo} onValueChange={(value) => handleFormChange('tipo', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="reunion">Reunión</SelectItem>
                        <SelectItem value="llamada">Llamada</SelectItem>
                        <SelectItem value="demo">Demostración</SelectItem>
                        <SelectItem value="seguimiento">Seguimiento</SelectItem>
                        <SelectItem value="tarea">Tarea</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fecha">Fecha *</Label>
                    <Input
                      id="fecha"
                      type="date"
                      value={formData.fecha}
                      onChange={(e) => handleFormChange('fecha', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="hora">Hora *</Label>
                    <Input
                      id="hora"
                      type="time"
                      value={formData.hora}
                      onChange={(e) => handleFormChange('hora', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="duracion">Duración (min)</Label>
                    <Select value={formData.duracion} onValueChange={(value) => handleFormChange('duracion', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="15">15 minutos</SelectItem>
                        <SelectItem value="30">30 minutos</SelectItem>
                        <SelectItem value="60">1 hora</SelectItem>
                        <SelectItem value="90">1.5 horas</SelectItem>
                        <SelectItem value="120">2 horas</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="cliente">Cliente/Lead</Label>
                    <Input
                      id="cliente"
                      value={formData.cliente}
                      onChange={(e) => handleFormChange('cliente', e.target.value)}
                      placeholder="Nombre del cliente"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="vendedor">Vendedor Asignado</Label>
                    <Input
                      id="vendedor"
                      value={formData.vendedor}
                      onChange={(e) => handleFormChange('vendedor', e.target.value)}
                      placeholder="Vendedor responsable"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="ubicacion">Ubicación</Label>
                  <Input
                    id="ubicacion"
                    value={formData.ubicacion}
                    onChange={(e) => handleFormChange('ubicacion', e.target.value)}
                    placeholder="Ubicación o enlace virtual"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="descripcion">Descripción</Label>
                  <Textarea
                    id="descripcion"
                    value={formData.descripcion}
                    onChange={(e) => handleFormChange('descripcion', e.target.value)}
                    placeholder="Descripción del evento"
                    rows={3}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button onClick={handleCreateEvent}>
                  Crear Evento
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Calendar Grid */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="capitalize">{currentMonth}</CardTitle>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => navigateMonth(-1)}>
                ←
              </Button>
              <Button variant="outline" size="sm" onClick={() => setCurrentDate(new Date())}>
                Hoy
              </Button>
              <Button variant="outline" size="sm" onClick={() => navigateMonth(1)}>
                →
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Days header */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'].map(day => (
              <div key={day} className="p-2 text-center text-sm font-medium text-gray-500">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar days */}
          <div className="grid grid-cols-7 gap-1">
            {calendarDays.map((day, index) => {
              const isCurrentMonth = day.getMonth() === currentDate.getMonth()
              const isToday = day.toDateString() === new Date().toDateString()
              const dayEvents = getEventsForDate(day)

              return (
                <div
                  key={index}
                  className={`
                    min-h-24 p-1 border rounded-lg cursor-pointer hover:bg-gray-50
                    ${isCurrentMonth ? 'bg-white' : 'bg-gray-50 text-gray-400'}
                    ${isToday ? 'ring-2 ring-blue-500' : ''}
                  `}
                >
                  <div className={`text-sm font-medium mb-1 ${isToday ? 'text-blue-600' : ''}`}>
                    {day.getDate()}
                  </div>
                  <div className="space-y-1">
                    {dayEvents.slice(0, 2).map(event => (
                      <div
                        key={event.id}
                        className={`text-xs p-1 rounded border ${getEventColor(event.tipo)}`}
                      >
                        <div className="font-medium truncate">{event.titulo}</div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {event.hora}
                        </div>
                      </div>
                    ))}
                    {dayEvents.length > 2 && (
                      <div className="text-xs text-gray-500 text-center">
                        +{dayEvents.length - 2} más
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Today's Events */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Eventos de Hoy</CardTitle>
            <CardDescription>
              {formatDate(new Date())}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {getEventsForDate(new Date()).length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <CalendarIcon className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>No hay eventos programados para hoy</p>
                </div>
              ) : (
                getEventsForDate(new Date()).map(event => (
                  <div key={event.id} className="flex items-start gap-3 p-3 border rounded-lg">
                    <div className={`w-3 h-3 rounded-full mt-2 ${getEventColor(event.tipo).split(' ')[0].replace('bg-', 'bg-').replace('100', '500')}`}></div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium">{event.titulo}</h4>
                        <Badge className={getEventColor(event.tipo)}>
                          {event.tipo}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{event.descripcion}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {event.hora} ({event.duracion} min)
                        </div>
                        {event.cliente && (
                          <div className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            {event.cliente}
                          </div>
                        )}
                        {event.ubicacion && (
                          <div className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {event.ubicacion}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Próximos Eventos</CardTitle>
            <CardDescription>Eventos programados para los próximos días</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {events.filter(event => {
                const eventDate = new Date(event.fecha)
                const today = new Date()
                const nextWeek = new Date(today)
                nextWeek.setDate(today.getDate() + 7)
                return eventDate > today && eventDate <= nextWeek
              }).slice(0, 5).map(event => (
                <div key={event.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium">{event.titulo}</h4>
                      <Badge variant="outline" className={getEventColor(event.tipo)}>
                        {event.tipo}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <CalendarIcon className="h-3 w-3" />
                        {formatDate(event.fecha)}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {event.hora}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Calendar