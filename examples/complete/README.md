# Complete EKS Security Example

This example demonstrates a production-ready EKS cluster with comprehensive security features, compliance controls, and monitoring capabilities.

## Features

- ✅ **Private EKS cluster** with no public API endpoint
- ✅ **Encrypted etcd** with KMS encryption
- ✅ **Pod Security Standards** enforced (restricted profile)
- ✅ **IRSA enabled** for secure pod-to-AWS service communication
- ✅ **CloudWatch logging** with 90-day retention
- ✅ **Compliance ready** for PCI-DSS, SOC2, and ISO-27001
- ✅ **Mixed node groups** (ON_DEMAND + SPOT instances)
- ✅ **VPC Flow Logs** enabled
- ✅ **GuardDuty** and **Security Hub** integration
- ✅ **Custom OPA policies** for additional security

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        AWS Account                           │
│  ┌───────────────────────────────────────────────────────┐  │
│  │                      VPC (10.0.0.0/16)                │  │
│  │  ┌─────────────────┐         ┌─────────────────┐     │  │
│  │  │  Private Subnet │         │  Private Subnet │     │  │
│  │  │   (10.0.1.0/24) │         │   (10.0.2.0/24) │     │  │
│  │  │   ┌─────────┐   │         │   ┌─────────┐   │     │  │
│  │  │   │  EKS    │   │         │   │  EKS    │   │     │  │
│  │  │   │  Nodes  │   │         │   │  Nodes  │   │     │  │
│  │  │   │ (ON_DEM)│   │         │   │ (SPOT)  │   │     │  │
│  │  │   └─────────┘   │         │   └─────────┘   │     │  │
│  │  └─────────────────┘         └─────────────────┘     │  │
│  │           │                            │              │  │
│  │  ┌────────▼───────────────────────────▼──────────┐   │  │
│  │  │      EKS Control Plane (Private)              │   │  │
│  │  │  ┌──────────────────────────────────────────┐ │   │  │
│  │  │  │  API Server │ Scheduler │ Controllers   │ │   │  │
│  │  │  └──────────────────────────────────────────┘ │   │  │
│  │  └──────────────────────────────────────────────┘   │  │
│  │                   │                                   │  │
│  │         ┌─────────▼─────────┐                        │  │
│  │         │   CloudWatch      │                        │  │
│  │         │   Audit Logs      │                        │  │
│  │         └───────────────────┘                        │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │ KMS Keys     │  │ Secrets Mgr  │  │ ECR          │     │
│  │ (Encryption) │  │ (Credentials)│  │ (Images)     │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │ GuardDuty    │  │ Security Hub │  │ VPC Flow     │     │
│  │ (Threat Det) │  │ (Compliance) │  │ Logs         │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└─────────────────────────────────────────────────────────────┘
```

## Usage

### Prerequisites

- Terraform >= 1.5
- AWS CLI configured
- kubectl >= 1.28

### Deployment

```bash
# Clone the repository
git clone https://github.com/vlamay/terraform-aws-eks-security.git
cd terraform-aws-eks-security/examples/complete

# Initialize Terraform
terraform init

# Review the plan
terraform plan

# Deploy the cluster
terraform apply

# Configure kubectl
aws eks update-kubeconfig --name secure-eks-cluster --region us-east-1
```

### Verification

```bash
# Check cluster status
kubectl get nodes

# Verify security policies
kubectl get psp

# Check OIDC provider
aws iam list-openid-connect-providers

# Verify encryption
aws eks describe-cluster --name secure-eks-cluster --query "cluster.encryptionConfig"

# Check GuardDuty
aws guardduty list-detectors

# Check Security Hub
aws securityhub describe-hub
```

## Configuration

### Variables

| Name | Description | Type | Default | Required |
|------|-------------|------|---------|:--------:|
| cluster_name | Name of the EKS cluster | string | "secure-eks-cluster" | no |
| cluster_version | Kubernetes version | string | "1.28" | no |
| compliance_standards | List of compliance standards | list(string) | ["PCI-DSS", "SOC2", "ISO-27001"] | no |

### Outputs

| Name | Description |
|------|-------------|
| cluster_endpoint | Endpoint for EKS control plane |
| cluster_security_group_id | Security group ID attached to the EKS cluster |
| cluster_oidc_issuer_url | OIDC issuer URL for IRSA |
| estimated_monthly_cost | Estimated monthly cost breakdown |

## Security Features

### 1. Network Security
- **Private subnets only** - No public IP addresses
- **NAT Gateway** - Outbound internet access through NAT
- **VPC Flow Logs** - Network traffic monitoring
- **Security groups** - Restrictive ingress/egress rules

### 2. Cluster Security
- **Private API endpoint** - No public access to control plane
- **Encrypted etcd** - Data at rest encryption with KMS
- **Pod Security Standards** - Restricted security profile
- **Custom OPA policies** - Additional security controls

### 3. Access Control
- **IRSA enabled** - Secure pod-to-AWS service communication
- **RBAC** - Kubernetes role-based access control
- **IAM integration** - AWS IAM for cluster access

### 4. Monitoring & Compliance
- **CloudWatch logging** - All API calls logged
- **GuardDuty** - Threat detection
- **Security Hub** - Compliance monitoring
- **Audit trail** - Complete audit trail for compliance

### 5. Cost Optimization
- **Mixed instance types** - ON_DEMAND + SPOT instances
- **Auto-scaling** - Dynamic resource allocation
- **Right-sizing** - Optimal instance selection

## Cost Estimation

| Component | Monthly Cost |
|-----------|-------------|
| EKS Control Plane | ~$72 |
| Worker Nodes (2x ON_DEMAND + 1x SPOT) | ~$120 |
| NAT Gateway | ~$45 |
| VPC Flow Logs | ~$15 |
| Data Transfer | ~$30 |
| **Total** | **~$282/month** |

## Compliance

### PCI-DSS Requirements
- ✅ **Network segmentation** with private subnets
- ✅ **Encryption at rest** with KMS
- ✅ **Access logging** with CloudWatch
- ✅ **Vulnerability scanning** with Security Hub

### SOC2 Requirements
- ✅ **Access controls** with IAM and RBAC
- ✅ **Monitoring** with CloudWatch and GuardDuty
- ✅ **Incident response** with Security Hub
- ✅ **Data protection** with encryption

### ISO-27001 Requirements
- ✅ **Information security management**
- ✅ **Risk assessment** with GuardDuty
- ✅ **Access control** with IAM
- ✅ **Monitoring** with comprehensive logging

## Cleanup

```bash
# Destroy the infrastructure
terraform destroy

# Verify cleanup
aws eks list-clusters
aws ec2 describe-vpcs --filters "Name=tag:Name,Values=eks-security-vpc"
```

## Next Steps

1. **Deploy applications** using the secure cluster
2. **Configure monitoring** with Prometheus and Grafana
3. **Set up CI/CD** pipelines for automated deployments
4. **Implement backup** strategies for disaster recovery
5. **Configure alerting** for security and performance issues

## Troubleshooting

### Common Issues

1. **Cluster creation fails**
   - Check AWS credentials and permissions
   - Verify VPC and subnet configuration
   - Ensure sufficient limits for EKS service

2. **Node group fails to join**
   - Check security group rules
   - Verify IAM role permissions
   - Check subnet configuration

3. **Pod security violations**
   - Review Pod Security Standards
   - Check security contexts in pod specs
   - Verify OPA Gatekeeper policies

### Support

- 📧 Email: vla.maidaniuk@gmail.com
- 🐛 Issues: [GitHub Issues](https://github.com/vlamay/terraform-aws-eks-security/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/vlamay/terraform-aws-eks-security/discussions)
