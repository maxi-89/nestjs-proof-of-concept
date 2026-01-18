import { Injectable } from '@nestjs/common';
import { CreateUserDTO } from './DTO/create-user.dto';
import { UpdateUserDTO } from './DTO/update-user.dto';
import { NotFoundError } from 'rxjs';
import { UserNotFoundError } from './exceptions/UserNotFoundError';

export interface User {
  id: number;
  name: string;
  email: string;
  age: number;
}

@Injectable()
export class UsersService {
  private items: User[] = [];

  getAll(limit: number | undefined) {

  if (!limit || isNaN(limit) || limit <= 0) {
    return this.items;
  }
    return this.items.slice(0, limit);
  }

  getByID(id: number) {
    const userFound = this.items.find((item) => item.id === id);

    if (!userFound) {
      throw new UserNotFoundError(`Usuario con ${id} no encontrado`);
    }
    return userFound;
  }

  delete(id: number) {
    const index = this.items.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new UserNotFoundError(`Usuario con ${id} no encontrado`);
    }

    const deletedUser = this.items[index];
    this.items.splice(index, 1);
    return {
      message: 'Usuario Eliminado',
      user: deletedUser,
    };
  }

  update(user: UpdateUserDTO) {
    const index = this.items.findIndex((item) => item.id === user.id);

    if (index === -1) {
      throw new UserNotFoundError(`Usuario con ${user.id} no encontrado`);
    }

    this.items[index] = {
      ...this.items[index],
      ...user,
    };

    return this.items[index];
  }

  create(user: CreateUserDTO) {
    const userCreated = {
      id: this.items.length + 1,
      ...user,
    };
    this.items.push(userCreated);
    return userCreated;
  }
}
