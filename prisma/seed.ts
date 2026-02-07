import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  // Create demo user
  const hashedPassword = await bcrypt.hash('password123', 10)

  const user = await prisma.user.upsert({
    where: { email: 'demo@dealership.com' },
    update: {},
    create: {
      email: 'demo@dealership.com',
      name: 'Demo User',
      password: hashedPassword,
      role: 'ADMIN',
    },
  })

  console.log('Created demo user:', user.email)

  // Create sample leads
  const leads = await Promise.all([
    prisma.lead.create({
      data: {
        source: 'FACEBOOK',
        status: 'NEW',
        priority: 'HIGH',
        year: 2019,
        make: 'Honda',
        model: 'Civic',
        trim: 'EX',
        mileage: 45000,
        color: 'Silver',
        sellerName: 'John Smith',
        sellerPhone: '(555) 123-4567',
        sellerLocation: 'Los Angeles, CA',
        askingPrice: 16500,
        targetPrice: 15000,
        estimatedValue: 17000,
        notes: 'Clean title, single owner, well maintained',
        createdById: user.id,
      },
    }),
    prisma.lead.create({
      data: {
        source: 'CRAIGSLIST',
        status: 'CONTACTED',
        priority: 'MEDIUM',
        year: 2020,
        make: 'Toyota',
        model: 'Camry',
        trim: 'SE',
        mileage: 32000,
        color: 'Blue',
        sellerName: 'Sarah Johnson',
        sellerPhone: '(555) 987-6543',
        sellerLocation: 'Pasadena, CA',
        askingPrice: 21000,
        targetPrice: 19500,
        estimatedValue: 22000,
        notes: 'Minor cosmetic issues, good mechanical condition',
        createdById: user.id,
      },
    }),
    prisma.lead.create({
      data: {
        source: 'AUCTION',
        status: 'DEAL_MADE',
        priority: 'HIGH',
        year: 2018,
        make: 'Ford',
        model: 'F-150',
        trim: 'XLT',
        mileage: 58000,
        color: 'Black',
        askingPrice: 28000,
        targetPrice: 26500,
        estimatedValue: 30000,
        notes: 'Auction purchase scheduled for next week',
        createdById: user.id,
      },
    }),
  ])

  console.log(`Created ${leads.length} sample leads`)

  // Create sample vehicles
  const vehicles = await Promise.all([
    prisma.vehicle.create({
      data: {
        vin: '1HGBH41JXMN109186',
        year: 2018,
        make: 'Honda',
        model: 'Accord',
        trim: 'EX-L',
        mileage: 42000,
        color: 'Silver',
        bodyType: 'Sedan',
        transmission: 'Automatic',
        fuelType: 'Gasoline',
        purchasePrice: 14500,
        purchaseDate: new Date('2024-01-15'),
        status: 'SALE_READY',
        condition: 'EXCELLENT',
        hasAccidents: false,
        inspectionCost: 150,
        repairCost: 500,
        detailingCost: 200,
        askingPrice: 18500,
        daysInInventory: 15,
        notes: 'Certified pre-owned, excellent condition',
        createdById: user.id,
      },
    }),
    prisma.vehicle.create({
      data: {
        vin: '5FNRL6H77MB012345',
        year: 2021,
        make: 'Honda',
        model: 'Odyssey',
        trim: 'EX',
        mileage: 28000,
        color: 'White',
        bodyType: 'Van',
        transmission: 'Automatic',
        fuelType: 'Gasoline',
        purchasePrice: 28000,
        purchaseDate: new Date('2024-01-20'),
        status: 'RECONDITIONING',
        condition: 'GOOD',
        hasAccidents: false,
        inspectionCost: 150,
        repairCost: 800,
        detailingCost: 250,
        estimatedValue: 32000,
        daysInInventory: 10,
        notes: 'Family vehicle, needs minor detailing',
        createdById: user.id,
      },
    }),
    prisma.vehicle.create({
      data: {
        vin: '1FTFW1ET5EFC12345',
        year: 2017,
        make: 'Ford',
        model: 'F-150',
        trim: 'Lariat',
        mileage: 65000,
        color: 'Blue',
        bodyType: 'Truck',
        transmission: 'Automatic',
        fuelType: 'Gasoline',
        purchasePrice: 24000,
        purchaseDate: new Date('2023-12-10'),
        status: 'SOLD',
        condition: 'GOOD',
        hasAccidents: false,
        inspectionCost: 150,
        repairCost: 1200,
        detailingCost: 200,
        salePrice: 29500,
        saleDate: new Date('2024-01-25'),
        daysInInventory: 45,
        notes: 'Sold to repeat customer',
        createdById: user.id,
      },
    }),
  ])

  console.log(`Created ${vehicles.length} sample vehicles`)
  console.log('Seeding complete!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
