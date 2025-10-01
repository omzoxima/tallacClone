import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Knowledge } from './knowledge.entity';
import { Repository } from 'typeorm';

@Injectable()
export class KnowledgeService {
  constructor(@InjectRepository(Knowledge) private repo: Repository<Knowledge>) {}

  async upload(
    fileBuffer: Buffer,
    meta: { title: string; visibleToRoles: string[] },
    userId: string,
  ) {
    const filename = `${Date.now()}-${meta.title.replace(/[^a-z0-9\.\-]/gi, '_')}`;
    const fs = require('fs');
    const path = require('path');
    const dir = path.join(process.cwd(), 'uploads');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir);
    const p = path.join(dir, filename);
    fs.writeFileSync(p, fileBuffer);
    const k = this.repo.create({
      title: meta.title,
      fileUrl: `/uploads/${filename}`,
      mimeType: 'application/octet-stream',
      visibleToRoles: meta.visibleToRoles,
      createdBy: userId,
    });
    return this.repo.save(k);
  }

  findAll() {
    return this.repo.find();
  }
}