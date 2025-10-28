import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Territory } from './territory.entity';
import { TerritoriesService } from './territories.service';
import { TerritoriesController } from './territories.controller';
// Removed unused modules
import { CompanyModule } from '../company/company.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Territory]),
    CompanyModule,
  ],
  providers: [TerritoriesService],
  controllers: [TerritoriesController],
  exports: [TerritoriesService],
})
export class TerritoriesModule {}
