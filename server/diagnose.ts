import { PrismaClient } from '@prisma/client';
import * as argon2 from 'argon2';

const prisma = new PrismaClient();

async function main() {
    console.log('--- DIAGNOSTIC START ---');
    try {
        // 1. Check DB Connection
        console.log('1. Connecting to DB...');
        await prisma.$connect();
        console.log('✅ Connected to DB');

        // 2. Check for Alice
        console.log('2. Search for alice@example.com...');
        const user = await prisma.user.findUnique({
            where: { email: 'alice@example.com' },
        });

        if (!user) {
            console.error('❌ User alice@example.com NOT FOUND in database.');
            console.log('   -> Solution: Run "npx prisma db seed"');
        } else {
            console.log(`✅ User found: ${user.email} (ID: ${user.id})`);

            // 3. Verify Password
            console.log('3. Verifying password "password123"...');
            const isValid = await argon2.verify(user.passwordHash, 'password123');

            if (isValid) {
                console.log('✅ Password "password123" is VALID for this user.');
            } else {
                console.error('❌ Password "password123" is INVALID for this user.');
                console.log('   -> Hash in DB:', user.passwordHash);
                console.log('   -> Re-hashing "password123" to compare...');
                const newHash = await argon2.hash('password123');
                console.log('   -> New Hash:', newHash);
            }
        }

    } catch (e: any) {
        console.error('❌ CRITICAL ERROR:', e.message);
    } finally {
        await prisma.$disconnect();
        console.log('--- DIAGNOSTIC END ---');
    }
}

main();
