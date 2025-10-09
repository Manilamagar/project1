const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// const authRouter = require('./router/authRouter');
// app.use('/auth', authRouter);



// import routes
const authRouter = require('./Routes/authRouter');
const facultyRouter = require('./Routes/facultyRouter');
const studentRouter = require('./Routes/studentRouter');
const bookRouter = require('./Routes/bookRouter');
const issueRouter = require('./Routes/issueRouter');


app.use('/api/auth', authRouter);
app.use('/api/faculties', facultyRouter);
app.use('/api/students', studentRouter);
app.use('/api/books', bookRouter);
app.use('/api/issues', issueRouter);


(async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connection established.');
    await sequelize.sync({ force: true }); // Sync models with DB
    app.listen(3000, () => console.log('Server running on port 3000'));
  } catch (error) {
    console.error('Error:', error);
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


host: 'localhost',
  dialect: 'mysql', // or 'postgres', etc.
  define: {}
app.listen(5000,(req,res)=>{
    console.log("Server is running on port 5000");
}); 

