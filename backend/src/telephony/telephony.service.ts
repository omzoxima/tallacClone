import { Injectable } from '@nestjs/common';

@Injectable()
export class TelephonyService {
  private store: Record<string, any> = {};

  setConfig(territoryId: string, cfg: any) {
    this.store[territoryId] = cfg;
    return this.store[territoryId];
  }

  getConfig(territoryId: string) {
    return this.store[territoryId];
  }
}