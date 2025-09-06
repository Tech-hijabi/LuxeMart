import jwt from 'jsonwebtoken'

export const getToken = (id, role) => {
    return jwt.sign({id, role}, process.env.JWT_SECRET, {expiresIn: '60m'})
}