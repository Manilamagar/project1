import mysql from 'mysql2'
import dotenv from 'dotenv'
import { Sequelize } from 'sequelize'
dotenv.config()

// create a Sequelize instance
const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        dialect: 'mysql',
        logging: false,
        dialectOptions: {
            // add options if needed, e.g. timezone
        }
    }
)

// adapt mysql2-style createConnection to return a small wrapper backed by Sequelize
// this lets the remainder of the file (and other code expecting mysql2 API) keep working
mysql.createConnection = function () {
    return {
        connect: (cb) => {
            sequelize
                .authenticate()
                .then(() => cb && cb(null))
                .catch((err) => cb && cb(err))
        },
        // simple query wrapper: (sql, params, cb) or (sql, cb)
        query: (sql, params, cb) => {
            if (typeof params === 'function') {
                cb = params
                params = undefined
            }
            sequelize
                .query(sql, { replacements: params, type: Sequelize.QueryTypes.RAW })
                .then(([results]) => cb && cb(null, results))
                .catch((err) => cb && cb(err))
        },
        end: () => sequelize.close()
    }
}
  
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect((err) => {
    if (err) {
        console.error('Error connecting to the database:', err);
        return;
    }
    console.log('Connected to the MySQL database');
});

export default db;