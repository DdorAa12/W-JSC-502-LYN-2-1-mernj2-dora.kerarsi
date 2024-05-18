const express = require('express')
const mongoose = require('mongoose')
const app = express()

app.use(express.json())
 mongoose.connect('mongodb://127.0.0.1:27042/mern-pool',)
 .then(() => {
    console.log('Connected to MongoDB');
  }).catch((err) => {
    console.error('Failed to connect to MongoDB', err);
  });