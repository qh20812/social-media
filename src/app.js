const express = require('express');
const app = express();
const connectToMongo = require('./config/mongo');
const router = require('./routes');
const cors = require('cors');

app.use(cors());
app.use(express.json());
app.use('/api/v1', router);

connectToMongo();

module.exports = app;