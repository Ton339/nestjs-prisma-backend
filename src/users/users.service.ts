import {
  Injectable, // Makes it injectable
  NotFoundException, // 404 error
  ConflictException, // 409 error (duplicate)
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcrypt'; // For password hashing

@Injectable()
export class UsersService {
  // Dependency Injection: get PrismaService automatically
  constructor(private prisma: PrismaService) {}

  // CREATE: Add new user
  async create(createUserDto: CreateUserDto) {
    // Step 1: Check if email already exists
    const existingUser = await this.prisma.user.findUnique({
      where: { email: createUserDto.email }, // Search by email
    });

    if (existingUser) {
      // Email taken? Throw error (stops execution)
      throw new ConflictException('User with this email already exists');
    }

    // Step 2: Hash the password (NEVER store plain passwords!)
    const hashedPassword = await bcrypt.hash(
      createUserDto.password, // Plain password
      10, // Salt rounds (higher = more secure but slower)
    );

    // Step 3: Create user in database
    const user = await this.prisma.user.create({
      data: {
        ...createUserDto, // Spread all fields
        password: hashedPassword, // Replace with hashed version
      },
      select: {
        // Only return these fields (don't expose password!)
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
        updatedAt: true,
        // password: false  // Explicitly exclude password
      },
    });

    return user; // Return created user
  }

  // READ ALL: Get all users
  async findAll() {
    return this.prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
        updatedAt: true,
        // No password! Security first.
      },
    });
  }

  // READ ONE: Get specific user
  async findOne(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id }, // Search by ID
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        posts: {
          // Include related posts
          select: {
            id: true,
            title: true,
            published: true,
            createdAt: true,
          },
        },
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!user) {
      // Not found? Throw 404 error
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    return user;
  }

  // Helper method for authentication (we'll use this later)
  async findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
      // Include password here (needed for login verification)
    });
  }

  // UPDATE: Modify existing user
  async update(id: string, updateUserDto: UpdateUserDto) {
    // Step 1: Check if user exists (throws 404 if not)
    await this.findOne(id);

    // Step 2: If updating password, hash it
    if (updateUserDto.password) {
      updateUserDto.password = await bcrypt.hash(updateUserDto.password, 10);
    }

    // Step 3: Update in database
    const user = await this.prisma.user.update({
      where: { id },
      data: updateUserDto, // Only update provided fields
      select: {
        // Again, no password
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return user;
  }

  // DELETE: Remove user
  async remove(id: string) {
    // Step 1: Check if exists
    await this.findOne(id);

    // Step 2: Delete (Cascade will delete related posts too)
    await this.prisma.user.delete({
      where: { id },
    });

    return { message: 'User deleted successfully' };
  }
}
