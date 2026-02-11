import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Argot } from '../argot/entities/argot.entity';
import { CreateArgotDto } from '../argot/dto/create-argot.dto';
import { UpdateArgotDto } from '../argot/dto/update-argot.dto';

@Injectable()
export class ArgotService {
  constructor(
    @InjectRepository(Argot)
    private repo: Repository<Argot>,
  ) {}

  async create(createArgotDto: CreateArgotDto) {
    const argot = this.repo.create(createArgotDto);
    return await this.repo.save(argot);
  }

  async findAll() {
    return await this.repo.find();
  }

  async findOne(id: number) {
    return await this.repo.findOneBy({ id });
  }

  async update(id: number, updateArgotDto: UpdateArgotDto) {
    await this.repo.update(id, updateArgotDto);
    return this.findOne(id);
  }

  async remove(id: number) {
    return await this.repo.delete(id);
  }
}
