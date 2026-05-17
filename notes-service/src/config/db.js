const mysql = require('mysql2');
const dotenv = require('dotenv');

dotenv.config();

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

const promisePool = pool.promise();

promisePool.getConnection()
    .then(conn => {
        console.log('✅ DB conectada');
        conn.release();
    })
    .catch(err => {
        console.error('❌ Error de conexión a DB:', err.message);
        process.exit(1);
    });

module.exports = promisePool;
