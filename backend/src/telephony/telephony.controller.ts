import { Controller, Post, Body, Get, Put, Delete, Param, UseGuards, Request } from '@nestjs/common';
import { TelephonyService } from './telephony.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Role } from '../users/user.entity';

@Controller('telephony')
@UseGuards(JwtAuthGuard)
export class TelephonyController {
  constructor(private svc: TelephonyService) {}

  @Post()
  async create(@Body() data: any, @Request() req: any) {
    // Only territory admin and above can create telephony lines
    if (![Role.CORPORATE, Role.BUSINESS_HEAD, Role.TERRITORY_ADMIN].includes(req.user.role)) {
      throw new Error('Insufficient permissions');
    }
    return this.svc.create(data);
  }

  @Get()
  async findAll(@Request() req: any) {
    // Only Corporate Admin and Territory Admin can list all lines
    if (req.user.role === Role.CORPORATE || req.user.role === Role.TERRITORY_ADMIN) {
      return this.svc.findAll();
    }
    throw new Error('Insufficient permissions');
  }

  @Get('user/:userId')
  async findByUser(@Param('userId') userId: string, @Request() req: any) {
    // Users can only see their own lines
    if (req.user.role !== Role.CORPORATE && req.user.userId !== userId) {
      throw new Error('Insufficient permissions');
    }
    return this.svc.findByUser(userId);
  }

  @Get('territory/:territoryId')
  async findByTerritory(@Param('territoryId') territoryId: string, @Request() req: any) {
    // Corporate and Territory Admin can view by territory
    if (req.user.role === Role.CORPORATE || req.user.role === Role.TERRITORY_ADMIN) {
      return this.svc.findByTerritory(territoryId);
    }
    throw new Error('Insufficient permissions');
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.svc.findOne(id);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() data: any, @Request() req: any) {
    // Only territory admin and above can update
    if (![Role.CORPORATE, Role.BUSINESS_HEAD, Role.TERRITORY_ADMIN].includes(req.user.role)) {
      throw new Error('Insufficient permissions');
    }
    return this.svc.update(id, data);
  }

  @Delete(':id')
  async delete(@Param('id') id: string, @Request() req: any) {
    // Only territory admin and above can delete
    if (![Role.CORPORATE, Role.BUSINESS_HEAD, Role.TERRITORY_ADMIN].includes(req.user.role)) {
      throw new Error('Insufficient permissions');
    }
    return this.svc.delete(id);
  }

  @Post(':id/assign')
  async assignToUser(@Param('id') id: string, @Body() body: { userId: string }, @Request() req: any) {
    // Only territory admin and above can assign lines
    if (![Role.CORPORATE, Role.BUSINESS_HEAD, Role.TERRITORY_ADMIN].includes(req.user.role)) {
      throw new Error('Insufficient permissions');
    }
    return this.svc.assignToUser(id, body.userId);
  }

  @Post(':id/unassign')
  async unassignFromUser(@Param('id') id: string, @Request() req: any) {
    // Only territory admin and above can unassign lines
    if (![Role.CORPORATE, Role.BUSINESS_HEAD, Role.TERRITORY_ADMIN].includes(req.user.role)) {
      throw new Error('Insufficient permissions');
    }
    return this.svc.unassignFromUser(id);
  }

  // Legacy endpoints
  @Post('config')
  set(@Body() b: { territoryId: string; cfg: any }) {
    return this.svc.setConfig(b.territoryId, b.cfg);
  }

  @Get('config')
  get() {
    return { ok: true };
  }
}