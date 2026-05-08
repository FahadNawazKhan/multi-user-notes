// import jwt from "jsonwebtoken"
import { verifyToken } from "../utils/jwt.utils"
import dotenv from 'dotenv'
dotenv.config()

export const authMiddleware = (req, res, next) => {
    const token = req.cookies.token
    if (!token) {
        return res.status(401).json({ message: "Unauthorized" })
    }

    try {
        const decoded = verifyToken(token, process.env.SECRET_KEY)
        if (!decoded) {
            return res.status(401).json({ message: "Unauthorized" })

        }
        next()
    } catch (error) {
        return res.status(401).json({ message: "Invalid token" });
    }
}