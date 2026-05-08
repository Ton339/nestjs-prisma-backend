import {
  Controller, // Marks this as a controller
  Get, // HTTP GET decorator
  Post, // HTTP POST decorator
  Body, // Get request body
  Patch, // HTTP PATCH decorator
  Param, // Get URL parameter
  Delete, // HTTP DELETE decorator
  HttpCode, // Set response code
  HttpStatus, // HTTP status codes
  UseGuards, // For protecting routes
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'; // Auth guard
import { CurrentUser } from '../common/decorators/current-user.decorator'; // Get current user
import type { AuthenticatedUser } from '../common/decorators/current-user.decorator';

@Controller('users') // Base route: /users
@UseGuards(JwtAuthGuard) // 🔒 ALL routes now require authentication
export class UsersController {
  // Inject UsersService
  constructor(private readonly usersService: UsersService) {}

  // GET /users/profile - Get MY profile
  @Get('profile')
  getProfile(@CurrentUser() user: AuthenticatedUser) {
    // Returns the currently logged-in user
    return user;
  }
  // POST /users - Create new user
  @Post()
  @HttpCode(HttpStatus.CREATED) // Return 201 instead of 200
  create(@Body() createUserDto: CreateUserDto) {
    // @Body() automatically:
    // 1. Parses JSON from request
    // 2. Validates against CreateUserDto
    // 3. Throws error if validation fails
    return this.usersService.create(createUserDto);
  }

  // GET /users - Get all users
  @Get()
  findAll() {
    // Returns array of users
    return this.usersService.findAll();
  }

  // GET /users/:id - Get specific user
  @Get(':id')
  findOne(@Param('id') id: string) {
    // @Param('id') extracts :id from URL
    // Example: GET /users/abc-123 → id = 'abc-123'
    return this.usersService.findOne(id);
  }

  // PATCH /users/:id - Update user
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    // Both URL parameter and request body
    return this.usersService.update(id, updateUserDto);
  }

  // DELETE /users/:id - Delete user
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT) // Return 204 (no content)
  remove(@Param('id') id: string) {
    return this.usersService.remove(id);
  }
}
