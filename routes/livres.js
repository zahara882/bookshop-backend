const express = require('express')
const router = express.Router()
const db = require('../data/db')

// GET /api/livres
router.get('/', function(req, res) {
  const livres = db.prepare('SELECT * FROM livres').all()
  res.json(livres)
})

// GET /api/livres/:id
router.get('/:id', function(req, res) {
  const livre = db.prepare('SELECT * FROM livres WHERE id = ?').get(req.params.id)

  if (!livre) {
    return res.status(404).json({ message: 'Livre introuvable' })
  }

  res.json(livre)
})

module.exports = router

