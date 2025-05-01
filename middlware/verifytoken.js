const User = require('../models/User.js')
const jwt = require('jsonwebtoken')
const dotenv = require('dotenv')
dotenv.config()


async function verifytoken (req,res,next){
    try{
        const token = req.headers.Authorization?.splite(' ')[1]
        if(!token){
            return res.status(404).json({msg:"token not found"})
        }

        const decode = jwt.decode(process.env.SECRET_KEY, token)
        const user = await User.findById(decode.id)
        req.user = user
        next()

    }
    catch(error){
        next(1)
    }
}
module.exports = verifytoken