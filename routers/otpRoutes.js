import router from 'express'
import { verifyOTP, resendOTP } from '../controllers/otp/verifyOTP.js'

const otpRoute = router()

otpRoute
    .post('/verify', verifyOTP)
    .post('/resend', resendOTP)


export default otpRoute
