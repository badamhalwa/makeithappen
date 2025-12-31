import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { MatchService } from '../match/match.service';
import { NotificationService } from '../notification/notification.service';

@Injectable()
export class CrushService {
    constructor(
        private prisma: PrismaService,
        private matchService: MatchService,
        private notificationService: NotificationService,
    ) { }

    async addCrush(fromUserId: string, toUserId: string) {
        if (fromUserId === toUserId) {
            throw new BadRequestException('Cannot crush on yourself');
        }

        // Check if crush already exists
        const existing = await this.prisma.crush.findUnique({
            where: {
                fromUserId_toUserId: {
                    fromUserId,
                    toUserId,
                },
            },
        });

        if (existing) {
            return { status: 'EXISTING_CRUSH' };
        }

        // Check for reverse crush
        const reverseCrush = await this.prisma.crush.findUnique({
            where: {
                fromUserId_toUserId: {
                    fromUserId: toUserId,
                    toUserId: fromUserId,
                },
            },
        });

        if (reverseCrush) {
            // IT'S A MATCH!
            const match = await this.matchService.createMatch(fromUserId, toUserId);

            // Get User Names for notification
            const fromUser = await this.prisma.user.findUnique({ where: { id: fromUserId } });
            const toUser = await this.prisma.user.findUnique({ where: { id: toUserId } });

            await this.notificationService.createMatchNotification(fromUserId, match.id, toUser?.username || 'Someone');
            await this.notificationService.createMatchNotification(toUserId, match.id, fromUser?.username || 'Someone');

            return { status: 'MATCH', matchId: match.id };
        } else {
            // Just a crush
            await this.prisma.crush.create({
                data: {
                    fromUserId,
                    toUserId,
                },
            });
            return { status: 'CRUSH_ADDED' };
        }
    }

    async removeCrush(fromUserId: string, toUserId: string) {
        try {
            await this.prisma.crush.delete({
                where: {
                    fromUserId_toUserId: {
                        fromUserId,
                        toUserId,
                    },
                },
            });
            return { status: 'REMOVED' };
        } catch (e) {
            if (e.code === 'P2025') return { status: 'NOT_FOUND' };
            throw e;
        }
    }
}
