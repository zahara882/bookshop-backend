const express = require('express')
const cors = require('cors')

const livresRoutes = require('./routes/livres')
const authRoutes = require('./routes/auth')
const panierRoutes = require('./routes/panier')

const app = express()

app.use(cors())
app.use(express.json())

app.use('/api/livres', livresRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/panier', panierRoutes)

app.get('/', function(req, res) {
  res.json({ message: 'Bienvenue sur l API BookShop !' })
})

const PORT = process.env.PORT || 3000
app.listen(PORT, function() {
  console.log('Serveur démarré sur le port ' + PORT)
})
