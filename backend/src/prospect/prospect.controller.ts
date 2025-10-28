import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Query, UseInterceptors, UploadedFile, BadRequestException } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ProspectService } from './prospect.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateProspectDto, UpdateProspectDto } from './prospect.dto';

@Controller('prospects')
@UseGuards(JwtAuthGuard)
export class ProspectController {
  constructor(private readonly prospectService: ProspectService) {}

  @Post()
  create(@Body() createProspectDto: CreateProspectDto) {
    return this.prospectService.create(createProspectDto);
  }

  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  async uploadFile(@UploadedFile() file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }
    return this.prospectService.uploadFile(file);
  }

  @Get()
  findAll(@Query('assignedUserId') assignedUserId?: string) {
    return this.prospectService.findAll(assignedUserId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.prospectService.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateProspectDto: UpdateProspectDto) {
    return this.prospectService.update(id, updateProspectDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.prospectService.remove(id);
  }
}