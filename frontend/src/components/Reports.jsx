import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { formatCurrency, formatDate } from '@/lib/utils'
import {
  BarChart3,
  Download,
  Filter,
  TrendingUp,
  TrendingDown,
  Users,
  DollarSign,
  Target,
  Calendar,
  FileText,
  PieChart,
  LineChart
} from 'lucide-react'
import {
  LineChart as RechartsLineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'

const Reports = () => {
  const [dateRange, setDateRange] = useState('month')
  const [reportType, setReportType] = useState('all')
  const [dashboardData, setDashboardData] = useState({})

  // Datos simulados para reportes
  useEffect(() => {
    const mockReportData = {
      salesTrend: [
        { mes: 'Ene', ventas: 4200000, leads: 65, conversiones: 12 },
        { mes: 'Feb', ventas: 6100000, leads: 78, conversiones: 18 },
        { mes: 'Mar', ventas: 7800000, leads: 89, conversiones: 22 },
        { mes: 'Abr', ventas: 9200000, leads: 95, conversiones: 28 },
        { mes: 'May', ventas: 12100000, leads: 102, conversiones: 35 },
        { mes: 'Jun', ventas: 15650000, leads: 118, conversiones: 42 }
      ],
      pipelineAnalysis: [
        { etapa: 'Prospección', cantidad: 45, valor: 12500000, conversion: 0.71 },
        { etapa: 'Contacto', valor: 8900000, cantidad: 32, conversion: 0.56 },
        { etapa: 'Negociación', cantidad: 18, valor: 15600000, conversion: 0.67 },
        { etapa: 'Cierre', cantidad: 12, valor: 18200000, conversion: 0.67 },
        { etapa: 'Ganado', cantidad: 8, valor: 9800000, conversion: 1.0 }
      ],
      leadSources: [
        { fuente: 'WhatsApp', cantidad: 45, conversion: 0.18, color: '#25D366' },
        { fuente: 'Facebook', cantidad: 30, conversion: 0.15, color: '#1877F2' },
        { fuente: 'Instagram', cantidad: 20, conversion: 0.25, color: '#E4405F' },
        { fuente: 'Referidos', cantidad: 25, conversion: 0.32, color: '#8B5CF6' },
        { fuente: 'Web', cantidad: 15, conversion: 0.20, color: '#3B82F6' },
        { fuente: 'Otros', cantidad: 10, conversion: 0.10, color: '#6B7280' }
      ],
      productPerformance: [
        { producto: 'CRM Básico', ventas: 28, ingresos: 33600000, margen: 0.67 },
        { producto: 'Consultoría', ventas: 15, ingresos: 37500000, margen: 0.60 },
        { producto: 'Capacitación', ventas: 8, ingresos: 6400000, margen: 0.63 },
        { producto: 'Hosting', ventas: 12, ingresos: 7200000, margen: 0.67 }
      ],
      teamPerformance: [
        { vendedor: 'María García', leads: 45, ventas: 18, ingresos: 25600000, conversion: 0.40 },
        { vendedor: 'Carlos López', leads: 38, ventas: 15, ingresos: 21300000, conversion: 0.39 },
        { vendedor: 'Ana Martín', leads: 32, ventas: 12, ingresos: 18900000, conversion: 0.38 },
        { vendedor: 'Juan Pérez', leads: 28, ventas: 9, ingresos: 14200000, conversion: 0.32 }
      ],
      monthlyStats: {
        totalVentas: 15650000,
        totalLeads: 118,
        conversionRate: 0.36,
        ticketPromedio: 372619,
        crecimientoVentas: 0.29,
        crecimientoLeads: 0.16
      }
    }
    setDashboardData(mockReportData)
  }, [dateRange])

  const StatCard = ({ title, value, change, changeType, icon: Icon, color = "blue" }) => (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-gray-600">{title}</CardTitle>
        <Icon className={`h-4 w-4 text-${color}-600`} />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {change && (
          <div className={`flex items-center text-xs mt-1 ${
            changeType === 'positive' ? 'text-green-600' : 'text-red-600'
          }`}>
            {changeType === 'positive' ? (
              <TrendingUp className="h-3 w-3 mr-1" />
            ) : (
              <TrendingDown className="h-3 w-3 mr-1" />
            )}
            {change}% vs período anterior
          </div>
        )}
      </CardContent>
    </Card>
  )

  const ReportCard = ({ title, description, type, onGenerate }) => (
    <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={onGenerate}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg">{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </div>
          <div className="p-2 bg-blue-100 rounded-lg">
            <FileText className="h-5 w-5 text-blue-600" />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <Badge variant="outline">{type}</Badge>
          <Button variant="outline" size="sm">
            <Download className="h-3 w-3 mr-1" />
            Generar
          </Button>
        </div>
      </CardContent>
    </Card>
  )

  const handleGenerateReport = (reportType) => {
    // En producción, esto generaría y descargaría el reporte
    console.log(`Generando reporte: ${reportType}`)
    alert(`Generando reporte: ${reportType}`)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Reportes</h1>
          <p className="text-gray-600">Análisis y reportes de rendimiento</p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">Esta semana</SelectItem>
              <SelectItem value="month">Este mes</SelectItem>
              <SelectItem value="quarter">Este trimestre</SelectItem>
              <SelectItem value="year">Este año</SelectItem>
              <SelectItem value="custom">Personalizado</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filtros
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Ventas Totales"
          value={formatCurrency(dashboardData.monthlyStats?.totalVentas || 0)}
          change={29}
          changeType="positive"
          icon={DollarSign}
          color="green"
        />
        <StatCard
          title="Leads Generados"
          value={dashboardData.monthlyStats?.totalLeads || 0}
          change={16}
          changeType="positive"
          icon={Users}
          color="blue"
        />
        <StatCard
          title="Tasa de Conversión"
          value={`${Math.round((dashboardData.monthlyStats?.conversionRate || 0) * 100)}%`}
          change={8}
          changeType="positive"
          icon={Target}
          color="purple"
        />
        <StatCard
          title="Ticket Promedio"
          value={formatCurrency(dashboardData.monthlyStats?.ticketPromedio || 0)}
          change={12}
          changeType="positive"
          icon={TrendingUp}
          color="orange"
        />
      </div>

      {/* Reports Tabs */}
      <Tabs defaultValue="charts" className="space-y-4">
        <TabsList>
          <TabsTrigger value="charts">Gráficos</TabsTrigger>
          <TabsTrigger value="reports">Reportes</TabsTrigger>
          <TabsTrigger value="analysis">Análisis</TabsTrigger>
        </TabsList>

        {/* Charts Tab */}
        <TabsContent value="charts" className="space-y-6">
          {/* Sales Trend */}
          <Card>
            <CardHeader>
              <CardTitle>Tendencia de Ventas</CardTitle>
              <CardDescription>Evolución de ventas, leads y conversiones</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <RechartsLineChart data={dashboardData.salesTrend || []}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="mes" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip 
                    formatter={(value, name) => [
                      name === 'ventas' ? formatCurrency(value) : value,
                      name === 'ventas' ? 'Ventas' : name === 'leads' ? 'Leads' : 'Conversiones'
                    ]}
                  />
                  <Legend />
                  <Line yAxisId="right" type="monotone" dataKey="ventas" stroke="#10B981" strokeWidth={3} name="Ventas" />
                  <Line yAxisId="left" type="monotone" dataKey="leads" stroke="#3B82F6" strokeWidth={2} name="Leads" />
                  <Line yAxisId="left" type="monotone" dataKey="conversiones" stroke="#F59E0B" strokeWidth={2} name="Conversiones" />
                </RechartsLineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pipeline Analysis */}
            <Card>
              <CardHeader>
                <CardTitle>Análisis del Pipeline</CardTitle>
                <CardDescription>Distribución por etapas</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={dashboardData.pipelineAnalysis || []}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="etapa" angle={-45} textAnchor="end" height={80} />
                    <YAxis />
                    <Tooltip 
                      formatter={(value, name) => [
                        name === 'valor' ? formatCurrency(value) : value,
                        name === 'valor' ? 'Valor' : 'Cantidad'
                      ]}
                    />
                    <Bar dataKey="cantidad" fill="#3B82F6" name="Cantidad" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Lead Sources */}
            <Card>
              <CardHeader>
                <CardTitle>Fuentes de Leads</CardTitle>
                <CardDescription>Origen y conversión</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsPieChart>
                    <Pie
                      data={dashboardData.leadSources || []}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="cantidad"
                    >
                      {(dashboardData.leadSources || []).map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </RechartsPieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Performance Tables */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Product Performance */}
            <Card>
              <CardHeader>
                <CardTitle>Rendimiento por Producto</CardTitle>
                <CardDescription>Top productos del período</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {(dashboardData.productPerformance || []).map((product, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-medium">{product.producto}</div>
                        <div className="text-sm text-gray-500">
                          {product.ventas} ventas • Margen {Math.round(product.margen * 100)}%
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">{formatCurrency(product.ingresos)}</div>
                        <div className="text-sm text-green-600">+15%</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Team Performance */}
            <Card>
              <CardHeader>
                <CardTitle>Rendimiento del Equipo</CardTitle>
                <CardDescription>Performance por vendedor</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {(dashboardData.teamPerformance || []).map((member, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-medium">{member.vendedor}</div>
                        <div className="text-sm text-gray-500">
                          {member.leads} leads • {Math.round(member.conversion * 100)}% conversión
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">{formatCurrency(member.ingresos)}</div>
                        <div className="text-sm text-blue-600">{member.ventas} ventas</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Reports Tab */}
        <TabsContent value="reports" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ReportCard
              title="Reporte de Ventas"
              description="Análisis detallado de ventas por período"
              type="PDF"
              onGenerate={() => handleGenerateReport('ventas')}
            />
            <ReportCard
              title="Análisis de Leads"
              description="Reporte completo de generación y conversión de leads"
              type="Excel"
              onGenerate={() => handleGenerateReport('leads')}
            />
            <ReportCard
              title="Performance del Equipo"
              description="Rendimiento individual y comparativo del equipo"
              type="PDF"
              onGenerate={() => handleGenerateReport('equipo')}
            />
            <ReportCard
              title="Análisis de Pipeline"
              description="Estado actual y proyecciones del pipeline"
              type="PDF"
              onGenerate={() => handleGenerateReport('pipeline')}
            />
            <ReportCard
              title="ROI de Campañas"
              description="Retorno de inversión de campañas de marketing"
              type="Excel"
              onGenerate={() => handleGenerateReport('campanas')}
            />
            <ReportCard
              title="Análisis de Productos"
              description="Performance y rentabilidad por producto"
              type="PDF"
              onGenerate={() => handleGenerateReport('productos')}
            />
          </div>
        </TabsContent>

        {/* Analysis Tab */}
        <TabsContent value="analysis" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Insights Clave</CardTitle>
                <CardDescription>Análisis automático de tendencias</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                    <span className="font-medium text-green-800">Crecimiento Positivo</span>
                  </div>
                  <p className="text-sm text-green-700">
                    Las ventas han crecido un 29% comparado con el período anterior, 
                    principalmente impulsadas por el producto CRM Básico.
                  </p>
                </div>

                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="h-4 w-4 text-blue-600" />
                    <span className="font-medium text-blue-800">Oportunidad de Mejora</span>
                  </div>
                  <p className="text-sm text-blue-700">
                    La tasa de conversión de leads de Instagram es 25% superior al promedio. 
                    Considerar aumentar la inversión en esta plataforma.
                  </p>
                </div>

                <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="h-4 w-4 text-orange-600" />
                    <span className="font-medium text-orange-800">Atención Requerida</span>
                  </div>
                  <p className="text-sm text-orange-700">
                    El rendimiento del equipo muestra disparidad. Juan Pérez necesita 
                    apoyo adicional para mejorar su tasa de conversión.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Proyecciones</CardTitle>
                <CardDescription>Estimaciones para el próximo período</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Ventas Proyectadas:</span>
                    <span className="font-medium">{formatCurrency(18500000)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Leads Estimados:</span>
                    <span className="font-medium">135</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Conversiones Esperadas:</span>
                    <span className="font-medium">49</span>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <h4 className="font-medium mb-2">Recomendaciones:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Aumentar presupuesto en Instagram (+30%)</li>
                    <li>• Capacitar al equipo en técnicas de cierre</li>
                    <li>• Optimizar el pipeline en etapa de negociación</li>
                    <li>• Lanzar campaña para producto Consultoría</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default Reports