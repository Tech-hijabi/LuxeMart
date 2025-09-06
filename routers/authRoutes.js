import router from 'express'
import { authMiddleware } from '../middlewares/authMiddleware.js'
import { loggingIn, passwordResetReq, passwordReset, loggingOut } from '../controllers/auth/authorization.js'

const authRoute = router()

authRoute
//login route
.post('/user/login', loggingIn)
//password reset route
.post('/password/resetRequest', passwordResetReq)
.post('/password/reset', passwordReset)
//logout route
.post('/user/logout', authMiddleware, loggingOut)

export default authRoute