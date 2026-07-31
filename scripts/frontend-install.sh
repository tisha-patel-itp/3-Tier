#!/bin/bash

set -e

echo "===== Frontend Deployment Started ====="

# Update packages
sudo apt update -y

# Install Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs git

# Install PM2
sudo npm install -g pm2

REPO_NAME="3-Tier"
REPO_URL="https://github.com/tisha-patel-itp/3-Tier.git"

cd /opt

# Clone or Update Repository
if [ ! -d "$REPO_NAME" ]; then
    git clone $REPO_URL
else
    cd /opt/$REPO_NAME
    git pull
fi

# Go to Frontend Folder
cd /opt/$REPO_NAME/Frontend

# Install Dependencies
npm install

# Stop old frontend if running
pm2 delete frontend 2>/dev/null || true

# Start Frontend
pm2 start app.js --name frontend

# Save PM2 Configuration
pm2 save

echo "===== Frontend Deployment Completed ====="