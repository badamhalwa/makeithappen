import { Test, TestingModule } from '@nestjs/testing';
import { CrushController } from './crush.controller';

describe('CrushController', () => {
  let controller: CrushController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CrushController],
    }).compile();

    controller = module.get<CrushController>(CrushController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
