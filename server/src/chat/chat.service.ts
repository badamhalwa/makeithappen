import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class ChatService {
    constructor(private prisma: PrismaService) { }

    async saveMessage(matchId: string, senderId: string, text: string) {
        const msg = await this.prisma.message.create({
            data: {
                matchId,
                senderId,
                text,
            },
            include: {
                sender: {
                    select: { id: true, username: true, photo: true },
                },
            },
        });
        return msg;
    }

    async getMessages(matchId: string) {
        return this.prisma.message.findMany({
            where: { matchId },
            orderBy: { createdAt: 'asc' },
            include: {
                sender: {
                    select: { id: true, username: true, photo: true },
                },
            },
        });
    }
}
