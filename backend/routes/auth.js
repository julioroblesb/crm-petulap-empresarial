const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const supabaseService = require('../services/supabaseService');
const { logger } = require('../middleware/logger');

// Validaciones para autenticación
const validateRegister = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Email debe tener un formato válido'),
  
  body('password')
    .isLength({ min: 6 })
    .withMessage('La contraseña debe tener al menos 6 caracteres'),
    
  body('nombre_completo')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('El nombre debe tener entre 2 y 100 caracteres')
    .escape(),
    
  body('rol')
    .optional()
    .isIn(['admin', 'manager', 'vendedor'])
    .withMessage('Rol inválido')
];

const validateLogin = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Email debe tener un formato válido'),
  
  body('password')
    .notEmpty()
    .withMessage('La contraseña es requerida')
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

// ===== RUTAS DE AUTENTICACIÓN =====

// POST /api/auth/register - Registrar nuevo usuario
router.post('/register', validateRegister, checkValidation, async (req, res) => {
  try {
    const { email, password, nombre_completo, rol = 'vendedor' } = req.body;
    
    const { data, error } = await supabaseService.supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          nombre_completo,
          rol
        }
      }
    });
    
    if (error) {
      logger.error('Error en registro:', error);
      return res.status(400).json({
        success: false,
        error: 'Error en el registro',
        message: error.message,
        timestamp: new Date().toISOString()
      });
    }
    
    logger.info(`👤 Usuario registrado: ${email} (${rol})`);
    
    res.status(201).json({
      success: true,
      message: 'Usuario registrado exitosamente',
      data: {
        user: data.user,
        session: data.session
      },
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    logger.error('Error en registro:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno en el registro',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// POST /api/auth/login - Iniciar sesión
router.post('/login', validateLogin, checkValidation, async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const { data, error } = await supabaseService.supabase.auth.signInWithPassword({
      email,
      password
    });
    
    if (error) {
      logger.error('Error en login:', error);
      return res.status(401).json({
        success: false,
        error: 'Credenciales inválidas',
        message: error.message,
        timestamp: new Date().toISOString()
      });
    }
    
    // Obtener perfil del usuario
    const { data: profile } = await supabaseService.supabase
      .from('user_profiles')
      .select('*')
      .eq('id', data.user.id)
      .single();
    
    logger.info(`🔐 Usuario logueado: ${email} (${profile?.rol || 'sin rol'})`);
    
    res.json({
      success: true,
      message: 'Inicio de sesión exitoso',
      data: {
        user: data.user,
        session: data.session,
        profile
      },
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    logger.error('Error en login:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno en el login',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// POST /api/auth/logout - Cerrar sesión
router.post('/logout', async (req, res) => {
  try {
    const { error } = await supabaseService.supabase.auth.signOut();
    
    if (error) {
      logger.error('Error en logout:', error);
      return res.status(400).json({
        success: false,
        error: 'Error al cerrar sesión',
        message: error.message,
        timestamp: new Date().toISOString()
      });
    }
    
    logger.info('🚪 Usuario cerró sesión');
    
    res.json({
      success: true,
      message: 'Sesión cerrada exitosamente',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    logger.error('Error en logout:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno al cerrar sesión',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// GET /api/auth/profile - Obtener perfil del usuario
router.get('/profile', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({
        success: false,
        error: 'Token de autorización requerido',
        timestamp: new Date().toISOString()
      });
    }
    
    const token = authHeader.replace('Bearer ', '');
    
    const { data: { user }, error } = await supabaseService.supabase.auth.getUser(token);
    
    if (error || !user) {
      return res.status(401).json({
        success: false,
        error: 'Token inválido',
        timestamp: new Date().toISOString()
      });
    }
    
    // Obtener perfil completo
    const { data: profile } = await supabaseService.supabase
      .from('user_profiles')
      .select('*')
      .eq('id', user.id)
      .single();
    
    res.json({
      success: true,
      data: {
        user,
        profile
      },
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    logger.error('Error obteniendo perfil:', error);
    res.status(500).json({
      success: false,
      error: 'Error al obtener perfil',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// PUT /api/auth/profile - Actualizar perfil del usuario
router.put('/profile', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({
        success: false,
        error: 'Token de autorización requerido',
        timestamp: new Date().toISOString()
      });
    }
    
    const token = authHeader.replace('Bearer ', '');
    
    const { data: { user }, error } = await supabaseService.supabase.auth.getUser(token);
    
    if (error || !user) {
      return res.status(401).json({
        success: false,
        error: 'Token inválido',
        timestamp: new Date().toISOString()
      });
    }
    
    const { nombre_completo, telefono, avatar_url } = req.body;
    
    const { data, error: updateError } = await supabaseService.supabase
      .from('user_profiles')
      .update({
        nombre_completo,
        telefono,
        avatar_url,
        fecha_modificacion: new Date().toISOString()
      })
      .eq('id', user.id)
      .select()
      .single();
    
    if (updateError) {
      logger.error('Error actualizando perfil:', updateError);
      return res.status(400).json({
        success: false,
        error: 'Error al actualizar perfil',
        message: updateError.message,
        timestamp: new Date().toISOString()
      });
    }
    
    logger.info(`📝 Perfil actualizado: ${user.email}`);
    
    res.json({
      success: true,
      message: 'Perfil actualizado exitosamente',
      data,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    logger.error('Error actualizando perfil:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno al actualizar perfil',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// POST /api/auth/change-password - Cambiar contraseña
router.post('/change-password', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({
        success: false,
        error: 'Token de autorización requerido',
        timestamp: new Date().toISOString()
      });
    }
    
    const token = authHeader.replace('Bearer ', '');
    const { password } = req.body;
    
    if (!password || password.length < 6) {
      return res.status(400).json({
        success: false,
        error: 'La contraseña debe tener al menos 6 caracteres',
        timestamp: new Date().toISOString()
      });
    }
    
    const { data, error } = await supabaseService.supabase.auth.updateUser({
      password
    });
    
    if (error) {
      logger.error('Error cambiando contraseña:', error);
      return res.status(400).json({
        success: false,
        error: 'Error al cambiar contraseña',
        message: error.message,
        timestamp: new Date().toISOString()
      });
    }
    
    logger.info(`🔒 Contraseña cambiada: ${data.user.email}`);
    
    res.json({
      success: true,
      message: 'Contraseña cambiada exitosamente',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    logger.error('Error cambiando contraseña:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno al cambiar contraseña',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// GET /api/auth/users - Listar usuarios (solo admins)
router.get('/users', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({
        success: false,
        error: 'Token de autorización requerido',
        timestamp: new Date().toISOString()
      });
    }
    
    const token = authHeader.replace('Bearer ', '');
    
    const { data: { user }, error } = await supabaseService.supabase.auth.getUser(token);
    
    if (error || !user) {
      return res.status(401).json({
        success: false,
        error: 'Token inválido',
        timestamp: new Date().toISOString()
      });
    }
    
    // Verificar que sea admin
    const { data: profile } = await supabaseService.supabase
      .from('user_profiles')
      .select('rol')
      .eq('id', user.id)
      .single();
    
    if (profile?.rol !== 'admin') {
      return res.status(403).json({
        success: false,
        error: 'Acceso denegado. Solo administradores.',
        timestamp: new Date().toISOString()
      });
    }
    
    // Obtener lista de usuarios
    const { data: users } = await supabaseService.supabase
      .from('user_profiles')
      .select('id, nombre_completo, rol, activo, fecha_creacion')
      .order('fecha_creacion', { ascending: false });
    
    res.json({
      success: true,
      data: users,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    logger.error('Error obteniendo usuarios:', error);
    res.status(500).json({
      success: false,
      error: 'Error al obtener usuarios',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

module.exports = router;

