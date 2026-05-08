const { PrismaClient } = require('@prisma/client');
try {
  const client = new PrismaClient({});
  console.log('Success:', client !== null);
} catch (e) {
  console.error('Error:', e.message);
}
