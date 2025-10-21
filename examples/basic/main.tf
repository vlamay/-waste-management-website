# Basic EKS Security Example
# This example shows how to create a secure EKS cluster with minimal configuration

terraform {
  required_version = ">= 1.5"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

# Data sources
data "aws_availability_zones" "available" {
  state = "available"
}

# VPC for the EKS cluster
module "vpc" {
  source = "terraform-aws-modules/vpc/aws"
  version = "~> 5.0"

  name = "eks-security-vpc"
  cidr = "10.0.0.0/16"

  azs             = slice(data.aws_availability_zones.available.names, 0, 3)
  private_subnets = ["10.0.1.0/24", "10.0.2.0/24", "10.0.3.0/24"]
  public_subnets  = ["10.0.101.0/24", "10.0.102.0/24", "10.0.103.0/24"]

  enable_nat_gateway   = true
  enable_vpn_gateway   = false
  enable_dns_hostnames = true
  enable_dns_support   = true

  tags = {
    Environment = "production"
    ManagedBy   = "terraform"
  }
}

# EKS Security Module
module "eks_security" {
  source = "../../"

  cluster_name    = "secure-eks-cluster"
  cluster_version = "1.28"

  vpc_id     = module.vpc.vpc_id
  subnet_ids = module.vpc.private_subnets

  # Security configurations
  cluster_endpoint_private_access = true
  cluster_endpoint_public_access  = false
  
  enable_irsa                     = true
  enable_cluster_encryption       = true

  # Node groups
  node_groups = {
    general = {
      desired_size = 2
      max_size     = 5
      min_size     = 1

      instance_types = ["t3.medium"]
      capacity_type  = "ON_DEMAND"

      labels = {
        role = "general"
      }

      taints = []
    }
  }

  # Security policies
  enable_pod_security_policy = true
  pod_security_standards     = "restricted"

  # Observability
  enable_cloudwatch_logs = true
  log_retention_days     = 30

  # Compliance
  compliance_standards = ["PCI-DSS", "SOC2"]

  tags = {
    Environment = "production"
    Project     = "secure-eks"
    Owner       = "devops-team"
  }
}

# Outputs
output "cluster_endpoint" {
  description = "Endpoint for EKS control plane"
  value       = module.eks_security.cluster_endpoint
  sensitive   = true
}

output "cluster_security_group_id" {
  description = "Security group ID attached to the EKS cluster"
  value       = module.eks_security.cluster_security_group_id
}

output "cluster_oidc_issuer_url" {
  description = "The URL on the EKS cluster for the OpenID Connect identity provider"
  value       = module.eks_security.cluster_oidc_issuer_url
}
