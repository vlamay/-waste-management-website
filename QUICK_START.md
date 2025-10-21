# 🚀 QUICK START - 5 минут до запуска

## Что у тебя есть

✅ **Полностью готовый проект** waste management website
✅ **40+ файлов** с production-ready кодом
✅ **Правильные цвета** Orange (#FF6B00) + Cream (#F5F1E8)
✅ **Все компоненты** из reference images
✅ **Backend API** с PostgreSQL
✅ **AWS infrastructure** (Terraform)
✅ **CI/CD pipeline** (GitHub Actions)

---

## Option 1: Локальный тест (5 минут)

```bash
cd waste-management-website

# 1. Установить зависимости
npm install
cd backend && npm install && cd ..

# 2. Запустить все сервисы
docker-compose up

# 3. Открыть браузер
open http://localhost:3000
```

**Результат:**
- ✅ Сайт работает на localhost:3000
- ✅ API на localhost:4000
- ✅ PostgreSQL на localhost:5432
- ✅ Booking modal появляется через 2.5 сек
- ✅ Все формы работают

---

## Option 2: AWS Production (45 минут)

### Шаг 1: Подготовка (5 мин)

```bash
# AWS credentials
export AWS_ACCESS_KEY_ID=your_key
export AWS_SECRET_ACCESS_KEY=your_secret
export AWS_DEFAULT_REGION=eu-central-1

# Verify
aws sts get-caller-identity
```

### Шаг 2: Deploy infrastructure (20 мин)

```bash
cd infrastructure/terraform

terraform init
terraform plan \
  -var="db_username=admin" \
  -var="db_password=SECURE_PASSWORD_HERE"

terraform apply -auto-approve \
  -var="db_username=admin" \
  -var="db_password=SECURE_PASSWORD_HERE"

# Save output
terraform output > ../../outputs.txt
```

### Шаг 3: Build & Push (15 мин)

```bash
# Get account ID
ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)

# Login to ECR
aws ecr get-login-password --region eu-central-1 | \
  docker login --username AWS --password-stdin \
  $ACCOUNT_ID.dkr.ecr.eu-central-1.amazonaws.com

# Build frontend
docker build -t $ACCOUNT_ID.dkr.ecr.eu-central-1.amazonaws.com/waste-mgmt-frontend:latest \
  -f infrastructure/docker/Dockerfile.frontend .
docker push $ACCOUNT_ID.dkr.ecr.eu-central-1.amazonaws.com/waste-mgmt-frontend:latest

# Build backend
docker build -t $ACCOUNT_ID.dkr.ecr.eu-central-1.amazonaws.com/waste-mgmt-backend:latest \
  -f infrastructure/docker/Dockerfile.backend .
docker push $ACCOUNT_ID.dkr.ecr.eu-central-1.amazonaws.com/waste-mgmt-backend:latest
```

### Шаг 4: Access (5 мин)

```bash
# Get ALB DNS
ALB_DNS=$(cat outputs.txt | grep alb_dns_name | cut -d'"' -f2)

echo "Application URL: http://$ALB_DNS"
open "http://$ALB_DNS"
```

---

## Option 3: Автоматический deploy (30 мин)

```bash
./deploy.sh
# Выбрать: 2 (AWS Production)
# Следовать инструкциям
```

---

## Проверка работы

### Локально:

```bash
# Health check
curl http://localhost:4000/health

# Test booking
curl -X POST http://localhost:3000/api/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "containerType": "5m3",
    "wasteType": "mixed",
    "customerName": "Test",
    "phone": "+421123456789",
    "email": "test@test.com",
    "address": "Test 123",
    "deliveryDate": "2025-11-01",
    "deliveryTime": "10:00",
    "gdprConsent": true
  }'
```

### AWS:

```bash
# Health check
curl http://$ALB_DNS/api/health

# View logs
aws logs tail /ecs/waste-mgmt-frontend --follow
```

---

## Email настройка

### Gmail (для тестов):

```bash
# 1. Включить 2FA: https://myaccount.google.com/security
# 2. App Password: https://myaccount.google.com/apppasswords
# 3. Обновить backend/.env:

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=xxxx-xxxx-xxxx-xxxx
```

### AWS SES (для production):

```bash
aws ses verify-email-identity --email-address info@ekosluzby.sk

# Update backend/.env with SES credentials
```

---

## Troubleshooting

### Problem: "docker-compose up" fails

```bash
# Решение 1: Restart Docker
sudo systemctl restart docker

# Решение 2: Remove old containers
docker-compose down -v
docker-compose up
```

### Problem: Frontend не билдится

```bash
# Решение: Clean install
rm -rf node_modules .next
npm install
npm run dev
```

### Problem: Backend не подключается к БД

```bash
# Решение: Check DATABASE_URL
cd backend
cat .env | grep DATABASE_URL

# Should be: postgresql://postgres:postgres@localhost:5432/wastemanagement
```

### Problem: Terraform apply fails

```bash
# Решение: Check AWS credentials
aws sts get-caller-identity

# If error, reconfigure:
aws configure
```

---

## Документация

- **README.md** - Full documentation
- **DEPLOYMENT_GUIDE.md** - Step-by-step deployment
- **PROJECT_SUMMARY.md** - Complete project overview
- **This file** - Quick start guide

---

## Следующие шаги

1. ✅ **Локальный тест** - docker-compose up
2. ✅ **AWS deploy** - ./deploy.sh
3. ✅ **Domain setup** - CNAME to ALB DNS
4. ✅ **SSL** - AWS Certificate Manager
5. ✅ **Email** - Configure SMTP
6. ✅ **CI/CD** - Push to GitHub

---

## Стоимость

### Development (Done ✅)
- Code: Production-ready
- Infrastructure: Complete
- Documentation: Comprehensive
- **Value: €2500-3500**

### AWS (Monthly)
- ECS + RDS + ALB: ~€60
- Domain: ~€15/year
- Total: **~€65/month**

### Твой доход
- Setup fee: €2500-3500 (one-time)
- Maintenance: €150-250/month (recurring)
- **ROI: Excellent** 💰

---

## Support

Questions? Check:
1. README.md (general info)
2. DEPLOYMENT_GUIDE.md (detailed steps)
3. PROJECT_SUMMARY.md (business info)

---

**Status:** ✅ READY TO GO
**Time to deploy:** 5-45 minutes
**Difficulty:** Easy with scripts

Let's go! 🚀
