import { Controller, Post, Body, Get } from '@nestjs/common';
import { TelephonyService } from './telephony.service';

@Controller('telephony')
export class TelephonyController {
  constructor(private svc: TelephonyService) {}

  @Post('config')
  set(@Body() b: { territoryId: string; cfg: any }) {
    return this.svc.setConfig(b.territoryId, b.cfg);
  }

  @Get('config')
  get() {
    return { ok: true };
  }
}