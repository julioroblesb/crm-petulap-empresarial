# ⚡ Comandos Rápidos - CRM Petulap

## 🚀 **INICIO RÁPIDO** (Todo en uno)

```bash
# ¡Un solo comando para ejecutar todo!
npm run dev
```

## 🎯 **Comandos Esenciales**

### Desarrollo
```bash
npm run dev                    # 🚀 Ejecutar todo (Frontend + Backend)
npm run dev-frontend          # 🎨 Solo Frontend (React)
npm run dev-backend           # ⚙️ Solo Backend (Node.js)
```

### Testing y Calidad
```bash
npm test                      # 🧪 Ejecutar todos los tests
npm run lint                  # 🔍 Verificar código
npm run build                 # 📦 Build de producción
```

### Docker (Recomendado para Producción)
```bash
npm run docker:dev           # 🐳 Desarrollo con Docker
npm run docker:prod          # 🚀 Producción con Docker
npm run docker:build         # 🔨 Construir imágenes
npm run docker:down          # ⏹️ Detener contenedores
```

### Deployment
```bash
npm run deploy               # 🚀 Deploy completo
./scripts/setup.sh           # 🛠️ Setup inicial
./scripts/deploy.sh          # 📡 Deploy manual
```

## 🌐 **URLs de Acceso**

| Servicio | URL | Descripción |
|----------|-----|-------------|
| **Frontend** | http://localhost:3000 | 🎨 Aplicación principal |
| **Backend API** | http://localhost:5000/api | ⚙️ API REST |
| **Health Check** | http://localhost:5000/api/health | ❤️ Estado del sistema |

## 👤 **Credenciales Demo**

```
Email: admin@petulap.com
Password: demo123
```

## 🔧 **Solución de Problemas**

### Si el frontend no inicia:
```bash
cd frontend
npm install
npm run dev
```

### Si el backend falla:
```bash
cd backend  
npm install
npm run dev
```

### Si hay problemas con dependencias:
```bash
npm run install-all
```

### Resetear todo:
```bash
npm run docker:down
npm run docker:build
npm run docker:dev
```

## 📊 **Verificar Estado**

```bash
# Ver procesos activos
npm run status

# Ver logs en tiempo real
docker-compose logs -f

# Health check
curl http://localhost:5000/api/health
```

## 🚀 **¡Empezar Ahora!**

1. **Abrir terminal** en el directorio del proyecto
2. **Ejecutar**: `npm run dev`
3. **Abrir browser**: http://localhost:3000
4. **¡Disfrutar el CRM!** 🎉

---

**💡 Tip**: Deja corriendo `npm run dev` y trabaja normalmente. Los cambios se actualizan automáticamente.