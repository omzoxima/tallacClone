import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TelephonyLine, LineType } from './telephony.entity';

@Injectable()
export class TelephonyService {
  constructor(
    @InjectRepository(TelephonyLine) private telephonyRepo: Repository<TelephonyLine>,
  ) {}

  async create(data: Partial<TelephonyLine>) {
    const line = this.telephonyRepo.create(data);
    return this.telephonyRepo.save(line);
  }

  async findAll() {
    return this.telephonyRepo.find({
      relations: ['assignedUser', 'territory']
    });
  }

  async findByUser(userId: string) {
    return this.telephonyRepo.find({
      where: { assignedUserId: userId },
      relations: ['territory']
    });
  }

  async findByTerritory(territoryId: string) {
    return this.telephonyRepo.find({
      where: { territoryId },
      relations: ['assignedUser']
    });
  }

  async findOne(id: string) {
    return this.telephonyRepo.findOne({
      where: { id },
      relations: ['assignedUser', 'territory']
    });
  }

  async update(id: string, data: Partial<TelephonyLine>) {
    await this.telephonyRepo.update(id, data);
    return this.findOne(id);
  }

  async delete(id: string) {
    await this.telephonyRepo.delete(id);
  }

  async assignToUser(lineId: string, userId: string) {
    return this.update(lineId, { assignedUserId: userId });
  }

  async unassignFromUser(lineId: string) {
    return this.update(lineId, { assignedUserId: undefined });
  }

  // Legacy methods for backward compatibility
  private store: Record<string, any> = {};

  setConfig(territoryId: string, cfg: any) {
    this.store[territoryId] = cfg;
    return this.store[territoryId];
  }

  getConfig(territoryId: string) {
    return this.store[territoryId];
  }
}