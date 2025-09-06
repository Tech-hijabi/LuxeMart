import mongoose from 'mongoose'


const productSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref :'user'
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref :'category',
        required: true
    },
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
    },
    price: {
        type: Number,
        required: true
    },
    size: {
        type: String,
        required: true
    },
    color: {
        type: String,
        required: true
    },
    stock: {
        type: String,
        required: true,
        default: 0
    }
}, {timestamps: true})

const Product = mongoose.model('product', productSchema)
export default Product