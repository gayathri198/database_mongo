/*const express = require('express');
const app = express();
require('./data/mongo');    
app.use(express.json()); 


const studentRoutes = require('./route/routemongo');

app.use('/api/student', studentRoutes);

app.listen(5000, () => {
  console.log('server running at http://localhost:5000');
});*/
require("dotenv").config();   // 👈 MUST be first
const express = require("express");
const connectDB = require("./demo_mongoos/mongodata");
connectDB();

const app = express();
app.use(express.json());

const authRoutes = require("./route/auth.router");
app.use("/auth", authRoutes);

app.listen(5000, () => {
  console.log("Server running at http://localhost:5000");
});

