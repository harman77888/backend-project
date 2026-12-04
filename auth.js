const jwt=require("jsonwebtoken")
const auth=(req,res,next)=>{
    const   token=req.headers.authorization;
    if(!token){
        return res.send("Acess Denied")
    }
    try{
        const decoded=jwt.verify(
            token,
            "secretKey"
        )
        req.user=decoded
        next();
    }catch(error){
        res.send("Invalid Token")
    }
}
module.exports=auth;
