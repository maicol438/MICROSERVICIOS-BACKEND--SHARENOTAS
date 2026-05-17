const db = require('../config/db');

exports.getUserData = async (req, res) => {
    try {
        // Obtenemos los datos del recurso específico del usuario autenticado
        const [rows] = await db.execute(
            'SELECT * FROM business_items WHERE user_id = ?',
            [req.user.id]
        );
        res.json({
            message: `Datos de negocio de: ${req.user.username}`,
            items: rows
        });
    } catch (error) {
        console.error('Error al obtener datos:', error);
        res.status(500).json({ message: 'Error al obtener datos' });
    }
};

exports.createItem = async (req, res) => {
    try {
        const { title, description } = req.body;
        if (!title) return res.status(400).json({ message: 'El título es obligatorio' });

        const [result] = await db.execute(
            'INSERT INTO business_items (user_id, title, description) VALUES (?, ?, ?)',
            [req.user.id, title, description]
        );

        res.status(201).json({ message: 'Item creado correctamente', itemId: result.insertId });
    } catch (error) {
        console.error('Error al crear item:', error);
        res.status(500).json({ message: 'Error al crear item' });
    }
};
