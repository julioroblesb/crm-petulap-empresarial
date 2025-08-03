const express = require('express');
const router = express.Router();
const { logger } = require('../middleware/logger');

// GET /api/reports/dashboard - Datos para dashboard
router.get('/dashboard', async (req, res) => {
  try {
    const mockDashboardData = {
      stats: {
        totalLeads: 234,
        activeLeads: 89,
        convertedLeads: 45,
        monthlyRevenue: 15650000,
        conversionRate: 19.2,
        avgDealSize: 347777
      },
      salesTrend: [
        { mes: 'Ene', ventas: 4200000, leads: 65 },
        { mes: 'Feb', ventas: 6100000, leads: 78 },
        { mes: 'Mar', ventas: 7800000, leads: 89 },
        { mes: 'Abr', ventas: 9200000, leads: 95 },
        { mes: 'May', ventas: 12100000, leads: 102 },
        { mes: 'Jun', ventas: 15650000, leads: 118 }
      ],
      leadSources: [
        { fuente: 'WhatsApp', cantidad: 45, conversion: 0.18 },
        { fuente: 'Facebook', cantidad: 30, conversion: 0.15 },
        { fuente: 'Instagram', cantidad: 20, conversion: 0.25 },
        { fuente: 'Referidos', cantidad: 25, conversion: 0.32 }
      ]
    };

    res.json({
      success: true,
      data: mockDashboardData,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    logger.error('Error al obtener datos del dashboard:', error);
    res.status(500).json({
      success: false,
      error: 'Error al obtener datos del dashboard',
      timestamp: new Date().toISOString()
    });
  }
});

// GET /api/reports/sales - Reporte de ventas
router.get('/sales', async (req, res) => {
  try {
    const { periodo = 'month', vendedor } = req.query;
    
    const mockSalesReport = {
      periodo,
      total_ventas: 15650000,
      num_ventas: 42,
      ticket_promedio: 372619,
      crecimiento: 29.4,
      ventas_por_vendedor: [
        { vendedor: 'María García', ventas: 6200000, num_ventas: 18 },
        { vendedor: 'Carlos López', ventas: 4800000, num_ventas: 15 },
        { vendedor: 'Ana Martín', ventas: 2950000, num_ventas: 9 }
      ]
    };

    res.json({
      success: true,
      data: mockSalesReport,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    logger.error('Error al generar reporte de ventas:', error);
    res.status(500).json({
      success: false,
      error: 'Error al generar reporte de ventas',
      timestamp: new Date().toISOString()
    });
  }
});

module.exports = router;