import Category from '../../models/categorySchema.js'

export const createCategory = async (req, res) => {
    try {
        //destructured the category name from the req.body
        const { name } = req.body
        //slug converts the original category name into URL-friendly
        const slug = name.toLowerCase().replace(/\s+/g, '-') //replaces all whitespaces with hyphen

        //prevents duplicate categories
        const existingCat = await Category.findOne({ slug })
        if (existingCat) {
            return res.status(400).json({ message: 'Category already exists' })
        }    
        const category = new Category({ name, slug })
        await category.save()

        res.status(200).json(category)
    } 
    catch (err) {
        res.status(500).json({ error: err.message })
    }
}