#!/bin/bash

set -e

echo "🚀 Starting deployment..."

# Navigate to project directory (works for both local and server)
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

echo "Current directory: $(pwd)"

# Make migration fix script executable
chmod +x scripts/fix-migrations.sh 2>/dev/null || true

echo "=== Git Status ==="
git log -1 --oneline --decorate 2>/dev/null || echo "Not a git repo or no commits"
git status --short 2>/dev/null || echo "Git status unavailable"

echo "Stopping existing containers..."
# Force stop and remove the specific container that's causing conflicts
docker stop vardmd-api 2>/dev/null || true
docker rm -f vardmd-api 2>/dev/null || true
# Then do the normal compose down
docker compose down --remove-orphans || true

echo "Removing old Docker image to force fresh build..."
docker rmi vardmd-backend-api 2>/dev/null || true

echo "Building new Docker image..."
docker compose build --no-cache

echo "Starting containers..."
docker compose up -d

echo "Waiting for API to start..."
sleep 15

echo "Checking container status..."
docker compose ps

echo "Checking container logs..."
docker compose logs --tail=20 api

echo "Cleaning up unused Docker images..."
docker image prune -f || true

echo "✅ Deployment completed!"
echo "API should be running on port 5001"
echo "Check logs with: docker compose logs -f api"