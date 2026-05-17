const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Business Service API',
      version: '1.0.0',
      description: 'Microservicio de negocio con rutas protegidas JWT',
    },
    servers: [
      {
        url: 'http://localhost:3004',
        description: 'Servidor de desarrollo',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Ingresa tu token JWT obtenido en el login',
        },
      },
      schemas: {
        CreateItemRequest: {
          type: 'object',
          required: ['title'],
          properties: {
            title: { type: 'string', example: 'Nuevo item de negocio' },
            description: { type: 'string', example: 'Descripción detallada del item' },
          },
        },
        CreateItemResponse: {
          type: 'object',
          properties: {
            message: { type: 'string', example: 'Item creado correctamente' },
            itemId: { type: 'integer', example: 1 },
          },
        },
        GetDataResponse: {
          type: 'object',
          properties: {
            message: { type: 'string', example: 'Datos de negocio de: juanperez' },
            items: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  id: { type: 'integer', example: 1 },
                  user_id: { type: 'integer', example: 1 },
                  title: { type: 'string', example: 'Mi primer item' },
                  description: { type: 'string', example: 'Descripción del item' },
                  created_at: { type: 'string', format: 'date-time', example: '2025-01-01T00:00:00.000Z' },
                },
              },
            },
          },
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            message: { type: 'string', example: 'Error del servidor' },
          },
        },
      },
    },
    paths: {
      '/api/business/data': {
        get: {
          tags: ['Negocio'],
          summary: 'Obtener datos del usuario autenticado',
          security: [{ bearerAuth: [] }],
          responses: {
            200: {
              description: 'Datos obtenidos exitosamente',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/GetDataResponse' },
                  example: {
                    message: 'Datos de negocio de: juanperez',
                    items: [
                      {
                        id: 1,
                        user_id: 1,
                        title: 'Mi primer item',
                        description: 'Descripción del item',
                        created_at: '2025-01-01T00:00:00.000Z',
                      },
                      {
                        id: 2,
                        user_id: 1,
                        title: 'Segundo item',
                        description: 'Otra descripción',
                        created_at: '2025-01-02T00:00:00.000Z',
                      },
                    ],
                  },
                },
              },
            },
            401: {
              description: 'Token no proporcionado',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/ErrorResponse' },
                  example: { message: 'Acceso denegado. Token no proporcionado.' },
                },
              },
            },
            403: {
              description: 'Token inválido o expirado',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/ErrorResponse' },
                  example: { message: 'Token inválido o expirado.' },
                },
              },
            },
            500: {
              description: 'Error del servidor',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/ErrorResponse' },
                },
              },
            },
          },
        },
        post: {
          tags: ['Negocio'],
          summary: 'Crear un nuevo item de negocio',
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/CreateItemRequest' },
              },
            },
          },
          responses: {
            201: {
              description: 'Item creado exitosamente',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/CreateItemResponse' },
                },
              },
            },
            400: {
              description: 'Título obligatorio',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/ErrorResponse' },
                  example: { message: 'El título es obligatorio' },
                },
              },
            },
            401: {
              description: 'Token no proporcionado',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/ErrorResponse' },
                  example: { message: 'Acceso denegado. Token no proporcionado.' },
                },
              },
            },
            403: {
              description: 'Token inválido o expirado',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/ErrorResponse' },
                  example: { message: 'Token inválido o expirado.' },
                },
              },
            },
            500: {
              description: 'Error del servidor',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/ErrorResponse' },
                },
              },
            },
          },
        },
      },
    },
  },
  apis: [],
};

module.exports = swaggerJsdoc(options);
