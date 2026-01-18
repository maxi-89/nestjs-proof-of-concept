export class UserNotFoundError extends Error {
  constructor(userId: string) {
    super(`Usuario con ${userId} no encontrado`);
    this.name = 'UserNotFoundError';
  }
}
