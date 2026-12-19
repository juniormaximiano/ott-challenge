import { describe, expect, it } from 'vitest'
import { createUserSchema } from './user.schema'

describe('createUserSchema', () => {
  it('normaliza um email válido', () => {
    const data = createUserSchema.parse({
      email: '  TESTE@EXEMPLO.COM  ',
      password: 'uma-senha-bem-longa',
    })

    expect(data.email).toBe('teste@exemplo.com')
  })

  it('rejeita email inválido', () => {
    const result = createUserSchema.safeParse({
      email: 'email-invalido',
      password: 'uma-senha-bem-longa',
    })

    expect(result.success).toBe(false)
  })

  it('rejeita senha curta', () => {
    const result = createUserSchema.safeParse({
      email: 'teste@exemplo.com',
      password: 'curta',
    })

    expect(result.success).toBe(false)
  })
})
