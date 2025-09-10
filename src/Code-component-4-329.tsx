#!/bin/bash

# TrueArmor Microfrontend Development Startup Script
echo "🚀 Starting TrueArmor Microfrontend Architecture"
echo "============================================"

# Function to start a service in background
start_service() {
    local service_name=$1
    local service_path=$2
    local port=$3
    
    echo "📦 Starting $service_name on port $port..."
    cd $service_path
    npm start &
    local pid=$!
    echo "$service_name PID: $pid"
    cd ..
}

# Check if directories exist
if [ ! -d "shell" ]; then
    echo "❌ Error: shell directory not found"
    exit 1
fi

if [ ! -d "integriti" ]; then
    echo "❌ Error: integriti directory not found"
    exit 1
fi

echo ""
echo "🔧 Installing dependencies..."
echo "=============================="

# Install shell dependencies
echo "Installing Shell dependencies..."
cd shell && npm install && cd ..

# Install module dependencies
echo "Installing Integriti dependencies..."
cd integriti && npm install && cd ..

echo "Installing Vigil dependencies..."
cd vigil && npm install && cd ..

echo "Installing Clarity dependencies..."
cd clarity && npm install && cd ..

echo "Installing Watchdog dependencies..."
cd watchdog && npm install && cd ..

echo "Installing Company dependencies..."
cd company && npm install && cd ..

echo "Installing Finance dependencies..."
cd finance && npm install && cd ..

echo ""
echo "🚀 Starting all services..."
echo "========================="

# Start all modules
start_service "Integriti Module" "integriti" "3001"
start_service "Vigil Module" "vigil" "3002"
start_service "Clarity Module" "clarity" "3003"
start_service "Watchdog Module" "watchdog" "3004"
start_service "Company Module" "company" "3005"
start_service "Finance Module" "finance" "3006"

# Start shell app last
echo "🏠 Starting Shell App on port 3000..."
cd shell
npm start &
SHELL_PID=$!
echo "Shell App PID: $SHELL_PID"

echo ""
echo "✅ All services started!"
echo "======================"
echo ""
echo "🌐 Application URLs:"
echo "  Shell App (Main):    http://localhost:3000"
echo "  Integriti Module:    http://localhost:3001"
echo "  Vigil Module:        http://localhost:3002"
echo "  Clarity Module:      http://localhost:3003"
echo "  Watchdog Module:     http://localhost:3004"
echo "  Company Module:      http://localhost:3005"
echo "  Finance Module:      http://localhost:3006"
echo ""
echo "🔍 Access the application at: http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop all services"

# Wait for shell app to keep script running
wait $SHELL_PID