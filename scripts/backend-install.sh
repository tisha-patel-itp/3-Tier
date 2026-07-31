#!/bin/bash

set -e

echo "===== Backend Deployment Started ====="

# Update packages
sudo apt update -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs git

# Install PM2
sudo npm install -g pm2

REPO_NAME="3-Tier"
REPO_URL="https://github.com/tisha-patel-itp/3-Tier.git"

cd /opt

# Clone or update repository
if [ ! -d "$REPO_NAME" ]; then
    git clone $REPO_URL
else
    cd /opt/$REPO_NAME
    git pull
fi

cd /opt/$REPO_NAME/Backend

# Create .env
cat > .env <<EOF
DB_HOST=tisha-todo-db.postgres.database.azure.com
DB_PORT=5432
DB_NAME=postgres
DB_USER=pgadmin
DB_PASSWORD=@Thelittlegirl23
EOF

# Install dependencies
npm install

# Stop existing backend
pm2 delete backend 2>/dev/null || true

# Start backend
pm2 start app.js --name backend

# Save PM2
pm2 save

echo "===== Backend Deployment Completed ====="