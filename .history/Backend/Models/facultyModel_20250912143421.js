const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database');
const sequelize = require('../config/database');


class Faculty extends Model {}
Faculty.init({
faculty_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
faculty_name: { type: DataTypes.STRING(100), allowNull: false }
}, { sequelize, modelName: 'faculty', tableName: 'faculties', timestamps: false });


module.exports = Faculty;