import express from 'express'
import dotenv from 'dotenv'
import { dbconnect } from './config/dbconfig.js'
import { authRouter } from './routes/auth.routes.js'
import cors from 'cors'
import cookies from 'cookie-parser'
dotenv.config()

const server = express()
const PORT = process.env.PORT

server.use(express.json())
server.use(cors())
server.use(cookies())

server.use('/api/auth', authRouter)

server.use((req, res) => {
    res.send('ROUTE NOT FOUND')
})

dbconnect()

server.listen(PORT, () => {
    console.log('sever is running on port:', PORT);
})