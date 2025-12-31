import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { SocketGateway } from '../socket/socket/socket.gateway';

@Injectable()
export class NotificationService {
    constructor(
        private prisma: PrismaService,
        private socketGateway: SocketGateway,
    ) { }

    async createMatchNotification(userId: string, matchId: string, partnerName: string) {
        const notification = await this.prisma.notification.create({
            data: {
                userId,
                type: 'MATCH',
                payload: { matchId, message: `You have a new match with ${partnerName}!` },
            },
        });
        this.socketGateway.server.to(userId).emit('notification', notification);
        return notification;
    }

    async getNotifications(userId: string) {
        return this.prisma.notification.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
        });
    }
}
