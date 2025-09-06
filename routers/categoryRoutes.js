import router from 'express'

const categoryRoute = router()
import { createCategory, getCategories } from '../controllers/category/categoryBarrel.js'
import { authMiddleware } from '../middlewares/authMiddleware.js'
import { adminMiddleware } from '../middlewares/adminMiddleware.js'

categoryRoute
//Only an admin can create category
.post('/createProductCat', authMiddleware, adminMiddleware, createCategory)
//Both admin and users can view category
.get('/categories', authMiddleware, getCategories)

export default categoryRoute