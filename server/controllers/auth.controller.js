import { loginService, registerService } from "../services/auth.service.js"

export const registerUser = async (req, res) => {
    try {
        const data = await registerService(req.body)
        res.status(200).json({
            success: true,
            message: 'registeration successful',
            data: data
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'registration unsuccessful',
            data: error.message
        })
    }
}

export const loginUser = async (req, res) => {
    try {
        const data = await loginService(req.body)

        res.cookie(
            'token',
            data.token, {
            httpOnly: true,
            sameSite: 'lax',
            maxAge: 7 * 24 * 60 * 60
                * 1000
        }
        )

        res.status(200).json({
            success: true,
            message: 'login successful',
            data: data
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'login unsuccessful',
            data: error.message
        })
    }
}