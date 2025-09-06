import User from '../../models/userSchema.js'
import { sendMail, generateOTP } from '../../utils/sendEmail.js'



export const verifyOTP = async (req, res) => {
    const { otp, email } = req.body
    
    try {
        const user = await User.findOne({ email })
        if (!user) {
            res.status(400).json({ message: "User not found, register to continue" })
            return
        }
        if (user.isVerified) return res.status(400).json({ message: "OTP is already verified" })
        if (user.otp !== otp) return res.status(400).json({ message: "OTP is incorrect" })
        if (user.otpExpires < Date.now()) return res.status(400).json({ message: "OTP has expired" })
        
        //verify otp
        user.otp = undefined
        user.otpExpires = undefined
        user.isVerified = true

        await user.save()
        res.status(200).json({ message: "OTP is verified, please proceed to login" })
    }
    catch (err) {
        res.status(500).json({error: err.message})
    }
}

export const resendOTP = async (req, res) => {
    const { email } = req.body
    try {
        const user = await User.findOne({ email })
        const { otp, otpExpires } = generateOTP()

        const time = Date.now()

        if (!user) {
            res.status(400).json({ message: "User not found, register to continue" })
            return
        }
        if (user.isVerified) return res.status(400).json({ message: "OTP is already verified" })
        if (time - user.lastOtpSentAt < 5 * 60 *1000 ) return res.status(400).json({ message: "You can only resend OTP after 5minutes" })
        
        user.otp = otp
        user.otpExpires = otpExpires
        user.lastOtpSentAt = time
        await user.save()
    
    await sendMail({
        mailFrom: `LuxeMart ${process.env.EMAIL_USER}`,
        mailTo: email,
        subject: 'Updated OTP',
        body:`
            <p>Here is your one-time verification code: ${otp}, proceed to verify</p>
          `
    })
        res.status(200).json({ message: "Successfully resent OTP" })
    } catch (err) {
        console.log({error: err.message})
    }
}