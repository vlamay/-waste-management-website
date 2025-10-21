# Basic EKS Security Example

This example demonstrates how to create a secure EKS cluster with minimal configuration using the `terraform-aws-eks-security` module.

## Features

- ✅ **Private EKS cluster** with no public API endpoint
- ✅ **Encrypted etcd** with KMS encryption
- ✅ **Pod Security Standards** enforced (restricted profile)
- ✅ **IRSA enabled** for secure pod-to-AWS service communication
- ✅ **CloudWatch logging** enabled
- ✅ **Compliance ready** for PCI-DSS and SOC2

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
cd terraform-aws-eks-security/examples/basic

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
```

## Configuration

### Variables

| Name | Description | Type | Default | Required |
|------|-------------|------|---------|:--------:|
| cluster_name | Name of the EKS cluster | string | "secure-eks-cluster" | no |
| cluster_version | Kubernetes version | string | "1.28" | no |
| compliance_standards | List of compliance standards | list(string) | ["PCI-DSS", "SOC2"] | no |

### Outputs

| Name | Description |
|------|-------------|
| cluster_endpoint | Endpoint for EKS control plane |
| cluster_security_group_id | Security group ID attached to the EKS cluster |
| cluster_oidc_issuer_url | OIDC issuer URL for IRSA |

## Security Features

### 1. Network Security
- **Private subnets only** - No public IP addresses
- **NAT Gateway** - Outbound internet access through NAT
- **Security groups** - Restrictive ingress/egress rules

### 2. Cluster Security
- **Private API endpoint** - No public access to control plane
- **Encrypted etcd** - Data at rest encryption with KMS
- **Pod Security Standards** - Restricted security profile

### 3. Access Control
- **IRSA enabled** - Secure pod-to-AWS service communication
- **RBAC** - Kubernetes role-based access control
- **IAM integration** - AWS IAM for cluster access

### 4. Monitoring
- **CloudWatch logging** - All API calls logged
- **Audit trail** - Complete audit trail for compliance
- **Metrics** - Cluster and node metrics

## Cost Estimation

| Component | Monthly Cost |
|-----------|-------------|
| EKS Control Plane | ~$72 |
| Worker Nodes (2x t3.medium) | ~$60 |
| NAT Gateway | ~$45 |
| Data Transfer | ~$20 |
| **Total** | **~$197/month** |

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
