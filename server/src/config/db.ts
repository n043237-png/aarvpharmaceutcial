import { PrismaClient } from '@prisma/client';

declare global {
  // eslint-disable-next-line no-var
  var prismaGlobal: PrismaClient | undefined;
}

export const prisma =
  global.prismaGlobal ??
  new PrismaClient({
    log: ['error'],
  });

if (process.env.NODE_ENV !== 'production') {
  global.prismaGlobal = prisma;
}

let dbOnline: boolean | null = null;

export async function testDbConnection(): Promise<boolean> {
  try {
    await prisma.$connect();
    dbOnline = true;
    console.log('✅ PostgreSQL local connection established successfully.');
    return true;
  } catch (error) {
    dbOnline = false;
    console.warn(
      '⚠️ Local PostgreSQL is currently offline or unreachable. Self-healing local store active.'
    );
    return false;
  }
}

export function isDbAvailable(): boolean {
  return dbOnline === true;
}
