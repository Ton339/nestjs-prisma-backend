import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Request } from 'express';

// Define user shape based on what JwtStrategy returns
export interface AuthenticatedUser {
  id: string;
  email: string;
  name: string | null;
  role: string;
  createdAt: Date;
  updatedAt: Date;
}

// Custom decorator to get current user easily
export const CurrentUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext): AuthenticatedUser => {
    // Get HTTP request from context
    const request = ctx.switchToHttp().getRequest<Request>();

    // Return user (attached by JwtStrategy)
    return request.user as AuthenticatedUser;
  },
);

// Usage in controller:
// getProfile(@CurrentUser() user: AuthenticatedUser) {
//   return user;  // Already has current user!
// }
