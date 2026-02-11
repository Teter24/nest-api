import { Test, TestingModule } from '@nestjs/testing';
import { ArgotController } from './argot.controller';
import { ArgotService } from './argot.service';

describe('ArgotController', () => {
  let controller: ArgotController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ArgotController],
      providers: [ArgotService],
    }).compile();

    controller = module.get<ArgotController>(ArgotController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
