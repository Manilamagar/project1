const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const authRoutes = require('./router/authRouter');
app.use('/auth', authRoutes);


// import routes
const authRoutes = require('./router/authRouter');
const facultyRoutes = require('./router/facultyRoutes');
const studentRoutes = require('./routes/studentRoutes');
const bookRoutes = require('./Routes/bookRouter');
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
}); 

} 
catch (error) {
    console.error('Unable to connect to the database:', error);
}
})();