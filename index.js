const express = require('express')
const app = express()
const cors = require('cors')
const dotenv = require('dotenv')
dotenv.config()
const PORT = process.env.PORT || 5000
const router = require('./routes/index.js')
const ConnectDb = require('./db/Connect.js')

app.use(express.json())
app.use(cors())
app.use('/api/v1',router)


ConnectDb()
app.listen(PORT,()=>{
    console.log(`App listeing on port ${PORT}`)
})