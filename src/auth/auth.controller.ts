import {
  Controller,
  Post,
  Body,
  Get,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard'; // Our guard
import { CurrentUser } from '../common/decorators/current-user.decorator'; // Our decorator
import type { AuthenticatedUser } from '../common/decorators/current-user.decorator';

@Controller('auth') // Base route: /auth
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // POST /auth/register - Create account
  @Post('register')
  @HttpCode(HttpStatus.CREATED) // 201 status
  register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
    // Returns: { user: {...}, access_token: "..." }
  }

  // POST /auth/login - Login
  @Post('login')
  @HttpCode(HttpStatus.OK) // 200 status
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
    // Returns: { user: {...}, access_token: "..." }
  }

  // GET /auth/me - Get current user (PROTECTED)
  @Get('me')
  @UseGuards(JwtAuthGuard) // Requires authentication
  getProfile(@CurrentUser() user: AuthenticatedUser) {
    // @CurrentUser() automatically gives us the logged-in user
    // No need to decode token manually!
    return user;
  }
}
