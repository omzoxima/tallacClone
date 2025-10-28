import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Territory } from './territory.entity';
import { Repository } from 'typeorm';
import { CompanyService } from '../company/company.service';
import * as XLSX from 'xlsx';

@Injectable()
export class TerritoriesService {
  constructor(
    @InjectRepository(Territory) private repo: Repository<Territory>,
    private companyService: CompanyService,
  ) {}

  create(dto: Partial<Territory>) {
    const t = this.repo.create(dto);
    return this.repo.save(t);
  }

  findAll(userRole?: string, userId?: string) {
    const query = this.repo.createQueryBuilder('territory');

    if (userRole === 'corporate_admin') {
      // Corporate admin can see all territories
      return query.getMany();
    } else if (userRole === 'business_head') {
      // Business head can see only territories assigned to their territory admins
      return query
        .leftJoin('territory.territoryAdmin', 'territoryAdmin')
        .where('territoryAdmin.businessHeadId = :userId', { userId })
        .getMany();
    } else if (userRole === 'territory_admin') {
      // Territory admin can see only their assigned territory
      return query
        .where('territory.territoryAdminId = :userId', { userId })
        .getMany();
    } else {
      // Territory manager and sales rep cannot see territories
      return [];
    }
  }

  async findByBusinessHead(businessHeadId: string) {
    // Find territories where the user is assigned as business head
    return this.repo.find({
      where: { territoryOwner: businessHeadId },
      select: ['id', 'name', 'status', 'region', 'createdAt']
    });
  }

  async findByTerritoryAdmin(territoryAdminId: string) {
    // Find territories where the user is assigned as territory admin
    return this.repo.find({
      where: { territoryManager: territoryAdminId },
      select: ['id', 'name', 'status', 'region', 'createdAt']
    });
  }

  findAllWithRelations() {
    return this.repo.find({
      relations: ['assignedUsers', 'assignedCompanies', 'telephonyLines'],
    });
  }

  findOne(id: string) {
    return this.repo.findOne({
      where: { id },
      relations: ['assignedUsers', 'assignedCompanies', 'telephonyLines'],
    });
  }

  update(id: string, dto: Partial<Territory>) {
    return this.repo.update(id, dto).then(() => this.findOne(id));
  }

  remove(id: string) {
    return this.repo.delete(id);
  }

  async delete(id: string) {
    return this.remove(id);
  }

  async uploadFile(file: Express.Multer.File) {
    return this.uploadTerritories(file);
  }

  async uploadTerritories(file: Express.Multer.File) {
    const results = {
      success: 0,
      errors: [] as string[],
      territories: [] as Territory[],
    };

    try {
      const workbook = XLSX.readFile(file.path);
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const data = XLSX.utils.sheet_to_json(worksheet);

      for (const row of data as any[]) {
        try {
          const territory = await this.create({
            name: row.territoryName || row.name,
            region: row.region,
            status: row.status || 'Active',
            territoryOwner: row.territoryOwner,
            mobile: row.mobile,
            address: row.address,
            territoryManager: row.territoryManager,
            email: row.email,
            mapAddress: row.mapAddress,
          });
          // Link zip codes if provided (expects comma-separated list in `zipCodes`)
          const zipCodesStr: string | undefined = (row.zipCodes || row['Zip Codes'] || '').toString();
          if (zipCodesStr && zipCodesStr.trim().length > 0) {
            const zipCodes = zipCodesStr
              .split(',')
              .map((z: string) => z.replace(/\s+/g, ''))
              .filter((z: string) => z.length > 0);
            await this.linkZipCodesToTerritory(territory.id, zipCodes);
          }
          
          results.success++;
          results.territories.push(territory);
        } catch (error) {
          results.errors.push(`Error creating territory: ${error}`);
        }
      }
    } catch (error) {
      results.errors.push(`File processing error: ${error}`);
    }

    return results;
  }

  private async linkZipCodesToTerritory(territoryId: string, zipCodes: string[]) {
    if (zipCodes.length === 0) return;
    const manager = this.repo.manager;
    // Fetch matching zipcode ids from existing zipcodes table
    const params = zipCodes.map((_, i) => `$${i + 1}`).join(',');
    const rows: Array<{ id: string; zipcode: string }> = await manager.query(
      `SELECT id, zipcode FROM zipcodes WHERE zipcode IN (${params})`,
      zipCodes,
    );
    if (!rows || rows.length === 0) return;
    // Insert into join table, avoid duplicates using ON CONFLICT
    for (const r of rows) {
      await manager.query(
        `INSERT INTO territory_zipcodes (id, "territoryId", "zipCodeId")
         VALUES (uuid_generate_v4(), $1, $2)
         ON CONFLICT ("territoryId", "zipCodeId") DO NOTHING`,
        [territoryId, r.id],
      );
    }
  }

  async assignOwners(territoryId: string, userIds: string[]) {
    if (!Array.isArray(userIds) || userIds.length === 0) return { inserted: 0 };
    const manager = this.repo.manager;
    let inserted = 0;
    for (const userId of userIds) {
      await manager.query(
        `INSERT INTO user_territories (id, "userId", "territoryId")
         VALUES (uuid_generate_v4(), $1, $2)
         ON CONFLICT DO NOTHING`,
        [userId, territoryId],
      );
      inserted++;
    }
    return { inserted };
  }
}