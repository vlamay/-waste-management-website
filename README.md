# 🚀 Waste Management Website - Full-Stack DevOps Project

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Docker](https://img.shields.io/badge/Docker-Containerized-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)
[![Terraform](https://img.shields.io/badge/Terraform-Infrastructure-623CE4?logo=terraform&logoColor=white)](https://www.terraform.io/)
[![AWS](https://img.shields.io/badge/AWS-Deployed-FF9900?logo=amazon-aws&logoColor=white)](https://aws.amazon.com/)

> Production-ready full-stack application with complete DevOps pipeline, containerization, and infrastructure automation.

## ✨ Features

### **Frontend (Next.js 14)**
- 🎨 **Modern UI** - Responsive design with Tailwind CSS
- 📱 **Mobile-first** - Optimized for all devices
- ⚡ **Performance** - Server-side rendering and optimization
- 🔒 **Type Safety** - Full TypeScript implementation
- 🎭 **Animations** - Smooth transitions with Framer Motion

### **Backend (Node.js)**
- 🚀 **REST API** - Clean architecture with Express
- 🗄️ **Database** - Prisma ORM with PostgreSQL
- 📧 **Email Service** - Automated notifications
- 🔐 **Security** - Input validation and sanitization
- 📊 **Logging** - Comprehensive request/response logging

### **DevOps & Infrastructure**
- 🐳 **Containerization** - Multi-stage Docker builds
- ☁️ **Infrastructure as Code** - Terraform automation
- 🔄 **CI/CD Pipeline** - GitHub Actions automation
- 🛡️ **Security Scanning** - Automated vulnerability detection
- 📈 **Monitoring** - Health checks and metrics

## 🏗️ Architecture

```mermaid
graph TB
    subgraph "Frontend"
        NEXT[Next.js 14]
        TAILWIND[Tailwind CSS]
        TYPESCRIPT[TypeScript]
    end
    
    subgraph "Backend"
        NODE[Node.js]
        EXPRESS[Express]
        PRISMA[Prisma ORM]
        POSTGRES[PostgreSQL]
    end
    
    subgraph "DevOps"
        DOCKER[Docker]
        TERRAFORM[Terraform]
        GITHUB[GitHub Actions]
        SECURITY[Security Scanning]
    end
    
    subgraph "Cloud"
        AWS[AWS]
        ECS[ECS/Fargate]
        RDS[RDS PostgreSQL]
        S3[S3 Static Assets]
    end
    
    NEXT --> NODE
    NODE --> PRISMA
    PRISMA --> POSTGRES
    DOCKER --> AWS
    TERRAFORM --> AWS
    GITHUB --> DOCKER
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Docker & Docker Compose
- Terraform >= 1.5
- AWS CLI configured

### Local Development

```bash
# Clone the repository
git clone https://github.com/vlamay/waste-management-website.git
cd waste-management-website

# Install dependencies
npm install

# Start with Docker Compose
docker-compose up -d

# Or run locally
npm run dev
```

### Production Deployment

```bash
# Deploy infrastructure
cd infrastructure/terraform
terraform init
terraform plan
terraform apply

# Deploy application
./deploy.sh
```

## 📋 Project Structure

```
waste-management-website/
├── app/                    # Next.js frontend
│   ├── components/         # React components
│   ├── api/               # API routes
│   └── pages/             # Application pages
├── backend/               # Node.js backend
│   ├── src/              # Source code
│   └── prisma/           # Database schema
├── infrastructure/        # DevOps configuration
│   ├── docker/           # Docker files
│   └── terraform/        # Infrastructure as Code
├── .github/              # CI/CD workflows
│   └── workflows/        # GitHub Actions
└── docs/                 # Documentation
```

## 🛠️ Tech Stack

### **Frontend**
- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Zod** - Schema validation

### **Backend**
- **Node.js** - Runtime
- **Express** - Web framework
- **Prisma** - Database ORM
- **PostgreSQL** - Database
- **Nodemailer** - Email service

### **DevOps**
- **Docker** - Containerization
- **Terraform** - Infrastructure as Code
- **GitHub Actions** - CI/CD
- **AWS** - Cloud platform
- **tfsec/checkov** - Security scanning

## 🔧 Configuration

### Environment Variables

```bash
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/waste_management"

# Email
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-password"

# AWS
AWS_REGION="us-east-1"
AWS_ACCESS_KEY_ID="your-access-key"
AWS_SECRET_ACCESS_KEY="your-secret-key"
```

### Docker Configuration

```yaml
# docker-compose.yml
version: '3.8'
services:
  frontend:
    build: ./infrastructure/docker/Dockerfile.frontend
    ports:
      - "3000:3000"
  
  backend:
    build: ./infrastructure/docker/Dockerfile.backend
    ports:
      - "3001:3001"
    environment:
      - DATABASE_URL=${DATABASE_URL}
  
  database:
    image: postgres:15
    environment:
      - POSTGRES_DB=waste_management
      - POSTGRES_USER=user
      - POSTGRES_PASSWORD=password
```

## 🚀 Deployment

### **Option 1: Docker Compose (Local)**
```bash
docker-compose up -d
```

### **Option 2: AWS ECS (Production)**
```bash
# Deploy infrastructure
cd infrastructure/terraform
terraform init
terraform plan
terraform apply

# Deploy application
./deploy.sh
```

### **Option 3: Manual Deployment**
```bash
# Build and push images
docker build -t waste-management-frontend .
docker build -t waste-management-backend .

# Deploy to AWS
aws ecs create-service --cluster waste-management --service frontend
aws ecs create-service --cluster waste-management --service backend
```

## 📊 Monitoring & Observability

### **Health Checks**
- **Frontend**: `GET /api/health`
- **Backend**: `GET /api/health`
- **Database**: Connection monitoring

### **Metrics**
- **Response Time** - API performance
- **Error Rate** - Application stability
- **Throughput** - Request volume
- **Resource Usage** - CPU/Memory utilization

### **Logging**
- **Application Logs** - Structured logging
- **Access Logs** - Request/response tracking
- **Error Logs** - Exception handling
- **Security Logs** - Authentication events

## 🔒 Security

### **Application Security**
- **Input Validation** - Zod schemas
- **SQL Injection** - Prisma ORM protection
- **XSS Prevention** - Content Security Policy
- **CSRF Protection** - Token validation
- **Rate Limiting** - Request throttling

### **Infrastructure Security**
- **Network Isolation** - VPC configuration
- **Access Control** - IAM roles and policies
- **Encryption** - TLS/SSL certificates
- **Secrets Management** - AWS Secrets Manager
- **Vulnerability Scanning** - Automated security checks

## 📈 Performance

### **Frontend Optimization**
- **Code Splitting** - Dynamic imports
- **Image Optimization** - Next.js Image component
- **Caching** - Static asset caching
- **Bundle Analysis** - Webpack bundle analyzer
- **Lighthouse Score** - 90+ performance rating

### **Backend Optimization**
- **Database Indexing** - Query optimization
- **Connection Pooling** - Database connections
- **Caching** - Redis integration
- **Compression** - Gzip compression
- **Load Balancing** - Multiple instances

## 💰 Cost Optimization

### **Infrastructure Costs**
- **Spot Instances** - 70% cost reduction
- **Auto-scaling** - Dynamic resource allocation
- **Reserved Instances** - Long-term savings
- **Storage Optimization** - S3 lifecycle policies
- **Network Optimization** - CloudFront CDN

### **Estimated Monthly Costs**
- **Development**: ~$50-100
- **Staging**: ~$100-200
- **Production**: ~$200-500

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- 📧 **Email**: vla.maidaniuk@gmail.com
- 🐛 **Issues**: [GitHub Issues](https://github.com/vlamay/waste-management-website/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/vlamay/waste-management-website/discussions)

## 🙏 Acknowledgments

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Terraform AWS Provider](https://registry.terraform.io/providers/hashicorp/aws/latest)
- [Docker Documentation](https://docs.docker.com/)

---

**⭐ Star this repository if you find it useful!**