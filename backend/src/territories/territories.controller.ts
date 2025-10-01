import { Controller, Post, Body, Get } from '@nestjs/common';
import { TerritoriesService } from './territories.service';

@Controller('territories')
export class TerritoriesController {
  constructor(private svc: TerritoriesService) {}

  @Post()
  create(@Body() dto: any) {
    return this.svc.create(dto);
  }

  @Get()
  findAll() {
    return this.svc.findAll();
  }
}