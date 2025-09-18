const { MongoClient } = require('mongodb')
require('dotenv').config();

const uri = `mongodb://${process.env.MONGO_USER}:${process.env.MONGO_PASSWORD}@${process.env.MONGO_HOST}:${process.env.MONGO_PORT}/?authSource=admin`;

const client = new MongoClient(uri)
let db

async function connectToDatabase() {
  if (db) {
    return db;
  }
  
  try {
    await client.connect();
    db = client.db();
    console.log('Conectado ao MongoDB com sucesso!');
    return db;
  } catch (err) {
    console.error('Erro ao conectar ao MongoDB:', err);
    throw err;
  }
}

module.exports = connectToDatabase