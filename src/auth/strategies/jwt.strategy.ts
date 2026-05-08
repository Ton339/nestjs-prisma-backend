import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport'; // Passport integration
import { ExtractJwt, Strategy } from 'passport-jwt'; // JWT strategy
import { AuthService } from '../auth.service';

// Define the shape of JWT payload
interface JwtPayload {
  sub: string; // User ID
  email: string; // User email
  iat?: number; // Issued at
  exp?: number; // Expiration
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private authService: AuthService) {
    super({
      // Where to find the token in request
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      // Looks for: Authorization: Bearer <token>
      ignoreExpiration: false, // Reject expired tokens
      secretOrKey: process.env.JWT_SECRET || 'fallback-secret', // Secret key from .env
      // This MUST match the secret used to sign tokens
    });
  }

  // This runs AFTER token is verified
  // Payload = decoded token data
  async validate(payload: JwtPayload) {
    // payload.sub = user ID (from generateToken)
    const user = await this.authService.validateUser(payload.sub);

    if (!user) {
      // User doesn't exist anymore (maybe deleted)
      throw new UnauthorizedException();
    }

    // Return value gets attached to request.user
    return user;
  }
}
