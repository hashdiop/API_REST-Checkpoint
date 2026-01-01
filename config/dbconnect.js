const mongoose = require("mongoose");
require('dotenv').config()

// Récupération des variables d'environnement
const URI = process.env.URI
const DB_NAME = process.env.DB_NAME;


// Fonction de connexion
async function connectDB() {
  try {
    await mongoose.connect(`${URI}/${DB_NAME}`);
    console.log(`Connexion réussie à la base de données!`);
  } catch (error) {
    console.error("Erreur de connexion :", error.message);
  }
}

module.exports = connectDB;