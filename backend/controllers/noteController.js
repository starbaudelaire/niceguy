const Note = require('../models/Note');

const getAllNotes = async (req, res) => {
  try {
    const notes = await Note.findAll();
    res.json({ success: true, data: notes });
  } catch (error) {
    console.error('getAllNotes error:', error);
    res.status(500).json({ success: false, message: 'Gagal mengambil catatan', error: error.message });
  }
};

const getNoteById = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) {
      return res.status(404).json({ success: false, message: 'Catatan tidak ditemukan' });
    }
    res.json({ success: true, data: note });
  } catch (error) {
    console.error('getNoteById error:', error);
    res.status(500).json({ success: false, message: 'Gagal mengambil catatan', error: error.message });
  }
};

const createNote = async (req, res) => {
  try {
    const { judul, isi } = req.body;

    if (!judul || !isi) {
      return res.status(400).json({ success: false, message: 'Judul dan isi wajib diisi' });
    }

    const note = await Note.create({ judul, isi });
    res.status(201).json({ success: true, message: 'Catatan berhasil dibuat', data: note });
  } catch (error) {
    console.error('createNote error:', error);
    res.status(500).json({ success: false, message: 'Gagal membuat catatan', error: error.message });
  }
};

const updateNote = async (req, res) => {
  try {
    const { judul, isi } = req.body;

    const existing = await Note.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Catatan tidak ditemukan' });
    }

    if (!judul || !isi) {
      return res.status(400).json({ success: false, message: 'Judul dan isi wajib diisi' });
    }

    const updated = await Note.update(req.params.id, { judul, isi });
    res.json({ success: true, message: 'Catatan berhasil diperbarui', data: updated });
  } catch (error) {
    console.error('updateNote error:', error);
    res.status(500).json({ success: false, message: 'Gagal memperbarui catatan', error: error.message });
  }
};

const deleteNote = async (req, res) => {
  try {
    const existing = await Note.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Catatan tidak ditemukan' });
    }

    await Note.delete(req.params.id);
    res.json({ success: true, message: 'Catatan berhasil dihapus' });
  } catch (error) {
    console.error('deleteNote error:', error);
    res.status(500).json({ success: false, message: 'Gagal menghapus catatan', error: error.message });
  }
};

module.exports = { getAllNotes, getNoteById, createNote, updateNote, deleteNote };
