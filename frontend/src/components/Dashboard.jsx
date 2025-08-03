import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { useAuth } from '../App'
import { useApi } from '@/hooks/use-api'
import { formatCurrency, formatDate, LEAD_STATES, PIPELINE_STAGES } from '@/lib/utils'
import {
  Users,
  TrendingUp,
  DollarSign,
  Target,
  Phone,
  Calendar,
  Mail,
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3
} from 'lucide-react'
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'

const Dashboard = () => {
  const { profile } = useAuth()
  const [timeRange, setTimeRange] = useState('month')
  const [dashboardData, setDashboardData] = useState({
    stats: {},
    recentLeads: [],
    pipelineData: [],
    salesTrend: [],
    leadSources: []
  })

  const { data: statsData, loading: statsLoading } = useApi('/leads/stats')
  const { data: recentData, loading: recentLoading } = useApi('/leads?limit=5&sort=created_at:desc')

  useEffect(() => {
    // Simular datos para gráficos (en producción vendrían de la API)
    const mockData = {
      stats: {
        totalLeads: 234,
        activeLeads: 89,
        convertedLeads: 45,
        monthlyRevenue: 15650000,
        conversionRate: 19.2,
        avgDealSize: 347777,
        callsToday: 23,
        meetingsScheduled: 8
      },
      recentLeads: recentData?.data?.leads || [],
      pipelineData: [
        { stage: 'Prospección', count: 45, value: 12500000 },
        { stage: 'Contacto', count: 32, value: 8900000 },
        { stage: 'Negociación', count: 18, value: 15600000 },
        { stage: 'Cierre', count: 12, value: 18200000 },
        { stage: 'Cerrado Ganado', count: 8, value: 9800000 }
      ],
      salesTrend: [
        { month: 'Ene', leads: 65, sales: 12, revenue: 4200000 },
        { month: 'Feb', leads: 78, sales: 18, revenue: 6100000 },
        { month: 'Mar', leads: 89, sales: 22, revenue: 7800000 },
        { month: 'Abr', leads: 95, sales: 28, revenue: 9200000 },
        { month: 'May', leads: 102, sales: 35, revenue: 12100000 },
        { month: 'Jun', leads: 118, sales: 42, revenue: 15650000 }
      ],
      leadSources: [
        { name: 'WhatsApp', value: 45, color: '#25D366' },
        { name: 'Facebook', value: 30, color: '#1877F2' },
        { name: 'Instagram', value: 20, color: '#E4405F' },
        { name: 'Referidos', value: 25, color: '#8B5CF6' },
        { name: 'Web', value: 15, color: '#3B82F6' },
        { name: 'Otros', value: 10, color: '#6B7280' }
      ]
    }

    setDashboardData(mockData)
  }, [recentData])

  const StatCard = ({ title, value, icon: Icon, trend, trendValue, color = "blue" }) => (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-gray-600">{title}</CardTitle>
        <Icon className={`h-4 w-4 text-${color}-600`} />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {trend && (
          <div className="flex items-center text-xs text-muted-foreground mt-1">
            {trend === 'up' ? (
              <ArrowUpRight className="h-3 w-3 text-green-500 mr-1" />
            ) : (
              <ArrowDownRight className="h-3 w-3 text-red-500 mr-1" />
            )}
            <span className={trend === 'up' ? 'text-green-600' : 'text-red-600'}>
              {trendValue}% vs mes anterior
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  )

  const RecentLeadItem = ({ lead }) => (
    <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span className="font-medium">{lead.nombre}</span>
          <Badge className={LEAD_STATES[lead.estado]?.color || 'bg-gray-100'}>
            {lead.estado}
          </Badge>
        </div>
        <div className="text-sm text-gray-500 mt-1">
          {lead.telefono} • {lead.producto_interes}
        </div>
        <div className="text-xs text-gray-400">
          {formatDate(lead.fecha_creacion)}
        </div>
      </div>
      <div className="text-right">
        <div className="font-medium">{formatCurrency(lead.monto_pendiente || 0)}</div>
        <div className="text-xs text-gray-500">{lead.vendedor || 'Sin asignar'}</div>
      </div>
    </div>
  )

  if (statsLoading && recentLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-gray-600">Bienvenido de vuelta, {profile?.nombre_completo}</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
              </CardHeader>
              <CardContent>
                <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-gray-600">
            Bienvenido de vuelta, {profile?.nombre_completo || 'Usuario'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Calendar className="h-4 w-4 mr-2" />
            Hoy
          </Button>
          <Button variant="outline" size="sm">
            <BarChart3 className="h-4 w-4 mr-2" />
            Exportar
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Leads"
          value={dashboardData.stats.totalLeads}
          icon={Users}
          trend="up"
          trendValue={12}
          color="blue"
        />
        <StatCard
          title="Leads Activos"
          value={dashboardData.stats.activeLeads}
          icon={Target}
          trend="up"
          trendValue={8}
          color="green"
        />
        <StatCard
          title="Ingresos del Mes"
          value={formatCurrency(dashboardData.stats.monthlyRevenue)}
          icon={DollarSign}
          trend="up"
          trendValue={15}
          color="green"
        />
        <StatCard
          title="Tasa de Conversión"
          value={`${dashboardData.stats.conversionRate}%`}
          icon={TrendingUp}
          trend="up"
          trendValue={3}
          color="purple"
        />
        <StatCard
          title="Llamadas Hoy"
          value={dashboardData.stats.callsToday}
          icon={Phone}
          color="orange"
        />
        <StatCard
          title="Reuniones Programadas"
          value={dashboardData.stats.meetingsScheduled}
          icon={Calendar}
          color="blue"
        />
        <StatCard
          title="Ticket Promedio"
          value={formatCurrency(dashboardData.stats.avgDealSize)}
          icon={DollarSign}
          trend="up"
          trendValue={5}
          color="green"
        />
        <StatCard
          title="Leads Convertidos"
          value={dashboardData.stats.convertedLeads}
          icon={CheckCircle}
          trend="up"
          trendValue={18}
          color="green"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pipeline Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Pipeline de Ventas</CardTitle>
            <CardDescription>Distribución de leads por etapa</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dashboardData.pipelineData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="stage" angle={-45} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip 
                  formatter={(value, name) => [
                    name === 'count' ? `${value} leads` : formatCurrency(value),
                    name === 'count' ? 'Cantidad' : 'Valor'
                  ]}
                />
                <Legend />
                <Bar dataKey="count" fill="#3B82F6" name="Cantidad" />
                <Bar dataKey="value" fill="#10B981" name="Valor" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Lead Sources */}
        <Card>
          <CardHeader>
            <CardTitle>Fuentes de Leads</CardTitle>
            <CardDescription>Origen de los leads del mes</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={dashboardData.leadSources}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {dashboardData.leadSources.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value} leads`, 'Cantidad']} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Sales Trend */}
      <Card>
        <CardHeader>
          <CardTitle>Tendencia de Ventas</CardTitle>
          <CardDescription>Evolución de leads, ventas e ingresos</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={dashboardData.salesTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip 
                formatter={(value, name) => [
                  name === 'revenue' ? formatCurrency(value) : value,
                  name === 'leads' ? 'Leads' : name === 'sales' ? 'Ventas' : 'Ingresos'
                ]}
              />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="leads" stroke="#3B82F6" strokeWidth={2} name="Leads" />
              <Line yAxisId="left" type="monotone" dataKey="sales" stroke="#10B981" strokeWidth={2} name="Ventas" />
              <Line yAxisId="right" type="monotone" dataKey="revenue" stroke="#F59E0B" strokeWidth={2} name="Ingresos" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Recent Leads and Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Leads */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Leads Recientes</CardTitle>
            <CardDescription>Últimos leads registrados en el sistema</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {dashboardData.recentLeads.length > 0 ? (
                dashboardData.recentLeads.slice(0, 5).map((lead) => (
                  <RecentLeadItem key={lead.id} lead={lead} />
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Users className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>No hay leads recientes</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Acciones Rápidas</CardTitle>
            <CardDescription>Tareas y recordatorios importantes</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-yellow-600" />
                <span className="text-sm font-medium text-yellow-800">Seguimientos Pendientes</span>
              </div>
              <p className="text-xs text-yellow-700 mt-1">
                Tienes 5 leads que requieren seguimiento hoy
              </p>
              <Button size="sm" variant="outline" className="mt-2 text-yellow-700 border-yellow-300">
                Ver Todos
              </Button>
            </div>

            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-800">Reuniones Hoy</span>
              </div>
              <p className="text-xs text-blue-700 mt-1">
                {dashboardData.stats.meetingsScheduled} reuniones programadas
              </p>
              <Button size="sm" variant="outline" className="mt-2 text-blue-700 border-blue-300">
                Ver Calendario
              </Button>
            </div>

            <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium text-green-800">Meta del Mes</span>
              </div>
              <p className="text-xs text-green-700 mt-1">
                78% completado
              </p>
              <Progress value={78} className="mt-2" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard