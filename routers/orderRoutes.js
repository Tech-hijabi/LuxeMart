import router from 'express'

const orderRoute = router()
import {
    placeOrder,
    getOrderById,
    getAllOrders,
    updateOrderStatus
} from '../controllers/order/orderBarrel.js'
import { authMiddleware } from '../middlewares/authMiddleware.js'
import { adminMiddleware } from '../middlewares/adminMiddleware.js'

orderRoute
.post('/order', authMiddleware, placeOrder)
.get('/invoice/:id', authMiddleware, getOrderById)

//Admin Route
.get('/orders', authMiddleware, adminMiddleware, getAllOrders)
.put('/update/status/:id', authMiddleware, adminMiddleware, updateOrderStatus)


export default orderRoute