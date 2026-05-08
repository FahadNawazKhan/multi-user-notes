import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
dotenv.config()

export const generateToken = (userId) => {
    return jwt.sign({ userId }, process.env.SECRET_KEY, { expiresIn: '7d' })
}

export const verifyToken = (token) => {
    return jwt.verify(token, process.env.SECRET_KEY)
}