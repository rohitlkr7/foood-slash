const userModel =require('../models/auth.models')
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

async function Regestration(req, res){
   const {fullName, email, password} =req.body;
   
   const userExists = await userModel.findOne({email})
    if(userExists){
        return res.status(400).json(
            {message : "User alrady registered"}
        )}

     const hashpassword = await bcrypt.hash(password, 10);

     const user = await new userModel.create({
        fullName,
        email,
        password : hashpassword
     })
     
     const tken = jwt.sign({
        id : user._id,
        email : user.email
     },"d7d42623d5bbc97ddf12a313f54689fe")
       res.cooikie("token", token)

       res.status(201).json({
        message : "User registered sucessfully",
        user :{
            _id :user._id,
            email: user.email,
            fullName : user.fullName
        }
       })
    

}

function Login (req , res){
    const {email, password} = req.body;


}

module.exports = {
    Regestration,
    Login
}