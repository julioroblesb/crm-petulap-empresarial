const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const supabaseService = require('../services/supabaseService');
const { logger } = require('../middleware/logger');

// Validaciones para tareas
const validateTask = [
  body('titulo')
    .trim()
    .isLength({ min: 2, max: 200 })
    .withMessage('El título debe tener entre 2 y 200 caracteres')
    .escape(),
  
  body('descripcion')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('La descripción no puede exceder 1000 caracteres'),
    
  body('fecha_vencimiento')
    .optional()
    .isISO8601()
    .withMessage('Fecha de vencimiento inválida'),
    
  body('prioridad')
    .optional()
    .isIn(['baja', 'media', 'alta', 'urgente'])
    .withMessage('Prioridad inválida'),
    
  body('estado')
    .optional()
    .isIn(['pendiente', 'en_progreso', 'completada', 'cancelada'])
    .withMessage('Estado inválido'),
];

// Middleware para verificar errores de validación
const checkValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      error: 'Datos inválidos',
      errors: errors.array()
    });
  }
  next();
};

// GET /api/tasks - Obtener todas las tareas
router.get('/', async (req, res) => {
  try {
    const {
      page = 1,
      limit = 50,
      estado,
      prioridad,
      asignado_a,
      fecha_desde,
      fecha_hasta,
      busqueda
    } = req.query;

    // Construir filtros
    const filters = {};
    if (estado && estado !== 'all') filters.estado = estado;
    if (prioridad && prioridad !== 'all') filters.prioridad = prioridad;
    if (asignado_a && asignado_a !== 'all') filters.asignado_a = asignado_a;
    if (fecha_desde) filters.fecha_desde = fecha_desde;
    if (fecha_hasta) filters.fecha_hasta = fecha_hasta;
    if (busqueda) filters.busqueda = busqueda;

    // Simular datos de tareas (en producción vendría de Supabase)
    const mockTasks = [
      {
        id: 1,
        titulo: 'Llamar a cliente ABC',
        descripcion: 'Seguimiento de propuesta comercial',
        estado: 'pendiente',
        prioridad: 'alta',
        fecha_vencimiento: '2024-01-20',
        asignado_a: 'María García',
        lead_id: 123,
        fecha_creacion: '2024-01-15T10:00:00Z'
      },
      {
        id: 2,
        titulo: 'Enviar cotización XYZ',
        descripcion: 'Preparar cotización detallada para cliente XYZ',
        estado: 'en_progreso',
        prioridad: 'media',
        fecha_vencimiento: '2024-01-22',
        asignado_a: 'Carlos López',
        lead_id: 124,
        fecha_creacion: '2024-01-16T14:30:00Z'
      }
    ];

    res.json({
      success: true,
      data: {
        tasks: mockTasks,
        pagination: {
          current_page: parseInt(page),
          per_page: parseInt(limit),
          total: mockTasks.length,
          total_pages: Math.ceil(mockTasks.length / limit)
        }
      },
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    logger.error('Error al obtener tareas:', error);
    res.status(500).json({
      success: false,
      error: 'Error al obtener las tareas',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// POST /api/tasks - Crear nueva tarea
router.post('/', validateTask, checkValidation, async (req, res) => {
  try {
    const taskData = {
      titulo: req.body.titulo,
      descripcion: req.body.descripcion || '',
      estado: req.body.estado || 'pendiente',
      prioridad: req.body.prioridad || 'media',
      fecha_vencimiento: req.body.fecha_vencimiento || null,
      asignado_a: req.body.asignado_a || '',
      lead_id: req.body.lead_id || null,
      notas: req.body.notas || ''
    };
    
    // Simular creación (en producción usar supabaseService)
    const newTask = {
      id: Date.now(),
      ...taskData,
      fecha_creacion: new Date().toISOString(),
      fecha_actualizacion: new Date().toISOString()
    };
    
    res.status(201).json({
      success: true,
      message: 'Tarea creada exitosamente',
      data: newTask,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    logger.error('Error al crear tarea:', error);
    res.status(500).json({
      success: false,
      error: 'Error al crear la tarea',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// PUT /api/tasks/:id - Actualizar tarea
router.put('/:id', validateTask, checkValidation, async (req, res) => {
  try {
    const { id } = req.params;
    
    const updatedTask = {
      id: parseInt(id),
      ...req.body,
      fecha_actualizacion: new Date().toISOString()
    };
    
    res.json({
      success: true,
      message: 'Tarea actualizada exitosamente',
      data: updatedTask,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    logger.error('Error al actualizar tarea:', error);
    res.status(500).json({
      success: false,
      error: 'Error al actualizar la tarea',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// DELETE /api/tasks/:id - Eliminar tarea
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    res.json({
      success: true,
      message: 'Tarea eliminada exitosamente',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    logger.error('Error al eliminar tarea:', error);
    res.status(500).json({
      success: false,
      error: 'Error al eliminar la tarea',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

module.exports = router;