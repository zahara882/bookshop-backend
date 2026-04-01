const express = require('express')
const router = express.Router()
const db = require('../data/db')

// GET /api/panier/:userId
router.get('/:userId', function(req, res) {
  const items = db.prepare(`
    SELECT panier.id, panier.quantite, livres.id as livreId,
           livres.titre, livres.auteur, livres.prix, livres.image
    FROM panier
    JOIN livres ON panier.livreId = livres.id
    WHERE panier.userId = ?
  `).all(req.params.userId)

  const panier = items.map(function(item) {
    return {
      id: item.livreId,
      titre: item.titre,
      auteur: item.auteur,
      prix: item.prix,
      image: item.image,
      quantite: item.quantite
    }
  })

  res.json(panier)
})

// POST /api/panier/:userId
router.post('/:userId', function(req, res) {
  const userId = req.params.userId
  const { id } = req.body

  const existant = db.prepare(
    'SELECT * FROM panier WHERE userId = ? AND livreId = ?'
  ).get(userId, id)

  if (existant) {
    db.prepare(
      'UPDATE panier SET quantite = quantite + 1 WHERE userId = ? AND livreId = ?'
    ).run(userId, id)
  } else {
    db.prepare(
      'INSERT INTO panier (userId, livreId, quantite) VALUES (?, ?, 1)'
    ).run(userId, id)
  }

  // Retourner le panier mis à jour
  const items = db.prepare(`
    SELECT panier.quantite, livres.id as livreId,
           livres.titre, livres.auteur, livres.prix, livres.image
    FROM panier
    JOIN livres ON panier.livreId = livres.id
    WHERE panier.userId = ?
  `).all(userId)

  res.json(items.map(function(item) {
    return {
      id: item.livreId,
      titre: item.titre,
      auteur: item.auteur,
      prix: item.prix,
      image: item.image,
      quantite: item.quantite
    }
  }))
})

// PUT /api/panier/:userId/:livreId
router.put('/:userId/:livreId', function(req, res) {
  const { userId, livreId } = req.params
  const { quantite } = req.body

  if (quantite <= 0) {
    db.prepare('DELETE FROM panier WHERE userId = ? AND livreId = ?').run(userId, livreId)
  } else {
    db.prepare(
      'UPDATE panier SET quantite = ? WHERE userId = ? AND livreId = ?'
    ).run(quantite, userId, livreId)
  }

  const items = db.prepare(`
    SELECT panier.quantite, livres.id as livreId,
           livres.titre, livres.auteur, livres.prix, livres.image
    FROM panier
    JOIN livres ON panier.livreId = livres.id
    WHERE panier.userId = ?
  `).all(userId)

  res.json(items.map(function(item) {
    return {
      id: item.livreId,
      titre: item.titre,
      auteur: item.auteur,
      prix: item.prix,
      image: item.image,
      quantite: item.quantite
    }
  }))
})

// DELETE /api/panier/:userId/:livreId
router.delete('/:userId/:livreId', function(req, res) {
  const { userId, livreId } = req.params

  db.prepare('DELETE FROM panier WHERE userId = ? AND livreId = ?').run(userId, livreId)

  const items = db.prepare(`
    SELECT panier.quantite, livres.id as livreId,
           livres.titre, livres.auteur, livres.prix, livres.image
    FROM panier
    JOIN livres ON panier.livreId = livres.id
    WHERE panier.userId = ?
  `).all(userId)

  res.json(items.map(function(item) {
    return {
      id: item.livreId,
      titre: item.titre,
      auteur: item.auteur,
      prix: item.prix,
      image: item.image,
      quantite: item.quantite
    }
  }))
})

module.exports = router

