import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
dotenv.config();

//   const sequelize = new Sequelize({
//     host: process.env.DB_HOST,
//     user: process.env.DB_USER,
//     password: process.env.DB_PASSWORD,
//     database: process.env.DB_NAME
// });

import { Sequelize } from "sequelize";

const sequelize = new Sequelize("inc_pustakalaya", "root", "password", {
  host: "localhost",
  dialect: "mysql",          // ✅ ADD THIS
});


db.connect((err) => {
    if (err) {
        console.error('Error connecting to the database:', err);
        return;
    }
    console.log('Connected to the MySQL database');
});

export default sequelize;