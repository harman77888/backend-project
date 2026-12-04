// const express = require("express");
// const mongoose = require("mongoose");

// const app = express();



// app.use(express.urlencoded({ extended: true }));

// app.use(express.json());


//   mongoose.connect("mongodb://127.0.0.1:27017/expressDB")
//   .then(() => {
//     console.log("MongoDB connected successfully");
//   })
//   .catch((error) => {
//     console.log("MongoDB connection error:", error.message);
//   });


// app.get("/", (req, res) => {
//   res.send("Express Server is Running!");
// });

// app.post("/submit", (req, res) => {
//   const { name, email } = req.body;

//   res.send(`Welcome ${name}! Your email is ${email}`);
// });

// app.listen(3000, () => {
//   console.log("server start at 3000");
// });



// Q2


// const express=require("express")
// const mongoose=require("mongoose")
// const app=express();
// app.use(express.urlencoded({extended:true}))
// app.use(express.json())
// mongoose.connect("mongodb://127.0.0.1:27017/expressDB")
// .then(()=>{
//   console.log("MongoDB connected Sucessfully")
// })
// .catch((error)=>{
//   console.log("MongoDB Connection error:",error.message)

// })
// app.get("/",(req,res)=>{
//   res.send("Express Server is Running!")
// })
// app.post("/register",(req,res)=>{
//   const{name,email,pass,cPass}=req.body

//   res.send("Welcome User")
// })

// app.listen(3000,()=>{
//   console.log("Port Running at 3000")
// })






// const express = require("express");
// const mongoose = require("mongoose");

// const app = express();
// app.use(express.json())
// app.use(express.urlencoded({ extended: true }));
// app.use(express.static("public"));

// // Connect to MongoDB
// mongoose.connect("mongodb://127.0.0.1:27017/registrationDB")
//     .then(() => console.log("MongoDB Connected"))
//     .catch((err) => console.log(err));

// const userSchema = new mongoose.Schema({
//     fullname: String,
//     email: {
//         type: String,
//         required: true,
//         unique: true
//     },
//     password: {
//         type: String,
//         required: true
//     }
// });

// const User = mongoose.model("User", userSchema);


// app.post("/register", async (req, res) => {
//     try {
//         const { fullname, email, password, confirmPassword } = req.body;


//         if (password !== confirmPassword) {
//             return res.send("Passwords do not match!");
//         }


//         const existingUser = await User.findOne({ email });

//         if (existingUser) {
//             return res.send("Email already registered!");
//         }


//         const newUser = new User({
//             fullname,
//             email,
//             password
//         });

//         await newUser.save();

//         res.send("Registration Successful!");

//     } catch (err) {
//         console.log(err);
//         res.status(500).send("Server Error");
//     }
// });


// app.listen(3000, () => {
//     console.log("Server running on port 3000");
// });



// Q3

// const express = require("express");
// const mongoose = require("mongoose");
// const bcrypt=require("bcrypt")


// const app = express();
// app.use(express.json())
// app.use(express.urlencoded({ extended: true }));
// app.use(express.static("public"));

// // Connect to MongoDB
// mongoose.connect("mongodb://127.0.0.1:27017/registrationDB")
//     .then(() => console.log("MongoDB Connected"))
//     .catch((err) => console.log(err));

// const userSchema = new mongoose.Schema({
//     fullname: String,
//     email: {
//         type: String,
//         required: true,
//         unique: true
//     },
//     password: {
//         type: String,
//         required: true
//     }
// });

// const User = mongoose.model("User", userSchema);


// app.post("/register", async (req, res) => {
//     try {
//         const { fullname, email, password, confirmPassword } = req.body;


//         if (password !== confirmPassword) {
//             return res.send("Passwords do not match!");
//         }
//         const hashedPassword=await bcrypt.hash(password,10)

//         const existingUser = await User.findOne({ email });

//         if (existingUser) {
//             return res.send("Email already registered!");
//         }


//         const newUser = new User({
//             fullname,
//             email,
//             password:hashedPassword
//         });

//         await newUser.save();

//         res.send("Registration Successful!");

//     } catch (err) {
//         console.log(err);
//         res.status(500).send("Server Error");
//     }
// });


// app.listen(3000, () => {
//     console.log("Server running on port 3000");
// });


// Q4. 



// const express = require("express")
// const mongoose = require("mongoose")
// const jwt = require("jsonwebtoken")
// const bcrypt = require("bcrypt")
// const app = express()
// app.use(express.json())
// app.use(express.urlencoded({ extended: true }))
// // connect MongoDB

// mongoose.connect("mongodb://127.0.0.1:27017/registrationDB")
//     .then(() => console.log("MongoDb Connected"))
//     .catch(err => console.log(err));


// //user Schema

// const userSchema = new mongoose.Schema({
//     email: String,
//     password: String
// })

// const User = mongoose.model("User", userSchema)

// //jwt token

// const Secret = "secretKey";


// //post login Api

// app.post("/login", async(req, res) => {
//     try {
//         const { email, password } = req.body
//         const user = await User.findOne({ email })

//         if (!user) {
//             return res.status(401).json({
//                 message: "Invalid email or password"
//             });
//         }


//         const isMatched = await bcrypt.compare(
//             password,
//             user.password
//         )

//         if (!isMatched) {
//             return res.status(401).json({
//                 message: "Invalid email or password"
//             })
//         }
//         const token=jwt.sign(

//             {
//                 userId:user._id,
//                 email:user.email
//             },Secret,{expiresIn:"1h"}
//         )
//         res.json({
//             message:"Login Sucessfull",
//             token:token
//         })
//      } catch(error){
//         res.status(500).json({
//             message:"server error"
//         })
//     }
// })

// app.listen(9000,()=>{
//     console.log("Server Running at port 9000")
// })


//Q5

// const express=require("express")
// const jwt=require("jsonwebtoken")
// const path=require("path")
// const app=express()
// app.use(express.json())
// app.use(express.urlencoded({extended:true}))


// app.use(express.static("public"))
//  const secret="secretKey"

//  function authToken(req,res,next){
//     const token=req.token

//     if(!token){
//         return res.send("Acess Denied. Please Login")
//     }
//     try{
//         const decoded =jwt.verify(token,secret)
//         req.user=decoded;
//         next()
//     }catch(error){
//         return res.send("Invalid or Expired Token")
//     }

//  }

// //  Login Api

// app.post("/login",(req,res)=>{
//     const {username,password}=req.body
//     if(username==="admin" && password==="1234"){
//         const token=jwt.sign(
//             {
//                 username:username
//             },secret,{expiresIn:"1h"}
//         )
//         localStorage.setItem(token)
//         return res.send(token,"Login SucessFully")
//     }
//     res.send("Invalid Username or Password")
// })

// app.get("/dashboard",authToken,(req,res)=>{
//     res.sendFile(
//         path.join(__dirname,"protected","dashboard.html")
//     )
// })

// app.get("/profile",authToken,(req,res)=>{
//     res.sendFile(
//         path.join(__dirname,"protected","profile.html")
//     )
// })

// app.get("/logout",authToken,(req,res)=>{
//     res.clearCookie("token")
//     res.send("Logged Out Successfully")
// })
 
// app.listen(9000,()=>{
//     console.log("Running At port 9000")
// })




//Q6



