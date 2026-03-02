import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { UsersService, User } from './users.service';

type UserWithoutPassword = Omit<User, 'password'>;

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get()
  @ApiOperation({ summary: 'Get all users (admin only)' })
  @ApiResponse({ status: 200, description: 'List of users' })
  findAll(): UserWithoutPassword[] {
    const users = this.usersService.getAll();
    const result: UserWithoutPassword[] = [];
    for (const u of users) {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { password: _p, ...user } = u;
      result.push(user);
    }
    return result;
  }
}
