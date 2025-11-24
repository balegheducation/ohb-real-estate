#!/bin/bash

cd "$(dirname "$0")"

echo "🐳 Starting Docker containers..."
docker compose up -d --build

echo "⏳ Waiting for services to be ready (20 seconds)..."
sleep 20

echo "🗄️  Setting up database..."
docker compose exec -T postgres psql -U postgres -d postgres < Projects/database/script.sql || echo "⚠️  Database script may have already run"

echo "📦 Running Prisma migrations..."
docker compose exec backend npm run prisma:migrate || echo "⚠️  Migrations may have already run"

echo "🌱 Seeding database..."
docker compose exec backend npm run prisma:seed || echo "⚠️  Database may have already been seeded"

echo ""
echo "✅ Setup complete!"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  🌐 Frontend: http://localhost:3001"
echo "  🔧 Backend:  http://localhost:3000"
echo "  🗄️  Database: localhost:5432"
echo ""
echo "  📋 View logs: docker compose logs -f"
echo "  🛑 Stop:      docker compose down"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

