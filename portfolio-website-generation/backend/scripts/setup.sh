#!/bin/bash

echo "🚀 Setting up Laravel backend..."

# Copy environment file
if [ ! -f .env ]; then
    cp .env.example .env
    echo "✅ Created .env file"
fi

# Install dependencies
composer install
echo "✅ Installed PHP dependencies"

# Generate application key
php artisan key:generate
echo "✅ Generated application key"

# Run migrations
php artisan migrate --force
echo "✅ Ran database migrations"

# Clear caches
php artisan config:cache
php artisan route:cache
php artisan view:cache
echo "✅ Cleared and cached configurations"

echo "✨ Backend setup complete!"
