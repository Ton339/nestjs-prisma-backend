import { PartialType } from '@nestjs/mapped-types'; // Makes all fields optional
import { CreateUserDto } from './create-user.dto';

// PartialType makes a copy of CreateUserDto with all fields optional
// This is perfect for updates (you might only want to change one field)
export class UpdateUserDto extends PartialType(CreateUserDto) {
  // Inherit all validation from CreateUserDto
  // But everything is optional now!
}

// Example valid update:
// { "name": "Jane Doe" }  // Only updating name ✅
// { "email": "new@example.com", "name": "Jane" }  // Multiple fields ✅
