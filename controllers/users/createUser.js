import bcrypt from 'bcryptjs'
import User from '../../models/userSchema.js'
import { sendMail, generateOTP } from '../../utils/sendEmail.js'


export const registerUser = async (req, res) => {
    const { username, email, password, role, adminCode } = req.body
    if (!username || !email || !password) {
        res.status(400).json({ message: "Please provide all fields" })
        return
    }
    try {
        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists!'})
        }

        const { otp, otpExpires } = generateOTP()

        const salt = bcrypt.genSaltSync(10)
        const hashedPassword = bcrypt.hashSync(password, salt)

        let userRole = 'user'
        if (role === 'admin') {
            if (adminCode !== process.env.ADMIN_SECRET) {
                return res.status(405).json({ message: 'Invalid admin code' })
            }
            userRole = 'admin'
        }

        const user = new User({ 
            username,
            email,
            password: hashedPassword,
            role: userRole,
            otp,
            otpExpires,
            profile: { country: '', postalCode: '', Bio: '' }
        })
        await user.save()

        //send email to user
        try {
            const mailObj = {
            mailFrom: `LuxeMart ${process.env.EMAIL_USER}`,
            mailTo: email,
            subject: 'Successfully created an account',
            body:`
                <h1>Welcome to LuxeMart <strong>${username}</strong> 😍</h1>
                <p>Thank you for registering</p>
                <p>Here is your OTP ${otp}, kindly verify.</p>
                <p>After verification, proceed to browse through our collection of products.</p>
                <p>We hope you have a wonderful shopping experience.</p>
                `
            }
            const info = await sendMail(mailObj)
            console.log(info)
        }
        catch (error) {
            console.log(error)
        }

        res.status(200).json({message: 'User registration successful!'})
    }
    catch (err) {
        console.log('Unable to create user account', err)
        res.status(500).json({errmessage: err.message})
    }
}