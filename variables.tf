# Input Variables for EKS Security Module

variable "cluster_name" {
  description = "Name of the EKS cluster"
  type        = string
}

variable "cluster_version" {
  description = "Kubernetes version to use for the EKS cluster"
  type        = string
  default     = "1.28"
}

variable "vpc_id" {
  description = "ID of the VPC where the cluster will be deployed"
  type        = string
}

variable "subnet_ids" {
  description = "List of subnet IDs where the cluster will be deployed"
  type        = list(string)
}

variable "vpc_cidr" {
  description = "CIDR block of the VPC"
  type        = string
  default     = "10.0.0.0/16"
}

# Cluster Configuration
variable "cluster_endpoint_private_access" {
  description = "Whether the Amazon EKS private API server endpoint is enabled"
  type        = bool
  default     = true
}

variable "cluster_endpoint_public_access" {
  description = "Whether the Amazon EKS public API server endpoint is enabled"
  type        = bool
  default     = false
}

variable "cluster_endpoint_public_access_cidrs" {
  description = "List of CIDR blocks which can access the Amazon EKS public API server endpoint"
  type        = list(string)
  default     = []
}

# Node Groups
variable "node_groups" {
  description = "Map of EKS managed node groups"
  type = map(object({
    desired_size = number
    max_size     = number
    min_size     = number
    
    instance_types = list(string)
    capacity_type  = string
    
    labels = map(string)
    taints = list(object({
      key    = string
      value  = string
      effect = string
    }))
    
    launch_template = optional(object({
      id      = string
      version = string
    }))
  }))
  default = {}
}

# Security Configuration
variable "enable_irsa" {
  description = "Whether to create an OpenID Connect Provider for EKS to enable IRSA"
  type        = bool
  default     = true
}

variable "enable_cluster_encryption" {
  description = "Whether to enable EKS cluster encryption"
  type        = bool
  default     = true
}

variable "cluster_encryption_kms_key_arn" {
  description = "KMS Key ARN to use for EKS cluster encryption"
  type        = string
  default     = null
}

# Pod Security
variable "enable_pod_security_policy" {
  description = "Whether to enable Pod Security Policy"
  type        = bool
  default     = true
}

variable "pod_security_standards" {
  description = "Pod Security Standards to enforce"
  type        = string
  default     = "restricted"
  validation {
    condition     = contains(["privileged", "baseline", "restricted"], var.pod_security_standards)
    error_message = "Pod security standards must be one of: privileged, baseline, restricted."
  }
}

# Observability
variable "enable_cloudwatch_logs" {
  description = "Whether to enable CloudWatch logging"
  type        = bool
  default     = true
}

variable "cluster_log_types" {
  description = "A list of the desired control plane logging to enable"
  type        = list(string)
  default     = ["api", "audit", "authenticator", "controllerManager", "scheduler"]
}

variable "log_retention_days" {
  description = "Number of days to retain CloudWatch logs"
  type        = number
  default     = 90
}

# Add-ons
variable "cluster_addons" {
  description = "Map of cluster addon configurations"
  type = map(object({
    version                    = optional(string)
    resolve_conflicts         = optional(string, "OVERWRITE")
    service_account_role_arn  = optional(string)
  }))
  default = {
    vpc-cni = {
      most_recent = true
    }
    coredns = {
      most_recent = true
    }
    kube-proxy = {
      most_recent = true
    }
    aws-ebs-csi-driver = {
      most_recent = true
    }
  }
}

# Monitoring
variable "enable_fluent_bit" {
  description = "Whether to enable Fluent Bit for log forwarding"
  type        = bool
  default     = false
}

variable "fluent_bit_log_group" {
  description = "CloudWatch log group for Fluent Bit"
  type        = string
  default     = null
}

# Custom Policies
variable "custom_policies" {
  description = "Map of custom OPA Gatekeeper policies"
  type = map(object({
    enabled    = bool
    parameters = optional(map(any), {})
  }))
  default = {}
}

# Tags
variable "tags" {
  description = "A map of tags to assign to the resources"
  type        = map(string)
  default     = {}
}

# Compliance
variable "compliance_standards" {
  description = "List of compliance standards to implement"
  type        = list(string)
  default     = []
  validation {
    condition = alltrue([
      for standard in var.compliance_standards : 
      contains(["PCI-DSS", "SOC2", "ISO-27001", "HIPAA", "GDPR"], standard)
    ])
    error_message = "Compliance standards must be one of: PCI-DSS, SOC2, ISO-27001, HIPAA, GDPR."
  }
}
