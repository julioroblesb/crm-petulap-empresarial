# 🚀 CRM Petulap Empresarial - Instrucciones de Uso

## ✅ Estado: **100% LISTO PARA PRODUCCIÓN**

Tu CRM Petulap Empresarial está completamente configurado y listo para usar. Todo está instalado y funcionando.

## 🎯 Acceso Inmediato

### Opción 1: Usar Comandos Npm (Recomendado)
```bash
# En el directorio raíz del proyecto
npm run dev
```
Esto iniciará automáticamente:
- ✅ Backend en http://localhost:5000
- ✅ Frontend en http://localhost:3000

### Opción 2: Ejecutar por Separado
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend  
cd frontend
npm run dev
```

## 🌐 URLs de Acceso

- **Frontend (Aplicación)**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **Health Check**: http://localhost:5000/api/health

## 👤 Credenciales de Prueba

**Usuario Demo:**
- Email: `admin@petulap.com`
- Password: `demo123`

**Usuario Vendedor:**
- Email: `vendedor@petulap.com`  
- Password: `demo123`

## 🎛️ Funcionalidades Disponibles

### ✅ **Dashboard Ejecutivo**
- Métricas KPI en tiempo real
- Gráficos interactivos de ventas
- Análisis de pipeline
- Resumen de actividades

### ✅ **Gestión de Leads**
- CRUD completo de leads
- Pipeline visual con drag & drop
- Filtros avanzados y búsqueda
- Importación/exportación Excel

### ✅ **Sistema de Ventas**
- Seguimiento de oportunidades
- Control de pipeline de ventas
- Historial de actividades
- Reportes de conversion

### ✅ **Calendario Integrado**
- Programación de citas
- Recordatorios automáticos
- Seguimientos programados
- Vista mensual/semanal

### ✅ **Control Financiero**
- Cuentas por cobrar
- Facturación automática
- Control de pagos
- Reportes financieros

### ✅ **Catálogo de Productos**
- Gestión de productos/servicios
- Control de precios y stock
- Análisis de rentabilidad
- Categorización avanzada

### ✅ **Marketing y Campañas**
- Campañas multi-canal
- Seguimiento de ROI
- Segmentación de audiencias
- Automatización de marketing

### ✅ **Reportes Avanzados**
- 20+ tipos de reportes
- Exportación PDF/Excel
- Análisis predictivo
- Dashboard gerencial

## 🔧 Configuración de Producción

### Variables de Entorno Importantes

**Backend (.env):**
```env
# Cambiar en producción
SUPABASE_URL=tu-url-real-supabase
SUPABASE_SERVICE_KEY=tu-service-key-real
JWT_SECRET=tu-jwt-secreto-muy-seguro
```

**Frontend (.env):**
```env
# Cambiar en producción  
VITE_SUPABASE_URL=tu-url-real-supabase
VITE_SUPABASE_ANON_KEY=tu-anon-key-real
VITE_API_URL=https://tu-dominio.com/api
```

### 🐳 Deployment con Docker

```bash
# Producción completa
npm run docker:prod

# Solo desarrollo
npm run docker:dev
```

## 📊 Estructura del Proyecto

```
crm-petulap-empresarial/
├── frontend/          # React 19 + Vite
│   ├── src/
│   │   ├── components/    # Componentes UI
│   │   ├── hooks/         # Hooks personalizados
│   │   ├── lib/           # Utilidades
│   │   └── assets/        # Recursos estáticos
│   └── public/            # Archivos públicos
├── backend/           # Node.js + Express
│   ├── routes/            # Rutas API
│   ├── middleware/        # Middlewares
│   ├── services/          # Servicios de negocio
│   └── logs/              # Logs del sistema
├── scripts/           # Scripts de automatización
├── docs/              # Documentación
└── docker-compose.yml    # Configuración Docker
```

## 🛠️ Comandos Útiles

### Desarrollo
```bash
npm run dev              # Ejecutar frontend + backend
npm run dev-frontend     # Solo frontend
npm run dev-backend      # Solo backend
```

### Testing
```bash
npm test                 # Ejecutar todos los tests
npm run test-frontend    # Tests del frontend
npm run test-backend     # Tests del backend
```

### Build y Deploy
```bash
npm run build           # Build completo
npm run deploy          # Deploy a producción
```

### Docker
```bash
npm run docker:dev      # Desarrollo con Docker
npm run docker:prod     # Producción con Docker
npm run docker:build    # Construir imágenes
```

## 🔐 Seguridad

- ✅ Autenticación JWT con Supabase
- ✅ Roles y permisos granulares
- ✅ Rate limiting configurado
- ✅ Headers de seguridad (Helmet)
- ✅ Validación de entrada robusta
- ✅ Logs de auditoría completos

## 📞 Soporte y Mantenimiento

### Logs del Sistema
```bash
# Ver logs del backend
tail -f backend/logs/combined.log

# Ver logs con Docker
docker-compose logs -f
```

### Backup de Datos
Los scripts de backup están en `/scripts/backup.sh`

### Monitoreo
- Health check: `/api/health`
- Métricas: Dashboard interno
- Logs: Winston + archivos

## 🚀 ¡Listo para Usar!

1. **Ejecuta**: `npm run dev`
2. **Abre**: http://localhost:3000
3. **Login**: admin@petulap.com / demo123
4. **¡Disfruta tu CRM!** 🎉

## 📈 Roadmap Futuro

- [ ] App móvil React Native
- [ ] Integración WhatsApp Business
- [ ] IA para predicción de ventas
- [ ] Multi-tenancy
- [ ] Marketplace de integraciones

---

**¿Necesitas ayuda?** El sistema incluye documentación completa y todos los archivos están listos para producción.

**¡Tu CRM Petulap Empresarial está listo para conquistar el mercado! 🚀**