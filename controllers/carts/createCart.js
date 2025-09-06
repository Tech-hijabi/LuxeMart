import Product from '../../models/productSchema.js'
import Cart from '../../models/cartSchema.js'

export const createCart = async (req, res) => {
    const { productId } = req.params
    const userid = req.user._id
    try {
        //check if particular product is available
        const product = await Product.findById(productId)
        if (!product) {
            res.status(400).json({ message: "Product not found" })
            return
        }
        //create cart for user if cart is absent
        let cart = await Cart.findOne({ userId: userid })
        if (!cart) {
            cart = new Cart(
                {
                    userId: userid,
                    products: [
                        {
                            productId: product._id,
                            quantity: 1,
                            price: product.price,
                        }
                    ],
                }
            )
        }
        else {
            //check if item already exists in the cart
            const existingCartItem = cart.products.find(item => item.productId.toString() === productId)
            if (existingCartItem) {
                //if item exists, increase the quantity
                existingCartItem.quantity += 1
      
            }
            else {
                    cart.products.push({
                    productId: product._id,
                    quantity: 1,
                    price: product.price,
                })
            }
        }
        //calculate the total price for each item
        cart.products.forEach(item => {
            item.totalItemPrice = item.price * item.quantity
        })
        //calculate the total price for all the item in the cart
        cart.totalCartPrice = cart.products.reduce((sum, item) => sum + item.totalItemPrice, 0)
    
        //save both the new or existing cart
        await cart.save()
        await cart.populate('products.productId')

        res.status(201).json(cart)
    }
    catch (err) {
        res.status(500).json({ error: err.message })
    }
}