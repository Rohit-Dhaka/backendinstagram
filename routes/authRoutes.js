const express = require('express')
const authRoutes = express.Router()
const {createAcount, login} = require('../controllers/Auth/index.js')


authRoutes.post('/singup', createAcount)
authRoutes.post("/login", login)

module.exports = authRoutes