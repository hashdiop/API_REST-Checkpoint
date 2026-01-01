const express = require('express')
const app = express()
const connectDB = require("./config/dbconnect")
const User=require('./models/User')
connectDB()

app.use(express.json())

// Request Get all
app.get('/',async (req,res)=>{
    const users = await User.find()
    res.json(users)
    console.log("Operation success !")
})

// Request Get One by ID 
app.get('/:id',getUser,async (req,res)=>{
    res.json(res.user)
    console.log("Operation success !")
})

// Request Create a new User
app.post('/',async (req,res)=>{
    const addedUser = new  User({
        name : req.body.name,
        age : req.body.age,
        email :req.body.email
    })
    try {
        const newUser = await addedUser.save()
        res.status(201).json(newUser)
        console.log("Operation success !")
    } 
    catch (error) {
        res.status(400).json(error.message)
    }
}) 

// Request Update a user
app.patch('/:id',getUser,async (req,res)=>{
    if(req.body.name!=null){
        res.user.name = req.body.name
    }
    if(req.body.age!=null){
        res.user.age = req.body.age
    }
    if(req.body.email!=null){
        res.user.email = req.body.email
    }
    
    try {
        const updatedUser = await res.user.save()
        res.json(updatedUser)
        console.log("Operation success !")
    } catch (error) {
        res.status(400).json({message:`Error: ${error.message}`})
    }
})


// Request Delete a user 
app.delete('/:id',getUser,async (req,res)=>{
    try {
        await User.deleteOne(res.user)
        res.json({message:'User deleted'})
        console.log("Operation success !")
    } catch (error) {
        res.status(500).json({message:error.message})
    }
})


// Verfication d'existance
async function getUser(req,res,next){
    let user
    try {
        user = await User.findById(req.params.id)
        if (user==null){
            res.status(404).json({message:"User introuvable"})
        }
    } catch (error) {
        console.log("Error");
        res.status(500).json({message:error.message})
    }
    res.user = user
    next()
}

// Do not disturb
const Port = process.env.User_Port || 5001
app.listen(Port,()=>console.log(`Server started on Port :${Port} to get access click on http://localhost:${Port}/`))