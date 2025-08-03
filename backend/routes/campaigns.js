const express = require('express');
const router = express.Router();
const { logger } = require('../middleware/logger');

// GET /api/campaigns - Obtener campañas
router.get('/', async (req, res) => {
  try {
    const mockCampaigns = [
      {
        id: 1,
        nombre: 'Lanzamiento CRM Básico',
        tipo: 'email',
        estado: 'activa',
        fecha_inicio: '2024-01-15',
        fecha_fin: '2024-02-15',
        presupuesto: 2000000,
        leads_generados: 18
      },
      {
        id: 2,
        nombre: 'Promoción Consultoría',
        tipo: 'whatsapp',
        estado: 'programada',
        fecha_inicio: '2024-02-01',
        fecha_fin: '2024-02-28',
        presupuesto: 1500000,
        leads_generados: 0
      }
    ];

    res.json({
      success: true,
      data: mockCampaigns,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    logger.error('Error al obtener campañas:', error);
    res.status(500).json({
      success: false,
      error: 'Error al obtener campañas',
      timestamp: new Date().toISOString()
    });
  }
});

// POST /api/campaigns - Crear campaña
router.post('/', async (req, res) => {
  try {
    const newCampaign = {
      id: Date.now(),
      ...req.body,
      fecha_creacion: new Date().toISOString()
    };

    res.status(201).json({
      success: true,
      message: 'Campaña creada exitosamente',
      data: newCampaign,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    logger.error('Error al crear campaña:', error);
    res.status(500).json({
      success: false,
      error: 'Error al crear campaña',
      timestamp: new Date().toISOString()
    });
  }
});

module.exports = router;