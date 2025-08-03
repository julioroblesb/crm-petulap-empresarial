const express = require('express');
const router = express.Router();
const { logger } = require('../middleware/logger');

// GET /api/sales - Obtener ventas
router.get('/', async (req, res) => {
  try {
    const mockSales = [
      {
        id: 1,
        lead_id: 123,
        producto: 'CRM Básico',
        monto: 1200000,
        estado: 'cerrada',
        fecha_venta: '2024-01-15T10:00:00Z',
        vendedor: 'María García'
      },
      {
        id: 2,
        lead_id: 124,
        producto: 'Consultoría',
        monto: 2500000,
        estado: 'en_progreso',
        fecha_venta: '2024-01-16T14:30:00Z',
        vendedor: 'Carlos López'
      }
    ];

    res.json({
      success: true,
      data: mockSales,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    logger.error('Error al obtener ventas:', error);
    res.status(500).json({
      success: false,
      error: 'Error al obtener ventas',
      timestamp: new Date().toISOString()
    });
  }
});

// POST /api/sales - Crear venta
router.post('/', async (req, res) => {
  try {
    const newSale = {
      id: Date.now(),
      ...req.body,
      fecha_creacion: new Date().toISOString()
    };

    res.status(201).json({
      success: true,
      message: 'Venta creada exitosamente',
      data: newSale,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    logger.error('Error al crear venta:', error);
    res.status(500).json({
      success: false,
      error: 'Error al crear venta',
      timestamp: new Date().toISOString()
    });
  }
});

module.exports = router;