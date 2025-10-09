const { DataTypes, Model } = require('sequelize');
const sequelize2 = require('../config/db');
const Faculty = require('./facultyModel');


class Student extends Model {}
Student.init({
student_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
full_name: { type: DataTypes.STRING(100), allowNull: false },
email: { type: DataTypes.STRING(100), allowNull: true },
phone: { type: DataTypes.STRING(20), allowNull: true }
}, {
     sequelize:sequelize2,
      modelName: 'student', 
      tableName: 'students', 
      timestamps: false 
    }
);


// Student.belongsTo(Faculty, { foreignKey: 'faculty_id' });
// Faculty.hasMany(Student, { foreignKey: 'faculty_id' });


module.exports = Student;