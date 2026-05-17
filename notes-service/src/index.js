const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');

dotenv.config();

const swaggerSpec = require('./swagger');
const notesRoutes = require('./routes/notesRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get('/api-docs.json', (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.send(swaggerSpec);
});

app.get('/', (req, res) => {
    res.json({ service: 'Notes Service', status: 'running', docs: 'http://localhost:3005/api-docs' });
});

app.use('/api/notes', notesRoutes);

const PORT = process.env.PORT || 3006;
const server = app.listen(PORT, () => {
    console.log(`📝 Servicio de Notas corriendo en http://localhost:${PORT}`);
});

process.on('unhandledRejection', (err) => {
    console.error('UNHANDLED REJECTION:', err);
    server.close(() => process.exit(1));
});
process.on('uncaughtException', (err) => {
    console.error('UNCAUGHT EXCEPTION:', err);
    server.close(() => process.exit(1));
});
