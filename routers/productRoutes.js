import router from 'express'

const productRoute = router()
import {
    postProduct,
    getProducts,
    getProductById,
    editProduct,
    deleteProduct
} from '../controllers/products/productBarrel.js'
import { authMiddleware } from '../middlewares/authMiddleware.js'
import { adminMiddleware } from '../middlewares/adminMiddleware.js'

productRoute
//Only admins can create a product
.post('/product/create', authMiddleware, adminMiddleware, postProduct)
//Both admins and users can view available product
.get('/products', getProducts)
.get('/product/:id', getProductById)
//Only admins can edit and delete a product
.put('/product/update/:id', authMiddleware, adminMiddleware, editProduct)
.delete('/product/delete/:id', authMiddleware, adminMiddleware, deleteProduct)

export default productRoute