import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

// Formatear moneda en pesos colombianos
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount || 0)
}

// Formatear fecha
export const formatDate = (date) => {
  if (!date) return '-'
  return new Intl.DateTimeFormat('es-CO', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(date))
}

// Formatear fecha y hora
export const formatDateTime = (date) => {
  if (!date) return '-'
  return new Intl.DateTimeFormat('es-CO', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date))
}

// Truncar texto
export const truncateText = (text, maxLength = 50) => {
  if (!text) return ''
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength) + '...'
}

// Obtener iniciales de un nombre
export const getInitials = (name) => {
  if (!name) return ''
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .substring(0, 2)
}

// Estados y colores para leads
export const LEAD_STATES = {
  'Activo': { color: 'bg-green-100 text-green-800', label: 'Activo' },
  'Perdido': { color: 'bg-red-100 text-red-800', label: 'Perdido' },
  'Cerrado': { color: 'bg-blue-100 text-blue-800', label: 'Cerrado' },
  'Cliente': { color: 'bg-purple-100 text-purple-800', label: 'Cliente' },
}

// Pipeline stages
export const PIPELINE_STAGES = {
  'Prospección': { color: 'bg-gray-100 text-gray-800', order: 1 },
  'Contacto': { color: 'bg-yellow-100 text-yellow-800', order: 2 },
  'Negociación': { color: 'bg-orange-100 text-orange-800', order: 3 },
  'Cierre': { color: 'bg-blue-100 text-blue-800', order: 4 },
  'Cerrado Ganado': { color: 'bg-green-100 text-green-800', order: 5 },
  'Cerrado Perdido': { color: 'bg-red-100 text-red-800', order: 6 },
}

// Validar email
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Validar teléfono colombiano
export const isValidPhone = (phone) => {
  const phoneRegex = /^[\+]?[\d\s\-\(\)]{8,15}$/
  return phoneRegex.test(phone)
}

// Debounce function
export const debounce = (func, wait) => {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Generar colores aleatorios para gráficos
export const generateColors = (count) => {
  const colors = [
    '#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6',
    '#EC4899', '#06B6D4', '#84CC16', '#F97316', '#6366F1'
  ]
  
  const result = []
  for (let i = 0; i < count; i++) {
    result.push(colors[i % colors.length])
  }
  return result
}