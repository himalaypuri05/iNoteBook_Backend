const connectToMongo = require('./db');
const express = require('express')
var cors = require('cors')
require("dotenv").config();
console.log("MONGO_URI =", process.env.MONGO_URI);

connectToMongo();
const app = express()
const port = process.env.PORT || 5000;

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'auth-token']
}))
app.use(express.json())

// Available Routes 
app.get('/', (req, res) => {
  res.send('iNotebook Backend API is running');
});
app.use('/api/auth', require('./routes/auth'))
app.use('/api/notes', require('./routes/notes'))

app.listen(port, () => {
  console.log(`iNotebook backend app listening on port http://localhost:${port}`)
})

module.exports = app;
