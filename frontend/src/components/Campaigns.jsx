import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Progress } from '@/components/ui/progress'
import { formatCurrency, formatDate } from '@/lib/utils'
import {
  Megaphone,
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Eye,
  Users,
  Mail,
  MessageSquare,
  Phone,
  Target,
  TrendingUp,
  Calendar,
  PlayCircle,
  PauseCircle,
  StopCircle
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const Campaigns = () => {
  const [campaigns, setCampaigns] = useState([])
  const [filters, setFilters] = useState({
    estado: 'all',
    tipo: 'all',
    busqueda: ''
  })
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [currentCampaign, setCurrentCampaign] = useState(null)
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    tipo: 'email',
    objetivo: '',
    fecha_inicio: '',
    fecha_fin: '',
    presupuesto: '',
    audiencia_objetivo: '',
    mensaje: '',
    canal: 'email'
  })

  // Datos simulados
  useEffect(() => {
    const mockCampaigns = [
      {
        id: 1,
        nombre: 'Lanzamiento CRM Básico',
        descripcion: 'Campaña de lanzamiento para el nuevo CRM básico',
        tipo: 'email',
        objetivo: 'Generar leads para el nuevo producto CRM',
        fecha_inicio: '2024-01-15',
        fecha_fin: '2024-02-15',
        estado: 'activa',
        presupuesto: 2000000,
        gasto_actual: 800000,
        audiencia_objetivo: 'Empresas pequeñas y medianas',
        canal: 'email',
        metricas: {
          enviados: 1250,
          abiertos: 387,
          clicks: 125,
          conversiones: 23,
          leads_generados: 18,
          costo_por_lead: 44444
        }
      },
      {
        id: 2,
        nombre: 'Promoción Consultoría',
        descripcion: 'Descuento del 20% en servicios de consultoría',
        tipo: 'whatsapp',
        objetivo: 'Aumentar ventas de servicios de consultoría',
        fecha_inicio: '2024-02-01',
        fecha_fin: '2024-02-28',
        estado: 'programada',
        presupuesto: 1500000,
        gasto_actual: 0,
        audiencia_objetivo: 'Clientes existentes',
        canal: 'whatsapp',
        metricas: {
          enviados: 0,
          abiertos: 0,
          clicks: 0,
          conversiones: 0,
          leads_generados: 0,
          costo_por_lead: 0
        }
      },
      {
        id: 3,
        nombre: 'Capacitación Gratuita',
        descripción: 'Webinar gratuito sobre técnicas de venta',
        tipo: 'social',
        objetivo: 'Generar reconocimiento de marca y leads',
        fecha_inicio: '2024-01-01',
        fecha_fin: '2024-01-31',
        estado: 'completada',
        presupuesto: 800000,
        gasto_actual: 750000,
        audiencia_objetivo: 'Profesionales en ventas',
        canal: 'facebook',
        metricas: {
          enviados: 2500,
          abiertos: 890,
          clicks: 234,
          conversiones: 45,
          leads_generados: 67,
          costo_por_lead: 11194
        }
      }
    ]
    setCampaigns(mockCampaigns)
  }, [])

  // Filtrar campañas
  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesEstado = filters.estado === 'all' || campaign.estado === filters.estado
    const matchesTipo = filters.tipo === 'all' || campaign.tipo === filters.tipo
    const matchesBusqueda = !filters.busqueda || 
      campaign.nombre.toLowerCase().includes(filters.busqueda.toLowerCase())

    return matchesEstado && matchesTipo && matchesBusqueda
  })

  // Calcular estadísticas
  const stats = {
    total: campaigns.length,
    activas: campaigns.filter(c => c.estado === 'activa').length,
    presupuestoTotal: campaigns.reduce((sum, c) => sum + c.presupuesto, 0),
    totalLeads: campaigns.reduce((sum, c) => sum + (c.metricas?.leads_generados || 0), 0)
  }

  const handleFormChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleCreateCampaign = () => {
    const newCampaign = {
      id: campaigns.length + 1,
      ...formData,
      presupuesto: parseFloat(formData.presupuesto),
      estado: 'programada',
      gasto_actual: 0,
      metricas: {
        enviados: 0,
        abiertos: 0,
        clicks: 0,
        conversiones: 0,
        leads_generados: 0,
        costo_por_lead: 0
      }
    }
    setCampaigns(prev => [...prev, newCampaign])
    setIsCreateDialogOpen(false)
    resetForm()
  }

  const openEditDialog = (campaign) => {
    setCurrentCampaign(campaign)
    setFormData({
      nombre: campaign.nombre,
      descripcion: campaign.descripcion,
      tipo: campaign.tipo,
      objetivo: campaign.objetivo,
      fecha_inicio: campaign.fecha_inicio,
      fecha_fin: campaign.fecha_fin,
      presupuesto: campaign.presupuesto.toString(),
      audiencia_objetivo: campaign.audiencia_objetivo,
      mensaje: campaign.mensaje || '',
      canal: campaign.canal
    })
    setIsEditDialogOpen(true)
  }

  const resetForm = () => {
    setFormData({
      nombre: '',
      descripcion: '',
      tipo: 'email',
      objetivo: '',
      fecha_inicio: '',
      fecha_fin: '',
      presupuesto: '',
      audiencia_objetivo: '',
      mensaje: '',
      canal: 'email'
    })
  }

  const getStatusColor = (estado) => {
    const colors = {
      activa: 'bg-green-100 text-green-800',
      programada: 'bg-blue-100 text-blue-800',
      pausada: 'bg-yellow-100 text-yellow-800',
      completada: 'bg-gray-100 text-gray-800',
      cancelada: 'bg-red-100 text-red-800'
    }
    return colors[estado] || 'bg-gray-100 text-gray-800'
  }

  const getTypeIcon = (tipo) => {
    const icons = {
      email: Mail,
      whatsapp: MessageSquare,
      social: Users,
      llamada: Phone,
      sms: MessageSquare
    }
    return icons[tipo] || Mail
  }

  const CampaignForm = () => (
    <div className="grid gap-4 py-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="nombre">Nombre de la Campaña *</Label>
          <Input
            id="nombre"
            value={formData.nombre}
            onChange={(e) => handleFormChange('nombre', e.target.value)}
            placeholder="Ej: Lanzamiento producto X"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="tipo">Tipo de Campaña</Label>
          <Select value={formData.tipo} onValueChange={(value) => handleFormChange('tipo', value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="email">Email Marketing</SelectItem>
              <SelectItem value="whatsapp">WhatsApp</SelectItem>
              <SelectItem value="social">Redes Sociales</SelectItem>
              <SelectItem value="llamada">Llamadas</SelectItem>
              <SelectItem value="sms">SMS</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="descripcion">Descripción</Label>
        <Textarea
          id="descripcion"
          value={formData.descripcion}
          onChange={(e) => handleFormChange('descripcion', e.target.value)}
          placeholder="Descripción de la campaña"
          rows={2}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="objetivo">Objetivo</Label>
        <Input
          id="objetivo"
          value={formData.objetivo}
          onChange={(e) => handleFormChange('objetivo', e.target.value)}
          placeholder="¿Qué quieres lograr con esta campaña?"
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="fecha_inicio">Fecha de Inicio</Label>
          <Input
            id="fecha_inicio"
            type="date"
            value={formData.fecha_inicio}
            onChange={(e) => handleFormChange('fecha_inicio', e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="fecha_fin">Fecha de Fin</Label>
          <Input
            id="fecha_fin"
            type="date"
            value={formData.fecha_fin}
            onChange={(e) => handleFormChange('fecha_fin', e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="presupuesto">Presupuesto</Label>
          <Input
            id="presupuesto"
            type="number"
            value={formData.presupuesto}
            onChange={(e) => handleFormChange('presupuesto', e.target.value)}
            placeholder="0"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="audiencia_objetivo">Audiencia Objetivo</Label>
        <Input
          id="audiencia_objetivo"
          value={formData.audiencia_objetivo}
          onChange={(e) => handleFormChange('audiencia_objetivo', e.target.value)}
          placeholder="Ej: Empresas de 10-50 empleados"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="mensaje">Mensaje Principal</Label>
        <Textarea
          id="mensaje"
          value={formData.mensaje}
          onChange={(e) => handleFormChange('mensaje', e.target.value)}
          placeholder="Mensaje que se enviará en la campaña"
          rows={3}
        />
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Campañas</h1>
          <p className="text-gray-600">Gestiona tus campañas de marketing</p>
        </div>
        <div className="flex items-center gap-2">
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Nueva Campaña
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Crear Nueva Campaña</DialogTitle>
                <DialogDescription>
                  Configura una nueva campaña de marketing
                </DialogDescription>
              </DialogHeader>
              <CampaignForm />
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button onClick={handleCreateCampaign}>
                  Crear Campaña
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Campañas</CardTitle>
            <Megaphone className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">Todas las campañas</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Campañas Activas</CardTitle>
            <PlayCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activas}</div>
            <p className="text-xs text-muted-foreground">En ejecución</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Presupuesto Total</CardTitle>
            <Target className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(stats.presupuestoTotal)}</div>
            <p className="text-xs text-muted-foreground">Asignado</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Leads Generados</CardTitle>
            <TrendingUp className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalLeads}</div>
            <p className="text-xs text-muted-foreground">Total histórico</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Filtros</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-64">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Buscar campañas..."
                  className="pl-10"
                  value={filters.busqueda}
                  onChange={(e) => setFilters({...filters, busqueda: e.target.value})}
                />
              </div>
            </div>
            <Select value={filters.estado} onValueChange={(value) => setFilters({...filters, estado: value})}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los estados</SelectItem>
                <SelectItem value="activa">Activa</SelectItem>
                <SelectItem value="programada">Programada</SelectItem>
                <SelectItem value="pausada">Pausada</SelectItem>
                <SelectItem value="completada">Completada</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filters.tipo} onValueChange={(value) => setFilters({...filters, tipo: value})}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los tipos</SelectItem>
                <SelectItem value="email">Email</SelectItem>
                <SelectItem value="whatsapp">WhatsApp</SelectItem>
                <SelectItem value="social">Redes Sociales</SelectItem>
                <SelectItem value="llamada">Llamadas</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Campaigns Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredCampaigns.map((campaign) => {
          const TypeIcon = getTypeIcon(campaign.tipo)
          const progressPercentage = campaign.presupuesto > 0 ? 
            Math.round((campaign.gasto_actual / campaign.presupuesto) * 100) : 0
          
          return (
            <Card key={campaign.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <TypeIcon className="h-5 w-5 text-blue-600" />
                    <div>
                      <CardTitle className="text-lg">{campaign.nombre}</CardTitle>
                      <CardDescription>{campaign.descripcion}</CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={getStatusColor(campaign.estado)}>
                      {campaign.estado}
                    </Badge>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => openEditDialog(campaign)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Editar
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Eye className="mr-2 h-4 w-4" />
                          Ver Detalles
                        </DropdownMenuItem>
                        {campaign.estado === 'activa' && (
                          <DropdownMenuItem>
                            <PauseCircle className="mr-2 h-4 w-4" />
                            Pausar
                          </DropdownMenuItem>
                        )}
                        {campaign.estado === 'pausada' && (
                          <DropdownMenuItem>
                            <PlayCircle className="mr-2 h-4 w-4" />
                            Reanudar
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-red-600">
                          <StopCircle className="mr-2 h-4 w-4" />
                          Cancelar
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                      <Target className="h-4 w-4" />
                      <span>{campaign.objetivo}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="h-4 w-4" />
                      <span>{formatDate(campaign.fecha_inicio)} - {formatDate(campaign.fecha_fin)}</span>
                    </div>
                  </div>

                  {/* Budget Progress */}
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Presupuesto:</span>
                      <span>
                        {formatCurrency(campaign.gasto_actual)} / {formatCurrency(campaign.presupuesto)}
                      </span>
                    </div>
                    <Progress value={progressPercentage} className="h-2" />
                    <p className="text-xs text-gray-500 mt-1">{progressPercentage}% utilizado</p>
                  </div>

                  {/* Metrics */}
                  {campaign.metricas && campaign.estado !== 'programada' && (
                    <div className="grid grid-cols-2 gap-4 pt-2 border-t">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">
                          {campaign.metricas.leads_generados}
                        </div>
                        <div className="text-xs text-gray-500">Leads</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">
                          {campaign.metricas.conversiones}
                        </div>
                        <div className="text-xs text-gray-500">Conversiones</div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm font-medium">
                          {campaign.metricas.enviados > 0 ? 
                            Math.round((campaign.metricas.abiertos / campaign.metricas.enviados) * 100) : 0}%
                        </div>
                        <div className="text-xs text-gray-500">Tasa Apertura</div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm font-medium">
                          {formatCurrency(campaign.metricas.costo_por_lead)}
                        </div>
                        <div className="text-xs text-gray-500">Costo/Lead</div>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Editar Campaña</DialogTitle>
            <DialogDescription>
              Modifica la información de la campaña
            </DialogDescription>
          </DialogHeader>
          <CampaignForm />
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancelar
            </Button>
            <Button>
              Guardar Cambios
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default Campaigns