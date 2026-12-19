import express, { type ErrorRequestHandler } from 'express'
import { UserController } from './modules/user/user.controller'
import { PrismaUserRepository } from './modules/user/user.repository'
import { UserService } from './modules/user/user.service'

export const app = express()
const userController = new UserController(new UserService(new PrismaUserRepository()))

app.use(express.json())

app.get('/health', (_req, res) => {
  return res.status(200).json({ status: 'ok' })
})

app.post('/users', userController.create)

const errorHandler: ErrorRequestHandler = (error: unknown, _req, res, _next) => {
  if (error instanceof SyntaxError && 'status' in error && error.status === 400) {
    res.status(400).json({ error: 'Invalid JSON' })
    return
  }

  res.status(500).json({ error: 'Internal server error' })
}

app.use(errorHandler)
