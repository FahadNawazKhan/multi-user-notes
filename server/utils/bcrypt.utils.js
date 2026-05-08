import bcrypt from 'bcrypt'

export const hashPassword = async (password) => {
    return await bcrypt.hash(password, 12)
}

export const comparePassword = async (password, hashedpass) => {
    return await bcrypt.compare(password, hashedpass)
}

