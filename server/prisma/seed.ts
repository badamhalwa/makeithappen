import { PrismaClient } from '@prisma/client';
import * as argon2 from 'argon2';

const prisma = new PrismaClient();

async function main() {
    const passwordHash = await argon2.hash('password123');

    const users = [
        { email: 'alice@example.com', username: 'alice', passwordHash, bio: 'Loves hiking and coffee', photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice' },
        { email: 'bob@example.com', username: 'bob', passwordHash, bio: 'Tech enthusiast', photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob' },
        { email: 'charlie@example.com', username: 'charlie', passwordHash, bio: 'Artist & Designer', photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Charlie' },
        { email: 'diana@example.com', username: 'diana', passwordHash, bio: 'Traveler', photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Diana' },
    ];

    for (const u of users) {
        const user = await prisma.user.upsert({
            where: { email: u.email },
            update: {},
            create: u,
        });
        console.log(`Created user with id: ${user.id}`);
    }
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
