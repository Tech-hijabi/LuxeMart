import Category from '../../models/categorySchema.js'
import Product from '../../models/productSchema.js'
 

export const postProduct = async (req, res) => {
    const { name, price, size, color, stock, category } = req.body
    const requestId = req.user._id
    if (!name || !price || !size || !color || !stock || !category) {
        return res.status(400).json({ message: 'Please provide all required fields' })
    }
    try {
        //check if category id exists
        const existingCategory = await Category.findById(category)
        if (!existingCategory) {
            return res.status(404).json({ message: 'Category not found' })
        }
        //requesting the userId that has been authorized inside the productcontroller
        const product = new Product({...req.body, userId: requestId})
        await product.save()
        await product.populate('category')
        res.status(201).json(product)
    }
    catch (err) {
        console.log(err.message)
        res.status(500).json({ errmessage: err.message })
    }
}