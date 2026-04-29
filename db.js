const mysql = require('mysql2');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',      // Tu usuario de MySQL
    password: 'password', // Tu contraseña
    database: 'restaurante_db',
    waitForConnections: true,
    connectionLimit: 10
});

module.exports = pool.promise();
