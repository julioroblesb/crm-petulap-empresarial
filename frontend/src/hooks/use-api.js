import { useState, useEffect, useCallback } from 'react'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

// Hook para realizar llamadas a la API
export function useApi(endpoint, options = {}) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const { autoFetch = true, ...fetchOptions } = options

  const fetchData = useCallback(async (customEndpoint, customOptions = {}) => {
    try {
      setLoading(true)
      setError(null)
      
      const url = customEndpoint || endpoint
      const config = {
        headers: {
          'Content-Type': 'application/json',
          ...customOptions.headers,
          ...fetchOptions.headers,
        },
        ...fetchOptions,
        ...customOptions,
      }

      const response = await fetch(`${API_BASE_URL}${url}`, config)
      
      if (!response.ok) {
        throw new Error(`Error: ${response.status} ${response.statusText}`)
      }

      const result = await response.json()
      setData(result)
      return result
    } catch (err) {
      setError(err.message)
      console.error('API Error:', err)
      throw err
    } finally {
      setLoading(false)
    }
  }, [endpoint, fetchOptions])

  useEffect(() => {
    if (autoFetch && endpoint) {
      fetchData()
    }
  }, [autoFetch, endpoint, fetchData])

  const refetch = useCallback(() => fetchData(), [fetchData])

  return {
    data,
    loading,
    error,
    refetch,
    fetchData,
  }
}

// Hook específico para gestión de leads
export function useLeads() {
  const [leads, setLeads] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [stats, setStats] = useState({})

  const fetchLeads = useCallback(async (filters = {}) => {
    try {
      setLoading(true)
      setError(null)

      const params = new URLSearchParams()
      Object.entries(filters).forEach(([key, value]) => {
        if (value && value !== 'all') {
          params.append(key, value)
        }
      })

      const response = await fetch(`${API_BASE_URL}/leads?${params}`)
      if (!response.ok) throw new Error('Error al cargar leads')

      const result = await response.json()
      setLeads(result.data?.leads || [])
      setStats(result.data?.stats || {})
      return result
    } catch (err) {
      setError(err.message)
      console.error('Error fetching leads:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  const createLead = useCallback(async (leadData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadData),
      })

      if (!response.ok) throw new Error('Error al crear lead')
      
      const result = await response.json()
      await fetchLeads() // Refresh lista
      return result
    } catch (err) {
      setError(err.message)
      throw err
    }
  }, [fetchLeads])

  const updateLead = useCallback(async (id, leadData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/leads/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadData),
      })

      if (!response.ok) throw new Error('Error al actualizar lead')
      
      const result = await response.json()
      await fetchLeads() // Refresh lista
      return result
    } catch (err) {
      setError(err.message)
      throw err
    }
  }, [fetchLeads])

  const deleteLead = useCallback(async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/leads/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) throw new Error('Error al eliminar lead')
      
      await fetchLeads() // Refresh lista
      return true
    } catch (err) {
      setError(err.message)
      throw err
    }
  }, [fetchLeads])

  return {
    leads,
    loading,
    error,
    stats,
    fetchLeads,
    createLead,
    updateLead,
    deleteLead,
  }
}

// API calls generales
export const api = {
  get: (endpoint) => fetch(`${API_BASE_URL}${endpoint}`).then(res => res.json()),
  post: (endpoint, data) => fetch(`${API_BASE_URL}${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }).then(res => res.json()),
  put: (endpoint, data) => fetch(`${API_BASE_URL}${endpoint}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }).then(res => res.json()),
  delete: (endpoint) => fetch(`${API_BASE_URL}${endpoint}`, {
    method: 'DELETE',
  }).then(res => res.json()),
}