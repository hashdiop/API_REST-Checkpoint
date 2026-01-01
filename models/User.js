const mongoose = require('mongoose')
const { unique } = require('next/dist/build/utils')
const UserSchema = new mongoose.Schema({
   name :{
    type:String,
    required:true
   },
   age :{
    type:Number,
    min:15,
    max:60},
    email:{
        type:String,
        required:true,
        unique:true,
        match:/@/
    }
})

module.exports = mongoose.model('User',UserSchema)