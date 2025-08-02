import nodemailer from 'nodemailer'


export const sendOTP = (email, otp)=>{

    
// send otp -> mail service

// configration for mail service

let transport = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'kking525355@gmail.com ',
        pass: 'onazjixegwkfvxnw'
    }

})

// options for mail service
let mailOptions = {
    subject: 'OTP Verification',
    from:'kking525355@gmail.com',
    to: email,
    html:` 
            <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>OTP Verification</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: Arial, sans-serif;
        }

        body {
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            background: #f5f7fa;
        }

        .container {
            background: white;
            max-width: 400px;
            width: 100%;
            border-radius: 10px;
            overflow: hidden;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        }

        .header {
            background: linear-gradient(90deg, #4facfe, #00f2fe);
            color: white;
            padding: 1.5rem;
            text-align: center;
        }

        .header h2 {
            font-size: 1.5rem;
            margin-bottom: 0.5rem;
        }

        .header p {
            font-size: 0.9rem;
            opacity: 0.9;
        }

        .content {
            padding: 2rem;
            text-align: center;
        }

        .otp-code {
            font-size: 2rem;
            font-weight: bold;
            color: #333;
            margin: 1rem 0;
            letter-spacing: 5px;
        }

        .info {
            color: #666;
            font-size: 0.9rem;
            margin-bottom: 1.5rem;
            line-height: 1.4;
        }

        .verify-btn {
            background: #4facfe;
            color: white;
            border: none;
            padding: 0.8rem 2rem;
            border-radius: 25px;
            font-size: 1rem;
            cursor: pointer;
            width: 100%;
            transition: background 0.3s ease;
        }

        .verify-btn:hover {
            background: #3a94e2;
        }

        .footer {
            text-align: center;
            padding: 1rem;
            font-size: 0.7rem;
            color: #999;
        }

        @media (max-width: 480px) {
            .header h2 {
                font-size: 1.2rem;
            }
            .otp-code {
                font-size: 1.5rem;
            }
            .content {
                padding: 1.5rem;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h2>Verify Your Account</h2>
            <p>Secure your account with this one-time code</p>
        </div>
        <div class="content">
            <div class="otp-code">
            ${otp}
            </div>
            <p class="info">Please use this code to verify your email address. This OTP is valid for the next 10 minutes.</p>
            <button class="verify-btn">Verify Now</button>
        </div>
        <div class="footer">
            &copy; 2025 Your Company Name. All rights reserved.
        </div>
    </div>
</body>
</html>  `
}

// send the mail

let sentMail =  transport.sendMail(mailOptions, (err, info)=>{
        try {
            console.log("Mail sent successfully")
        } catch (error) {
            console.log('Error sending mail:', error)
            res.status(500).send("Error sending mail")
        }
})

setTimeout( async ()=>{
    // find the user with the email
    let user= await userModel.findOne({email})

    if(!user){
        res.status(404)
        throw new Error("Invalid email address")
    }
    
        user.otp = null
        await user.save()
   

},600000)
}