import { Injectable } from '@nestjs/common';

@Injectable()
export class KpiService {
  async getSummary() {
    return {
      leads: 1234,
      conversions: 123,
      activities: 4321,
    };
  }
}