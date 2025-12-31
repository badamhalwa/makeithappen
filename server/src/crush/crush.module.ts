import { Module } from '@nestjs/common';
import { CrushService } from './crush.service';
import { CrushController } from './crush.controller';
import { MatchModule } from '../match/match.module';
import { NotificationModule } from '../notification/notification.module';

@Module({
  imports: [MatchModule, NotificationModule],
  providers: [CrushService],
  controllers: [CrushController],
})
export class CrushModule { }
