import Category from '../../models/categorySchema.js'

export const getCategories = async (req, res) => {
    try {
        const categories = await Category.find({});
        res.status(201).json(categories);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
}