import Cart from '../../models/cartSchema.js'

export const editCart = async (req, res) => {
    //types can be "increase" or "decrease"
    const { productId, type } = req.body
    if (!productId || !type) {
        res.status(400).json({ message: "Please provide all fields" })
        return
    }
    const userid = req.user._id
    try {
        //check for users cart
        const cart = await Cart.findOne({ userId: userid })
        if (!cart) {
            res.status(400).json({ message: "Cart not found" })
            return
        }
        //check for the specific item in the products array
        const existingCartItem = cart.products.find(item => item.productId.toString() === productId)
        if (type === "increase") {
            existingCartItem.quantity += 1
        }
        else if (type === "decrease" && existingCartItem.quantity > 1) {
            existingCartItem.quantity -= 1
        }
        else {
            res.status(400).json({ message: "type can be either increase or decrease" })
            return
        }
        //calculate the updated total price for each item
        cart.products.forEach(item => {
            item.totalItemPrice = item.price * item.quantity
        })
        //calculate the updated total price for all the item in the cart
        cart.totalCartPrice = cart.products.reduce((sum, item) => sum + item.totalItemPrice, 0)

        //save both the new or existing cart
        await cart.save()
        await cart.populate('products.productId')
        res.status(200).json(cart)
    }
    catch (err) {
        res.status(500).json({ error: err.message })
    }
}