const express = require('express');
const router = express.Router();
const { logger } = require('../middleware/logger');

// POST /api/webhooks/whatsapp - Webhook de WhatsApp
router.post('/whatsapp', async (req, res) => {
  try {
    logger.info('WhatsApp webhook recibido:', req.body);
    
    // Procesar webhook de WhatsApp
    // En producción aquí procesarías los mensajes entrantes
    
    res.status(200).json({
      success: true,
      message: 'Webhook procesado exitosamente'
    });
  } catch (error) {
    logger.error('Error procesando webhook de WhatsApp:', error);
    res.status(500).json({
      success: false,
      error: 'Error procesando webhook'
    });
  }
});

// GET /api/webhooks/whatsapp - Verificación de webhook
router.get('/whatsapp', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode === 'subscribe' && token === process.env.WHATSAPP_WEBHOOK_VERIFY_TOKEN) {
    logger.info('Webhook de WhatsApp verificado exitosamente');
    res.status(200).send(challenge);
  } else {
    logger.warn('Fallo en verificación de webhook de WhatsApp');
    res.status(403).send('Forbidden');
  }
});

// POST /api/webhooks/facebook - Webhook de Facebook
router.post('/facebook', async (req, res) => {
  try {
    logger.info('Facebook webhook recibido:', req.body);
    
    res.status(200).json({
      success: true,
      message: 'Webhook de Facebook procesado'
    });
  } catch (error) {
    logger.error('Error procesando webhook de Facebook:', error);
    res.status(500).json({
      success: false,
      error: 'Error procesando webhook'
    });
  }
});

module.exports = router;