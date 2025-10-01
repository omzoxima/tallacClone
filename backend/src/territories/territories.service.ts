import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Territory } from './territory.entity';
import { Repository } from 'typeorm';

@Injectable()
export class TerritoriesService {
  constructor(@InjectRepository(Territory) private repo: Repository<Territory>) {}

  create(dto: Partial<Territory>) {
    const t = this.repo.create(dto);
    return this.repo.save(t);
  }

  findAll() { return this.repo.find(); }
}
