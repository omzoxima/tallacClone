import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CallLog } from './calllog.entity';
import { CallLogService } from './calllog.service';
import { CallLogController } from './calllog.controller';

@Module({
  imports: [TypeOrmModule.forFeature([CallLog])],
  controllers: [CallLogController],
  providers: [CallLogService],
  exports: [CallLogService],
})
export class CallLogModule {}