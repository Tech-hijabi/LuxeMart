import User from '../../models/userSchema.js'

export const deleteUser = async (req, res) => {
    const { id } = req.params
    const {_id} = req.user
    if (id === _id) {
        try {
        const user = await User.findByIdAndDelete(id)
        if (!user) {
            return res.status(404).json({ message: 'No user found!' })
        }
        res.json({ message: 'User deleted successfully' })
        }
        catch(err) {
            console.log(err.message)
        }
    }
    else {
        return res.status(400).json({ message: 'Unauthorized, cannot delete user!' })
    }
}