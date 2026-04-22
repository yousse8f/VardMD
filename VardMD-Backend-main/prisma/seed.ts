import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting database seed...');

  // Check if any tenant exists
  const existingTenant = await prisma.tenant.findFirst();
  
  if (existingTenant) {
    console.log('✅ Tenant already exists:', existingTenant.id);
    console.log('Seed skipped - database already initialized');
    return;
  }

  // Create default tenant only if none exists
  const defaultTenant = await prisma.tenant.create({
    data: {
      id: 'default-tenant',
      name: 'VardMD Default Tenant',
      domain: 'default'
    }
  });

  console.log('✅ Default tenant created:', defaultTenant);
  console.log('Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
