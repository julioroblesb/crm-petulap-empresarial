const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { logger } = require('../middleware/logger');

// Validaciones para productos
const validateProduct = [
  body('nombre')
    .trim()
    .isLength({ min: 2, max: 200 })
    .withMessage('El nombre debe tener entre 2 y 200 caracteres')
    .escape(),
  
  body('precio')
    .isFloat({ min: 0 })
    .withMessage('El precio debe ser un número positivo'),
    
  body('categoria')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('La categoría no puede exceder 100 caracteres'),
];

// GET /api/products - Obtener productos
router.get('/', async (req, res) => {
  try {
    const mockProducts = [
      {
        id: 1,
        nombre: 'CRM Básico',
        descripcion: 'Sistema CRM básico para pequeñas empresas',
        precio: 1200000,
        categoria: 'Software',
        stock: 50,
        estado: 'activo'
      },
      {
        id: 2,
        nombre: 'Consultoría Estratégica',
        descripcion: 'Consultoría completa para estrategia empresarial',
        precio: 2500000,
        categoria: 'Servicios',
        stock: null,
        estado: 'activo'
      }
    ];

    res.json({
      success: true,
      data: mockProducts,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    logger.error('Error al obtener productos:', error);
    res.status(500).json({
      success: false,
      error: 'Error al obtener productos',
      timestamp: new Date().toISOString()
    });
  }
});

// POST /api/products - Crear producto
router.post('/', validateProduct, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array()
    });
  }

  try {
    const newProduct = {
      id: Date.now(),
      ...req.body,
      fecha_creacion: new Date().toISOString()
    };

    res.status(201).json({
      success: true,
      message: 'Producto creado exitosamente',
      data: newProduct,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    logger.error('Error al crear producto:', error);
    res.status(500).json({
      success: false,
      error: 'Error al crear producto',
      timestamp: new Date().toISOString()
    });
  }
});

module.exports = router;