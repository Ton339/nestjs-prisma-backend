import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common'; // For DTO validation
import { AppModule } from './app.module';

async function bootstrap() {
  // Create NestJS application
  const app = await NestFactory.create(AppModule);

  // Enable GLOBAL validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Strip properties that don't have decorators
      // Example: If DTO has {email, name} but request has {email, name, hack}
      // → 'hack' is automatically removed

      forbidNonWhitelisted: true, // Throw error if unknown properties exist
      // Instead of silently removing, reject the request

      transform: true, // Auto-transform payloads to DTO instances
      // Converts plain JavaScript objects to class instances
    }),
  );

  // Set global prefix (all routes start with /api/v1)
  app.setGlobalPrefix('api/v1');
  // Now routes are: /api/v1/users, /api/v1/auth, etc.

  // Start listening
  const port = process.env.PORT || 3000;
  await app.listen(port);

  console.log(`🚀 Server running on: http://localhost:${port}`);
  console.log(`📝 API routes start with: /api/v1`);
}
void bootstrap();
