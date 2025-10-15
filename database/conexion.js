const mysql = require('mysql2');
import 'dotenv/config';

const db = mysql.createConnection(
    {
        host: process.env.SERVER_DB,
        user: process.env.USER_DB,
        password: process.env.PASS_DB,
        database: process.env.NAMED_ATABASE
    }
);

db.connect((err) => {
    if(err){
        throw err;
    }
    console.log('Base de datos conectada');
});

module.exports = db;