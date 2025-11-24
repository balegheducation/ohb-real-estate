import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

// Sample data arrays for generating realistic records
const cities = [
  'Muscat', 'Salalah', 'Seeb', 'Barka', 'Sohar', 'Sur', 'Nizwa', 'Ibra', 'Rustaq', 'Khasab',
  'Adam', 'Bahla', 'Bidbid', 'Dibba', 'Ibri', 'Khasab', 'Nakhal', 'Qalhat', 'Sumail', 'Taqah'
];

const neighborhoods = [
  'Al Khuwair', 'Al Qurum', 'Madinat Qaboos', 'Al Ghubrah', 'Al Seeb', 'Al Athaiba',
  'Al Badi', 'Al Wadi Al Kabir', 'Al Maabilah', 'Al Wadi Al Kabir', 'Ruwi', 'Mutrah'
];

const propertyTypes = [
  'Villa', 'Apartment', 'Townhouse', 'Studio', 'Penthouse', 'Duplex', 'Mansion', 'Cottage'
];

const projectTypes = [
  'Residential Complex', 'Commercial Plaza', 'Mixed Development', 'Luxury Residences',
  'Gated Community', 'Business Tower', 'Shopping Mall', 'Entertainment Hub'
];

const landTypes = [
  'Residential Plot', 'Commercial Plot', 'Industrial Land', 'Agricultural Land',
  'Investment Land', 'Beachfront Plot', 'Mountain View Plot', 'City Center Plot'
];

const amenities = [
  'Swimming Pool', 'Gym', 'Parking', 'Security', 'Garden', 'Balcony', 'Elevator',
  'Air Conditioning', 'Central Heating', 'Fiber Internet', 'CCTV', 'Maid Room'
];

function getRandomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function getRandomElements<T>(array: T[], count: number): T[] {
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

function getRandomNumber(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomPrice(type: 'property' | 'project' | 'land'): number {
  switch (type) {
    case 'property':
      return getRandomNumber(50000, 500000);
    case 'project':
      return getRandomNumber(100000, 2000000);
    case 'land':
      return getRandomNumber(10000, 200000);
    default:
      return getRandomNumber(10000, 500000);
  }
}

function generateImageUrls(count: number = 3): string[] {
  const baseUrl = 'https://images.unsplash.com/photo-';
  const imageIds = [
    '1564013799919-ab600027ffc6', '1568605114967-8130f3a36994',
    '1570129477492-45c003edd2be', '1580587771525-78b9dba3b914',
    '1582407947304-fd86f028f716',  
    '1600585154340-be6161a56a0c', '1600607687939-ce8a6c25118c'
  ];
  
  return getRandomElements(imageIds, count).map(id => `${baseUrl}${id}?w=800&h=600`);
}

function generateDetails(type: string, name: string): string {
  const typeDescriptions = {
    property: [
      `Beautiful ${name} located in prime area with modern amenities.`,
      `Stunning ${name} featuring spacious rooms and contemporary design.`,
      `Luxury ${name} with premium finishes and excellent location.`,
      `Well-maintained ${name} perfect for families.`,
      `Elegant ${name} with panoramic views and top-notch facilities.`,
    ],
    project: [
      `Premium ${name} development offering luxury living spaces.`,
      `Modern ${name} with state-of-the-art facilities and amenities.`,
      `Exclusive ${name} featuring world-class architecture and design.`,
      `Innovative ${name} project in prime location.`,
      `Sophisticated ${name} development with sustainable features.`,
    ],
    land: [
      `Prime ${name} plot ready for development in excellent location.`,
      `Investment opportunity: ${name} in high-growth area.`,
      `Premium ${name} with development potential and great connectivity.`,
      `Well-located ${name} suitable for residential or commercial use.`,
      `Attractive ${name} with clear title and easy access.`,
    ],
  };

  const descriptions = typeDescriptions[type] || typeDescriptions.land;
  const baseDescription = getRandomElement(descriptions);
  const selectedAmenities = getRandomElements(amenities, getRandomNumber(3, 6));
  
  return `${baseDescription} Features include: ${selectedAmenities.join(', ')}. Perfect for investors and end-users alike.`;
}

async function seedProjects() {
  console.log('Seeding projects...');
  const projects = [];
  
  for (let i = 0; i < 350; i++) {
    const type = getRandomElement(projectTypes);
    const name = `${type} ${i + 1}`;
    const city = getRandomElement(cities);
    const neighborhood = getRandomElement(neighborhoods);
    
    projects.push({
      name,
      imageUrl: generateImageUrls(getRandomNumber(3, 6)),
      price: getRandomPrice('project'),
      priceRange: `${getRandomPrice('project') / 1000}K - ${getRandomPrice('project') / 1000}K OMR`,
      city,
      neighborhood,
      details: generateDetails('project', name),
      sqFtOrArea: `${getRandomNumber(1000, 10000)} sq ft`,
    });
  }

  await prisma.project.createMany({ data: projects });
  console.log(`✓ Created ${projects.length} projects`);
}

async function seedProperties() {
  console.log('Seeding properties...');
  const properties = [];
  
  for (let i = 0; i < 400; i++) {
    const type = getRandomElement(propertyTypes);
    const name = `${type} ${i + 1}`;
    const city = getRandomElement(cities);
    const neighborhood = getRandomElement(neighborhoods);
    
    properties.push({
      name,
      imageUrl: generateImageUrls(getRandomNumber(3, 8)),
      price: getRandomPrice('property'),
      priceRange: `${getRandomPrice('property') / 1000}K - ${getRandomPrice('property') / 1000}K OMR`,
      city,
      neighborhood,
      details: generateDetails('property', name),
      sqFtOrArea: `${getRandomNumber(500, 5000)} sq ft`,
    });
  }

  await prisma.property.createMany({ data: properties });
  console.log(`✓ Created ${properties.length} properties`);
}

async function seedLands() {
  console.log('Seeding lands...');
  const lands = [];
  
  for (let i = 0; i < 300; i++) {
    const type = getRandomElement(landTypes);
    const name = `${type} ${i + 1}`;
    const city = getRandomElement(cities);
    const neighborhood = getRandomElement(neighborhoods);
    
    lands.push({
      name,
      imageUrl: generateImageUrls(getRandomNumber(2, 5)),
      price: getRandomPrice('land'),
      priceRange: `${getRandomPrice('land') / 1000}K - ${getRandomPrice('land') / 1000}K OMR`,
      city,
      neighborhood,
      details: generateDetails('land', name),
      sqFtOrArea: `${getRandomNumber(200, 5000)} sq meters`,
    });
  }

  await prisma.land.createMany({ data: lands });
  console.log(`✓ Created ${lands.length} lands`);
}

async function main() {
  console.log('🌱 Starting database seeding...\n');

  try {
    // Clear existing data
    await prisma.agentContact.deleteMany();
    await prisma.user.deleteMany();
    await prisma.project.deleteMany();
    await prisma.property.deleteMany();
    await prisma.land.deleteMany();
    console.log('✓ Cleared existing data\n');

    // Seed data
    await seedProjects();
    await seedProperties();
    await seedLands();

    // Create a test user
    const hashedPassword = await bcrypt.hash('test123', 10);
    const testUser = await prisma.user.create({
      data: {
        email: 'test@example.com',
        password: hashedPassword,
        name: 'Test User',
      },
    });
    console.log(`✓ Created test user: ${testUser.email} (password: test123)\n`);

    const total = 350 + 400 + 300;
    console.log(`\n✅ Seeding completed! Total records: ${total}`);
    console.log('   - Projects: 350');
    console.log('   - Properties: 400');
    console.log('   - Lands: 300');
    console.log('   - Users: 1');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

