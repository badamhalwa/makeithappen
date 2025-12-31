import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class AdminService {
    constructor(private prisma: PrismaService) { }

    async getAllUsers() {
        return this.prisma.user.findMany({
            orderBy: { createdAt: 'desc' },
            select: {
                id: true,
                email: true,
                username: true,
                isAdmin: true,
                createdAt: true,
                _count: {
                    select: {
                        crushesSent: true,
                        crushesReceived: true,
                        matchesAsA: true,
                        matchesAsB: true,
                    }
                }
            }
        });
    }

    async getStats() {
        const users = await this.prisma.user.count();
        const matches = await this.prisma.match.count();
        const crushes = await this.prisma.crush.count();
        const messages = await this.prisma.message.count();

        return {
            users,
            matches,
            crushes,
            messages
        };
    }
}
