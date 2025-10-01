import {
  Controller,
  Post,
  UseInterceptors,
  UploadedFile,
  Body,
  Req,
  Get,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { KnowledgeService } from './knowledge.service';

@Controller('knowledge')
export class KnowledgeController {
  constructor(private svc: KnowledgeService) {}

  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  async upload(
    @UploadedFile() file: Express.Multer.File,
    @Body() body: any,
    @Req() req: any,
  ) {
    const visible = body.visibleToRoles ? JSON.parse(body.visibleToRoles) : [];
    return this.svc.upload(
      file.buffer,
      { title: body.title || file.originalname, visibleToRoles: visible },
      req.user?.userId || 'system',
    );
  }

  @Get()
  findAll() {
    return this.svc.findAll();
  }
}