import { 
  Controller, 
  Post, 
  Body, 
  Get, 
  Put, 
  Delete, 
  Param, 
  UseInterceptors, 
  UploadedFile, 
  UseGuards,
  BadRequestException,
  Request
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { TerritoriesService } from './territories.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Role } from '../users/user.entity';

@Controller('territories')
@UseGuards(JwtAuthGuard)
export class TerritoriesController {
  constructor(private svc: TerritoriesService) {}

  @Post()
  create(@Body() dto: any, @Request() req: any) {
    // Only corporate admin can set uniqueId
    if (dto.uniqueId && req.user.role !== Role.CORPORATE) {
      throw new BadRequestException('Only corporate admins can set unique ID');
    }
    return this.svc.create(dto);
  }

  @Get()
  findAll(@Request() req: any) {
    const role: string = req.user?.role;
    const userId: string = req.user?.userId;
    return this.svc.findAll(role, userId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.svc.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: any, @Request() req: any) {
    // Only corporate admin can update uniqueId
    if (dto.uniqueId && req.user.role !== Role.CORPORATE) {
      throw new BadRequestException('Only corporate admins can update unique ID');
    }
    return this.svc.update(id, dto);
  }

  @Delete(':id')
  delete(@Param('id') id: string, @Request() req: any) {
    // Only corporate admin can delete
    if (req.user.role !== Role.CORPORATE) {
      throw new BadRequestException('Only corporate admins can delete territories');
    }
    return this.svc.delete(id);
  }

  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  async uploadFile(@UploadedFile() file: Express.Multer.File, @Request() req: any) {
    // Only corporate admin can upload
    if (req.user.role !== Role.CORPORATE) {
      throw new BadRequestException('Only corporate admins can upload territory files');
    }

    if (!file) {
      throw new BadRequestException('No file uploaded');
    }

    return this.svc.uploadFile(file);
  }

  @Post(':id/assign-owners')
  async assignOwners(@Param('id') id: string, @Body('userIds') userIds: string[], @Request() req: any) {
    if (req.user.role !== Role.CORPORATE) {
      throw new BadRequestException('Only corporate admins can assign owners');
    }
    if (!Array.isArray(userIds) || userIds.length === 0) {
      throw new BadRequestException('userIds array is required');
    }
    return this.svc.assignOwners(id, userIds);
  }
}