# Dealership Management System

A comprehensive used car dealership management platform designed to streamline operations from vehicle acquisition to sale. Built for LA County dealerships with scalability in mind.

## Features

### Lead Tracking
- Multi-source lead management (Auctions, Facebook Marketplace, Craigslist, OfferUp, Trade-ins)
- Priority-based organization
- Status workflow tracking
- Seller contact information management
- Pricing negotiation tracking

### Vehicle Inventory Management
- Complete vehicle lifecycle tracking
- Status workflow: Sourcing → Purchased → Inspection → Reconditioning → Sale Ready → Listed → Sold
- VIN and vehicle details management
- Comprehensive cost tracking
- Profit/loss calculations
- Days in inventory tracking

### Cost & Profit Analytics
- Purchase price tracking
- Reconditioning costs (inspection, repairs, detailing, parts, labor)
- Automated profit calculations
- Real-time financial insights

### Dashboard & Reporting
- Overview of active leads and inventory
- Quick access to recent activity
- Key performance metrics
- Status-based filtering

## Tech Stack

- **Frontend**: Next.js 16 (React 19) with TypeScript
- **Styling**: Tailwind CSS
- **Database**: SQLite with Prisma ORM
- **Authentication**: NextAuth.js v5
- **Forms**: React Hook Form with Zod validation

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd App
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env .env.local
# Edit .env.local and update NEXTAUTH_SECRET
```

4. Initialize the database:
```bash
# If in a restricted environment, set this first:
export PRISMA_ENGINES_CHECKSUM_IGNORE_MISSING=1

# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# Seed with demo data
npm run db:seed
```

5. Start the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

### Demo Credentials

- **Email**: demo@dealership.com
- **Password**: password123

## Project Structure

```
App/
├── app/                      # Next.js app directory
│   ├── api/                 # API routes
│   │   ├── auth/           # NextAuth.js endpoints
│   │   ├── leads/          # Lead management APIs
│   │   └── vehicles/       # Vehicle management APIs
│   ├── dashboard/          # Main dashboard
│   │   ├── leads/         # Lead management pages
│   │   └── vehicles/      # Vehicle inventory pages
│   ├── login/             # Authentication page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Landing page
├── components/            # Reusable React components
│   └── Navbar.tsx        # Navigation component
├── lib/                  # Utility libraries
│   ├── auth.ts          # NextAuth configuration
│   └── prisma.ts        # Prisma client
├── prisma/              # Database
│   ├── schema.prisma    # Database schema
│   ├── seed.ts         # Seed data script
│   └── dev.db          # SQLite database (generated)
└── types/              # TypeScript type definitions
    └── next-auth.d.ts  # NextAuth type extensions
```

## Database Schema

### User
- Authentication and user management
- Role-based access control (USER, ADMIN, MANAGER)

### Lead
- Vehicle acquisition opportunities
- Source tracking (Auction, Facebook, Craigslist, OfferUp, Trade-in)
- Status workflow (New → Contacted → Negotiating → Deal Made → Purchased/Declined)
- Seller information and pricing data

### Vehicle
- Complete vehicle inventory
- Full vehicle details (VIN, make, model, year, etc.)
- Cost tracking (purchase, inspection, repairs, reconditioning)
- Status workflow tracking
- Profit/loss calculations

## Key Workflows

### Lead to Vehicle Conversion
1. Create lead from any source
2. Track negotiations and pricing
3. Convert to vehicle upon purchase
4. Link original lead to vehicle record

### Vehicle Lifecycle
1. **Sourcing**: Identifying potential purchases
2. **Purchased**: Acquired, awaiting processing
3. **Inspection**: Professional inspection
4. **Reconditioning**: Repairs, detailing, preparation
5. **Sale Ready**: Ready for market
6. **Listed**: Actively marketed
7. **Sold**: Transaction complete

## Development

### Database Migrations

```bash
# Create a migration
npx prisma migrate dev --name migration_name

# Reset database
npx prisma migrate reset

# Open Prisma Studio
npx prisma studio
```

### Building for Production

```bash
npm run build
npm run start
```

## Future Enhancements

- [ ] Photo upload and management
- [ ] Document storage (titles, inspections, etc.)
- [ ] Customer relationship management
- [ ] Deal/financing calculator
- [ ] Multi-location support
- [ ] Advanced reporting and analytics
- [ ] Integration with auction platforms
- [ ] Automated market value estimation
- [ ] Mobile app
- [ ] Multi-tenant SaaS architecture

## Environment Variables

Create a `.env.local` file with:

```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="your-super-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"
```

## License

Proprietary - All rights reserved

## Support

For issues or questions, please contact support or create an issue in the repository.

---

Built with ❤️ for used car dealerships in LA County
