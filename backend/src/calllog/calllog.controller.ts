import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, ForbiddenException, Req } from '@nestjs/common';
import { CallLogService } from './calllog.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateCallLogDto, UpdateCallLogDto } from './calllog.dto';
import { Role } from '../users/user.entity';

@Controller('calllogs')
@UseGuards(JwtAuthGuard)
export class CallLogController {
  constructor(private readonly callLogService: CallLogService) {}

  @Post()
  create(@Body() createCallLogDto: CreateCallLogDto) {
    return this.callLogService.create(createCallLogDto);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  findAll(@Req() req: any) {
    const role: string = req.user?.role;
    const userId: string = req.user?.userId;

    // Only operational users can see call logs details
    if (role === 'territory_admin' || role === 'territory_manager' || role === 'sales_representative') {
      if (role === 'territory_admin') {
        // Territory Admin can see all call logs in their territory
        return this.callLogService.findAllByTerritory(userId);
      } else if (role === 'territory_manager') {
        // Territory Manager can see call logs of their sales reps
        return this.callLogService.findAllByManager(userId);
      } else {
        // Sales Rep can see only their own call logs
        return this.callLogService.findAllByUser(userId);
      }
    } else {
      // Corporate Admin and Business Head cannot see call logs details
      // They only see "Calls Today" count on dashboard
      return Promise.resolve([]);
    }
  }

  @Get('dashboard-stats')
  @UseGuards(JwtAuthGuard)
  async getDashboardStats(@Req() req: any) {
    const role: string = req.user?.role;
    const userId: string = req.user?.userId;

    // All users can see calls count for dashboard
    return this.callLogService.getCallsTodayCount(role, userId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.callLogService.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateCallLogDto: UpdateCallLogDto) {
    return this.callLogService.update(id, updateCallLogDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.callLogService.remove(id);
  }
}