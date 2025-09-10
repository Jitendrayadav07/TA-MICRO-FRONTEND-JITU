#!/bin/bash

# TrueArmor Microfrontend Development Startup Script
echo "🚀 Starting TrueArmor Microfrontend Architecture"
echo "============================================"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to check if port is in use
check_port() {
    local port=$1
    if lsof -Pi :$port -sTCP:LISTEN -t >/dev/null ; then
        echo -e "${RED}❌ Port $port is already in use${NC}"
        echo -e "${YELLOW}💡 Try: npx kill-port $port${NC}"
        return 1
    fi
    return 0
}

# Function to start a service in background
start_service() {
    local service_name=$1
    local service_path=$2
    local port=$3
    
    echo -e "${BLUE}📦 Starting $service_name on port $port...${NC}"
    
    if ! check_port $port; then
        return 1
    fi
    
    cd $service_path
    npm run dev > /dev/null 2>&1 &
    local pid=$!
    echo -e "${GREEN}✅ $service_name started (PID: $pid)${NC}"
    echo $pid > ../../.pid_$service_name
    cd ../..
    return 0
}

# Check if directories exist
echo -e "${BLUE}🔍 Checking project structure...${NC}"

required_dirs=("src/shell" "src/integriti" "src/vigil" "src/clarity" "src/watchdog" "src/company" "src/finance")
for dir in "${required_dirs[@]}"; do
    if [ ! -d "$dir" ]; then
        echo -e "${RED}❌ Error: $dir directory not found${NC}"
        exit 1
    fi
done

echo -e "${GREEN}✅ Project structure verified${NC}"

# Clean up any existing PID files
rm -f .pid_*

echo ""
echo -e "${BLUE}🔧 Installing dependencies...${NC}"
echo "=============================="

# Install workspace dependencies
echo -e "${YELLOW}Installing workspace dependencies...${NC}"
npm install

# Install shell dependencies
echo -e "${YELLOW}Installing Shell dependencies...${NC}"
cd src/shell && npm install && cd ../..

# Install module dependencies
echo -e "${YELLOW}Installing Integriti dependencies...${NC}"
cd src/integriti && npm install && cd ../..

echo -e "${YELLOW}Installing Vigil dependencies...${NC}"
cd src/vigil && npm install && cd ../..

echo -e "${YELLOW}Installing Clarity dependencies...${NC}"
cd src/clarity && npm install && cd ../..

echo -e "${YELLOW}Installing Watchdog dependencies...${NC}"
cd src/watchdog && npm install && cd ../..

echo -e "${YELLOW}Installing Company dependencies...${NC}"
cd src/company && npm install && cd ../..

echo -e "${YELLOW}Installing Finance dependencies...${NC}"
cd src/finance && npm install && cd ../..

echo ""
echo -e "${GREEN}✅ All dependencies installed${NC}"

echo ""
echo -e "${BLUE}🚀 Starting all services...${NC}"
echo "========================="

# Start all modules
start_service "Integriti Module" "src/integriti" "3001"
start_service "Vigil Module" "src/vigil" "3002"
start_service "Clarity Module" "src/clarity" "3003"
start_service "Watchdog Module" "src/watchdog" "3004"
start_service "Company Module" "src/company" "3005"
start_service "Finance Module" "src/finance" "3006"

# Start shell app last
echo -e "${BLUE}🏠 Starting Shell App on port 3000...${NC}"
if check_port 3000; then
    cd src/shell
    npm run dev > /dev/null 2>&1 &
    SHELL_PID=$!
    echo $SHELL_PID > ../../.pid_shell
    echo -e "${GREEN}✅ Shell App started (PID: $SHELL_PID)${NC}"
    cd ../..
else
    echo -e "${RED}❌ Failed to start Shell App${NC}"
    exit 1
fi

echo ""
echo -e "${GREEN}✅ All services started!${NC}"
echo "======================"
echo ""
echo -e "${BLUE}🌐 Application URLs:${NC}"
echo -e "  ${GREEN}Shell App (Main):${NC}    http://localhost:3000"
echo -e "  ${GREEN}Integriti Module:${NC}    http://localhost:3001"
echo -e "  ${GREEN}Vigil Module:${NC}        http://localhost:3002"
echo -e "  ${GREEN}Clarity Module:${NC}      http://localhost:3003"
echo -e "  ${GREEN}Watchdog Module:${NC}     http://localhost:3004"
echo -e "  ${GREEN}Company Module:${NC}      http://localhost:3005"
echo -e "  ${GREEN}Finance Module:${NC}      http://localhost:3006"
echo ""
echo -e "${YELLOW}🔍 Access the application at: http://localhost:3000${NC}"
echo ""
echo -e "${BLUE}💡 Development Tips:${NC}"
echo -e "  • Check individual modules at their respective ports"
echo -e "  • Use browser dev tools to debug module loading"
echo -e "  • Stop a module to test error boundaries"
echo ""
echo -e "${YELLOW}Press Ctrl+C to stop all services${NC}"

# Function to cleanup on exit
cleanup() {
    echo ""
    echo -e "${YELLOW}🛑 Stopping all services...${NC}"
    
    # Kill all services
    for pid_file in .pid_*; do
        if [ -f "$pid_file" ]; then
            pid=$(cat "$pid_file")
            if kill -0 $pid 2>/dev/null; then
                kill $pid
                echo -e "${GREEN}✅ Stopped service (PID: $pid)${NC}"
            fi
            rm -f "$pid_file"
        fi
    done
    
    echo -e "${GREEN}✅ All services stopped${NC}"
    exit 0
}

# Set up signal handlers
trap cleanup SIGINT SIGTERM

# Wait for shell app to keep script running
wait $SHELL_PID
