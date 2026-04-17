import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { UpdateUserDto } from './dto/user.dto';

@Injectable()
export class UserService {
    constructor(private prisma: PrismaService) { }

    async getProfile(userId: string) {
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                email: true,
                username: true,
                instagramHandle: true,
                photo: true,
                bio: true,
                privacy: true,
                createdAt: true,
            },
        });
        if (!user) throw new NotFoundException('User not found');
        return user;
    }

    async updateProfile(userId: string, dto: UpdateUserDto) {
        return this.prisma.user.update({
            where: { id: userId },
            data: { ...dto },
            select: {
                id: true,
                username: true,
                photo: true,
                bio: true,
                privacy: true,
            },
        });
    }

    async searchUsers(query: string, currentUserId: string) {
        return this.prisma.user.findMany({
            where: {
                AND: [
                    {
                        OR: [
                            { username: { contains: query, mode: 'insensitive' } },
                            { instagramHandle: { contains: query, mode: 'insensitive' } },
                        ],
                    },
                    { privacy: 'DISCOVERABLE' },
                    { id: { not: currentUserId } },
                ],
            },
            select: {
                id: true,
                username: true,
                instagramHandle: true,
                photo: true,
                bio: true,
            },
            take: 20,
        });
    }
    async checkUsername(username: string) {
        const user = await this.prisma.user.findUnique({
            where: { username },
        });
        return { available: !user };
    }
}
