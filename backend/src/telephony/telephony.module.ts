import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TelephonyService } from './telephony.service';
import { TelephonyController } from './telephony.controller';
import { TelephonyLine } from './telephony.entity';

@Module({
  imports: [TypeOrmModule.forFeature([TelephonyLine])],
  providers: [TelephonyService],
  controllers: [TelephonyController],
  exports: [TelephonyService],
})
export class TelephonyModule {}
