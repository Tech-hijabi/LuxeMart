import Cart from '../../models/cartSchema.js'

export const deleteCart = async (req, res) => {
    try {
        const cart = await Cart.findOne({ userId: req.user._id })
        if (!cart) {
            res.status(400).json({ message: "Cart not found" })
            return
        }
        cart.products = []
        cart.totalCartPrice = 0
        await cart.save()
        res.status(204).json({message: 'Cart emptied successfully'})
    }
    catch (err) {
        res.status(500).json({ error: err.message })
    }
}


//delete only a particular product in the cart
export const deleteACartProduct = async (req, res) => {
    try {
        const userid = req.user._id
        const { productId } = req.params.id

        let cart = await Cart.findOne({ userId: userid })
        if (!cart) {
            return res.status(404).json({ message: 'Cart not found' })
        }

        cart.products = cart.products.filter(item => item.product.toString() !== productId)

        await cart.save()
        res.status(204).json({ message: 'Product deleted Successfully'})
    }
    catch (err) {
        res.status(500).json({ error: err.message })
    }
}