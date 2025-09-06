import express from 'express'
import cookieParser from 'cookie-parser'
import userRoute from './routers/userRoutes.js'
import authRoute from './routers/authRoutes.js'
import categoryRoute from './routers/categoryRoutes.js'
import productRoute from './routers/productRoutes.js'
import cartRoute from './routers/cartRoutes.js'
import orderRoute from './routers/orderRoutes.js'
import otpRoute from './routers/otpRoutes.js'
import connectdb from './database/mongodb.js'
import dotenv from 'dotenv'



dotenv.config()
connectdb()

const app = express()
const port = process.env.PORT

//App level middlewares
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(cookieParser())

//Routes
app.use('/api', userRoute)
app.use('/api', authRoute)
app.use('/api', categoryRoute)
app.use('/api', productRoute)
app.use('/api', cartRoute)
app.use('/api', orderRoute)
app.use('/api/otp', otpRoute)




app.listen(port, ()=> {
    console.log(`LuxeMart Server is running on port ${port}`)
})