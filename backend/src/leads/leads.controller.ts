import {
  Controller,
  Post,
  Body,
  Get,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import { LeadsService } from './leads.service';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('leads')
export class LeadsController {
  constructor(private svc: LeadsService) {}

  @Post('create')
  create(@Body() dto: any) {
    return this.svc.create(dto);
  }

  @Post('bulk-import')
  @UseInterceptors(FileInterceptor('file'))
  async bulkImport(@UploadedFile() file: Express.Multer.File) {
    return this.svc.bulkImport(file.buffer.toString());
  }

  @Get()
  findAll() {
    return this.svc.findAll();
  }
}