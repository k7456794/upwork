import express from 'express'
import dotenv from 'dotenv'
dotenv.config()
import colors from 'colors'
import {userRouter} from './routes/userRouter.js'
import { errorHandler } from './middlewares/errorMiddleware.js'
import { connectDB } from './config/connectDB.js'

let port = process.env.PORT_NO





const app = express()
 
connectDB()

app.use(express.json())
app.use(express.urlencoded())
app.use('/api/users/', userRouter)

app.use(errorHandler)
app.listen(port, () => 
    console.log(colors.rainbow(`Server is running on port: ${port}`))
)