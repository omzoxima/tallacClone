import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Knowledge } from './knowledge.entity';
import { CreateKnowledgeDto, UpdateKnowledgeDto } from './knowledge.dto';

@Injectable()
export class KnowledgeService {
  constructor(
    @InjectRepository(Knowledge)
    private knowledgeRepository: Repository<Knowledge>,
  ) {}

  async upload(createKnowledgeDto: CreateKnowledgeDto, file: Express.Multer.File): Promise<Knowledge> {
    const knowledge = this.knowledgeRepository.create({
      ...createKnowledgeDto,
      filePath: `/uploads/${file.filename}`,
      fileName: file.originalname,
      fileType: file.mimetype,
      fileSize: file.size,
      uploadedById: (createKnowledgeDto as any)?.uploadedById || 'user-id',
    } as any);
    const saved = await this.knowledgeRepository.save(knowledge);
    return Array.isArray(saved) ? saved[0] : saved;
  }

  async findAll(visibility?: string): Promise<Knowledge[]> {
    const query = this.knowledgeRepository
      .createQueryBuilder('knowledge')
      .leftJoinAndSelect('knowledge.uploadedBy', 'user');

    if (visibility) {
      query.where('knowledge.visibility = :visibility', { visibility });
    }

    return query.getMany();
  }

  async findOne(id: string): Promise<Knowledge> {
    const knowledge = await this.knowledgeRepository.findOne({
      where: { id },
      relations: ['uploadedBy'],
    });
    if (!knowledge) {
      throw new Error('Knowledge not found');
    }
    return knowledge;
  }

  async update(id: string, updateKnowledgeDto: UpdateKnowledgeDto): Promise<Knowledge> {
    await this.knowledgeRepository.update(id, updateKnowledgeDto);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.knowledgeRepository.delete(id);
  }
}