const express = require('express');
const cors = require('cors');
const {Pool} = require('pg');

require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool( 
    {
         host: process.env.DB_HOST,
         user : process.env.DB_USER,
         password : process.env.DB_PASSWORD,
         database : process.env.DB_NAME,
         port : process.env.DB_PORT
    
    }
)

app.post('/users', async(req, res) => {
    const {name, email} = req.body;

    const config = {
        name,
        email
    };

    try{
      await pool.query(
        "INSERT INTO users (name, email, config) VALUES ($1, $2, $3)", [name , email, config]
      )
      res.status(200).json({message : "User added successfully"})
    }

    catch(err) {
        console.log(err.message);
        res.status(500).json({error : "Database error"});
    }
})

app.listen(5000, () => {
    console.log('Server is running on port 5000');
})