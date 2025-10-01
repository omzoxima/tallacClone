import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Lead } from './lead.entity';
import { Repository } from 'typeorm';
import * as csv from 'csv-parse/sync';

@Injectable()
export class LeadsService {
  constructor(@InjectRepository(Lead) private repo: Repository<Lead>) {}

  create(dto: Partial<Lead>) {
    const l = this.repo.create(dto);
    return this.repo.save(l);
  }

  async bulkImport(csvText: string) {
    const records = csv.parse(csvText, {
      columns: true,
      skip_empty_lines: true,
    });
    const toSave = records.map((r: any) =>
      this.repo.create({
        company: r.company,
        contactName: r.contactName,
        contactPhone: r.contactPhone,
        zipCode: r.zipCode,
      }),
    );
    return this.repo.save(toSave);
  }

  findAll() {
    return this.repo.find();
  }
}