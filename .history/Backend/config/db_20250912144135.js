import mysql from 'mysql2'
import dotenv from 'dotenv'
import { Sequelize } from 'sequelize';
dotenv.config();

// Create a connection to the database  
// In models/facultyModel.js
const sequelize = require('../config/db'); // ✅ use the already declared sequelize
const { DataTypes } = require('sequelize'); // ✅ only DataTypes


  const sequelize = new Sequelize({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

sequelize.connect((err) => {
    if (err) {
        console.error('Error connecting to the database:', err);
        return;
    }
    console.log('Connected to the MySQL database');
});

export default sequelize;