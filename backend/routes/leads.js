const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const supabaseService = require('../services/supabaseService');
const { cacheMiddleware } = require('../middleware/cache');
const { logger } = require('../middleware/logger');

// Validaciones para leads
const validateLead = [
  body('nombre')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('El nombre debe tener entre 2 y 100 caracteres')
    .escape(),
  
  body('telefono')
    .trim()
    .matches(/^[\+]?[\d\s\-\(\)]{8,15}$/)
    .withMessage('El teléfono debe tener un formato válido'),
    
  body('email')
    .optional()
    .isEmail()
    .normalizeEmail()
    .withMessage('El email debe tener un formato válido'),
    
  body('estado')
    .optional()
    .isIn(['Activo', 'Perdido', 'Cerrado', 'Cliente'])
    .withMessage('Estado inválido'),
    
  body('pipeline')
    .optional()
    .isIn(['Prospección', 'Contacto', 'Negociación', 'Cierre', 'Cerrado Ganado', 'Cerrado Perdido'])
    .withMessage('Pipeline inválido'),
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

// ===== RUTAS PRINCIPALES =====

// GET /api/leads - Obtener leads con filtros y paginación
router.get('/', cacheMiddleware('leads', 300), async (req, res) => {
  try {
    const { 
      estado, 
      pipeline, 
      vendedor, 
      fuente, 
      fechaDesde, 
      fechaHasta, 
      busqueda, 
      page = 1, 
      limit = 50 
    } = req.query;
    
    const filters = { 
      estado, 
      pipeline, 
      vendedor, 
      fuente, 
      fechaDesde, 
      fechaHasta, 
      busqueda 
    };
    
    const result = await supabaseService.getLeads(filters, page, limit);
    
    res.json({
      success: true,
      data: result.data,
      pagination: result.pagination,
      filters,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    logger.error('Error al obtener leads:', error);
    res.status(500).json({
      success: false,
      error: 'Error al obtener los leads',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// GET /api/leads/:id - Obtener lead específico
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const lead = await supabaseService.getLeadById(id);
    
    if (!lead) {
      return res.status(404).json({
        success: false,
        error: 'Lead no encontrado',
        timestamp: new Date().toISOString()
      });
    }
    
    res.json({
      success: true,
      data: lead,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    logger.error('Error al obtener lead por ID:', error);
    res.status(500).json({
      success: false,
      error: 'Error al obtener el lead',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// POST /api/leads - Crear nuevo lead
router.post('/', validateLead, checkValidation, async (req, res) => {
  try {
    const leadData = {
      nombre: req.body.nombre,
      telefono: req.body.telefono,
      email: req.body.email || null,
      fuente: req.body.fuente || 'Manual',
      producto_interes: req.body.producto_interes || '',
      estado: req.body.estado || 'Activo',
      pipeline: req.body.pipeline || 'Prospección',
      vendedor: req.body.vendedor || '',
      comentarios: req.body.comentarios || '',
      conversacion: req.body.conversacion || '',
      tipo_pago: req.body.tipo_pago || '',
      monto_pendiente: parseFloat(req.body.monto_pendiente) || 0,
      comprobante: req.body.comprobante || ''
    };
    
    const result = await supabaseService.createLead(leadData);
    
    res.status(201).json({
      success: true,
      message: 'Lead creado exitosamente',
      data: result,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    logger.error('Error al crear lead:', error);
    res.status(500).json({
      success: false,
      error: 'Error al crear el lead',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// PUT /api/leads/:id - Actualizar lead
router.put('/:id', validateLead, checkValidation, async (req, res) => {
  try {
    const { id } = req.params;
    
    const leadData = {
      nombre: req.body.nombre,
      telefono: req.body.telefono,
      email: req.body.email || null,
      fuente: req.body.fuente,
      producto_interes: req.body.producto_interes,
      estado: req.body.estado,
      pipeline: req.body.pipeline,
      vendedor: req.body.vendedor,
      comentarios: req.body.comentarios,
      conversacion: req.body.conversacion,
      tipo_pago: req.body.tipo_pago,
      monto_pendiente: parseFloat(req.body.monto_pendiente) || 0,
      comprobante: req.body.comprobante
    };
    
    const result = await supabaseService.updateLead(id, leadData);
    
    res.json({
      success: true,
      message: 'Lead actualizado exitosamente',
      data: result,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    logger.error('Error al actualizar lead:', error);
    res.status(500).json({
      success: false,
      error: 'Error al actualizar el lead',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// DELETE /api/leads/:id - Eliminar lead
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await supabaseService.deleteLead(id);
    
    res.json({
      success: true,
      message: 'Lead eliminado exitosamente',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    logger.error('Error al eliminar lead:', error);
    res.status(500).json({
      success: false,
      error: 'Error al eliminar el lead',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// GET /api/leads/stats - Obtener estadísticas
router.get('/stats', cacheMiddleware('leads-stats', 600), async (req, res) => {
  try {
    const stats = await supabaseService.getStats();
    
    res.json({
      success: true,
      data: stats,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    logger.error('Error al obtener estadísticas:', error);
    res.status(500).json({
      success: false,
      error: 'Error al obtener estadísticas',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// POST /api/leads/bulk - Crear múltiples leads (para migración)
router.post('/bulk', async (req, res) => {
  try {
    const { leads } = req.body;
    
    if (!Array.isArray(leads) || leads.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Se requiere un array de leads',
        timestamp: new Date().toISOString()
      });
    }
    
    const result = await supabaseService.bulkCreateLeads(leads);
    
    res.status(201).json({
      success: true,
      message: `${result.length} leads creados exitosamente`,
      data: {
        created: result.length,
        leads: result
      },
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    logger.error('Error en creación masiva de leads:', error);
    res.status(500).json({
      success: false,
      error: 'Error en la creación masiva de leads',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// GET /api/leads/export/excel - Exportar leads a Excel
router.get('/export/excel', async (req, res) => {
  try {
    const { estado, pipeline, vendedor, fuente } = req.query;
    const filters = { estado, pipeline, vendedor, fuente };
    
    // Obtener todos los leads sin paginación para exportar
    const result = await supabaseService.getLeads(filters, 1, 10000);
    
    const XLSX = require('xlsx');
    const workbook = XLSX.utils.book_new();
    
    // Preparar datos para Excel
    const excelData = result.data.map(lead => ({
      'ID': lead.id,
      'Nombre': lead.nombre,
      'Teléfono': lead.telefono,
      'Email': lead.email || '',
      'Fuente': lead.fuente,
      'Producto Interés': lead.producto_interes || '',
      'Estado': lead.estado,
      'Pipeline': lead.pipeline,
      'Vendedor': lead.vendedor || '',
      'Comentarios': lead.comentarios || '',
      'Monto Pendiente': lead.monto_pendiente || 0,
      'Fecha Creación': lead.fecha_creacion ? new Date(lead.fecha_creacion).toLocaleDateString() : ''
    }));
    
    const worksheet = XLSX.utils.json_to_sheet(excelData);
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Leads');
    
    const buffer = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });
    
    res.setHeader('Content-Disposition', 'attachment; filename=leads_export.xlsx');
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.send(buffer);
    
    logger.info(`📊 Exportación Excel: ${result.data.length} leads`);
  } catch (error) {
    logger.error('Error en exportación Excel:', error);
    res.status(500).json({
      success: false,
      error: 'Error al exportar leads',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

module.exports = router;

