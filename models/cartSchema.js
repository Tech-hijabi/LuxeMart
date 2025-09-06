import mongoose from 'mongoose'

const cartItemSchema = new mongoose.Schema({
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'product'
    },
    quantity: {
        type: Number
    },
    totalItemPrice: {
        type: Number
    },
    price: {
        type: Number
    }
})

const cartSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user'
    },
   products: [cartItemSchema],
   totalCartPrice: {
        type: Number,
        required: true
    }
}, { timestamps: true })


const Cart = mongoose.model("cart", cartSchema)
export default Cart