const express = require('express')
const router = express.Router()
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const db = require('../data/db')

const SECRET = process.env.JWT_SECRET || 'bookshop_secret_key'
```

**4. Crée un fichier `.gitignore`** à la racine de `bookshop-backend` :
```
node_modules
.env
data/bookshop.db

// POST /api/auth/inscription
router.post('/inscription', function(req, res) {
  const { nom, email, password } = req.body

  if (!nom || !email || !password) {
    return res.status(400).json({ message: 'Tous les champs sont obligatoires' })
  }

  const existeDeja = db.prepare('SELECT * FROM utilisateurs WHERE email = ?').get(email)

  if (existeDeja) {
    return res.status(400).json({ message: 'Cet email est déjà utilisé' })
  }

  const hash = bcrypt.hashSync(password, 10)

  const result = db.prepare(
    'INSERT INTO utilisateurs (nom, email, password) VALUES (?, ?, ?)'
  ).run(nom, email, hash)

  res.status(201).json({ message: 'Compte créé avec succès !' })
})

// POST /api/auth/connexion
router.post('/connexion', function(req, res) {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ message: 'Email et mot de passe obligatoires' })
  }

  const utilisateur = db.prepare('SELECT * FROM utilisateurs WHERE email = ?').get(email)

  if (!utilisateur) {
    return res.status(401).json({ message: 'Email ou mot de passe incorrect' })
  }

  const motDePasseCorrect = bcrypt.compareSync(password, utilisateur.password)

  if (!motDePasseCorrect) {
    return res.status(401).json({ message: 'Email ou mot de passe incorrect' })
  }

  const token = jwt.sign(
    { id: utilisateur.id, nom: utilisateur.nom, email: utilisateur.email },
    SECRET,
    { expiresIn: '7d' }
  )

  res.json({
    message: 'Connexion réussie !',
    token,
    utilisateur: {
      id: utilisateur.id,
      nom: utilisateur.nom,
      email: utilisateur.email
    }
  })
})

module.exports = router

