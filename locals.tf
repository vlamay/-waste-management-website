# Local Values for EKS Security Module

locals {
  # Common tags
  common_tags = merge(var.tags, {
    ManagedBy   = "terraform"
    Module      = "terraform-aws-eks-security"
    Environment = lookup(var.tags, "Environment", "production")
  })

  # Cluster name with environment
  cluster_name_full = "${var.cluster_name}-${lookup(var.tags, "Environment", "prod")}"

  # Availability zones
  availability_zones = data.aws_availability_zones.available.names

  # Node group configuration
  node_groups_default = {
    for k, v in var.node_groups : k => merge({
      instance_types = ["t3.medium"]
      capacity_type  = "ON_DEMAND"
      labels = {
        NodeGroup = k
      }
      taints = []
    }, v)
  }

  # Security configuration
  security_config = {
    enable_irsa                     = var.enable_irsa
    enable_cluster_encryption       = var.enable_cluster_encryption
    enable_pod_security_policy      = var.enable_pod_security_policy
    pod_security_standards          = var.pod_security_standards
    cluster_endpoint_private_access = var.cluster_endpoint_private_access
    cluster_endpoint_public_access  = var.cluster_endpoint_public_access
  }

  # Compliance configuration
  compliance_config = {
    standards = var.compliance_standards
    enabled   = length(var.compliance_standards) > 0
    pci_dss   = contains(var.compliance_standards, "PCI-DSS")
    soc2      = contains(var.compliance_standards, "SOC2")
    iso27001  = contains(var.compliance_standards, "ISO-27001")
    hipaa     = contains(var.compliance_standards, "HIPAA")
    gdpr      = contains(var.compliance_standards, "GDPR")
  }

  # Monitoring configuration
  monitoring_config = {
    enable_cloudwatch_logs = var.enable_cloudwatch_logs
    enable_fluent_bit     = var.enable_fluent_bit
    log_retention_days    = var.log_retention_days
    cluster_log_types     = var.cluster_log_types
  }

  # Network configuration
  network_config = {
    vpc_id     = var.vpc_id
    subnet_ids = var.subnet_ids
    vpc_cidr   = var.vpc_cidr
  }

  # Cost optimization
  cost_optimization = {
    spot_instances_enabled = anytrue([
      for ng in var.node_groups : ng.capacity_type == "SPOT"
    ])
    autoscaling_enabled = anytrue([
      for ng in var.node_groups : ng.max_size > ng.desired_size
    ])
  }

  # Add-ons configuration
  addons_config = {
    for k, v in var.cluster_addons : k => merge({
      version                   = "latest"
      resolve_conflicts        = "OVERWRITE"
      service_account_role_arn = null
    }, v)
  }

  # Custom policies configuration
  custom_policies_config = {
    for k, v in var.custom_policies : k => merge({
      enabled    = false
      parameters = {}
    }, v)
  }
}
