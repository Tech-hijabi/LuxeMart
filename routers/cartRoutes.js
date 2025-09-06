import router from 'express'

const cartRoute = router()
import {
    createCart,
    getCart,
    editCart,
    deleteCart,
    deleteACartProduct
} from '../controllers/carts/cartBarrel.js'
import { authMiddleware } from '../middlewares/authMiddleware.js'

cartRoute
.post('/cart/create/:productId', authMiddleware, createCart)
.get('/carts', authMiddleware, getCart)
.put('/cart/update', authMiddleware, editCart)
.delete('/cart/delete', authMiddleware, deleteCart)
.delete('/cart/item/:id', authMiddleware, deleteACartProduct)


export default cartRoute