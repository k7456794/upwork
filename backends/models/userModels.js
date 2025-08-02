import mongoose, { Mongoose } from 'mongoose'

const userSchema = mongoose.Schema({
    role:{
        type: String,
        required: true
    },
    f_name: {
        type: String,
        required: true
    },
    l_name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
       
    },
    password: {
        type: String,
        required: true
    },
    country:{
        type: String,
        required: true
    },
    mails:{
        type:Boolean,
        default: false,
        required:false
    },
    terms:{
        type:Boolean,
        default: true,
        required:true
    },
    otp :{
        type: String ,
    },
},{timestamps: true})

export const userModel = mongoose.model('User', userSchema)