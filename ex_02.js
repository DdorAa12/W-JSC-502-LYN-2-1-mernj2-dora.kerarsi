const express = require('express')
const mongoose = require('mongoose')
const app = express()
mongoose.set("strictQuery", true)

app.use(express.json())
 mongoose.connect('mongodb://127.0.0.1:27042/mern-pool',)
 .then(() => {
    console.log('Connection succesfull');
  }).catch((err) => {
    console.error('Connection failed', err);
  });