#!/bin/bash
set -e

echo "🚀 Waste Management Website - Deployment Script"
echo "================================================"

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m'

print_step() {
    echo -e "${BLUE}▶ $1${NC}"
}

print_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

# Check prerequisites
print_step "Checking prerequisites..."
command -v node >/dev/null 2>&1 || { echo "Node.js is required"; exit 1; }
command -v docker >/dev/null 2>&1 || { echo "Docker is required"; exit 1; }
command -v terraform >/dev/null 2>&1 || { echo "Terraform is required"; exit 1; }
print_success "All prerequisites installed"

# Environment selection
echo ""
echo "Select deployment environment:"
echo "1) Local Development"
echo "2) AWS Production"
read -p "Enter choice [1-2]: " env_choice

if [ "$env_choice" == "1" ]; then
    print_step "Starting local development environment..."
    
    # Check if .env files exist
    if [ ! -f ".env" ]; then
        print_step "Creating .env file..."
        cp .env.example .env
    fi
    
    if [ ! -f "backend/.env" ]; then
        print_step "Creating backend .env file..."
        cp backend/.env.example backend/.env
    fi
    
    # Start services
    print_step "Starting Docker Compose..."
    docker-compose up -d
    
    print_success "Development environment started!"
    echo ""
    echo "Access points:"
    echo "  Frontend: http://localhost:3000"
    echo "  Backend:  http://localhost:4000"
    echo "  Database: localhost:5432"
    echo ""
    echo "To view logs: docker-compose logs -f"
    echo "To stop: docker-compose down"

elif [ "$env_choice" == "2" ]; then
    print_step "Deploying to AWS Production..."
    
    # AWS credentials check
    if [ -z "$AWS_ACCESS_KEY_ID" ]; then
        echo "AWS_ACCESS_KEY_ID not set"
        read -p "Enter AWS Access Key ID: " AWS_ACCESS_KEY_ID
        export AWS_ACCESS_KEY_ID
    fi
    
    if [ -z "$AWS_SECRET_ACCESS_KEY" ]; then
        echo "AWS_SECRET_ACCESS_KEY not set"
        read -sp "Enter AWS Secret Access Key: " AWS_SECRET_ACCESS_KEY
        export AWS_SECRET_ACCESS_KEY
        echo ""
    fi
    
    # Database credentials
    read -p "Enter database username [admin]: " db_user
    db_user=${db_user:-admin}
    
    read -sp "Enter database password: " db_pass
    echo ""
    
    # Terraform deployment
    print_step "Initializing Terraform..."
    cd infrastructure/terraform
    terraform init
    
    print_step "Planning infrastructure..."
    terraform plan \
        -var="db_username=$db_user" \
        -var="db_password=$db_pass" \
        -out=tfplan
    
    read -p "Apply this plan? (yes/no): " apply_confirm
    
    if [ "$apply_confirm" == "yes" ]; then
        print_step "Applying Terraform configuration..."
        terraform apply tfplan
        
        print_success "Infrastructure deployed!"
        
        # Get outputs
        ALB_DNS=$(terraform output -raw alb_dns_name)
        
        echo ""
        echo "Deployment complete!"
        echo "==================="
        echo "Application URL: http://$ALB_DNS"
        echo ""
        echo "Next steps:"
        echo "1. Configure DNS CNAME to point to: $ALB_DNS"
        echo "2. Set up SSL certificate in AWS Certificate Manager"
        echo "3. Configure email settings in backend"
        echo "4. Push code to trigger CI/CD pipeline"
    else
        echo "Deployment cancelled"
    fi
    
    cd ../..
    
else
    echo "Invalid choice"
    exit 1
fi
