import { Controller, Post, Body, Get, Req, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { Role } from './user.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('users')
export class UsersController {
  constructor(private users: UsersService) {}

  @Post('create-invite')
  async createInvite(
    @Body()
    body: {
      email: string;
      name?: string;
      phone?: string;
      location?: string;
      territory?: string;
      role?: Role;
    },
  ) {
    return this.users.createInvite(body);
  }

  @Post('set-password')
  async setPassword(
    @Body() body: { token: string; email: string; password: string },
  ) {
    return this.users.setPasswordFromInvite(
      body.token,
      body.email,
      body.password,
    );
  }

  @Post('change-password')
  @UseGuards(JwtAuthGuard)
  async changePassword(
    @Req() req: any,
    @Body() body: { currentPassword: string; newPassword: string },
  ) {
    const userId = req.user.userId;
    return this.users.changePassword(
      userId,
      body.currentPassword,
      body.newPassword,
    );
  }

  @Get()
  async list() {
    return this.users.findAll();
  }
}