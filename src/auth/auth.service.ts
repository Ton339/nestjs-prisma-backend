import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt'; // For creating tokens
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService, // Inject JWT service
    private usersService: UsersService, // Inject Users service
  ) {}

  // REGISTER: Create account
  async register(registerDto: RegisterDto) {
    // Create user (UsersService handles hashing and validation)
    const user = await this.usersService.create(registerDto);

    // Generate JWT token
    const token = this.generateToken(user.id, user.email);

    return {
      user, // User data (without password)
      access_token: token, // JWT token
    };
  }

  // LOGIN: Verify credentials
  async login(loginDto: LoginDto) {
    // Step 1: Find user by email
    const user = await this.usersService.findByEmail(loginDto.email);

    if (!user) {
      // User doesn't exist
      throw new UnauthorizedException('Invalid credentials');
      // Generic message (don't reveal if email exists for security)
    }

    // Step 2: Verify password
    const isPasswordValid = await bcrypt.compare(
      loginDto.password, // Plain password from request
      user.password, // Hashed password from database
    );

    if (!isPasswordValid) {
      // Wrong password
      throw new UnauthorizedException('Invalid credentials');
    }

    // Step 3: Generate JWT token
    const token = this.generateToken(user.id, user.email);

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        // No password!
      },
      access_token: token,
    };
  }

  // VALIDATE: Check if token is valid
  async validateUser(userId: string) {
    // Called by JWT strategy on every protected request
    return this.usersService.findOne(userId);
  }

  // PRIVATE: Generate JWT token
  private generateToken(userId: string, email: string): string {
    // Payload (data stored in token)
    const payload = {
      sub: userId, // "sub" is JWT standard for user ID
      email: email, // Include email for convenience
    };

    // Sign and return token
    return this.jwtService.sign(payload);
    // Token expires in 7 days (set in module config)
  }
}
