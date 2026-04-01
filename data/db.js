const Database = require('better-sqlite3')
const path = require('path')

// Créer/ouvrir le fichier de base de données
const db = new Database(path.join(__dirname, 'bookshop.db'))

// =============================================
// CRÉER LES TABLES
// =============================================
db.exec(`
  CREATE TABLE IF NOT EXISTS utilisateurs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nom TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS livres (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titre TEXT NOT NULL,
    auteur TEXT NOT NULL,
    prix INTEGER NOT NULL,
    categorie TEXT NOT NULL,
    type TEXT NOT NULL,
    image TEXT,
    description TEXT
  );

  CREATE TABLE IF NOT EXISTS panier (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    userId INTEGER NOT NULL,
    livreId INTEGER NOT NULL,
    quantite INTEGER DEFAULT 1,
    FOREIGN KEY (userId) REFERENCES utilisateurs(id),
    FOREIGN KEY (livreId) REFERENCES livres(id)
  );
`)

// =============================================
// INSÉRER LES LIVRES SI LA TABLE EST VIDE
// =============================================
const count = db.prepare('SELECT COUNT(*) as total FROM livres').get()

if (count.total === 0) {
  const insert = db.prepare(`
    INSERT INTO livres (titre, auteur, prix, categorie, type, image, description)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `)

  insert.run('Le Petit Prince', 'Antoine de Saint-Exupéry', 8500, 'roman', 'neuf',
    'https://covers.openlibrary.org/b/id/8739161-M.jpg',
    'Le Petit Prince est une œuvre poétique et philosophique qui raconte l\'histoire d\'un jeune prince venu d\'une autre planète.')

  insert.run('1984', 'George Orwell', 9000, 'science-fiction', 'neuf',
    'https://covers.openlibrary.org/b/id/7222246-M.jpg',
    'Dans un futur totalitaire, Winston Smith travaille pour le Parti qui contrôle tout, même les pensées.')

  insert.run('L\'Alchimiste', 'Paulo Coelho', 7500, 'roman', 'occasion',
    'https://covers.openlibrary.org/b/id/8228691-M.jpg',
    'Santiago, un jeune berger andalou, part à la recherche d\'un trésor enfoui près des Pyramides d\'Égypte.')

  insert.run('Americanah', 'Chimamanda Ngozi Adichie', 10000, 'roman', 'neuf',
    'https://covers.openlibrary.org/b/id/9255566-M.jpg',
    'Ifemelu quitte le Nigeria pour les États-Unis où elle découvre pour la première fois qu\'elle est noire.')

  insert.run('Sapiens', 'Yuval Noah Harari', 12000, 'histoire', 'neuf',
    'https://covers.openlibrary.org/b/id/8406786-M.jpg',
    'Une brève histoire de l\'humanité depuis les premiers humains jusqu\'à nos jours.')

  insert.run('Les 5 blessures qui empêchent d\'être soi-même', 'Lise Bourbeau', 6500, 'developpement-personnel', 'ebook',
    'https://covers.openlibrary.org/b/id/8091016-M.jpg',
    'Lise Bourbeau identifie cinq blessures émotionnelles profondes qui nous empêchent d\'être pleinement nous-mêmes.')

  console.log('Livres insérés dans la base de données ✅')
}

module.exports = db

