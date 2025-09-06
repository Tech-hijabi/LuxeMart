import bcrypt from "bcryptjs"
import User from "../../models/userSchema.js"
import { getToken } from "../../jsonWebToken/genToken.js"
import { sendMail, generateOTP } from "../../utils/sendEmail.js"

export const loggingIn = async (req, res) => {
    const {email, password} = req.body
    if (!email || !password) {
        res.status(400).json({ message: 'Please provide all required fields' })
        return
    }
    try {
        const user = await User.findOne({ email })
        if (!user) {
            res.status(400).json({ message: 'User not found, please register' })
            return
        }
        if (!user.isVerified) return res.status(400).json({ message: "OTP is not verified" })

        const comparedPassword = await bcrypt.compare(password, user.password)
        if (!comparedPassword) {
            res.status(401).json({ message: 'Invalid credentials' })
            return
        }
        const token = getToken(user._id, user.role)
        return res
        .cookie('accessToken', token, { httpOnly: true, sameSite: 'strict' })
        .status(200)
        .json({ message: 'User logged in successfully', token: token })
    }
    catch (err) {
        res.status(500).json({ error: err.message })
    }
}

//Request for password reset
export const passwordResetReq = async (req, res) => { 
    const { email } = req.body
    try {
        const user = await User.findOne({ email })
        if (!user) {
            res.status(400).json({ message: "User not found, register to continue" })
            return
        }
           
        const { token, otpExpires } = generateOTP()
        user.passwordResetToken = token
        user.passwordResetExpires = otpExpires
        await user.save()
         
        await sendMail({
            mailFrom: `Ecommapis ${process.env.EMAIL_USER}`,
            mailTo: email,
            subject: 'Password Reset Request',
            body:`
                <p>click on this link to reset your password</p>
                <a href="https://localhost:2000/password/reset/${token}">Reset Password</a>
            `
        })
        res.status(200).json({ message: "Password reset request sent successfully" })
    }
    catch (err) {
        console.log({error: err.message})
    }
}


//Reset the password
export const passwordReset = async (req, res) => { 
    const { token, newPassword } = req.body
    try {
        const user = await User.findOne({ passwordResetToken: token, passwordResetExpires: { $gt: Date.now() } })
        if (!user) {
            return res.status(400).json({ message: "Invalid or Expired Password Reset Token" })
        }
        user.password = bcrypt.hashSync(newPassword, 10)
        user.passwordResetToken = undefined
        user.passwordResetExpires = undefined

        await user.save()
        res.status(200).json({ message: "Password reset is successful, proceed to login" })  
    }
    catch (err) {
        console.log({error: err.message})
    }
}


export const loggingOut = async (req, res) => {
    res.clearCookie('accessToken', { httpOnly: true, secure: false, sameSite: 'lax' })
    res.status(200).json({ message: 'User logged out succesfully' })
}