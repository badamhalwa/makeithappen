import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class MatchService {
    constructor(private prisma: PrismaService) { }

    async createMatch(userAId: string, userBId: string) {
        // Ensure consistent ordering to avoid duplicates if checking via query, 
        // though schema has unique constraint on [userA, userB].
        // Our schema constraint is @@unique([userAId, userBId]). 
        // We should always store smaller ID first or handle it? 
        // The previous implementation plan didn't specify, but to use the constraint effectively, we should normalize.
        // However, if we want "User A is the one who triggered it", maybe not.
        // But mutual match is symmetric.
        // Let's normalize: smaller Id is userA.

        const [uA, uB] = [userAId, userBId].sort();

        return this.prisma.match.create({
            data: {
                userAId: uA,
                userBId: uB,
            },
        });
    }

    async getMatches(userId: string) {
        return this.prisma.match.findMany({
            where: {
                OR: [{ userAId: userId }, { userBId: userId }],
            },
            include: {
                userA: { select: { id: true, username: true, photo: true } },
                userB: { select: { id: true, username: true, photo: true } },
                messages: {
                    orderBy: { createdAt: 'desc' },
                    take: 1,
                },
            },
        });
    }
}
