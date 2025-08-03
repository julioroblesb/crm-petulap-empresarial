#!/bin/bash

# Script de configuración inicial para CRM Petulap Empresarial
# Uso: ./scripts/setup.sh

set -e

echo "🚀 Configurando CRM Petulap Empresarial..."

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Función para imprimir mensajes con color
print_message() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

print_header() {
    echo -e "${BLUE}=== $1 ===${NC}"
}

# Verificar prerrequisitos
check_prerequisites() {
    print_header "Verificando prerrequisitos"
    
    # Verificar Node.js
    if ! command -v node &> /dev/null; then
        print_error "Node.js no está instalado. Instala Node.js 18+ desde https://nodejs.org/"
        exit 1
    fi
    
    NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$NODE_VERSION" -lt 18 ]; then
        print_error "Se requiere Node.js 18+. Versión actual: $(node -v)"
        exit 1
    fi
    
    print_message "Node.js $(node -v) ✓"
    
    # Verificar npm
    if ! command -v npm &> /dev/null; then
        print_error "npm no está instalado"
        exit 1
    fi
    
    print_message "npm $(npm -v) ✓"
    
    # Verificar Docker (opcional)
    if command -v docker &> /dev/null; then
        print_message "Docker $(docker -v | cut -d' ' -f3 | cut -d',' -f1) ✓"
    else
        print_warning "Docker no encontrado (opcional para desarrollo)"
    fi
    
    # Verificar Git
    if ! command -v git &> /dev/null; then
        print_error "Git no está instalado"
        exit 1
    fi
    
    print_message "Git $(git --version | cut -d' ' -f3) ✓"
}

# Instalar dependencias
install_dependencies() {
    print_header "Instalando dependencias"
    
    # Root package
    print_message "Instalando dependencias del proyecto raíz..."
    npm install
    
    # Backend
    print_message "Instalando dependencias del backend..."
    cd backend
    npm install
    cd ..
    
    # Frontend
    print_message "Instalando dependencias del frontend..."
    cd frontend
    npm install
    cd ..
    
    print_message "Todas las dependencias instaladas ✓"
}

# Configurar archivos de entorno
setup_environment() {
    print_header "Configurando archivos de entorno"
    
    # Backend .env
    if [ ! -f "backend/.env" ]; then
        print_message "Creando backend/.env desde ejemplo..."
        cp backend/.env.example backend/.env
        print_warning "Edita backend/.env con tus configuraciones reales"
    else
        print_message "backend/.env ya existe ✓"
    fi
    
    # Frontend .env
    if [ ! -f "frontend/.env" ]; then
        print_message "Creando frontend/.env desde ejemplo..."
        cp frontend/.env.example frontend/.env
        print_warning "Edita frontend/.env con tus configuraciones reales"
    else
        print_message "frontend/.env ya existe ✓"
    fi
}

# Configurar base de datos
setup_database() {
    print_header "Configuración de base de datos"
    
    echo "Para configurar la base de datos:"
    echo "1. Crea una cuenta en https://supabase.com"
    echo "2. Crea un nuevo proyecto"
    echo "3. Copia la URL y las claves API"
    echo "4. Actualiza las variables en backend/.env y frontend/.env"
    echo "5. Ejecuta las migraciones: cd backend && npm run migrate"
}

# Configurar Git hooks
setup_git_hooks() {
    print_header "Configurando Git hooks"
    
    # Pre-commit hook
    cat > .git/hooks/pre-commit << 'EOF'
#!/bin/bash
echo "Ejecutando linting antes del commit..."

# Backend linting
cd backend
npm run lint
BACKEND_LINT_EXIT_CODE=$?

# Frontend linting
cd ../frontend
npm run lint
FRONTEND_LINT_EXIT_CODE=$?

cd ..

if [ $BACKEND_LINT_EXIT_CODE -ne 0 ] || [ $FRONTEND_LINT_EXIT_CODE -ne 0 ]; then
    echo "Linting falló. Corrige los errores antes de hacer commit."
    exit 1
fi

echo "Linting exitoso ✓"
EOF
    
    chmod +x .git/hooks/pre-commit
    print_message "Pre-commit hook configurado ✓"
}

# Crear estructura de directorios adicional
create_directories() {
    print_header "Creando estructura de directorios"
    
    # Logs
    mkdir -p backend/logs
    mkdir -p logs/nginx
    
    # SSL (para producción)
    mkdir -p ssl
    
    # Uploads (si se necesita)
    mkdir -p backend/uploads
    
    print_message "Directorios creados ✓"
}

# Generar documentación básica
generate_docs() {
    print_header "Generando documentación"
    
    # Crear archivo de comandos útiles
    cat > COMANDOS.md << 'EOF'
# Comandos Útiles - CRM Petulap

## Desarrollo
```bash
# Instalar todas las dependencias
npm run install-all

# Ejecutar en modo desarrollo (frontend + backend)
npm run dev

# Solo backend
npm run dev-backend

# Solo frontend
npm run dev-frontend
```

## Testing
```bash
# Ejecutar todos los tests
npm test

# Solo backend tests
npm run test-backend

# Solo frontend tests
npm run test-frontend
```

## Linting
```bash
# Lint todo el proyecto
npm run lint

# Solo backend
npm run lint-backend

# Solo frontend
npm run lint-frontend
```

## Docker
```bash
# Desarrollo con Docker
npm run docker:dev

# Producción con Docker
npm run docker:prod

# Construir imágenes
npm run docker:build

# Detener contenedores
npm run docker:down
```

## Producción
```bash
# Build completo
npm run build

# Deploy completo
npm run deploy
```
EOF
    
    print_message "Documentación básica creada ✓"
}

# Función principal
main() {
    echo "🎯 CRM Petulap Empresarial - Setup Script"
    echo "Este script configurará tu entorno de desarrollo"
    echo ""
    
    check_prerequisites
    echo ""
    
    install_dependencies
    echo ""
    
    setup_environment
    echo ""
    
    create_directories
    echo ""
    
    if [ -d ".git" ]; then
        setup_git_hooks
        echo ""
    fi
    
    generate_docs
    echo ""
    
    setup_database
    echo ""
    
    print_header "¡Setup completado!"
    echo ""
    echo "📋 Próximos pasos:"
    echo "1. Configura tus variables de entorno en backend/.env y frontend/.env"
    echo "2. Configura tu proyecto de Supabase"
    echo "3. Ejecuta: npm run dev"
    echo ""
    echo "📚 Comandos útiles disponibles en COMANDOS.md"
    echo ""
    echo "🚀 ¡Listo para desarrollar!"
}

# Ejecutar función principal
main "$@"