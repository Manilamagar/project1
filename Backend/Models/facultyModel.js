// Models/facultyModel.js
import { DataTypes, Model } from "sequelize";
import sequelize from "../config/db.js";  // ✅ Import your Sequelize instance

class Faculty extends Model {}

Faculty.init(
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    department: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,            // ✅ REQUIRED
    modelName: "Faculty", // ✅ Optional but recommended
    tableName: "faculties",
    timestamps: false,
  }
);

export default Faculty;
