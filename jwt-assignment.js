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

const express = require("express");
const mongoose = require("mongoose");
const bcrypt=require("bcrypt")


const app = express();
app.use(express.json())
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/registrationDB")
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log(err));

const userSchema = new mongoose.Schema({
    fullname: String,
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    }
});

const User = mongoose.model("User", userSchema);


app.post("/register", async (req, res) => {
    try {
        const { fullname, email, password, confirmPassword } = req.body;

      
        if (password !== confirmPassword) {
            return res.send("Passwords do not match!");
        }
        const hashedPassword=await bcrypt.hash(password,10)

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.send("Email already registered!");
        }


        const newUser = new User({
            fullname,
            email,
            password:hashedPassword
        });

        await newUser.save();

        res.send("Registration Successful!");

    } catch (err) {
        console.log(err);
        res.status(500).send("Server Error");
    }
});


app.listen(3000, () => {
    console.log("Server running on port 3000");
});