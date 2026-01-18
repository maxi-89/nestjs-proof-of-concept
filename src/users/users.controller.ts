import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { UpdateUserDTO } from './DTO/update-user.dto';
import { CreateUserDTO } from './DTO/create-user.dto';

@Controller('/users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get()
  getAllUser(@Query('limit', ParseIntPipe) limit?: number | undefined) {
    return this.usersService.getAll(limit);
  }

  @Get('/:id')
  getUserByID(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.getByID(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  createUser(@Body() user: CreateUserDTO) {
    return this.usersService.create(user);
  }

  @Put()
  updateUser(@Body() user: UpdateUserDTO) {
    return this.usersService.update(user);
  }

  @Delete('/:id')
  deleteUser(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.delete(id);
  }
}
