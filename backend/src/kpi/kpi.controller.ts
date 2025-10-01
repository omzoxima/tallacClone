import { Controller, Get } from '@nestjs/common';
import { KpiService } from './kpi.service';

@Controller('kpi')
export class KpiController {
  constructor(private svc: KpiService) {}

  @Get('summary')
  get() {
    return this.svc.getSummary();
  }
}