import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useLeads } from '@/hooks/use-api'
import { formatCurrency, formatDate, getInitials, PIPELINE_STAGES, LEAD_STATES } from '@/lib/utils'
import {
  Users,
  DollarSign,
  TrendingUp,
  Phone,
  Mail,
  Calendar,
  MoreVertical,
  Plus,
  Filter,
  ArrowRight,
  Clock
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const Pipeline = () => {
  const { leads, loading, fetchLeads, updateLead } = useLeads()
  const [filters, setFilters] = useState({
    vendedor: 'all',
    fechaDesde: '',
    fechaHasta: ''
  })
  const [pipelineStats, setPipelineStats] = useState({})

  // Cargar leads cuando cambien los filtros
  useEffect(() => {
    fetchLeads(filters)
  }, [filters, fetchLeads])

  // Agrupar leads por etapa de pipeline
  const leadsByStage = leads?.reduce((acc, lead) => {
    const stage = lead.pipeline || 'Prospección'
    if (!acc[stage]) {
      acc[stage] = []
    }
    acc[stage].push(lead)
    return acc
  }, {}) || {}

  // Calcular estadísticas por etapa
  useEffect(() => {
    const stats = {}
    Object.entries(PIPELINE_STAGES).forEach(([stage, config]) => {
      const stageLeads = leadsByStage[stage] || []
      stats[stage] = {
        count: stageLeads.length,
        value: stageLeads.reduce((sum, lead) => sum + (lead.monto_pendiente || 0), 0),
        conversionRate: stage !== 'Prospección' ? 
          Math.round((stageLeads.length / (leads?.length || 1)) * 100) : 0
      }
    })
    setPipelineStats(stats)
  }, [leadsByStage, leads])

  // Mover lead entre etapas
  const handleMoveStage = async (leadId, newStage) => {
    try {
      await updateLead(leadId, { pipeline: newStage })
    } catch (error) {
      console.error('Error moving lead:', error)
    }
  }

  // Componente de tarjeta de lead
  const LeadCard = ({ lead }) => (
    <Card className="mb-3 cursor-pointer hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <h4 className="font-medium text-sm">{lead.nombre}</h4>
            <p className="text-xs text-gray-500 mt-1">{lead.producto_interes}</p>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-6 w-6">
                <MoreVertical className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <Phone className="mr-2 h-3 w-3" />
                Llamar
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Mail className="mr-2 h-3 w-3" />
                Email
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Calendar className="mr-2 h-3 w-3" />
                Agendar
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              {Object.keys(PIPELINE_STAGES).map(stage => (
                stage !== lead.pipeline && (
                  <DropdownMenuItem 
                    key={stage}
                    onClick={() => handleMoveStage(lead.id, stage)}
                  >
                    <ArrowRight className="mr-2 h-3 w-3" />
                    Mover a {stage}
                  </DropdownMenuItem>
                )
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Badge className={LEAD_STATES[lead.estado]?.color || 'bg-gray-100'}>
              {lead.estado}
            </Badge>
            <span className="text-sm font-medium text-green-600">
              {formatCurrency(lead.monto_pendiente || 0)}
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Phone className="h-3 w-3" />
            {lead.telefono}
          </div>

          {lead.email && (
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <Mail className="h-3 w-3" />
              {lead.email}
            </div>
          )}

          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-1">
              <Avatar className="h-5 w-5">
                <AvatarFallback className="text-xs bg-blue-100 text-blue-900">
                  {getInitials(lead.vendedor || 'NA')}
                </AvatarFallback>
              </Avatar>
              <span className="text-xs text-gray-600">{lead.vendedor || 'Sin asignar'}</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <Clock className="h-3 w-3" />
              {formatDate(lead.fecha_creacion)}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )

  // Componente de columna de pipeline
  const PipelineColumn = ({ stage, leads, stats }) => (
    <div className="flex-1 min-w-80">
      <Card className="h-full">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">{stage}</CardTitle>
            <Badge variant="outline" className={PIPELINE_STAGES[stage]?.color || ''}>
              {leads.length}
            </Badge>
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Valor Total:</span>
              <span className="font-medium">{formatCurrency(stats.value || 0)}</span>
            </div>
            {stats.conversionRate > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Conversión:</span>
                <span className="font-medium">{stats.conversionRate}%</span>
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {leads.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <Users className="h-8 w-8 mx-auto mb-2" />
                <p className="text-sm">No hay leads en esta etapa</p>
              </div>
            ) : (
              leads.map(lead => (
                <LeadCard key={lead.id} lead={lead} />
              ))
            )}
          </div>
          <Button variant="ghost" size="sm" className="w-full mt-3 text-gray-500">
            <Plus className="h-4 w-4 mr-2" />
            Agregar Lead
          </Button>
        </CardContent>
      </Card>
    </div>
  )

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Pipeline</h1>
            <p className="text-gray-600">Visualiza el progreso de tus leads</p>
          </div>
        </div>
        <div className="flex gap-6 overflow-x-auto pb-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex-1 min-w-80">
              <Card className="h-96">
                <CardHeader>
                  <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[...Array(3)].map((_, j) => (
                      <div key={j} className="h-20 bg-gray-200 rounded animate-pulse"></div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    )
  }

  const totalValue = Object.values(pipelineStats).reduce((sum, stat) => sum + (stat.value || 0), 0)
  const totalLeads = Object.values(pipelineStats).reduce((sum, stat) => sum + (stat.count || 0), 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Pipeline</h1>
          <p className="text-gray-600">Visualiza el progreso de tus leads</p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={filters.vendedor} onValueChange={(value) => setFilters({...filters, vendedor: value})}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Filtrar por vendedor" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los vendedores</SelectItem>
              {/* Aquí se agregarían los vendedores dinámicamente */}
              <SelectItem value="Juan Pérez">Juan Pérez</SelectItem>
              <SelectItem value="María García">María García</SelectItem>
              <SelectItem value="Carlos López">Carlos López</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filtros
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Leads</CardTitle>
            <Users className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalLeads}</div>
            <p className="text-xs text-muted-foreground">En el pipeline</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Valor Total</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalValue)}</div>
            <p className="text-xs text-muted-foreground">Pipeline value</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ticket Promedio</CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(totalLeads > 0 ? totalValue / totalLeads : 0)}
            </div>
            <p className="text-xs text-muted-foreground">Por lead</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">En Negociación</CardTitle>
            <Calendar className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {pipelineStats['Negociación']?.count || 0}
            </div>
            <p className="text-xs text-muted-foreground">Leads calientes</p>
          </CardContent>
        </Card>
      </div>

      {/* Pipeline Columns */}
      <div className="flex gap-6 overflow-x-auto pb-4" style={{ minHeight: '600px' }}>
        {Object.entries(PIPELINE_STAGES)
          .sort(([,a], [,b]) => a.order - b.order)
          .map(([stage, config]) => (
            <PipelineColumn
              key={stage}
              stage={stage}
              leads={leadsByStage[stage] || []}
              stats={pipelineStats[stage] || { count: 0, value: 0, conversionRate: 0 }}
            />
          ))}
      </div>

      {/* Pipeline Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Conversión por Etapa</CardTitle>
            <CardDescription>Porcentaje de leads en cada etapa</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(PIPELINE_STAGES)
                .sort(([,a], [,b]) => a.order - b.order)
                .map(([stage, config]) => {
                  const stats = pipelineStats[stage] || { count: 0, value: 0 }
                  const percentage = totalLeads > 0 ? Math.round((stats.count / totalLeads) * 100) : 0
                  
                  return (
                    <div key={stage} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${config.color.replace('text-', 'bg-').replace('800', '500')}`}></div>
                        <span className="text-sm font-medium">{stage}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-600">{stats.count}</span>
                        <div className="w-20 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full" 
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium w-8">{percentage}%</span>
                      </div>
                    </div>
                  )
                })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Valor por Etapa</CardTitle>
            <CardDescription>Distribución del valor del pipeline</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(PIPELINE_STAGES)
                .sort(([,a], [,b]) => a.order - b.order)
                .map(([stage, config]) => {
                  const stats = pipelineStats[stage] || { count: 0, value: 0 }
                  const percentage = totalValue > 0 ? Math.round((stats.value / totalValue) * 100) : 0
                  
                  return (
                    <div key={stage} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${config.color.replace('text-', 'bg-').replace('800', '500')}`}></div>
                        <span className="text-sm font-medium">{stage}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-600">{formatCurrency(stats.value)}</span>
                        <div className="w-20 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-green-600 h-2 rounded-full" 
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium w-8">{percentage}%</span>
                      </div>
                    </div>
                  )
                })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Pipeline