# Setup Instructions

## Quick Start

Follow these steps to get the Dealership Management System running:

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Database

If you're in a restricted network environment where Prisma can't download binaries:

```bash
export PRISMA_ENGINES_CHECKSUM_IGNORE_MISSING=1
```

Then run:

```bash
# Generate Prisma Client
npm run db:generate

# Create database schema
npm run db:push

# Seed with demo data
npm run db:seed
```

### 3. Configure Environment

Make sure your `.env` file has:
```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="your-secret-key-change-this-in-production"
NEXTAUTH_URL="http://localhost:3000"
```

For production, generate a secure secret:
```bash
openssl rand -base64 32
```

### 4. Start Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

### 5. Login

Use these demo credentials:
- **Email**: demo@dealership.com
- **Password**: password123

## Troubleshooting

### Prisma Engine Download Issues

If you see errors about downloading Prisma engines:

**Option 1**: Set environment variable
```bash
export PRISMA_ENGINES_CHECKSUM_IGNORE_MISSING=1
```

**Option 2**: Use a different network
Try running the setup on a different network that allows access to binaries.prisma.sh

**Option 3**: Manual engine setup
Download the engines manually from the Prisma GitHub releases and place them in `node_modules/@prisma/engines`

### Database Issues

Reset the database if you encounter schema issues:
```bash
rm prisma/dev.db
npm run db:push
npm run db:seed
```

### Port Already in Use

If port 3000 is already in use:
```bash
npm run dev -- -p 3001
```

## Next Steps

After successful setup:

1. Explore the dashboard
2. Add a new lead from Facebook Marketplace or Craigslist
3. Create a vehicle entry
4. Test the status workflow
5. Review profit calculations

## Production Deployment

For production deployment:

1. Update environment variables
2. Use a production database (PostgreSQL recommended)
3. Update the Prisma schema datasource
4. Run migrations instead of db:push
5. Build the application: `npm run build`
6. Start production server: `npm start`

## Database Migration (SQLite → PostgreSQL)

To switch to PostgreSQL for production:

1. Update `prisma/schema.prisma`:
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

2. Update `.env`:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/dealership"
```

3. Run migration:
```bash
npx prisma migrate dev
```
