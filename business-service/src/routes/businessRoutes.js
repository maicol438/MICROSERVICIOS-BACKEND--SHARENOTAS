const express = require('express');
const router = express.Router();
const businessController = require('../controllers/businessController');
const verifyToken = require('../middlewares/authMiddleware');

// Aplicamos el middleware de protección a todas las rutas de negocio
router.get('/data', verifyToken, businessController.getUserData);
router.post('/data', verifyToken, businessController.createItem);

module.exports = router;
