const { DataTypes, Model } = require('sequelize');
const sequelize5 = require('../config/database');


class Admin extends Model {}
Admin.init({
admin_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
username: { type: DataTypes.STRING(50), unique: true, allowNull: false },
password: { type: DataTypes.STRING(255), allowNull: false }
}, { sequelize: sequelize5, modelName: 'admin', tableName: 'admins', timestamps: false });


module.exports = Admin;