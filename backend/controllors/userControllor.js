import userModal from "../models/userModal.js"
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import validator from "validator";


//login user
const loginUser=async(req,res)=>{
    const{email,password}=req.body;
    try{
        const user=await userModal.findOne({email});
        if(!user){
            return res.json({success:false,message:"User doesn't exist"})
        }
        const isMatch=await bcrypt.compare(password,user.password);//compare user's password and password stored in database
        if(!isMatch){
            return res.json({success:false,message:"Invalid credentials"})
        }
        const token=createToken(user._id);
        res.json({success:true,token})
    }
    catch(error){
        console.log(error);
        res.json({success:false,message:"Error"});
    }

}
//creating token and passing to user
const createToken=(id)=>{
    return jwt.sign({id},process.env.JWT_SECRET)
}
const registerUser=async(req,res)=>{
   const {name,password,email}=req.body;
   try{
    //checking if user already exists
    const exist=await userModal.findOne({email});
    if(exist){
        return res.json({success:false,message:"User already exists"})
    }

    //validating email format and strong password
    if(!validator.isEmail(email)){
        return res.json({success:false,message:"Please enter valid email"});
    }
   
   if(password.length<8){
         return res.json({success:false,message:"Please enter strong password"})
   }
   //hashing user password
   const salt=await bcrypt.genSalt(10)//to encrypt password
   const hashedPassword=await bcrypt.hash(password,salt);

   const newUser=new userModal({
    name:name,
    email:email,
    password:hashedPassword
   })
   const user=await newUser.save();

      const token=createToken(user._id)//create one token using user id for that we use .env and jwt
      res.json({success:true,token});
}
catch(error){
    console.log(error);
    res.json({success:false,message:"Error"})
}

}

export {loginUser,registerUser}