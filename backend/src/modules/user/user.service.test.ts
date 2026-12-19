import argon2 from 'argon2'
import { describe, expect, it, vi } from 'vitest'
import { EmailAlreadyRegisteredError } from './user.errors'
import type { NewUser, UserRepository } from './user.repository'
import { UserService } from './user.service'

const input = {
  email: 'teste@exemplo.com',
  password: 'uma-senha-bem-longa',
}

describe('UserService', () => {
  it('salva um hash da senha e retorna apenas os dados públicos', async () => {
    const create = vi.fn(async (user: NewUser) => ({
      id: 'user-1',
      email: user.email,
    }))
    const repository: UserRepository = {
      existsByEmail: async () => false,
      create,
    }

    const result = await new UserService(repository).create(input)

    expect(result).toEqual({ id: 'user-1', email: input.email })
    const savedUser = create.mock.calls[0]?.[0]
    expect(savedUser).toBeDefined()
    expect(savedUser?.passwordHash).not.toBe(input.password)
    expect(await argon2.verify(savedUser!.passwordHash, input.password)).toBe(true)
  })

  it('rejeita email já cadastrado', async () => {
    const create = vi.fn(async () => ({ id: 'user-1', email: input.email }))
    const repository: UserRepository = {
      existsByEmail: async () => true,
      create,
    }

    await expect(new UserService(repository).create(input)).rejects.toBeInstanceOf(
      EmailAlreadyRegisteredError,
    )
    expect(create).not.toHaveBeenCalled()
  })
})
