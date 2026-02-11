import { Test, TestingModule } from '@nestjs/testing';
import { ArgotService } from './argot.service';

describe('ArgotService', () => {
  let service: ArgotService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ArgotService],
    }).compile();

    service = module.get<ArgotService>(ArgotService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
