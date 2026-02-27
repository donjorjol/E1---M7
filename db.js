require('dotenv').config();
const { Client } = require('pg');

const config = {
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
};

async function conectar() {
    const client = new Client(config);
    
    try {
        await client.connect();
        console.log('✅ Conectado con Client');
        
        const res = await client.query('SELECT NOW()');
        console.log('🕒 Hora del servidor:', res.rows);

        await client.end()
    } catch (error) {
        console.error('❌ Error de conexión:', error.message);
        console.error('❌ Error de conexión:', error);
    } 
}

conectar();