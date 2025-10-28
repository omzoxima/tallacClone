import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CallLog } from './calllog.entity';
import { CreateCallLogDto, UpdateCallLogDto } from './calllog.dto';

@Injectable()
export class CallLogService {
  constructor(
    @InjectRepository(CallLog)
    private callLogRepository: Repository<CallLog>,
  ) {}

  async create(createCallLogDto: CreateCallLogDto): Promise<CallLog> {
    const callLog = this.callLogRepository.create(createCallLogDto as any);
    const saved = await this.callLogRepository.save(callLog);
    return Array.isArray(saved) ? saved[0] : saved;
  }

  async findAll(): Promise<CallLog[]> {
    return this.callLogRepository.find({
      select: ['id', 'callType', 'status', 'createdAt', 'userId', 'prospectId'],
      // Remove heavy relations for list view
    });
  }

  async findAllWithRelations(): Promise<CallLog[]> {
    return this.callLogRepository.find({
      relations: ['user', 'prospect'],
    });
  }

  async findAllByUser(userId: string): Promise<CallLog[]> {
    return this.callLogRepository.find({
      where: { userId },
      select: ['id', 'callType', 'status', 'createdAt', 'userId', 'prospectId'],
    });
  }

  async findAllByTerritory(territoryAdminId: string): Promise<CallLog[]> {
    // Get call logs for all users in the territory admin's territory
    return this.callLogRepository
      .createQueryBuilder('callLog')
      .leftJoin('callLog.user', 'user')
      .leftJoin('user.assignedTerritories', 'territory')
      .where('territory.territoryAdminId = :territoryAdminId', { territoryAdminId })
      .select(['callLog.id', 'callLog.callType', 'callLog.status', 'callLog.createdAt', 'callLog.userId', 'callLog.prospectId'])
      .getMany();
  }

  async findAllByManager(managerId: string): Promise<CallLog[]> {
    // Get call logs for sales reps under this manager
    return this.callLogRepository
      .createQueryBuilder('callLog')
      .leftJoin('callLog.user', 'user')
      .leftJoin('user.assignedTerritories', 'territory')
      .leftJoin('territory.territoryAdmin', 'territoryAdmin')
      .where('territoryAdmin.id = :managerId', { managerId })
      .andWhere('user.role = :role', { role: 'sales_representative' })
      .select(['callLog.id', 'callLog.callType', 'callLog.status', 'callLog.createdAt', 'callLog.userId', 'callLog.prospectId'])
      .getMany();
  }

  async getCallsTodayCount(userRole: string, userId: string): Promise<{ callsToday: number }> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    let query = this.callLogRepository
      .createQueryBuilder('callLog')
      .where('callLog.createdAt >= :today', { today })
      .andWhere('callLog.createdAt < :tomorrow', { tomorrow });

    if (userRole === 'corporate_admin') {
      // Corporate Admin sees all calls today
      // No additional filters needed
    } else if (userRole === 'business_head') {
      // Business Head sees calls from their territory admins
      query = query
        .leftJoin('callLog.user', 'user')
        .leftJoin('user.assignedTerritories', 'territory')
        .leftJoin('territory.territoryAdmin', 'territoryAdmin')
        .andWhere('territoryAdmin.businessHeadId = :userId', { userId });
    } else if (userRole === 'territory_admin') {
      // Territory Admin sees calls from their territory
      query = query
        .leftJoin('callLog.user', 'user')
        .leftJoin('user.assignedTerritories', 'territory')
        .andWhere('territory.territoryAdminId = :userId', { userId });
    } else if (userRole === 'territory_manager') {
      // Territory Manager sees calls from their sales reps
      query = query
        .leftJoin('callLog.user', 'user')
        .leftJoin('user.assignedTerritories', 'territory')
        .leftJoin('territory.territoryAdmin', 'territoryAdmin')
        .andWhere('territoryAdmin.id = :userId', { userId })
        .andWhere('user.role = :role', { role: 'sales_representative' });
    } else if (userRole === 'sales_representative') {
      // Sales Rep sees only their own calls
      query = query.andWhere('callLog.userId = :userId', { userId });
    }

    const count = await query.getCount();
    return { callsToday: count };
  }

  async findOne(id: string): Promise<CallLog> {
    const callLog = await this.callLogRepository.findOne({
      where: { id },
      relations: ['user', 'prospect'],
    });
    if (!callLog) {
      throw new Error('CallLog not found');
    }
    return callLog;
  }

  async update(id: string, updateCallLogDto: UpdateCallLogDto): Promise<CallLog> {
    await this.callLogRepository.update(id, updateCallLogDto as any);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.callLogRepository.delete(id);
  }
}