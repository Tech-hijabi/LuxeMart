import mongoose from 'mongoose'

const orderItemSchema = new mongoose.Schema({
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'product',
        required: true
    },
    quantity: {
        type: Number,
        required: true
    },
    price: { // price of a single product at the time of order
        type: Number,
        required: true
    },
    totalItemPrice: { // quantity × price
        type: Number,
        required: true
    }
})

const orderSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },
    products: [orderItemSchema], // same structure as cart items
    totalOrderPrice: { // total sum of all products
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
        default: 'pending'
    },
    paymentStatus: {
        type: String,
        enum: ['unpaid', 'paid', 'refunded'],
        default: 'unpaid'
    },
    shippingAddress: {
        street: String,
        city: String,
        state: String,
        country: String
    }
}, { timestamps: true });

const Order = mongoose.model('order', orderSchema)
export default Order