import { userModel } from "../models/userModels.js"
import bcrypt from 'bcrypt'
import otpGenerator from 'otp-generator'
import { sendOTP } from "../extra/sentOtp.js"




export const registerUser = async (req, res) => {
    // get the data from the frontend
   const {role,f_name,l_name,email,password,country,mails,terms} = req.body
   // check to see the fields are added

   if(!role || !f_name || !l_name || !email || !password || !country ){
        res.status(400)
        throw new Error("Please fill all the fields")

}
// checked if the user already exists
let userExists = await userModel.findOne({
    email
})
if(userExists){
    res.status(400)
    throw new Error("User email is already exists")
}
// secure the password
let hashedPassword = await bcrypt.hash(password, 10)

// generate the otp
let otp = otpGenerator.generate(6, { upperCaseAlphabets:false, upperCase: false, specialChars: false, alphabets: false, digits: true, lowerCaseAlphabets: false })

// send email with the otp
sendOTP(email, otp)

// create the user
// we will save the user in the database with the otp
let createdUser = await userModel.create({
 role, f_name, l_name, email, password : hashedPassword, country, mails, terms, otp 
 
})
res.send(createdUser )
}
