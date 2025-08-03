import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { formatCurrency, formatDate } from '@/lib/utils'
import {
  DollarSign,
  CreditCard,
  AlertCircle,
  CheckCircle,
  Clock,
  Plus,
  Filter,
  Download,
  Search,
  Phone,
  Mail,
  Receipt
} from 'lucide-react'

const AccountsReceivable = () => {
  const [accounts, setAccounts] = useState([])
  const [filters, setFilters] = useState({
    estado: 'all',
    vencimiento: 'all',
    busqueda: ''
  })
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [formData, setFormData] = useState({
    cliente: '',
    concepto: '',
    monto: '',
    fecha_vencimiento: '',
    tipo_pago: 'transferencia',
    notas: ''
  })

  // Datos simulados
  useEffect(() => {
    const mockAccounts = [
      {
        id: 1,
        cliente: 'Juan Pérez',
        concepto: 'Servicio de consultoría',
        monto: 2500000,
        fecha_creacion: '2024-01-01',
        fecha_vencimiento: '2024-01-31',
        estado: 'pendiente',
        tipo_pago: 'transferencia',
        dias_vencidos: 15,
        telefono: '3001234567',
        email: 'juan@example.com'
      },
      {
        id: 2,
        cliente: 'María García',
        concepto: 'Producto ABC - Lote 001',
        monto: 1800000,
        fecha_creacion: '2024-01-10',
        fecha_vencimiento: '2024-02-10',
        estado: 'pagado',
        tipo_pago: 'efectivo',
        fecha_pago: '2024-02-08',
        telefono: '3009876543',
        email: 'maria@example.com'
      },
      {
        id: 3,
        cliente: 'Empresa XYZ S.A.S',
        concepto: 'Desarrollo de software',
        monto: 5200000,
        fecha_creacion: '2024-01-15',
        fecha_vencimiento: '2024-02-15',
        estado: 'parcial',
        monto_pagado: 2000000,
        tipo_pago: 'cheque',
        telefono: '3005555555',
        email: 'contacto@xyz.com'
      },
      {
        id: 4,
        cliente: 'Carlos López',
        concepto: 'Mantenimiento mensual',
        monto: 800000,
        fecha_creacion: '2024-02-01',
        fecha_vencimiento: '2024-03-01',
        estado: 'vencido',
        dias_vencidos: 5,
        tipo_pago: 'transferencia',
        telefono: '3007777777',
        email: 'carlos@example.com'
      }
    ]
    setAccounts(mockAccounts)
  }, [])

  // Filtrar cuentas
  const filteredAccounts = accounts.filter(account => {
    const matchesEstado = filters.estado === 'all' || account.estado === filters.estado
    const matchesVencimiento = filters.vencimiento === 'all' || 
      (filters.vencimiento === 'vencido' && account.dias_vencidos > 0) ||
      (filters.vencimiento === 'por_vencer' && new Date(account.fecha_vencimiento) <= new Date(Date.now() + 7*24*60*60*1000))
    const matchesBusqueda = !filters.busqueda || 
      account.cliente.toLowerCase().includes(filters.busqueda.toLowerCase()) ||
      account.concepto.toLowerCase().includes(filters.busqueda.toLowerCase())

    return matchesEstado && matchesVencimiento && matchesBusqueda
  })

  // Calcular estadísticas
  const stats = {
    total: accounts.reduce((sum, acc) => sum + acc.monto, 0),
    pendiente: accounts.filter(acc => acc.estado === 'pendiente').reduce((sum, acc) => sum + acc.monto, 0),
    vencido: accounts.filter(acc => acc.estado === 'vencido').reduce((sum, acc) => sum + acc.monto, 0),
    pagado: accounts.filter(acc => acc.estado === 'pagado').reduce((sum, acc) => sum + acc.monto, 0)
  }

  // Obtener color del estado
  const getStatusColor = (estado) => {
    const colors = {
      pendiente: 'bg-yellow-100 text-yellow-800',
      pagado: 'bg-green-100 text-green-800',
      vencido: 'bg-red-100 text-red-800',
      parcial: 'bg-blue-100 text-blue-800'
    }
    return colors[estado] || 'bg-gray-100 text-gray-800'
  }

  // Obtener icono del estado
  const getStatusIcon = (estado) => {
    const icons = {
      pendiente: Clock,
      pagado: CheckCircle,
      vencido: AlertCircle,
      parcial: CreditCard
    }
    return icons[estado] || Clock
  }

  const handleFormChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleCreateAccount = () => {
    const newAccount = {
      id: accounts.length + 1,
      ...formData,
      monto: parseFloat(formData.monto),
      fecha_creacion: new Date().toISOString().split('T')[0],
      estado: 'pendiente'
    }
    setAccounts(prev => [...prev, newAccount])
    setIsCreateDialogOpen(false)
    setFormData({
      cliente: '',
      concepto: '',
      monto: '',
      fecha_vencimiento: '',
      tipo_pago: 'transferencia',
      notas: ''
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Cuentas por Cobrar</h1>
          <p className="text-gray-600">Gestiona los pagos pendientes y recibidos</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Exportar
          </Button>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Nueva Cuenta
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Crear Nueva Cuenta por Cobrar</DialogTitle>
                <DialogDescription>
                  Registra una nueva cuenta pendiente de pago
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="cliente">Cliente *</Label>
                    <Input
                      id="cliente"
                      value={formData.cliente}
                      onChange={(e) => handleFormChange('cliente', e.target.value)}
                      placeholder="Nombre del cliente"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="monto">Monto *</Label>
                    <Input
                      id="monto"
                      type="number"
                      value={formData.monto}
                      onChange={(e) => handleFormChange('monto', e.target.value)}
                      placeholder="0"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="concepto">Concepto *</Label>
                  <Input
                    id="concepto"
                    value={formData.concepto}
                    onChange={(e) => handleFormChange('concepto', e.target.value)}
                    placeholder="Descripción del servicio o producto"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fecha_vencimiento">Fecha de Vencimiento *</Label>
                    <Input
                      id="fecha_vencimiento"
                      type="date"
                      value={formData.fecha_vencimiento}
                      onChange={(e) => handleFormChange('fecha_vencimiento', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tipo_pago">Método de Pago Preferido</Label>
                    <Select value={formData.tipo_pago} onValueChange={(value) => handleFormChange('tipo_pago', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="transferencia">Transferencia Bancaria</SelectItem>
                        <SelectItem value="efectivo">Efectivo</SelectItem>
                        <SelectItem value="cheque">Cheque</SelectItem>
                        <SelectItem value="tarjeta">Tarjeta de Crédito</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button onClick={handleCreateAccount}>
                  Crear Cuenta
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
            <CardTitle className="text-sm font-medium">Total por Cobrar</CardTitle>
            <DollarSign className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(stats.total)}</div>
            <p className="text-xs text-muted-foreground">Todas las cuentas</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pendiente</CardTitle>
            <Clock className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(stats.pendiente)}</div>
            <p className="text-xs text-muted-foreground">Por cobrar</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vencido</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{formatCurrency(stats.vencido)}</div>
            <p className="text-xs text-muted-foreground">Requiere atención</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cobrado</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{formatCurrency(stats.pagado)}</div>
            <p className="text-xs text-muted-foreground">Este mes</p>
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
                  placeholder="Buscar por cliente o concepto..."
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
                <SelectItem value="pendiente">Pendiente</SelectItem>
                <SelectItem value="pagado">Pagado</SelectItem>
                <SelectItem value="vencido">Vencido</SelectItem>
                <SelectItem value="parcial">Pago Parcial</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filters.vencimiento} onValueChange={(value) => setFilters({...filters, vencimiento: value})}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Vencimiento" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="vencido">Vencidos</SelectItem>
                <SelectItem value="por_vencer">Por vencer</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Accounts Table */}
      <Card>
        <CardHeader>
          <CardTitle>Cuentas por Cobrar ({filteredAccounts.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Concepto</TableHead>
                  <TableHead>Monto</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Vencimiento</TableHead>
                  <TableHead>Días</TableHead>
                  <TableHead>Contacto</TableHead>
                  <TableHead>Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAccounts.map((account) => {
                  const StatusIcon = getStatusIcon(account.estado)
                  return (
                    <TableRow key={account.id}>
                      <TableCell className="font-medium">{account.cliente}</TableCell>
                      <TableCell>{account.concepto}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{formatCurrency(account.monto)}</div>
                          {account.estado === 'parcial' && account.monto_pagado && (
                            <div className="text-sm text-green-600">
                              Pagado: {formatCurrency(account.monto_pagado)}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(account.estado)}>
                          <StatusIcon className="h-3 w-3 mr-1" />
                          {account.estado}
                        </Badge>
                      </TableCell>
                      <TableCell>{formatDate(account.fecha_vencimiento)}</TableCell>
                      <TableCell>
                        {account.dias_vencidos > 0 ? (
                          <span className="text-red-600 font-medium">
                            +{account.dias_vencidos} días
                          </span>
                        ) : (
                          <span className="text-gray-500">-</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="icon" className="h-6 w-6">
                            <Phone className="h-3 w-3" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-6 w-6">
                            <Mail className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm">
                            <Receipt className="h-3 w-3 mr-1" />
                            Factura
                          </Button>
                          {account.estado !== 'pagado' && (
                            <Button variant="outline" size="sm" className="text-green-600">
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Marcar Pagado
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default AccountsReceivable