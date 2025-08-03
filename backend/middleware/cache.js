const redis = require('redis');
const { logger } = require('./logger');

let redisClient = null;

// Configurar Redis si está disponible (modo opcional)
const initializeRedis = async () => {
  try {
    if (process.env.REDIS_URL && process.env.REDIS_URL !== 'redis://localhost:6379') {
      redisClient = redis.createClient({
        url: process.env.REDIS_URL,
        password: process.env.REDIS_PASSWORD || undefined
      });

      redisClient.on('error', (err) => {
        logger.warn('Redis Client Error (fallback to memory cache):', err.message);
        redisClient = null;
      });

      await redisClient.connect();
      logger.info('Redis connected successfully');
    } else {
      logger.info('Redis not configured, running with memory cache only');
    }
  } catch (error) {
    logger.warn('Redis connection failed, using memory cache fallback:', error.message);
    redisClient = null;
  }
};

// Inicializar Redis
initializeRedis();

// Middleware de caché
const cacheMiddleware = (duration = 300) => {
  return async (req, res, next) => {
    if (!redisClient) {
      return next();
    }

    const key = `cache:${req.method}:${req.originalUrl}`;

    try {
      const cached = await redisClient.get(key);
      
      if (cached) {
        logger.info(`Cache hit for ${key}`);
        return res.json(JSON.parse(cached));
      }

      // Interceptar res.json para guardar en caché
      const originalJson = res.json;
      res.json = function(data) {
        // Guardar en caché solo si es una respuesta exitosa
        if (res.statusCode === 200) {
          redisClient.setEx(key, duration, JSON.stringify(data))
            .catch(err => logger.error('Error saving to cache:', err));
        }
        return originalJson.call(this, data);
      };

      next();
    } catch (error) {
      logger.error('Cache middleware error:', error);
      next();
    }
  };
};

// Limpiar caché por patrón
const clearCache = async (pattern = '*') => {
  if (!redisClient) return;

  try {
    const keys = await redisClient.keys(`cache:${pattern}`);
    if (keys.length > 0) {
      await redisClient.del(keys);
      logger.info(`Cleared ${keys.length} cache entries`);
    }
  } catch (error) {
    logger.error('Error clearing cache:', error);
  }
};

module.exports = {
  cacheMiddleware,
  clearCache,
  redisClient
};