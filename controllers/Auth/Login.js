const User =  require('../../models/User.js')
const bcrypt = require("bcrypt")
const dotenv = require("dotenv")
const jwt = require('jsonwebtoken')
dotenv.config()
async function login(req,res){
    try{
        const {email, password} = req.body;
        if(!email || !password){
            return res.status(404).json({msg:"All filed are required"})
        }
        const user = await User.findOne({email})
        if(!user){
            return res.status(403).json({msg:"Email not failed"})
        }
        const isPassword = await bcrypt.compare(password , user.password)
        if(!isPassword){
            return res.status(402).json({msg:"Password not machteh"})
        }
        const token = jwt.sign({
            _id:user._id ,
            email:user.email
        } , process.env.SECRET_KEY, {expiresIn:'5d'})
        return res.status(201).json({msg:"user login successfully" ,token })

    }
    catch(error){
        return res.status(500).json({error:"Internal server error"})
    }
}
module.exports = {login}