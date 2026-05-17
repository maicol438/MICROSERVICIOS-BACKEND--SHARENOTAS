const express = require('express');
const router = express.Router();
const notesController = require('../controllers/notesController');
const verifyToken = require('../middlewares/authMiddleware');

router.get('/', verifyToken, notesController.getNotes);
router.post('/', verifyToken, notesController.createNote);
router.put('/:id', verifyToken, notesController.updateNote);
router.delete('/:id', verifyToken, notesController.deleteNote);
router.post('/:id/share', verifyToken, notesController.shareNote);

module.exports = router;
