import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt'; // JWT module
import { PassportModule } from '@nestjs/passport'; // Passport module
import { ConfigService } from '@nestjs/config'; // To read .env values
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtStrategy } from './strategies/jwt.strategy';
import { UsersModule } from '../users/users.module'; // Need access to users

@Module({
  imports: [
    UsersModule, // We need UsersService

    PassportModule, // Enable Passport

    // Use registerAsync so ConfigModule loads .env FIRST
    JwtModule.registerAsync({
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'), // Read from .env
        signOptions: {
          expiresIn: '7d', // Token expires in 7 days
        },
      }),
      inject: [ConfigService], // Inject ConfigService into useFactory
    }),
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    JwtStrategy, // Register our strategy
  ],
  exports: [AuthService], // Export so other modules can use
})
export class AuthModule {}
