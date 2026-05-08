import {
  IsEmail, // Validates email format
  IsNotEmpty, // Can't be empty
  IsString, // Must be string
  MinLength, // Minimum length
  IsOptional, // Field is optional
  IsEnum, // Must be one of enum values
} from 'class-validator';
import { Role } from '@prisma/client';

export class CreateUserDto {
  // Email validation
  @IsEmail({}, { message: 'Please provide a valid email' }) // Custom error message
  @IsNotEmpty({ message: 'Email is required' })
  email: string;

  // Name validation
  @IsString()
  @IsNotEmpty({ message: 'Name is required' })
  name: string;

  // Password validation
  @IsString()
  @MinLength(8, { message: 'Password must be at least 8 characters' })
  password: string;

  // Optional role (defaults to USER in database)
  @IsOptional() // Not required in request
  @IsEnum(Role, { message: 'Invalid role' })
  role?: Role;
}

// Example valid request:
// {
//   "email": "john@example.com",
//   "name": "John Doe",
//   "password": "securepass123"
// }

// Example INVALID request (will be rejected):
// {
//   "email": "notanemail",  // ❌ Invalid email format
//   "password": "short"     // ❌ Too short
// }
