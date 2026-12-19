import argon2 from 'argon2'
import type { CreateUserInput } from './user.schema'
import { EmailAlreadyRegisteredError } from './user.errors'
import type { PublicUser, UserRepository } from './user.repository'

export class UserService {
  constructor(private readonly users: UserRepository) {}

  async create(data: CreateUserInput): Promise<PublicUser> {
    if (await this.users.existsByEmail(data.email)) {
      throw new EmailAlreadyRegisteredError()
    }

    const passwordHash = await argon2.hash(data.password, {
      type: argon2.argon2id,
      memoryCost: 19 * 1024,
      timeCost: 2,
      parallelism: 1,
    })

    return this.users.create({ email: data.email, passwordHash })
  }
}
