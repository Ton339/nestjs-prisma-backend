import {
  Injectable, // Makes this class injectable
  OnModuleInit, // Hook: runs when module starts
  OnModuleDestroy, // Hook: runs when module stops
} from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg'; // Driver adapter for PostgreSQL

@Injectable() // Now we can inject this into other classes
// Get all Prisma methods
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor() {
    // Prisma v7 requires a driver adapter for database connections
    const adapter = new PrismaPg({
      connectionString: process.env.DATABASE_URL,
    });

    super({ adapter }); // Pass adapter to PrismaClient
  }

  // Implement lifecycle hooks

  // When module starts, connect to database
  async onModuleInit() {
    await this.$connect(); // Open database connection
    console.log('✅ Database connected'); // Confirmation
  }

  // When module stops, disconnect from database
  async onModuleDestroy() {
    await this.$disconnect(); // Close database connection
    console.log('❌ Database disconnected');
  }

  // Helper method for database transactions
  // (multiple operations that all succeed or all fail together)
  async executeTransaction<T>(
    fn: (prisma: PrismaClient) => Promise<T>,
  ): Promise<T> {
    return this.$transaction(fn); // Prisma handles transaction
  }
}
