const db = require('../config/db');

exports.getNotes = async (req, res) => {
    try {
        const [notes] = await db.execute(
            'SELECT * FROM notes WHERE user_id = ? ORDER BY created_at DESC',
            [req.user.id]
        );
        const [shared] = await db.execute(
            `SELECT n.*, u.username as shared_by_username
             FROM notes n
             JOIN shared_notes sn ON n.id = sn.note_id
             JOIN users u ON n.user_id = u.id
             WHERE sn.shared_with_user_id = ?
             ORDER BY n.created_at DESC`,
            [req.user.id]
        );
        res.json({ notes, shared });
    } catch (error) {
        console.error('Error al obtener notas:', error);
        res.status(500).json({ message: 'Error al obtener notas' });
    }
};

exports.createNote = async (req, res) => {
    try {
        const { title, content } = req.body;
        if (!title || !content) {
            return res.status(400).json({ message: 'El título y el contenido son obligatorios' });
        }
        const [result] = await db.execute(
            'INSERT INTO notes (user_id, title, content) VALUES (?, ?, ?)',
            [req.user.id, title, content]
        );
        res.status(201).json({ message: 'Nota creada correctamente', noteId: result.insertId });
    } catch (error) {
        console.error('Error al crear nota:', error);
        res.status(500).json({ message: 'Error al crear nota' });
    }
};

exports.updateNote = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, content } = req.body;
        const [note] = await db.execute(
            'SELECT * FROM notes WHERE id = ? AND user_id = ?',
            [id, req.user.id]
        );
        if (note.length === 0) {
            return res.status(404).json({ message: 'Nota no encontrada' });
        }
        await db.execute(
            'UPDATE notes SET title = ?, content = ? WHERE id = ?',
            [title || note[0].title, content || note[0].content, id]
        );
        res.json({ message: 'Nota actualizada correctamente' });
    } catch (error) {
        console.error('Error al actualizar nota:', error);
        res.status(500).json({ message: 'Error al actualizar nota' });
    }
};

exports.deleteNote = async (req, res) => {
    try {
        const { id } = req.params;
        const [note] = await db.execute(
            'SELECT * FROM notes WHERE id = ? AND user_id = ?',
            [id, req.user.id]
        );
        if (note.length === 0) {
            return res.status(404).json({ message: 'Nota no encontrada' });
        }
        await db.execute('DELETE FROM notes WHERE id = ?', [id]);
        res.json({ message: 'Nota eliminada correctamente' });
    } catch (error) {
        console.error('Error al eliminar nota:', error);
        res.status(500).json({ message: 'Error al eliminar nota' });
    }
};

exports.shareNote = async (req, res) => {
    try {
        const { id } = req.params;
        const { sharedWithUserId } = req.body;
        const [note] = await db.execute(
            'SELECT * FROM notes WHERE id = ? AND user_id = ?',
            [id, req.user.id]
        );
        if (note.length === 0) {
            return res.status(404).json({ message: 'Nota no encontrada' });
        }
        const [existing] = await db.execute(
            'SELECT * FROM shared_notes WHERE note_id = ? AND shared_with_user_id = ?',
            [id, sharedWithUserId]
        );
        if (existing.length > 0) {
            return res.status(400).json({ message: 'La nota ya está compartida con este usuario' });
        }
        await db.execute(
            'INSERT INTO shared_notes (note_id, shared_with_user_id) VALUES (?, ?)',
            [id, sharedWithUserId]
        );
        res.status(201).json({ message: 'Nota compartida correctamente' });
    } catch (error) {
        console.error('Error al compartir nota:', error);
        res.status(500).json({ message: 'Error al compartir nota' });
    }
};
