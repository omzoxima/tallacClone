import { Controller, Post, Body, Get, Req, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { Role } from './user.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('users')
export class UsersController {
  constructor(private users: UsersService) {}

  @Post('create-invite')
  @UseGuards(JwtAuthGuard)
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
    @Req() req: any
  ) {
    const userRole = req.user?.role;
    const userId = req.user?.userId;
    
    // Check if user has permission to create invites
    if (userRole === 'corporate_admin' || userRole === 'territory_admin') {
      return this.users.createInvite(body, userId, userRole);
    } else {
      throw new Error('Insufficient permissions to create user invites');
    }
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
  @UseGuards(JwtAuthGuard)
  async list(@Req() req: any) {
    const role = req.user?.role;
    const userId = req.user?.userId;
    return this.users.findAll(role, userId);
  }

  @Get('dashboard-stats')
  @UseGuards(JwtAuthGuard)
  async getDashboardStats(@Req() req: any) {
    const role: string = req.user?.role;
    const userId: string = req.user?.userId;
    return this.users.getDashboardStats(role, userId);
  }
}