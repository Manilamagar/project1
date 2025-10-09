import sequelize from "./config/db.js";
import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
dotenv.config();

  const sequelize = new Sequelize({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    dialect: "mysql",
    }
);



db.connect((err) => {
    if (err) {
        console.error('Error connecting to the database:', err);
        return;
    }
    console.log('Connected to the MySQL database');
});

// (async () => {
//   try {
//     await sequelize.authenticate();
//     console.log("✅ Database connected successfully.");
//   } catch (error) {
//     console.error("❌ Unable to connect to the database:", error);
//   }
// })();

export default sequelize;