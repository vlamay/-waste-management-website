# Complete EKS Security Example
# This example shows a production-ready EKS cluster with all security features enabled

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

  # Enable VPC Flow Logs
  enable_flow_log                      = true
  create_flow_log_cloudwatch_log_group = true
  create_flow_log_cloudwatch_iam_role  = true
  flow_log_max_aggregation_interval    = 60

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

  # Node groups with mixed instance types
  node_groups = {
    general = {
      desired_size = 2
      max_size     = 5
      min_size     = 1

      instance_types = ["t3.medium", "t3.large"]
      capacity_type  = "ON_DEMAND"

      labels = {
        role = "general"
        environment = "production"
      }

      taints = []
    }

    spot = {
      desired_size = 1
      max_size     = 3
      min_size     = 0

      instance_types = ["t3.medium", "t3.large", "t3.xlarge"]
      capacity_type  = "SPOT"

      labels = {
        role = "spot"
        environment = "production"
      }

      taints = [{
        key    = "spot"
        value  = "true"
        effect = "NO_SCHEDULE"
      }]
    }
  }

  # Security policies
  enable_pod_security_policy = true
  pod_security_standards     = "restricted"

  # Observability
  enable_cloudwatch_logs = true
  log_retention_days     = 90
  cluster_log_types      = ["api", "audit", "authenticator", "controllerManager", "scheduler"]

  # Compliance
  compliance_standards = ["PCI-DSS", "SOC2", "ISO-27001"]

  # Custom policies
  custom_policies = {
    deny-privileged = {
      enabled = true
      parameters = {
        allowed_privileged = false
      }
    }
    require-read-only-root = {
      enabled = true
      parameters = {
        read_only_root_filesystem = true
      }
    }
  }

  tags = {
    Environment = "production"
    Project     = "secure-eks"
    Owner       = "devops-team"
    Compliance  = "PCI-DSS,SOC2,ISO-27001"
  }
}

# Additional security resources
resource "aws_guardduty_detector" "main" {
  enable = true
}

resource "aws_securityhub_account" "main" {
  enable_default_standards = true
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

output "estimated_monthly_cost" {
  description = "Estimated monthly cost"
  value       = module.eks_security.estimated_monthly_cost
}
