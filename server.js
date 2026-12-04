const express=require("express")
const mongoose=require("mongoose")
const jwt=require("jsonwebtoken")
const bcrypt=require("bcrypt")
const path=require("path")

const User=require("./user")
const auth=require("./auth")

const app=express()
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(express.static(path.join(__dirname,"public")))

mongoose.connect("mongodb://127.0.0.1:27017/authDB")
.then(()=>console.log("MongoDB connected"))
.catch(err=>console.log(err))

const secret="secretKey"

//registration 

app.post("/register",async(req,res)=>{
    try{
        const{name,email,password}=req.body
        const existingUser=await User.findOne({email})
        if(!existingUser){
            return res.send("User Already Existed")
        }
        const hashedPassword=await bcrypt.hash(password,10)
        const user= new User({
            name,
            email,
            password:hashedPassword
        })
        await user.save()
        res.send("Registration Sucessfull")
    }catch(error){
        res.send("Registration Failed")
    }

})


//Login 

app.post("/login",async(req,res)=>{

    try{
        const {email,password}=req.body
        const user=await User.findOne({email})
        if(!user){
            return res.send("User Not Find")
        }
        const match=bcrypt.compare(
            password,
            user.password
        )
        if(!match){
            return res.send("Wrong Password")
        }
        const token=jwt.sign(
            {
                id:user._id
            },secret,
            {expiresIn:"1h"}
        )
        res.json({
            message:"Login Sucessfully",
            token:token
        })

    }catch(error){
        res.send("Login Failed")
    }

})


app.get("/dashboard",auth,(req,res)=>{
    res.json({
        message:"Welcome to dashboard"
    })
})

app.get("/profile",auth,async(req,res)=>{
    const user= await User.findById(req.user.id).select("-password")
    if(!user){
        return res.send("User not Found")
    }
    res.json(user);
})

app.listen(9000,()=>{
    console.log("Server Running At Port 9000")
})