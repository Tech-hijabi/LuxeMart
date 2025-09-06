import Cart from '../../models/cartSchema.js'
import Order from '../../models/orderSchema.js'

// Create a new order from the cart
export const placeOrder = async (req, res) => {
    try {
        const { userId, street, city, state, country } = req.body
        const shippingAddress = { street, city, state, country }

    //find user's cart
    const cart = await Cart.findOne({ userId }).populate('products.productId')
    if (!cart) {
        return res.status(404).json({ error: 'Cart not found' })
    }

    //create product array for the order
    const orderProducts = cart.products.map(item => ({
        productId: item.productId._id,
        quantity: item.quantity,
        price: item.price,
        totalItemPrice: item.totalItemPrice
    }))

    //This creates the order
    const order = new Order({
        userId: cart.userId,
        products: orderProducts,
        totalOrderPrice: cart.totalCartPrice,
        shippingAddress,
        status: 'pending',
        paymentStatus: 'unpaid'
    })

    await order.save()

    //empty the cart after successfully placing an order
    cart.items = []
    await cart.save()

    return res.status(201).json({ message: 'Order created successfully', order})
    }
    catch (err) {
        res.status(500).json({ error: err.message })
    }
}