import express from 'express'
import { authMiddleware } from '../middlewares/auth.middleware.js'

const userRouter = express.Router()


userRouter.use(authMiddleware)
userRouter.get('/',userMiddleware,userController)