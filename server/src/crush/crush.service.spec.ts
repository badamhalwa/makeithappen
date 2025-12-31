import { Test, TestingModule } from '@nestjs/testing';
import { CrushService } from './crush.service';

describe('CrushService', () => {
  let service: CrushService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CrushService],
    }).compile();

    service = module.get<CrushService>(CrushService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
