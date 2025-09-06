import Product from '../../models/productSchema.js'

export const getProducts = async (req, res) => {
    try {
        const category = req.query.category
        let filter = {}
        if (category) {
            filter.category = category
        }

        const products = await Product.find(filter).populate('category')
        if (products.length > 0) {
            res.json(products)
        }
        else {
            return res.status(400).json({ message: 'Products not available'})
        }
    }    
    catch (err) {
        res.status(500).json({ error: err.message })
    }
}

export const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id).populate('category')
        if (!product) {
            return res.status(400).json({ message: 'Product not found' })
        }
        res.status(200).json(product)
    }
    catch (err) {
        res.status(500).json({ error: err.message })
    }
}


