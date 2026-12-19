import type { Request, Response } from 'express'
import { EmailAlreadyRegisteredError } from './user.errors'
import { createUserSchema } from './user.schema'
import { UserService } from './user.service'

export class UserController {
  constructor(private readonly users: UserService) {}

  create = async (req: Request, res: Response) => {
    const result = createUserSchema.safeParse(req.body)

    if (!result.success) {
      return res.status(400).json({
        error: 'Invalid user data',
        issues: result.error.issues.map((issue) => ({
          field: issue.path.join('.'),
          message: issue.message,
        })),
      })
    }

    try {
      const user = await this.users.create(result.data)
      return res.status(201).json(user)
    } catch (error) {
      if (error instanceof EmailAlreadyRegisteredError) {
        return res.status(409).json({ error: error.message })
      }

      throw error
    }
  }
}
