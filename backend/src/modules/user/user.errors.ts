export class EmailAlreadyRegisteredError extends Error {
  constructor() {
    super('Email is already registered')
  }
}
