const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());


// import routes
const authRoutes = require('./routes/authRoutes');
const facultyRoutes = require('./routes/facultyRoutes');
const studentRoutes = require('./routes/studentRoutes');
const bookRoutes = require('./routes/bookRoutes');
const issueRoutes = require('./routes/issueRoutes');


app.use('/api/auth', authRoutes);
app.use('/api/faculties', facultyRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/issues', issueRoutes);


// Sync and start
(async () => {
try {
await sequelizeMain.authenticate();
console.log('DB connected');
// Sync models (use migrations in production)
await sequelizeMain.sync({ alter: true });
console.log('All models were synchronized successfully.');


const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
} catch (err) {
console.error('Unable to connect to the DB:', err);
}
})();


// NOTES & next steps:
// - Add request validation (express-validator), better error handling, role system if multiple admin levels.
// - For production: use migrations, connection pooling, HTTPS, secure JWT storage, CORS config, rate limiting.
// - You may want to separate files into folders: controllers/, models/, routes/, middleware/, config/.

app.get('/', (req, res) => {
    res.send('Welcome to the INC Pustakalaya API');
});
app.get("/", (req, res) => {
    res.render("");
});



app.listen(5000,(req,res)=>{
    console.log("Server is running on port 5000");
})