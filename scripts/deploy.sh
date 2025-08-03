#!/bin/bash

# Script de despliegue para CRM Petulap Empresarial
# Uso: ./scripts/deploy.sh [environment]

set -e

ENVIRONMENT=${1:-production}

# Colores
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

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

# Verificar ambiente
check_environment() {
    print_header "Verificando ambiente: $ENVIRONMENT"
    
    if [ "$ENVIRONMENT" != "production" ] && [ "$ENVIRONMENT" != "staging" ]; then
        print_error "Ambiente inválido. Usa 'production' o 'staging'"
        exit 1
    fi
    
    # Verificar archivos de configuración
    if [ ! -f "docker-compose.prod.yml" ]; then
        print_error "docker-compose.prod.yml no encontrado"
        exit 1
    fi
    
    # Verificar variables de entorno
    if [ ! -f "backend/.env" ]; then
        print_error "backend/.env no encontrado"
        exit 1
    fi
    
    if [ ! -f "frontend/.env" ]; then
        print_error "frontend/.env no encontrado"
        exit 1
    fi
    
    print_message "Ambiente verificado ✓"
}

# Pre-deployment checks
pre_deployment_checks() {
    print_header "Verificaciones pre-despliegue"
    
    # Verificar que estamos en la rama correcta
    CURRENT_BRANCH=$(git rev-parse --abbrev-ref HEAD)
    if [ "$ENVIRONMENT" = "production" ] && [ "$CURRENT_BRANCH" != "main" ]; then
        print_warning "No estás en la rama 'main' para producción"
        read -p "¿Continuar? (y/N): " -n 1 -r
        echo
        if [[ ! $REPLY =~ ^[Yy]$ ]]; then
            exit 1
        fi
    fi
    
    # Verificar que no hay cambios sin commitir
    if [ -n "$(git status --porcelain)" ]; then
        print_warning "Hay cambios sin commitir"
        git status --short
        read -p "¿Continuar? (y/N): " -n 1 -r
        echo
        if [[ ! $REPLY =~ ^[Yy]$ ]]; then
            exit 1
        fi
    fi
    
    # Ejecutar tests
    print_message "Ejecutando tests..."
    npm test
    
    print_message "Verificaciones completadas ✓"
}

# Build del proyecto
build_project() {
    print_header "Construyendo proyecto"
    
    # Limpiar builds anteriores
    print_message "Limpiando builds antiguos..."
    rm -rf frontend/dist
    rm -rf backend/dist
    
    # Build frontend
    print_message "Construyendo frontend..."
    cd frontend
    npm run build
    cd ..
    
    # Build backend (si es necesario)
    print_message "Preparando backend..."
    # cd backend
    # npm run build (si tienes un build step)
    # cd ..
    
    print_message "Build completado ✓"
}

# Docker deployment
docker_deployment() {
    print_header "Desplegando con Docker"
    
    # Detener contenedores actuales
    print_message "Deteniendo contenedores actuales..."
    docker-compose -f docker-compose.prod.yml down || true
    
    # Construir nuevas imágenes
    print_message "Construyendo imágenes Docker..."
    docker-compose -f docker-compose.prod.yml build --no-cache
    
    # Iniciar servicios
    print_message "Iniciando servicios..."
    docker-compose -f docker-compose.prod.yml up -d
    
    # Esperar a que los servicios estén listos
    print_message "Esperando a que los servicios estén listos..."
    sleep 30
    
    # Verificar salud de los servicios
    print_message "Verificando servicios..."
    if docker-compose -f docker-compose.prod.yml ps | grep -q "Up"; then
        print_message "Servicios iniciados correctamente ✓"
    else
        print_error "Error al iniciar servicios"
        docker-compose -f docker-compose.prod.yml logs
        exit 1
    fi
    
    print_message "Deployment completado ✓"
}

# Post-deployment tasks
post_deployment() {
    print_header "Tareas post-despliegue"
    
    # Limpiar imágenes Docker antiguas
    print_message "Limpiando imágenes Docker antigas..."
    docker system prune -f
    
    # Verificar endpoints
    print_message "Verificando endpoints..."
    
    # Health check del backend
    if curl -f http://localhost/api/health > /dev/null 2>&1; then
        print_message "Backend health check ✓"
    else
        print_warning "Backend health check falló"
    fi
    
    # Health check del frontend
    if curl -f http://localhost > /dev/null 2>&1; then
        print_message "Frontend health check ✓"
    else
        print_warning "Frontend health check falló"
    fi
    
    # Crear tag de release
    if [ "$ENVIRONMENT" = "production" ]; then
        TIMESTAMP=$(date +%Y%m%d-%H%M%S)
        TAG="release-$TIMESTAMP"
        git tag "$TAG"
        print_message "Tag creado: $TAG"
    fi
    
    print_message "Post-deployment completado ✓"
}

# Rollback function
rollback() {
    print_header "Realizando rollback"
    
    print_warning "Implementar lógica de rollback según tus necesidades"
    # Ejemplo:
    # docker-compose -f docker-compose.prod.yml down
    # docker-compose -f docker-compose.prod.yml up -d previous-tag
}

# Función principal
main() {
    echo "🚀 CRM Petulap Empresarial - Deployment Script"
    echo "Ambiente: $ENVIRONMENT"
    echo ""
    
    # Confirmar deployment
    if [ "$ENVIRONMENT" = "production" ]; then
        print_warning "¡DEPLOYMENT A PRODUCCIÓN!"
        read -p "¿Estás seguro? (y/N): " -n 1 -r
        echo
        if [[ ! $REPLY =~ ^[Yy]$ ]]; then
            print_message "Deployment cancelado"
            exit 0
        fi
    fi
    
    check_environment
    echo ""
    
    pre_deployment_checks
    echo ""
    
    build_project
    echo ""
    
    docker_deployment
    echo ""
    
    post_deployment
    echo ""
    
    print_header "🎉 ¡Deployment exitoso!"
    echo ""
    echo "📊 URLs del sistema:"
    echo "   Frontend: http://localhost (o tu dominio)"
    echo "   Backend API: http://localhost/api"
    echo "   Health Check: http://localhost/api/health"
    echo ""
    echo "📋 Próximos pasos:"
    echo "1. Verificar que todo funcione correctamente"
    echo "2. Monitorear logs: docker-compose -f docker-compose.prod.yml logs -f"
    echo "3. Actualizar documentación si es necesario"
    echo ""
    echo "🔄 Para rollback: ./scripts/deploy.sh rollback"
}

# Manejo de rollback
if [ "$1" = "rollback" ]; then
    rollback
    exit 0
fi

# Ejecutar función principal
main "$@"