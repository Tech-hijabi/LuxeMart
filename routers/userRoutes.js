import router from 'express'

const userRoute = router()

import {
    registerUser,
    getUsers,
    getAUser,
    updateUser,
    updateUserProfile,
    deleteUser
} from '../controllers/users/userBarrel.js'
import { authMiddleware } from '../middlewares/authMiddleware.js'

userRoute
//create route
.post('/user/register', registerUser)
//read route
.get('/users', authMiddleware, getUsers)
.get('/user/:id', authMiddleware, getAUser)
//update route
.put('/user/update/:id', authMiddleware, updateUser)
.put('/userProfile/update/:id', authMiddleware, updateUserProfile)
//delete route
.delete('/user/delete/:id', authMiddleware, deleteUser)

export default userRoute