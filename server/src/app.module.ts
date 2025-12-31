import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaService } from './prisma.service';
import { SocketModule } from './socket/socket.module';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { CrushModule } from './crush/crush.module';
import { MatchModule } from './match/match.module';
import { NotificationModule } from './notification/notification.module';
import { ChatModule } from './chat/chat.module';
import { AdminModule } from './admin/admin.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    SocketModule,
    AuthModule,
    UserModule,
    CrushModule,
    MatchModule,
    NotificationModule,
    ChatModule,
    AdminModule,
  ],
  controllers: [AppController],
  providers: [AppService, PrismaService],
  exports: [PrismaService],
})
export class AppModule { }
