import Order from '../../models/orderSchema.js'

export const getOrderById = async (req, res) => {
  try {
        const { id } = req.params

        // Populating product, category and user info
        const order = await Order.findById(id)
            .populate({
                path: 'products.productId',
                populate: {
                    path: 'category',
                    select: 'name'
                },
                select: 'name price size color category'
            })
            .populate('userId', 'name email')

        if (!order) {
            return res.status(404).json({ error: 'Order not found' })
        }

        res.status(200).json(order)
    }
    catch (err) {
        res.status(500).json({ error: err.message })
    }
}



//Only an Admin can carry out this function
export const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
        .populate('userId', 'name email')
        .populate({
            path: 'products.productId',
            populate: {
                path: 'category',
                select: 'name'
            },
            select: 'name price size color category'
        })

        res.status(200).json(orders)
    }
    catch (err) {
        res.status(500).json({ error: err.message })
    }
}