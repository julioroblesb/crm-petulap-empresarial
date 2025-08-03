const { createClient } = require('@supabase/supabase-js');
const { logger } = require('../middleware/logger');

class SupabaseService {
  constructor() {
    this.supabase = createClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_SERVICE_KEY
    );
    
    logger.info('✅ Supabase service inicializado');
  }

  // ===== LEADS MANAGEMENT =====
  
  async getLeads(filters = {}, page = 1, limit = 50) {
    try {
      let query = this.supabase
        .from('leads')
        .select('*', { count: 'exact' });
        
      // Aplicar filtros
      if (filters.estado && filters.estado !== 'all') {
        query = query.eq('estado', filters.estado);
      }
      
      if (filters.pipeline && filters.pipeline !== 'all') {
        query = query.eq('pipeline', filters.pipeline);
      }
      
      if (filters.vendedor && filters.vendedor !== 'all') {
        query = query.ilike('vendedor', `%${filters.vendedor}%`);
      }
      
      if (filters.fuente && filters.fuente !== 'all') {
        query = query.eq('fuente', filters.fuente);
      }
      
      if (filters.busqueda) {
        query = query.or(`nombre.ilike.%${filters.busqueda}%,telefono.ilike.%${filters.busqueda}%,email.ilike.%${filters.busqueda}%`);
      }
      
      if (filters.fechaDesde) {
        query = query.gte('fecha_creacion', filters.fechaDesde);
      }
      
      if (filters.fechaHasta) {
        query = query.lte('fecha_creacion', filters.fechaHasta);
      }
      
      // Ordenar por fecha de creación (más recientes primero)
      query = query.order('fecha_creacion', { ascending: false });
      
      // Paginación
      const from = (page - 1) * limit;
      const to = from + limit - 1;
      
      const { data, error, count } = await query.range(from, to);
      
      if (error) {
        logger.error('Error obteniendo leads:', error);
        throw error;
      }
      
      logger.info(`📊 Leads obtenidos: ${data.length} de ${count} total`);
      
      return {
        data,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(count / limit),
          totalItems: count,
          itemsPerPage: parseInt(limit)
        }
      };
    } catch (error) {
      logger.error('Error en getLeads:', error);
      throw error;
    }
  }

  async createLead(leadData) {
    try {
      const { data, error } = await this.supabase
        .from('leads')
        .insert([{
          ...leadData,
          fecha_creacion: new Date().toISOString(),
          fecha_modificacion: new Date().toISOString()
        }])
        .select()
        .single();
        
      if (error) {
        logger.error('Error creando lead:', error);
        throw error;
      }
      
      logger.info(`✅ Lead creado: ${data.nombre} (${data.id})`);
      return data;
    } catch (error) {
      logger.error('Error en createLead:', error);
      throw error;
    }
  }

  async updateLead(id, leadData) {
    try {
      const { data, error } = await this.supabase
        .from('leads')
        .update({
          ...leadData,
          fecha_modificacion: new Date().toISOString()
        })
        .eq('id', id)
        .select()
        .single();
        
      if (error) {
        logger.error('Error actualizando lead:', error);
        throw error;
      }
      
      logger.info(`📝 Lead actualizado: ${data.nombre} (${data.id})`);
      return data;
    } catch (error) {
      logger.error('Error en updateLead:', error);
      throw error;
    }
  }

  async deleteLead(id) {
    try {
      const { error } = await this.supabase
        .from('leads')
        .delete()
        .eq('id', id);
        
      if (error) {
        logger.error('Error eliminando lead:', error);
        throw error;
      }
      
      logger.info(`🗑️ Lead eliminado: ${id}`);
      return true;
    } catch (error) {
      logger.error('Error en deleteLead:', error);
      throw error;
    }
  }

  async getLeadById(id) {
    try {
      const { data, error } = await this.supabase
        .from('leads')
        .select('*')
        .eq('id', id)
        .single();
        
      if (error) {
        logger.error('Error obteniendo lead por ID:', error);
        throw error;
      }
      
      return data;
    } catch (error) {
      logger.error('Error en getLeadById:', error);
      throw error;
    }
  }

  // ===== TASKS MANAGEMENT =====
  
  async getTasks(filters = {}) {
    try {
      let query = this.supabase
        .from('tasks')
        .select(`
          *,
          leads:lead_id (
            id,
            nombre,
            telefono
          )
        `);
        
      if (filters.estado && filters.estado !== 'all') {
        query = query.eq('estado', filters.estado);
      }
      
      if (filters.asignado_a) {
        query = query.eq('asignado_a', filters.asignado_a);
      }
      
      if (filters.fecha_desde) {
        query = query.gte('fecha_vencimiento', filters.fecha_desde);
      }
      
      if (filters.fecha_hasta) {
        query = query.lte('fecha_vencimiento', filters.fecha_hasta);
      }
      
      query = query.order('fecha_vencimiento', { ascending: true });
      
      const { data, error } = await query;
      
      if (error) {
        logger.error('Error obteniendo tasks:', error);
        throw error;
      }
      
      return data;
    } catch (error) {
      logger.error('Error en getTasks:', error);
      throw error;
    }
  }

  async createTask(taskData) {
    try {
      const { data, error } = await this.supabase
        .from('tasks')
        .insert([{
          ...taskData,
          fecha_creacion: new Date().toISOString(),
          fecha_modificacion: new Date().toISOString()
        }])
        .select()
        .single();
        
      if (error) {
        logger.error('Error creando task:', error);
        throw error;
      }
      
      logger.info(`✅ Task creada: ${data.titulo} (${data.id})`);
      return data;
    } catch (error) {
      logger.error('Error en createTask:', error);
      throw error;
    }
  }

  async updateTask(id, taskData) {
    try {
      const { data, error } = await this.supabase
        .from('tasks')
        .update({
          ...taskData,
          fecha_modificacion: new Date().toISOString()
        })
        .eq('id', id)
        .select()
        .single();
        
      if (error) {
        logger.error('Error actualizando task:', error);
        throw error;
      }
      
      logger.info(`📝 Task actualizada: ${data.titulo} (${data.id})`);
      return data;
    } catch (error) {
      logger.error('Error en updateTask:', error);
      throw error;
    }
  }

  async deleteTask(id) {
    try {
      const { error } = await this.supabase
        .from('tasks')
        .delete()
        .eq('id', id);
        
      if (error) {
        logger.error('Error eliminando task:', error);
        throw error;
      }
      
      logger.info(`🗑️ Task eliminada: ${id}`);
      return true;
    } catch (error) {
      logger.error('Error en deleteTask:', error);
      throw error;
    }
  }

  // ===== CALENDAR EVENTS =====
  
  async getCalendarEvents(startDate, endDate) {
    try {
      let query = this.supabase
        .from('calendar_events')
        .select('*');
        
      if (startDate) query = query.gte('start', startDate);
      if (endDate) query = query.lte('end', endDate);
      
      const { data, error } = await query;
      
      if (error) {
        logger.error('Error obteniendo eventos de calendario:', error);
        throw error;
      }
      
      return data;
    } catch (error) {
      logger.error('Error en getCalendarEvents:', error);
      throw error;
    }
  }

  // ===== STATISTICS =====
  
  async getStats() {
    try {
      // Usar función almacenada para mejor rendimiento
      const { data, error } = await this.supabase
        .rpc('get_leads_stats');
      
      if (error) {
        logger.error('Error obteniendo estadísticas:', error);
        throw error;
      }
      
      return data;
    } catch (error) {
      logger.error('Error en getStats:', error);
      throw error;
    }
  }

  // ===== WEBHOOK HANDLERS =====
  
  async handleWhatsAppWebhook(webhookData) {
    try {
      const leadData = {
        nombre: webhookData.nombre || 'Lead desde Bot',
        telefono: webhookData.telefono,
        fuente: 'WhatsApp Bot',
        conversacion: webhookData.mensaje,
        estado: 'Activo',
        pipeline: 'Prospección',
        comentarios: `Mensaje inicial: ${webhookData.mensaje}`,
        fecha_creacion: new Date().toISOString()
      };

      const result = await this.createLead(leadData);
      
      logger.info(`🤖 Lead creado desde webhook WhatsApp: ${result.id}`);
      return result;
    } catch (error) {
      logger.error('Error en handleWhatsAppWebhook:', error);
      throw error;
    }
  }

  // ===== BULK OPERATIONS =====
  
  async bulkCreateLeads(leadsArray) {
    try {
      const batchSize = 1000;
      const results = [];
      
      for (let i = 0; i < leadsArray.length; i += batchSize) {
        const batch = leadsArray.slice(i, i + batchSize);
        
        const transformedBatch = batch.map(lead => ({
          ...lead,
          fecha_creacion: new Date().toISOString(),
          fecha_modificacion: new Date().toISOString()
        }));
        
        const { data, error } = await this.supabase
          .from('leads')
          .insert(transformedBatch)
          .select();
          
        if (error) {
          logger.error(`Error en lote ${i / batchSize + 1}:`, error);
          throw error;
        }
        
        results.push(...data);
        logger.info(`✅ Lote ${i / batchSize + 1} procesado: ${data.length} leads`);
      }
      
      logger.info(`🎉 Migración masiva completada: ${results.length} leads`);
      return results;
    } catch (error) {
      logger.error('Error en bulkCreateLeads:', error);
      throw error;
    }
  }
}

module.exports = new SupabaseService();

