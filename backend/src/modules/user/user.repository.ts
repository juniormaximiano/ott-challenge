import { prisma } from '../../lib/prisma'
import { EmailAlreadyRegisteredError } from './user.errors'

export type PublicUser = {
  id: string
  email: string
}

export type NewUser = {
  email: string
  passwordHash: string
}

export interface UserRepository {
  existsByEmail(email: string): Promise<boolean>
  create(user: NewUser): Promise<PublicUser>
}

export class PrismaUserRepository implements UserRepository {
  async existsByEmail(email: string): Promise<boolean> {
    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true },
    })

    return user !== null
  }

  async create(user: NewUser): Promise<PublicUser> {
    try {
      return await prisma.user.create({
        data: { email: user.email, password: user.passwordHash },
        select: { id: true, email: true },
      })
    } catch (error) {
      if (typeof error === 'object' && error !== null && 'code' in error && error.code === 'P2002') {
        throw new EmailAlreadyRegisteredError()
      }

      throw error
    }
  }
}
