import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Prospect } from './prospect.entity';
import { CreateProspectDto, UpdateProspectDto } from './prospect.dto';
import * as XLSX from 'xlsx';

@Injectable()
export class ProspectService {
  constructor(
    @InjectRepository(Prospect)
    private prospectRepository: Repository<Prospect>,
  ) {}

  async create(createProspectDto: CreateProspectDto): Promise<Prospect> {
    const prospect = this.prospectRepository.create(createProspectDto);
    return this.prospectRepository.save(prospect);
  }

  async uploadFile(file: Express.Multer.File) {
    const results = {
      success: 0,
      errors: [] as string[],
      prospects: [] as Prospect[],
    };

    try {
      const workbook = XLSX.readFile(file.path);
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const data = XLSX.utils.sheet_to_json(worksheet);

      for (const row of data as any[]) {
        try {
          const prospect = await this.create({
            firstName: row.firstName || row['First Name'],
            lastName: row.lastName || row['Last Name'],
            company: row.company || row['Company'],
            email: row.email || row['Email'],
            phone: row.phone || row['Phone'],
            status: row.status || 'new',
            assignedUserId: row.assignedUserId || row['Assigned User ID'],
          });
          
          results.success++;
          results.prospects.push(prospect);
        } catch (error) {
          results.errors.push(`Error creating prospect: ${error}`);
        }
      }
    } catch (error) {
      results.errors.push(`File processing error: ${error}`);
    }

    return results;
  }

  async findAll(assignedUserId?: string): Promise<Prospect[]> {
    const query = this.prospectRepository
      .createQueryBuilder('prospect')
      .select(['prospect.id', 'prospect.company', 'prospect.status', 'prospect.createdAt', 'prospect.assignedUserId']);

    if (assignedUserId) {
      query.where('prospect.assignedUserId = :assignedUserId', { assignedUserId });
    }

    return query.getMany();
  }

  async findAllWithRelations(assignedUserId?: string): Promise<Prospect[]> {
    const query = this.prospectRepository
      .createQueryBuilder('prospect')
      .leftJoinAndSelect('prospect.assignedUser', 'user');

    if (assignedUserId) {
      query.where('prospect.assignedUserId = :assignedUserId', { assignedUserId });
    }

    return query.getMany();
  }

  async findOne(id: string): Promise<Prospect> {
    const prospect = await this.prospectRepository.findOne({
      where: { id },
      relations: ['assignedUser'],
    });
    if (!prospect) {
      throw new Error('Prospect not found');
    }
    return prospect;
  }

  async update(id: string, updateProspectDto: UpdateProspectDto): Promise<Prospect> {
    await this.prospectRepository.update(id, updateProspectDto);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.prospectRepository.delete(id);
  }
}