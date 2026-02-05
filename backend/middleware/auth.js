import jwt from "jsonwebtoken"

const authMiddleware=async(req,res,next)=>{//when user will send data it will authenticate the token
      const {token}=req.headers;
      if(!token){
        return res.json({success:false,message:"Not Authorized login again"})
      }
      try{
        const token_decode=jwt.verify(token,process.env.JWT_SECRET);
        req.body.userId=token_decode.id;
        next();
      }
      catch(error){
           console.log(error);
           res.json({success:false,message:"Error"});
      }
}

export default authMiddleware;