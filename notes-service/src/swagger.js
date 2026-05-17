const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Notes Service API',
      version: '1.0.0',
      description: 'Microservicio de notas con CRUD y uso compartido',
    },
    servers: [
      {
        url: 'http://localhost:3006',
        description: 'Servidor de desarrollo',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        Note: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            user_id: { type: 'integer', example: 1 },
            title: { type: 'string', example: 'Mi nota' },
            content: { type: 'string', example: 'Contenido de la nota' },
            created_at: { type: 'string', format: 'date-time' },
          },
        },
        CreateNoteRequest: {
          type: 'object',
          required: ['title', 'content'],
          properties: {
            title: { type: 'string', example: 'Nueva nota' },
            content: { type: 'string', example: 'Contenido de la nota' },
          },
        },
        UpdateNoteRequest: {
          type: 'object',
          properties: {
            title: { type: 'string', example: 'Título actualizado' },
            content: { type: 'string', example: 'Contenido actualizado' },
          },
        },
        ShareNoteRequest: {
          type: 'object',
          required: ['sharedWithUserId'],
          properties: {
            sharedWithUserId: { type: 'integer', example: 2 },
          },
        },
        NotesResponse: {
          type: 'object',
          properties: {
            notes: {
              type: 'array',
              items: { $ref: '#/components/schemas/Note' },
            },
            shared: {
              type: 'array',
              items: {
                allOf: [
                  { $ref: '#/components/schemas/Note' },
                  {
                    type: 'object',
                    properties: {
                      shared_by_username: { type: 'string', example: 'juanperez' },
                    },
                  },
                ],
              },
            },
          },
        },
        MessageResponse: {
          type: 'object',
          properties: {
            message: { type: 'string', example: 'Operación exitosa' },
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
      '/api/notes': {
        get: {
          tags: ['Notas'],
          summary: 'Obtener todas las notas del usuario (propias y compartidas)',
          security: [{ bearerAuth: [] }],
          responses: {
            200: {
              description: 'Lista de notas',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/NotesResponse' },
                },
              },
            },
            401: { description: 'Token no proporcionado' },
            403: { description: 'Token inválido o expirado' },
            500: { description: 'Error del servidor' },
          },
        },
        post: {
          tags: ['Notas'],
          summary: 'Crear una nueva nota',
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/CreateNoteRequest' },
              },
            },
          },
          responses: {
            201: {
              description: 'Nota creada',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      message: { type: 'string', example: 'Nota creada correctamente' },
                      noteId: { type: 'integer', example: 1 },
                    },
                  },
                },
              },
            },
            400: { description: 'Datos obligatorios faltantes' },
            401: { description: 'Token no proporcionado' },
            403: { description: 'Token inválido o expirado' },
            500: { description: 'Error del servidor' },
          },
        },
      },
      '/api/notes/{id}': {
        put: {
          tags: ['Notas'],
          summary: 'Actualizar una nota existente',
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              name: 'id',
              in: 'path',
              required: true,
              schema: { type: 'integer' },
            },
          ],
          requestBody: {
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/UpdateNoteRequest' },
              },
            },
          },
          responses: {
            200: { description: 'Nota actualizada' },
            401: { description: 'Token no proporcionado' },
            403: { description: 'Token inválido o expirado' },
            404: { description: 'Nota no encontrada' },
            500: { description: 'Error del servidor' },
          },
        },
        delete: {
          tags: ['Notas'],
          summary: 'Eliminar una nota',
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              name: 'id',
              in: 'path',
              required: true,
              schema: { type: 'integer' },
            },
          ],
          responses: {
            200: { description: 'Nota eliminada' },
            401: { description: 'Token no proporcionado' },
            403: { description: 'Token inválido o expirado' },
            404: { description: 'Nota no encontrada' },
            500: { description: 'Error del servidor' },
          },
        },
      },
      '/api/notes/{id}/share': {
        post: {
          tags: ['Notas'],
          summary: 'Compartir una nota con otro usuario',
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              name: 'id',
              in: 'path',
              required: true,
              schema: { type: 'integer' },
            },
          ],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ShareNoteRequest' },
              },
            },
          },
          responses: {
            201: { description: 'Nota compartida' },
            400: { description: 'Ya está compartida o datos inválidos' },
            401: { description: 'Token no proporcionado' },
            403: { description: 'Token inválido o expirado' },
            404: { description: 'Nota no encontrada' },
            500: { description: 'Error del servidor' },
          },
        },
      },
    },
  },
  apis: [],
};

module.exports = swaggerJsdoc(options);
