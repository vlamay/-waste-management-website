# Complete Deployment Guide - Waste Management Website

## 📋 Project Overview

**Production-ready waste management website** with:
- ✅ Czech language interface
- ✅ Orange (#FF6B00) & Cream (#F5F1E8) color scheme
- ✅ Auto-popup booking modal
- ✅ Email notifications
- ✅ Responsive design
- ✅ Full AWS infrastructure
- ✅ CI/CD pipeline

---

## 🎯 Quick Start (3 Steps)

### Option A: Local Development (5 minutes)

```bash
# 1. Clone and setup
git clone <your-repo>
cd waste-management-website
cp .env.example .env
cp backend/.env.example backend/.env

# 2. Start everything
docker-compose up

# 3. Access
open http://localhost:3000
```

### Option B: AWS Production (30 minutes)

```bash
# Run automated deployment script
./deploy.sh
# Select option 2 (AWS Production)
# Follow prompts
```

---

## 📦 What's Included

### Frontend (Next.js 14)
```
app/
├── components/
│   ├── Header.tsx          # Navigation with logo
│   ├── Footer.tsx          # Contact info
│   ├── BookingModal.tsx    # Auto-popup form (2.5s)
│   ├── HeroSection.tsx     # Main banner
│   ├── ContainerTypes.tsx  # Price cards
│   ├── ServicesSection.tsx # 6 services grid
│   └── ProcessSection.tsx  # 5-step process
├── page.tsx                # Homepage
├── o-nas/page.tsx         # About page
├── sluzby/page.tsx        # Services page
└── kontakt/page.tsx       # Contact page
```

### Backend (Node.js + Express)
```
backend/
├── src/
│   ├── server.ts          # Express app
│   ├── routes/
│   │   ├── bookings.ts    # Booking API
│   │   └── contact.ts     # Contact API
│   └── services/
│       └── email.ts       # Email service
└── prisma/
    └── schema.prisma      # Database schema
```

### Infrastructure (Terraform)
```
infrastructure/
├── terraform/
│   ├── main.tf           # VPC, ALB, ECS, RDS
│   └── variables.tf      # Configuration
└── docker/
    ├── Dockerfile.frontend
    └── Dockerfile.backend
```

---

## 🚀 Detailed Deployment Steps

### Step 1: Local Testing

```bash
# Install dependencies
npm install
cd backend && npm install && cd ..

# Setup database
docker run -d -p 5432:5432 \
  -e POSTGRES_DB=wastemanagement \
  -e POSTGRES_PASSWORD=postgres \
  postgres:16-alpine

# Run migrations
cd backend
npx prisma migrate dev
cd ..

# Start services
# Terminal 1
cd backend && npm run dev

# Terminal 2
npm run dev

# Test
open http://localhost:3000
```

**✅ Verify:**
- Homepage loads with orange/cream colors
- Booking modal auto-appears after 2-3 seconds
- Form validation works
- All pages accessible (Domov, O nás, Služby, Kontakt)

---

### Step 2: Configure Email

#### Option A: Gmail (Development)

1. Enable 2FA: https://myaccount.google.com/security
2. Create App Password: https://myaccount.google.com/apppasswords
3. Update `backend/.env`:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=xxxx-xxxx-xxxx-xxxx
SMTP_FROM=info@wastemanagement.sk
ADMIN_EMAIL=admin@wastemanagement.sk
```

#### Option B: AWS SES (Production)

```bash
# 1. Verify domain in AWS SES
aws ses verify-domain-identity --domain ekosluzby.sk

# 2. Create SMTP credentials
aws iam create-user --user-name ses-smtp-user
aws iam create-access-key --user-name ses-smtp-user

# 3. Update backend/.env
SMTP_HOST=email-smtp.eu-central-1.amazonaws.com
SMTP_PORT=587
SMTP_USER=<access-key-id>
SMTP_PASS=<smtp-password>
```

---

### Step 3: AWS Infrastructure Setup

#### Prerequisites:
- AWS Account
- AWS CLI configured
- Terraform installed

#### Deploy Infrastructure:

```bash
cd infrastructure/terraform

# Initialize
terraform init

# Review plan
terraform plan \
  -var="db_username=admin" \
  -var="db_password=YOUR_SECURE_PASSWORD_HERE" \
  -out=tfplan

# Apply
terraform apply tfplan

# Save outputs
terraform output > outputs.txt
```

**Created Resources:**
- VPC with public/private subnets
- RDS PostgreSQL (t4g.micro)
- ECS Cluster (Fargate)
- Application Load Balancer
- ECR Repositories
- CloudWatch Log Groups
- Security Groups
- WAF Rules

**Cost:** ~€60/month

---

### Step 4: Build & Push Docker Images

```bash
# Configure AWS
aws configure
# Enter Access Key, Secret Key, Region: eu-central-1

# Login to ECR
aws ecr get-login-password --region eu-central-1 | \
  docker login --username AWS --password-stdin \
  <account-id>.dkr.ecr.eu-central-1.amazonaws.com

# Build and push frontend
docker build -t waste-mgmt-frontend \
  -f infrastructure/docker/Dockerfile.frontend .

docker tag waste-mgmt-frontend:latest \
  <account-id>.dkr.ecr.eu-central-1.amazonaws.com/waste-mgmt-frontend:latest

docker push <account-id>.dkr.ecr.eu-central-1.amazonaws.com/waste-mgmt-frontend:latest

# Build and push backend
docker build -t waste-mgmt-backend \
  -f infrastructure/docker/Dockerfile.backend .

docker tag waste-mgmt-backend:latest \
  <account-id>.dkr.ecr.eu-central-1.amazonaws.com/waste-mgmt-backend:latest

docker push <account-id>.dkr.ecr.eu-central-1.amazonaws.com/waste-mgmt-backend:latest
```

---

### Step 5: Setup CI/CD (GitHub Actions)

1. **Add GitHub Secrets:**

Go to: Repository → Settings → Secrets → Actions

Add:
```
AWS_ACCESS_KEY_ID = <your-key>
AWS_SECRET_ACCESS_KEY = <your-secret>
AWS_ACCOUNT_ID = <12-digit-id>
```

2. **Push code:**

```bash
git add .
git commit -m "Initial deployment"
git push origin main
```

3. **Monitor deployment:**

Go to: Repository → Actions → Deploy to Production

Pipeline will:
1. ✅ Run security scans
2. ✅ Build Docker images
3. ✅ Push to ECR
4. ✅ Deploy to ECS
5. ✅ Wait for services to stabilize

---

### Step 6: Configure Domain & SSL

#### A. Get ALB DNS:

```bash
cd infrastructure/terraform
terraform output alb_dns_name
# Output: waste-mgmt-alb-123456789.eu-central-1.elb.amazonaws.com
```

#### B. Configure DNS:

In your domain registrar (e.g., GoDaddy, Cloudflare):

```
Type: CNAME
Name: www
Value: <alb-dns-name>
TTL: 300
```

#### C. Add SSL Certificate:

```bash
# Request certificate
aws acm request-certificate \
  --domain-name ekosluzby.sk \
  --subject-alternative-names www.ekosluzby.sk \
  --validation-method DNS \
  --region eu-central-1

# Get validation records
aws acm describe-certificate \
  --certificate-arn <cert-arn> \
  --region eu-central-1
```

Add DNS validation records, then:

```bash
# Update ALB listener to use HTTPS
aws elbv2 create-listener \
  --load-balancer-arn <alb-arn> \
  --protocol HTTPS \
  --port 443 \
  --certificates CertificateArn=<cert-arn> \
  --default-actions Type=forward,TargetGroupArn=<tg-arn>
```

---

### Step 7: Database Migration

```bash
# SSH into ECS task or run locally with prod DB
export DATABASE_URL="postgresql://admin:password@rds-endpoint:5432/wastemanagement"

cd backend
npx prisma migrate deploy
```

---

### Step 8: Smoke Testing

```bash
# Health check
curl https://www.ekosluzby.sk/api/health

# Test booking (should send email)
curl -X POST https://www.ekosluzby.sk/api/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "containerType": "5m3",
    "wasteType": "mixed",
    "customerName": "Test User",
    "phone": "+421123456789",
    "email": "test@example.com",
    "address": "Test Address 123",
    "deliveryDate": "2025-11-01",
    "deliveryTime": "10:00",
    "gdprConsent": true
  }'
```

**✅ Success Criteria:**
- ✅ Website loads at https://www.ekosluzby.sk
- ✅ SSL certificate valid
- ✅ Booking form works
- ✅ Emails arrive
- ✅ Data saved to database

---

## 🔍 Monitoring

### CloudWatch Logs

```bash
# View frontend logs
aws logs tail /ecs/waste-mgmt-frontend --follow

# View backend logs
aws logs tail /ecs/waste-mgmt-backend --follow
```

### Database Access

```bash
# Connect to RDS
psql postgresql://admin:password@<rds-endpoint>:5432/wastemanagement

# Or use Prisma Studio
cd backend
npx prisma studio
```

### Metrics Dashboard

AWS Console → CloudWatch → Dashboards → Create

Add widgets for:
- ALB Request Count
- ECS CPU/Memory
- RDS Connections
- Response Time

---

## 🛠️ Troubleshooting

### Issue: ECS task keeps restarting

```bash
# Check logs
aws logs tail /ecs/waste-mgmt-frontend --follow

# Common fixes:
# 1. Environment variables missing
# 2. Database connection failed
# 3. Out of memory (increase task size)
```

### Issue: Email not sending

```bash
# Test SMTP connection
cd backend
node -e "
const nodemailer = require('nodemailer');
const transport = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  auth: { user: 'email', pass: 'pass' }
});
transport.verify().then(console.log).catch(console.error);
"
```

### Issue: Database migration failed

```bash
# Reset and retry
cd backend
npx prisma migrate reset
npx prisma migrate deploy
```

---

## 💰 Cost Optimization

### Development (€0/month)
- Use docker-compose locally
- Free tier resources

### Production Starter (€30/month)
- ECS Fargate Spot: 50% cheaper
- RDS t4g.micro: €15/month
- Single NAT Gateway: Save €30/month

### Production Full (€60/month)
- Current configuration
- High availability
- Auto-scaling

---

## 📈 Next Steps

1. **Admin Panel** (Week 2):
   - Authentication (JWT)
   - Booking management
   - Status updates
   - Export to CSV

2. **Payment Integration** (Week 3):
   - Stripe integration
   - Invoice generation
   - Payment tracking

3. **SMS Notifications** (Week 4):
   - Twilio integration
   - Delivery confirmations
   - Status updates

4. **Analytics** (Week 5):
   - Google Analytics
   - Conversion tracking
   - User behavior

---

## 🎓 Learning Resources

- [Next.js Docs](https://nextjs.org/docs)
- [AWS ECS Guide](https://docs.aws.amazon.com/ecs/)
- [Terraform AWS](https://registry.terraform.io/providers/hashicorp/aws/)
- [Prisma Docs](https://www.prisma.io/docs)

---

## 📞 Support

Issues? Contact:
- Email: support@wastemanagement.sk
- GitHub: [Open Issue](https://github.com/your-repo/issues)

---

**Deploy Time:** 30-45 minutes
**Maintenance:** 2-4 hours/month
**Difficulty:** Intermediate

Good luck with your deployment! 🚀
