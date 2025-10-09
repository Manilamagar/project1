const { DataTypes, Model } = require('sequelize');
const sequelize3 = require('../config/database');


class Book extends Model {}
Book.init({
book_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
title: { type: DataTypes.STRING(200), allowNull: false },
author: { type: DataTypes.STRING(100) },
publisher: { type: DataTypes.STRING(100) },
isbn: { type: DataTypes.STRING(50) },
quantity: { type: DataTypes.INTEGER, defaultValue: 1 }
}, { sequelize: sequelize3, modelName: 'book', tableName: 'books', timestamps: false });


module.exports = Book;