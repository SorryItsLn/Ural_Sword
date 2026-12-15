#!/bin/bash
set -e

export NVM_DIR="/home/deploy/.nvm"
source "$NVM_DIR/nvm.sh"
nvm use 22.24.0

cd /var/www/my-app/Ural_Sword

echo "Pulling latest changes..."
git pull origin main

echo "Installing dependencies..."
npm ci

echo "Building Angular..."
npm run build

echo "Deployment completed!"