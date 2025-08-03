import { useState, useEffect, useMemo } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Textarea } from '@/components/ui/textarea'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { useLeads } from '@/hooks/use-api'
import { formatCurrency, formatDate, debounce, LEAD_STATES, PIPELINE_STAGES } from '@/lib/utils'
import {
  Plus,
  Search,
  Filter,
  MoreVertical,
  Edit,
  Trash2,
  Phone,
  Mail,
  Calendar,
  Download,
  Upload,
  Eye,
  User,
  Building
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Checkbox } from '@/components/ui/checkbox'

const Leads = () => {
  const { leads, loading, error, fetchLeads, createLead, updateLead, deleteLead } = useLeads()
  
  // Estados del componente
  const [filters, setFilters] = useState({
    busqueda: '',
    estado: 'all',
    pipeline: 'all',
    vendedor: 'all',
    fuente: 'all'
  })
  const [selectedLeads, setSelectedLeads] = useState([])
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [currentLead, setCurrentLead] = useState(null)
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    email: '',
    producto_interes: '',
    estado: 'Activo',
    pipeline: 'Prospección',
    vendedor: '',
    comentarios: '',
    fuente: 'Manual',
    monto_pendiente: ''
  })
  const [formErrors, setFormErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Búsqueda con debounce
  const debouncedSearch = useMemo(
    () => debounce((searchTerm) => {
      setFilters(prev => ({ ...prev, busqueda: searchTerm }))
    }, 300),
    []
  )

  // Cargar leads cuando cambien los filtros
  useEffect(() => {
    fetchLeads(filters)
  }, [filters, fetchLeads])

  // Filtrar leads localmente también
  const filteredLeads = useMemo(() => {
    if (!leads) return []
    
    return leads.filter(lead => {
      const matchesSearch = !filters.busqueda || 
        lead.nombre?.toLowerCase().includes(filters.busqueda.toLowerCase()) ||
        lead.telefono?.includes(filters.busqueda) ||
        lead.email?.toLowerCase().includes(filters.busqueda.toLowerCase())
      
      const matchesEstado = filters.estado === 'all' || lead.estado === filters.estado
      const matchesPipeline = filters.pipeline === 'all' || lead.pipeline === filters.pipeline
      const matchesVendedor = filters.vendedor === 'all' || lead.vendedor?.includes(filters.vendedor)
      const matchesFuente = filters.fuente === 'all' || lead.fuente === filters.fuente

      return matchesSearch && matchesEstado && matchesPipeline && matchesVendedor && matchesFuente
    })
  }, [leads, filters])

  // Manejar cambios en formulario
  const handleFormChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (formErrors[field]) {
      setFormErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  // Validar formulario
  const validateForm = () => {
    const errors = {}
    
    if (!formData.nombre.trim()) errors.nombre = 'El nombre es requerido'
    if (!formData.telefono.trim()) errors.telefono = 'El teléfono es requerido'
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Email inválido'
    }
    
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  // Crear lead
  const handleCreateLead = async () => {
    if (!validateForm()) return

    setIsSubmitting(true)
    try {
      await createLead({
        ...formData,
        monto_pendiente: parseFloat(formData.monto_pendiente) || 0
      })
      setIsCreateDialogOpen(false)
      resetForm()
    } catch (error) {
      console.error('Error creating lead:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  // Editar lead
  const handleEditLead = async () => {
    if (!validateForm() || !currentLead) return

    setIsSubmitting(true)
    try {
      await updateLead(currentLead.id, {
        ...formData,
        monto_pendiente: parseFloat(formData.monto_pendiente) || 0
      })
      setIsEditDialogOpen(false)
      setCurrentLead(null)
      resetForm()
    } catch (error) {
      console.error('Error updating lead:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  // Eliminar lead
  const handleDeleteLead = async (leadId) => {
    if (!confirm('¿Estás seguro de que deseas eliminar este lead?')) return

    try {
      await deleteLead(leadId)
    } catch (error) {
      console.error('Error deleting lead:', error)
    }
  }

  // Abrir dialog de edición
  const openEditDialog = (lead) => {
    setCurrentLead(lead)
    setFormData({
      nombre: lead.nombre || '',
      telefono: lead.telefono || '',
      email: lead.email || '',
      producto_interes: lead.producto_interes || '',
      estado: lead.estado || 'Activo',
      pipeline: lead.pipeline || 'Prospección',
      vendedor: lead.vendedor || '',
      comentarios: lead.comentarios || '',
      fuente: lead.fuente || 'Manual',
      monto_pendiente: lead.monto_pendiente || ''
    })
    setIsEditDialogOpen(true)
  }

  // Resetear formulario
  const resetForm = () => {
    setFormData({
      nombre: '',
      telefono: '',
      email: '',
      producto_interes: '',
      estado: 'Activo',
      pipeline: 'Prospección',
      vendedor: '',
      comentarios: '',
      fuente: 'Manual',
      monto_pendiente: ''
    })
    setFormErrors({})
  }

  // Selección múltiple
  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedLeads(filteredLeads.map(lead => lead.id))
    } else {
      setSelectedLeads([])
    }
  }

  const handleSelectLead = (leadId, checked) => {
    if (checked) {
      setSelectedLeads(prev => [...prev, leadId])
    } else {
      setSelectedLeads(prev => prev.filter(id => id !== leadId))
    }
  }

  // Componente de formulario
  const LeadForm = () => (
    <div className="grid gap-4 py-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="nombre">Nombre *</Label>
          <Input
            id="nombre"
            value={formData.nombre}
            onChange={(e) => handleFormChange('nombre', e.target.value)}
            placeholder="Nombre completo"
            className={formErrors.nombre ? 'border-red-500' : ''}
          />
          {formErrors.nombre && (
            <p className="text-sm text-red-500">{formErrors.nombre}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="telefono">Teléfono *</Label>
          <Input
            id="telefono"
            value={formData.telefono}
            onChange={(e) => handleFormChange('telefono', e.target.value)}
            placeholder="Número de teléfono"
            className={formErrors.telefono ? 'border-red-500' : ''}
          />
          {formErrors.telefono && (
            <p className="text-sm text-red-500">{formErrors.telefono}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => handleFormChange('email', e.target.value)}
            placeholder="correo@ejemplo.com"
            className={formErrors.email ? 'border-red-500' : ''}
          />
          {formErrors.email && (
            <p className="text-sm text-red-500">{formErrors.email}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="producto_interes">Producto de Interés</Label>
          <Input
            id="producto_interes"
            value={formData.producto_interes}
            onChange={(e) => handleFormChange('producto_interes', e.target.value)}
            placeholder="Producto o servicio"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="estado">Estado</Label>
          <Select value={formData.estado} onValueChange={(value) => handleFormChange('estado', value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.keys(LEAD_STATES).map(estado => (
                <SelectItem key={estado} value={estado}>{estado}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="pipeline">Pipeline</Label>
          <Select value={formData.pipeline} onValueChange={(value) => handleFormChange('pipeline', value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.keys(PIPELINE_STAGES).map(stage => (
                <SelectItem key={stage} value={stage}>{stage}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="fuente">Fuente</Label>
          <Select value={formData.fuente} onValueChange={(value) => handleFormChange('fuente', value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Manual">Manual</SelectItem>
              <SelectItem value="WhatsApp">WhatsApp</SelectItem>
              <SelectItem value="Facebook">Facebook</SelectItem>
              <SelectItem value="Instagram">Instagram</SelectItem>
              <SelectItem value="Web">Página Web</SelectItem>
              <SelectItem value="Referido">Referido</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="vendedor">Vendedor Asignado</Label>
          <Input
            id="vendedor"
            value={formData.vendedor}
            onChange={(e) => handleFormChange('vendedor', e.target.value)}
            placeholder="Nombre del vendedor"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="monto_pendiente">Monto Estimado</Label>
          <Input
            id="monto_pendiente"
            type="number"
            value={formData.monto_pendiente}
            onChange={(e) => handleFormChange('monto_pendiente', e.target.value)}
            placeholder="0"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="comentarios">Comentarios</Label>
        <Textarea
          id="comentarios"
          value={formData.comentarios}
          onChange={(e) => handleFormChange('comentarios', e.target.value)}
          placeholder="Notas adicionales sobre el lead"
          rows={3}
        />
      </div>
    </div>
  )

  if (error) {
    return (
      <Alert className="m-6">
        <AlertDescription>
          Error al cargar los leads: {error}
        </AlertDescription>
      </Alert>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Leads</h1>
          <p className="text-gray-600">Gestiona y da seguimiento a tus leads</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Upload className="h-4 w-4 mr-2" />
            Importar
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Exportar
          </Button>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Nuevo Lead
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Crear Nuevo Lead</DialogTitle>
                <DialogDescription>
                  Ingresa la información del nuevo lead
                </DialogDescription>
              </DialogHeader>
              <LeadForm />
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button onClick={handleCreateLead} disabled={isSubmitting}>
                  {isSubmitting ? 'Creando...' : 'Crear Lead'}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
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
                  placeholder="Buscar por nombre, teléfono o email..."
                  className="pl-10"
                  onChange={(e) => debouncedSearch(e.target.value)}
                />
              </div>
            </div>
            <Select value={filters.estado} onValueChange={(value) => setFilters({...filters, estado: value})}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los estados</SelectItem>
                {Object.keys(LEAD_STATES).map(estado => (
                  <SelectItem key={estado} value={estado}>{estado}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filters.pipeline} onValueChange={(value) => setFilters({...filters, pipeline: value})}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Pipeline" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las etapas</SelectItem>
                {Object.keys(PIPELINE_STAGES).map(stage => (
                  <SelectItem key={stage} value={stage}>{stage}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filters.fuente} onValueChange={(value) => setFilters({...filters, fuente: value})}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Fuente" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las fuentes</SelectItem>
                <SelectItem value="Manual">Manual</SelectItem>
                <SelectItem value="WhatsApp">WhatsApp</SelectItem>
                <SelectItem value="Facebook">Facebook</SelectItem>
                <SelectItem value="Instagram">Instagram</SelectItem>
                <SelectItem value="Web">Página Web</SelectItem>
                <SelectItem value="Referido">Referido</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Leads Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>
              Leads ({filteredLeads.length})
            </CardTitle>
            {selectedLeads.length > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">
                  {selectedLeads.length} seleccionados
                </span>
                <Button variant="outline" size="sm">
                  Acciones en lote
                </Button>
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">
                      <Checkbox
                        checked={selectedLeads.length === filteredLeads.length && filteredLeads.length > 0}
                        onCheckedChange={handleSelectAll}
                      />
                    </TableHead>
                    <TableHead>Nombre</TableHead>
                    <TableHead>Contacto</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Pipeline</TableHead>
                    <TableHead>Vendedor</TableHead>
                    <TableHead>Monto</TableHead>
                    <TableHead>Fecha</TableHead>
                    <TableHead className="w-12"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLeads.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={9} className="text-center py-8 text-gray-500">
                        <User className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                        <p>No se encontraron leads</p>
                        <p className="text-sm">Intenta ajustar los filtros o crear un nuevo lead</p>
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredLeads.map((lead) => (
                      <TableRow key={lead.id}>
                        <TableCell>
                          <Checkbox
                            checked={selectedLeads.includes(lead.id)}
                            onCheckedChange={(checked) => handleSelectLead(lead.id, checked)}
                          />
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{lead.nombre}</div>
                            <div className="text-sm text-gray-500">{lead.producto_interes}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex items-center gap-1 text-sm">
                              <Phone className="h-3 w-3" />
                              {lead.telefono}
                            </div>
                            {lead.email && (
                              <div className="flex items-center gap-1 text-sm text-gray-500">
                                <Mail className="h-3 w-3" />
                                {lead.email}
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={LEAD_STATES[lead.estado]?.color || 'bg-gray-100'}>
                            {lead.estado}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={PIPELINE_STAGES[lead.pipeline]?.color || ''}>
                            {lead.pipeline}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            {lead.vendedor || 'Sin asignar'}
                          </div>
                        </TableCell>
                        <TableCell>
                          {formatCurrency(lead.monto_pendiente || 0)}
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            {formatDate(lead.fecha_creacion)}
                          </div>
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => openEditDialog(lead)}>
                                <Edit className="mr-2 h-4 w-4" />
                                Editar
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Eye className="mr-2 h-4 w-4" />
                                Ver Detalles
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Phone className="mr-2 h-4 w-4" />
                                Llamar
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Mail className="mr-2 h-4 w-4" />
                                Enviar Email
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem 
                                onClick={() => handleDeleteLead(lead.id)}
                                className="text-red-600"
                              >
                                <Trash2 className="mr-2 h-4 w-4" />
                                Eliminar
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Editar Lead</DialogTitle>
            <DialogDescription>
              Modifica la información del lead
            </DialogDescription>
          </DialogHeader>
          <LeadForm />
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleEditLead} disabled={isSubmitting}>
              {isSubmitting ? 'Guardando...' : 'Guardar Cambios'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default Leads