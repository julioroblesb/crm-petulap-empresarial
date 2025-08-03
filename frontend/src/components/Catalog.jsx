import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { formatCurrency } from '@/lib/utils'
import {
  Package,
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Eye,
  ShoppingCart,
  Star,
  TrendingUp,
  Download,
  Upload,
  Tag,
  BarChart3
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const Catalog = () => {
  const [products, setProducts] = useState([])
  const [filters, setFilters] = useState({
    categoria: 'all',
    estado: 'all',
    busqueda: ''
  })
  const [viewMode, setViewMode] = useState('table') // table, grid
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [currentProduct, setCurrentProduct] = useState(null)
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    categoria: '',
    precio: '',
    costo: '',
    stock: '',
    estado: 'activo',
    codigo: '',
    imagen_url: '',
    especificaciones: ''
  })

  // Datos simulados
  useEffect(() => {
    const mockProducts = [
      {
        id: 1,
        nombre: 'Consultoría Estratégica',
        descripcion: 'Consultoría completa para estrategia empresarial',
        categoria: 'Servicios',
        precio: 2500000,
        costo: 1000000,
        stock: null, // Servicio no tiene stock
        estado: 'activo',
        codigo: 'CONS-001',
        ventas_mes: 15,
        margen: 60,
        imagen_url: 'https://via.placeholder.com/300x200',
        especificaciones: 'Incluye análisis completo, plan estratégico y seguimiento por 3 meses'
      },
      {
        id: 2,
        nombre: 'Software CRM Básico',
        descripcion: 'Licencia anual del software CRM básico',
        categoria: 'Software',
        precio: 1200000,
        costo: 400000,
        stock: 50,
        estado: 'activo',
        codigo: 'CRM-BAS',
        ventas_mes: 28,
        margen: 67,
        imagen_url: 'https://via.placeholder.com/300x200'
      },
      {
        id: 3,
        nombre: 'Capacitación Ventas',
        descripcion: 'Curso de capacitación en técnicas de venta',
        categoria: 'Capacitación',
        precio: 800000,
        costo: 300000,
        stock: null,
        estado: 'activo',
        codigo: 'CAP-VEN',
        ventas_mes: 8,
        margen: 62.5
      },
      {
        id: 4,
        nombre: 'Hosting Premium',
        descripcion: 'Servicio de hosting premium por 12 meses',
        categoria: 'Hosting',
        precio: 600000,
        costo: 200000,
        stock: 100,
        estado: 'pausado',
        codigo: 'HOST-PREM',
        ventas_mes: 12,
        margen: 67
      }
    ]
    setProducts(mockProducts)
  }, [])

  // Filtrar productos
  const filteredProducts = products.filter(product => {
    const matchesCategoria = filters.categoria === 'all' || product.categoria === filters.categoria
    const matchesEstado = filters.estado === 'all' || product.estado === filters.estado
    const matchesBusqueda = !filters.busqueda || 
      product.nombre.toLowerCase().includes(filters.busqueda.toLowerCase()) ||
      product.codigo.toLowerCase().includes(filters.busqueda.toLowerCase())

    return matchesCategoria && matchesEstado && matchesBusqueda
  })

  // Calcular estadísticas
  const stats = {
    total: products.length,
    activos: products.filter(p => p.estado === 'activo').length,
    valorInventario: products.reduce((sum, p) => sum + (p.precio * (p.stock || 1)), 0),
    ventasMes: products.reduce((sum, p) => sum + (p.ventas_mes || 0), 0)
  }

  const handleFormChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleCreateProduct = () => {
    const newProduct = {
      id: products.length + 1,
      ...formData,
      precio: parseFloat(formData.precio),
      costo: parseFloat(formData.costo) || 0,
      stock: formData.stock ? parseInt(formData.stock) : null,
      margen: formData.precio && formData.costo ? 
        ((parseFloat(formData.precio) - parseFloat(formData.costo)) / parseFloat(formData.precio) * 100).toFixed(1) : 0,
      ventas_mes: 0
    }
    setProducts(prev => [...prev, newProduct])
    setIsCreateDialogOpen(false)
    resetForm()
  }

  const handleEditProduct = () => {
    if (!currentProduct) return

    const updatedProduct = {
      ...currentProduct,
      ...formData,
      precio: parseFloat(formData.precio),
      costo: parseFloat(formData.costo) || 0,
      stock: formData.stock ? parseInt(formData.stock) : null,
      margen: formData.precio && formData.costo ? 
        ((parseFloat(formData.precio) - parseFloat(formData.costo)) / parseFloat(formData.precio) * 100).toFixed(1) : 0
    }

    setProducts(prev => prev.map(p => p.id === currentProduct.id ? updatedProduct : p))
    setIsEditDialogOpen(false)
    setCurrentProduct(null)
    resetForm()
  }

  const openEditDialog = (product) => {
    setCurrentProduct(product)
    setFormData({
      nombre: product.nombre,
      descripcion: product.descripcion,
      categoria: product.categoria,
      precio: product.precio.toString(),
      costo: product.costo?.toString() || '',
      stock: product.stock?.toString() || '',
      estado: product.estado,
      codigo: product.codigo,
      imagen_url: product.imagen_url || '',
      especificaciones: product.especificaciones || ''
    })
    setIsEditDialogOpen(true)
  }

  const resetForm = () => {
    setFormData({
      nombre: '',
      descripcion: '',
      categoria: '',
      precio: '',
      costo: '',
      stock: '',
      estado: 'activo',
      codigo: '',
      imagen_url: '',
      especificaciones: ''
    })
  }

  const handleDeleteProduct = (productId) => {
    if (!confirm('¿Estás seguro de que deseas eliminar este producto?')) return
    setProducts(prev => prev.filter(p => p.id !== productId))
  }

  const getStatusColor = (estado) => {
    const colors = {
      activo: 'bg-green-100 text-green-800',
      pausado: 'bg-yellow-100 text-yellow-800',
      descontinuado: 'bg-red-100 text-red-800'
    }
    return colors[estado] || 'bg-gray-100 text-gray-800'
  }

  const ProductForm = () => (
    <div className="grid gap-4 py-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="nombre">Nombre *</Label>
          <Input
            id="nombre"
            value={formData.nombre}
            onChange={(e) => handleFormChange('nombre', e.target.value)}
            placeholder="Nombre del producto/servicio"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="codigo">Código</Label>
          <Input
            id="codigo"
            value={formData.codigo}
            onChange={(e) => handleFormChange('codigo', e.target.value)}
            placeholder="Ej: PROD-001"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="descripcion">Descripción</Label>
        <Textarea
          id="descripcion"
          value={formData.descripcion}
          onChange={(e) => handleFormChange('descripcion', e.target.value)}
          placeholder="Descripción detallada"
          rows={3}
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="categoria">Categoría</Label>
          <Select value={formData.categoria} onValueChange={(value) => handleFormChange('categoria', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Seleccionar" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Servicios">Servicios</SelectItem>
              <SelectItem value="Software">Software</SelectItem>
              <SelectItem value="Capacitación">Capacitación</SelectItem>
              <SelectItem value="Hosting">Hosting</SelectItem>
              <SelectItem value="Hardware">Hardware</SelectItem>
              <SelectItem value="Licencias">Licencias</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="precio">Precio de Venta *</Label>
          <Input
            id="precio"
            type="number"
            value={formData.precio}
            onChange={(e) => handleFormChange('precio', e.target.value)}
            placeholder="0"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="costo">Costo</Label>
          <Input
            id="costo"
            type="number"
            value={formData.costo}
            onChange={(e) => handleFormChange('costo', e.target.value)}
            placeholder="0"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="stock">Stock (Opcional)</Label>
          <Input
            id="stock"
            type="number"
            value={formData.stock}
            onChange={(e) => handleFormChange('stock', e.target.value)}
            placeholder="Dejar vacío para servicios"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="estado">Estado</Label>
          <Select value={formData.estado} onValueChange={(value) => handleFormChange('estado', value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="activo">Activo</SelectItem>
              <SelectItem value="pausado">Pausado</SelectItem>
              <SelectItem value="descontinuado">Descontinuado</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="especificaciones">Especificaciones</Label>
        <Textarea
          id="especificaciones"
          value={formData.especificaciones}
          onChange={(e) => handleFormChange('especificaciones', e.target.value)}
          placeholder="Especificaciones técnicas o detalles adicionales"
          rows={2}
        />
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Catálogo</h1>
          <p className="text-gray-600">Gestiona productos y servicios</p>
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
                Nuevo Producto
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Crear Nuevo Producto</DialogTitle>
                <DialogDescription>
                  Agrega un nuevo producto o servicio al catálogo
                </DialogDescription>
              </DialogHeader>
              <ProductForm />
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button onClick={handleCreateProduct}>
                  Crear Producto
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
            <CardTitle className="text-sm font-medium">Total Productos</CardTitle>
            <Package className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">En catálogo</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Productos Activos</CardTitle>
            <Star className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activos}</div>
            <p className="text-xs text-muted-foreground">Disponibles</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Valor Inventario</CardTitle>
            <BarChart3 className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(stats.valorInventario)}</div>
            <p className="text-xs text-muted-foreground">Valor total</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ventas del Mes</CardTitle>
            <TrendingUp className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.ventasMes}</div>
            <p className="text-xs text-muted-foreground">Unidades vendidas</p>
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
                  placeholder="Buscar por nombre o código..."
                  className="pl-10"
                  value={filters.busqueda}
                  onChange={(e) => setFilters({...filters, busqueda: e.target.value})}
                />
              </div>
            </div>
            <Select value={filters.categoria} onValueChange={(value) => setFilters({...filters, categoria: value})}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Categoría" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las categorías</SelectItem>
                <SelectItem value="Servicios">Servicios</SelectItem>
                <SelectItem value="Software">Software</SelectItem>
                <SelectItem value="Capacitación">Capacitación</SelectItem>
                <SelectItem value="Hosting">Hosting</SelectItem>
                <SelectItem value="Hardware">Hardware</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filters.estado} onValueChange={(value) => setFilters({...filters, estado: value})}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los estados</SelectItem>
                <SelectItem value="activo">Activo</SelectItem>
                <SelectItem value="pausado">Pausado</SelectItem>
                <SelectItem value="descontinuado">Descontinuado</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Products Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Productos ({filteredProducts.length})</CardTitle>
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === 'table' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('table')}
              >
                Tabla
              </Button>
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                Tarjetas
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {viewMode === 'table' ? (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Producto</TableHead>
                    <TableHead>Categoría</TableHead>
                    <TableHead>Precio</TableHead>
                    <TableHead>Costo</TableHead>
                    <TableHead>Margen</TableHead>
                    <TableHead>Stock</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Ventas/Mes</TableHead>
                    <TableHead>Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredProducts.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{product.nombre}</div>
                          <div className="text-sm text-gray-500">{product.codigo}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">
                          <Tag className="h-3 w-3 mr-1" />
                          {product.categoria}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium">
                        {formatCurrency(product.precio)}
                      </TableCell>
                      <TableCell className="text-gray-600">
                        {product.costo ? formatCurrency(product.costo) : '-'}
                      </TableCell>
                      <TableCell>
                        {product.margen ? (
                          <span className={`font-medium ${product.margen > 50 ? 'text-green-600' : 'text-orange-600'}`}>
                            {product.margen}%
                          </span>
                        ) : '-'}
                      </TableCell>
                      <TableCell>
                        {product.stock !== null ? (
                          <span className={product.stock < 10 ? 'text-red-600 font-medium' : ''}>
                            {product.stock}
                          </span>
                        ) : (
                          <span className="text-gray-400">N/A</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(product.estado)}>
                          {product.estado}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <ShoppingCart className="h-3 w-3" />
                          {product.ventas_mes || 0}
                        </div>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => openEditDialog(product)}>
                              <Edit className="mr-2 h-4 w-4" />
                              Editar
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Eye className="mr-2 h-4 w-4" />
                              Ver Detalles
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem 
                              onClick={() => handleDeleteProduct(product.id)}
                              className="text-red-600"
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              Eliminar
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <Card key={product.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{product.nombre}</CardTitle>
                        <CardDescription>{product.codigo}</CardDescription>
                      </div>
                      <Badge className={getStatusColor(product.estado)}>
                        {product.estado}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 mb-3">{product.descripcion}</p>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">Precio:</span>
                        <span className="font-medium">{formatCurrency(product.precio)}</span>
                      </div>
                      {product.margen && (
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-500">Margen:</span>
                          <span className={`font-medium ${product.margen > 50 ? 'text-green-600' : 'text-orange-600'}`}>
                            {product.margen}%
                          </span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">Ventas/mes:</span>
                        <span className="font-medium">{product.ventas_mes || 0}</span>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Button variant="outline" size="sm" onClick={() => openEditDialog(product)}>
                        <Edit className="h-3 w-3 mr-1" />
                        Editar
                      </Button>
                      <Button variant="outline" size="sm">
                        <Eye className="h-3 w-3 mr-1" />
                        Ver
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Editar Producto</DialogTitle>
            <DialogDescription>
              Modifica la información del producto
            </DialogDescription>
          </DialogHeader>
          <ProductForm />
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleEditProduct}>
              Guardar Cambios
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default Catalog