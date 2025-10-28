import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Company } from './company.entity';
import { CreateCompanyDto, UpdateCompanyDto } from './company.dto';
import * as XLSX from 'xlsx';

@Injectable()
export class CompanyService {
  constructor(
    @InjectRepository(Company)
    private companyRepository: Repository<Company>,
  ) {}

  async create(createCompanyDto: CreateCompanyDto): Promise<Company> {
    const company = this.companyRepository.create(createCompanyDto);
    return this.companyRepository.save(company);
  }

  async uploadFile(file: Express.Multer.File) {
    const results = {
      success: 0,
      errors: [] as string[],
      companies: [] as Company[],
    };

    try {
      const workbook = XLSX.readFile(file.path);
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const data = XLSX.utils.sheet_to_json(worksheet);

      for (const row of data as any[]) {
        try {
          const company = await this.create({
            name: row.name || row['Company Name'],
            email: row.email || row['Email'],
            phone: row.phone || row['Phone'],
            address: row.address || row['Address'],
            status: row.status || 'Active',
          });
          
          results.success++;
          results.companies.push(company);
        } catch (error) {
          results.errors.push(`Error creating company: ${error}`);
        }
      }
    } catch (error) {
      results.errors.push(`File processing error: ${error}`);
    }

    return results;
  }

  async findAll(): Promise<Company[]> {
    return this.companyRepository.find();
  }

  async findOne(id: string): Promise<Company> {
    const company = await this.companyRepository.findOne({ where: { id } });
    if (!company) {
      throw new Error('Company not found');
    }
    return company;
  }

  async update(id: string, updateCompanyDto: UpdateCompanyDto): Promise<Company> {
    await this.companyRepository.update(id, updateCompanyDto);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.companyRepository.delete(id);
  }
}