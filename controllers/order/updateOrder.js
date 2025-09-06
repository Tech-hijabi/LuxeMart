import Order from '../../models/orderSchema.js'

export const updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body
        //the order id from url path
        const { id } = req.params

        //check if order is pending
        const order = await Order.findById(id)
        if (!order) {
            return res.status(404).json({ message: 'Order not found' })
        }

        //update the status
        order.status = status
        await order.save()

        res.status(200).json({ message: 'Order status updated successfully', order })
    }
    catch (err) {
        res.status(500).json({ error: err.message })
    }
}