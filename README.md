# 🚀 CRM Petulap Empresarial

Sistema de Customer Relationship Management (CRM) completo y moderno, diseñado específicamente para empresas que buscan optimizar sus procesos de ventas, marketing y gestión de clientes.

## ✨ Características Principales

### 🎯 Gestión de Leads
- **Pipeline Visual**: Visualiza y gestiona leads a través de diferentes etapas
- **Seguimiento Automático**: Recordatorios y notificaciones automáticas
- **Importación Masiva**: Carga leads desde Excel, CSV o APIs externas
- **Scoring de Leads**: Calificación automática basada en comportamiento

### 📊 Dashboard Inteligente  
- **Métricas en Tiempo Real**: KPIs actualizados instantáneamente
- **Gráficos Interactivos**: Visualización de datos con Recharts
- **Alertas Inteligentes**: Notificaciones por objetivos y seguimientos
- **Widgets Personalizables**: Adapta el dashboard a tus necesidades

### 📅 Gestión de Actividades
- **Calendario Integrado**: Programa citas, llamadas y seguimientos
- **Recordatorios Automáticos**: Nunca pierdas una oportunidad
- **Sincronización**: Compatible con Google Calendar y Outlook
- **Gestión de Tareas**: Organiza actividades por prioridad

### 💰 Control Financiero
- **Cuentas por Cobrar**: Gestión completa de pagos pendientes
- **Facturación**: Genera facturas directamente desde el CRM
- **Reportes Financieros**: Análisis de ingresos y proyecciones
- **Control de Presupuestos**: Seguimiento de metas financieras

### 📈 Análisis y Reportes
- **Reportes Avanzados**: Más de 20 tipos de reportes predefinidos
- **Exportación**: PDF, Excel, CSV con un clic
- **Dashboard Ejecutivo**: Vista gerencial con métricas clave
- **Análisis Predictivo**: Proyecciones basadas en datos históricos

### 🎨 Marketing y Campañas
- **Campañas Multi-canal**: Email, WhatsApp, Redes Sociales
- **Segmentación Avanzada**: Audiencias personalizadas
- **Automation**: Flujos de trabajo automatizados
- **ROI Tracking**: Seguimiento de retorno de inversión

### 🔧 Catálogo de Productos
- **Gestión Completa**: Productos, servicios, precios y stock
- **Categorización**: Organización por categorías personalizables
- **Control de Inventario**: Alertas de stock bajo
- **Análisis de Rentabilidad**: Márgenes y performance por producto

## 🏗️ Arquitectura Técnica

### Frontend
- **React 19** con hooks modernos
- **Vite** para desarrollo ultrarrápido
- **Tailwind CSS 4** para diseño responsivo
- **shadcn/ui** + **Radix UI** para componentes accesibles
- **Recharts** para visualización de datos
- **React Hook Form** + **Zod** para formularios robustos
- **React Router 7** para navegación SPA

### Backend
- **Node.js** + **Express.js** framework robusto
- **Supabase** como base de datos PostgreSQL
- **Redis** para caché y sesiones
- **Winston** para logging profesional
- **Jest** para testing automatizado
- **Helmet** + **CORS** para seguridad

### DevOps & Producción
- **Docker** containerización completa
- **GitHub Actions** CI/CD automatizado
- **Nginx** proxy reverso y load balancer
- **SSL/TLS** certificados automáticos
- **Monitoring** con logs estructurados

## 🚀 Instalación Rápida

### Prerrequisitos
- Node.js 18+ 
- npm/pnpm/yarn
- Cuenta en Supabase
- Redis (opcional, para caché)

### 1. Clonar el Repositorio
```bash
git clone https://github.com/tu-usuario/crm-petulap-empresarial.git
cd crm-petulap-empresarial
```

### 2. Configurar Backend
```bash
cd backend
npm install
cp .env.example .env
# Editar .env con tus configuraciones
npm run dev
```

### 3. Configurar Frontend
```bash
cd ../frontend
npm install
cp .env.example .env
# Editar .env con tus configuraciones
npm run dev
```

### 4. Configurar Base de Datos
```bash
# El backend incluye scripts de migración automática
cd backend
npm run migrate
```

## 🐳 Despliegue con Docker

### Desarrollo
```bash
docker-compose up -d
```

### Producción
```bash
docker-compose -f docker-compose.prod.yml up -d
```

## 📚 Configuración Detallada

### Variables de Entorno - Frontend
```env
VITE_API_URL=http://localhost:5000/api
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-clave-anonima
```

### Variables de Entorno - Backend
```env
PORT=5000
SUPABASE_URL=https://tu-proyecto.supabase.co
SUPABASE_SERVICE_KEY=tu-clave-de-servicio
FRONTEND_URL=http://localhost:3000
```

### Configuración de Supabase
1. Crea un nuevo proyecto en [Supabase](https://supabase.com)
2. Configura las tablas usando los scripts en `/backend/database/`
3. Habilita la autenticación por email
4. Configura las políticas de seguridad RLS

## 🔐 Seguridad

- **Autenticación JWT** con Supabase Auth
- **Autorización basada en roles** (Admin, Manager, Vendedor)
- **Rate Limiting** configurable por endpoint
- **Validación de entrada** con express-validator y Zod
- **Sanitización** de datos automática
- **Headers de seguridad** con Helmet.js
- **Logs de auditoría** para todas las acciones

## 🧪 Testing

```bash
# Backend
cd backend
npm test
npm run test:coverage

# Frontend
cd frontend
npm test
npm run test:e2e
```

## 📈 Performance

- **Lazy Loading** de componentes y rutas
- **Optimización de imágenes** automática
- **Caché inteligente** con Redis
- **CDN** para assets estáticos
- **Tree shaking** eliminación de código no usado
- **Compression** gzip/brotli automática

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📋 Roadmap

### v2.1 (Q2 2024)
- [ ] Integración con WhatsApp Business API
- [ ] Chatbot con IA para atención al cliente
- [ ] App móvil React Native
- [ ] Integración con Zapier

### v2.2 (Q3 2024)
- [ ] Machine Learning para predicción de ventas
- [ ] Integración con ERP externos
- [ ] API GraphQL
- [ ] Modo offline con sincronización

### v2.3 (Q4 2024)
- [ ] Multi-tenancy para múltiples empresas
- [ ] Marketplace de integraciones
- [ ] Advanced Analytics con BI
- [ ] Inteligencia Artificial para insights

## 🆘 Soporte

- **Documentación**: [docs.petulap.com](https://docs.petulap.com)
- **Issues**: [GitHub Issues](https://github.com/tu-usuario/crm-petulap-empresarial/issues)
- **Discusiones**: [GitHub Discussions](https://github.com/tu-usuario/crm-petulap-empresarial/discussions)
- **Email**: soporte@petulap.com

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

## 🙏 Agradecimientos

- [React](https://reactjs.org/) por el framework frontend
- [Supabase](https://supabase.com/) por la infraestructura backend
- [Tailwind CSS](https://tailwindcss.com/) por el sistema de diseño
- [shadcn/ui](https://ui.shadcn.com/) por los componentes UI
- [Lucide](https://lucide.dev/) por los iconos

---

<div align="center">
  <strong>¿Te gusta el proyecto? ⭐ Dale una estrella en GitHub!</strong>
  
  Hecho con ❤️ por [Julio Robles](https://github.com/tu-usuario)
</div>