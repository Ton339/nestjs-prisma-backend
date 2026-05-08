import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config'; // For .env support
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      // Load .env file
      isGlobal: true, // Make config available everywhere
    }),
    PrismaModule,
    UsersModule,
    AuthModule, // Add Prisma module
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
