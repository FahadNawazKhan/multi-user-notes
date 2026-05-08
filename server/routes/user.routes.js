import express from 'express'

const userRouer = express.Router()

userRouer.get('/',userMiddleware,userController)