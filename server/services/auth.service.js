
import { User } from "../models/User.js";
import { comparePassword, hashPassword } from "../utils/bcrypt.utils.js";
import { generateToken } from "../utils/jwt.utils.js";

export const registerService = async ({ fullname, email, password }) => {
    const existingUser = await User.findOne({ email })
    if (existingUser) {
        throw new Error('User Already Exists')
    }
    const hashedpass = await hashPassword(password)
    const user = await User.create({ fullname, email, password: hashedpass })

    return {
        userId: user._id
    }

}

export const loginService = async ({ email, password }) => {
    const user = await User.findOne({ email })
    if (!user) {
        throw new Error('Invalid Credentials')
    }
    const isMatch = await comparePassword(password, user.password)
    if (!isMatch) {
        throw new Error('Invalid Credentials')
    }

    const token = generateToken(user._id)

    return {
        token,
        userId : user._id
    }
}