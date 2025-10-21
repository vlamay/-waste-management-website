# Kubernetes Security Policies

<div align="center">

![Kubernetes](https://img.shields.io/badge/Kubernetes-326CE5?style=for-the-badge&logo=kubernetes&logoColor=white)
![OPA](https://img.shields.io/badge/OPA-7D4CDB?style=for-the-badge&logo=open-policy-agent&logoColor=white)
![Falco](https://img.shields.io/badge/Falco-00BCBC?style=for-the-badge&logo=falco&logoColor=white)

**Comprehensive security policies for Kubernetes clusters**

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Release](https://img.shields.io/badge/release-v1.0.0-green.svg)](https://github.com/vlamay/k8s-security-policies/releases)
[![Security](https://img.shields.io/badge/security-A+-green.svg)](https://github.com/vlamay/k8s-security-policies/security)

</div>

## 🎯 **Overview**

This repository contains a comprehensive collection of Kubernetes security policies designed to enforce security best practices across your clusters. It includes OPA Gatekeeper policies, Network Policies, Pod Security Standards, and Falco rules.

## ✨ **Features**

### 🔒 **Security Policies**
- **Pod Security Standards**: Enforced security contexts
- **Network Policies**: Micro-segmentation and traffic control
- **RBAC Policies**: Role-based access control
- **Resource Quotas**: Resource limits and requests
- **Compliance Policies**: PCI-DSS, SOC2, HIPAA ready

### 🛡️ **Protection Layers**
- **Admission Control**: Prevent insecure resources
- **Runtime Security**: Monitor and detect threats
- **Network Security**: Traffic filtering and isolation
- **Identity Security**: Authentication and authorization

## 🚀 **Quick Start**

### Prerequisites
- Kubernetes 1.21+
- OPA Gatekeeper 3.x
- Calico CNI (for network policies)
- Helm 3.x

### Installation

```bash
# Clone the repository
git clone https://github.com/vlamay/k8s-security-policies.git
cd k8s-security-policies

# Install OPA Gatekeeper
kubectl apply -f https://raw.githubusercontent.com/open-policy-agent/gatekeeper/release-3.14/deploy/gatekeeper.yaml

# Install security policies
helm install security-policies ./helm-charts/security-policies \
  --namespace security-policies \
  --create-namespace
```

### Basic Configuration

```yaml
# values.yaml
security:
  podSecurityStandards: "restricted"
  networkPolicies: true
  rbac: true
  resourceQuotas: true
  
compliance:
  standards: ["PCI-DSS", "SOC2"]
  
monitoring:
  enabled: true
  falco: true
  prometheus: true
```

## 📊 **Policy Categories**

### 1. **Pod Security Standards**

#### Restricted Pod Security
```yaml
apiVersion: v1
kind: Pod
metadata:
  name: secure-pod
spec:
  securityContext:
    runAsNonRoot: true
    runAsUser: 1000
    fsGroup: 2000
  containers:
  - name: app
    image: nginx:1.21
    securityContext:
      allowPrivilegeEscalation: false
      readOnlyRootFilesystem: true
      runAsNonRoot: true
      runAsUser: 1000
      capabilities:
        drop:
        - ALL
```

#### OPA Gatekeeper Constraints
```yaml
apiVersion: templates.gatekeeper.sh/v1beta1
kind: ConstraintTemplate
metadata:
  name: k8srequiredlabels
spec:
  crd:
    spec:
      names:
        kind: K8sRequiredLabels
      validation:
        properties:
          labels:
            type: array
            items:
              type: string
  targets:
    - target: admission.k8s.gatekeeper.sh
      rego: |
        package k8srequiredlabels
        
        violation[{"msg": msg}] {
          required := input.parameters.labels
          provided := input.review.object.metadata.labels
          missing := required[_]
          not provided[missing]
          msg := sprintf("Missing required label: %v", [missing])
        }
```

### 2. **Network Policies**

#### Namespace Isolation
```yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: deny-all
  namespace: default
spec:
  podSelector: {}
  policyTypes:
  - Ingress
  - Egress
```

#### Application Communication
```yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: allow-frontend-to-backend
spec:
  podSelector:
    matchLabels:
      app: frontend
  policyTypes:
  - Egress
  egress:
  - to:
    - podSelector:
        matchLabels:
          app: backend
    ports:
    - protocol: TCP
      port: 8080
```

### 3. **RBAC Policies**

#### Service Account Permissions
```yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  name: pod-reader
  namespace: default
rules:
- apiGroups: [""]
  resources: ["pods"]
  verbs: ["get", "list", "watch"]
```

#### Cluster-wide Permissions
```yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: ClusterRole
metadata:
  name: security-auditor
rules:
- apiGroups: [""]
  resources: ["pods", "services", "secrets"]
  verbs: ["get", "list", "watch"]
- apiGroups: ["apps"]
  resources: ["deployments", "replicasets"]
  verbs: ["get", "list", "watch"]
```

### 4. **Resource Quotas**

#### Namespace Resource Limits
```yaml
apiVersion: v1
kind: ResourceQuota
metadata:
  name: compute-quota
  namespace: production
spec:
  hard:
    requests.cpu: "4"
    requests.memory: 8Gi
    limits.cpu: "8"
    limits.memory: 16Gi
    pods: "10"
```

## 🔍 **Security Monitoring**

### Falco Rules
```yaml
- rule: Unauthorized Process in Container
  desc: Detect unauthorized processes running in containers
  condition: >
    spawned_process and
    container and
    not proc.name in (nginx, apache, node, python, java)
  output: >
    Unauthorized process in container (user=%user.name command=%proc.cmdline container=%container.name)
  priority: WARNING
  tags: [container, process]
```

### Prometheus Alerts
```yaml
groups:
- name: kubernetes-security
  rules:
  - alert: PodSecurityViolation
    expr: kube_pod_security_violations_total > 0
    for: 1m
    labels:
      severity: warning
    annotations:
      summary: "Pod security policy violation detected"
      description: "Pod {{ $labels.pod }} in namespace {{ $labels.namespace }} violated security policy"
```

## 📈 **Compliance Standards**

### PCI-DSS Compliance
- ✅ Network segmentation
- ✅ Access control
- ✅ Data encryption
- ✅ Security monitoring
- ✅ Vulnerability management

### SOC2 Compliance
- ✅ Security controls
- ✅ Availability monitoring
- ✅ Processing integrity
- ✅ Confidentiality
- ✅ Privacy controls

### HIPAA Compliance
- ✅ Data encryption
- ✅ Access controls
- ✅ Audit logging
- ✅ Data integrity
- ✅ Privacy protection

## 🛠️ **Usage Examples**

### Development Environment
```yaml
# dev-security.yaml
apiVersion: v1
kind: Namespace
metadata:
  name: development
  labels:
    pod-security.kubernetes.io/enforce: restricted
    pod-security.kubernetes.io/audit: restricted
    pod-security.kubernetes.io/warn: restricted
---
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: dev-network-policy
  namespace: development
spec:
  podSelector: {}
  policyTypes:
  - Ingress
  - Egress
  ingress:
  - from:
    - namespaceSelector:
        matchLabels:
          name: development
  egress:
  - {} # Allow all egress
```

### Production Environment
```yaml
# prod-security.yaml
apiVersion: v1
kind: Namespace
metadata:
  name: production
  labels:
    pod-security.kubernetes.io/enforce: restricted
    pod-security.kubernetes.io/audit: restricted
    pod-security.kubernetes.io/warn: restricted
---
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: prod-network-policy
  namespace: production
spec:
  podSelector: {}
  policyTypes:
  - Ingress
  - Egress
  ingress:
  - from:
    - namespaceSelector:
        matchLabels:
          name: production
    ports:
    - protocol: TCP
      port: 8080
  egress:
  - to:
    - namespaceSelector:
        matchLabels:
          name: production
    ports:
    - protocol: TCP
      port: 8080
```

## 📚 **Documentation**

- [Getting Started](docs/getting-started.md)
- [Policy Reference](docs/policy-reference.md)
- [Compliance Guide](docs/compliance.md)
- [Troubleshooting](docs/troubleshooting.md)
- [Best Practices](docs/best-practices.md)

## 🤝 **Contributing**

1. Fork the repository
2. Create a feature branch
3. Add your security policies
4. Add tests and documentation
5. Submit a pull request

See [CONTRIBUTING.md](CONTRIBUTING.md) for details.

## 📄 **License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 **Support**

- **Issues**: [GitHub Issues](https://github.com/vlamay/k8s-security-policies/issues)
- **Discussions**: [GitHub Discussions](https://github.com/vlamay/k8s-security-policies/discussions)
- **Email**: vladyslav@example.com

---

**Built with ❤️ by [Vladyslav Maidaniuk](https://github.com/vlamay)**
