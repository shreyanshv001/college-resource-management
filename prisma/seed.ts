// prisma/seed.ts
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'
import * as dotenv from 'dotenv'

// Load environment variables
dotenv.config()

const prisma = new PrismaClient()

async function main() {
    

  const email = 'shreyansh.verma.csds22@ggits.net'
  const password = 'admin123'
  const hash = await bcrypt.hash(password, 12)
  await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      email,
      passwordHash: hash,
      role: 'ADMIN',
      emailVerified: new Date(),
      hodApproved: true,
      name: 'Admin',
    },
  })
  console.log('Seeded admin:', email)
}

main().finally(async () => prisma.$disconnect())
