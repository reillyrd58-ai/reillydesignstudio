# ReillyDesignStudio Fargate Deployment Guide

## Overview

This document describes the AWS Fargate deployment architecture for the ReillyDesignStudio Next.js application, including setup, operations, monitoring, and troubleshooting.

## Architecture

### Components

```
┌─────────────────────────────────────────────────────────────┐
│                    Internet (Port 80/443)                    │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
        ┌────────────────────────────────────┐
        │  Application Load Balancer (ALB)   │
        │  http://reillydesignstudio-alb-    │
        │  1622578256.us-east-1.elb.         │
        │  amazonaws.com                     │
        └────────────────┬───────────────────┘
                         │
        ┌────────────────┴────────────────┐
        │                                 │
        ▼                                 ▼
   ┌─────────────┐               ┌─────────────┐
   │   Fargate   │               │   Fargate   │
   │    Task 1   │               │    Task 2   │
   │  (Port 3000)│               │  (Port 3000)│
   └─────────────┘               └─────────────┘
        │                              │
        └──────────────┬───────────────┘
                       │
        ┌──────────────▼──────────────┐
        │   ECS Cluster               │
        │ (reillydesignstudio)        │
        │                             │
        │ Service: rds-service        │
        │ Desired: 2 tasks            │
        │ Launch Type: FARGATE        │
        └─────────────────────────────┘
```

### AWS Resources

#### 1. **ECS Cluster**
- **Name:** `reillydesignstudio`
- **ARN:** `arn:aws:ecs:us-east-1:053677584823:cluster/reillydesignstudio`
- **Purpose:** Container orchestration, task scheduling
- **Region:** us-east-1

#### 2. **ECS Task Definition**
- **Family:** `reillydesignstudio`
- **Revision:** 1
- **Launch Type:** FARGATE
- **CPU:** 512 (0.5 vCPU)
- **Memory:** 1024 MB (1 GB)
- **Network Mode:** awsvpc (required for Fargate)

**Container Configuration:**
```json
{
  "name": "reillydesignstudio",
  "image": "053677584823.dkr.ecr.us-east-1.amazonaws.com/reillydesignstudio:latest",
  "portMappings": [
    {
      "containerPort": 3000,
      "protocol": "tcp"
    }
  ],
  "environment": [
    {
      "name": "NODE_ENV",
      "value": "production"
    }
  ],
  "logConfiguration": {
    "logDriver": "awslogs",
    "options": {
      "awslogs-group": "/ecs/reillydesignstudio",
      "awslogs-region": "us-east-1",
      "awslogs-stream-prefix": "ecs"
    }
  }
}
```

#### 3. **ECS Service**
- **Name:** `reillydesignstudio-service`
- **Cluster:** `reillydesignstudio`
- **Task Definition:** `reillydesignstudio:1`
- **Desired Count:** 2 (running 2 tasks for high availability)
- **Launch Type:** FARGATE
- **Deployment Strategy:** Rolling update
  - Maximum Percent: 200% (allow 4 tasks during deployment)
  - Minimum Healthy Percent: 100% (keep at least 2 running)

**Network Configuration:**
```
Subnets:
  - subnet-046cdaffcad3a505d (us-east-1a)
  - subnet-0e4aabaa9961da29f (us-east-1b)

Security Group:
  - sg-004abd844221c22dc (default VPC)
  - Inbound: 3000 (from ALB)
  - Outbound: All (required for package installation, API calls)
```

#### 4. **Application Load Balancer (ALB)**
- **Name:** `reillydesignstudio-alb`
- **Type:** Application Load Balancer
- **DNS Name:** `reillydesignstudio-alb-1622578256.us-east-1.elb.amazonaws.com`
- **Scheme:** Internet-facing
- **Subnets:** us-east-1a, us-east-1b (multi-AZ)

**Listener Configuration:**
```
Protocol: HTTP
Port: 80
Default Action: Forward to Target Group
```

#### 5. **Target Group**
- **Name:** `reillydesignstudio-tg`
- **Protocol:** HTTP
- **Port:** 3000
- **Target Type:** IP (required for Fargate)
- **VPC:** vpc-020b9cc4521c8877e

**Health Check:**
```
Path: /
Protocol: HTTP
Matcher: 200-299
Interval: 30 seconds
Timeout: 5 seconds
Healthy Threshold: 2
Unhealthy Threshold: 2
```

#### 6. **IAM Roles**
- **ecsTaskExecutionRole**
  - Purpose: Allow tasks to pull images from ECR, write logs to CloudWatch
  - ARN: `arn:aws:iam::053677584823:role/ecsTaskExecutionRole`
  - Attached Policies:
    - `AmazonECSTaskExecutionRolePolicy` (AWS managed)
    - `AmazonEC2ContainerRegistryReadOnly` (AWS managed)

#### 7. **Docker Image (ECR)**
- **Repository:** `053677584823.dkr.ecr.us-east-1.amazonaws.com/reillydesignstudio`
- **Tags:** `latest`, `amd64-*` (platform-specific)
- **Base Image:** `node:20-slim` (Debian-based, ~1GB)
- **Platforms:** linux/amd64 (required for Fargate)
- **Build Method:** Multi-stage Docker build

#### 8. **CloudWatch Logs**
- **Log Group:** `/ecs/reillydesignstudio`
- **Log Stream:** `ecs/reillydesignstudio/[CONTAINER_NAME]`
- **Retention:** Unlimited (default)

## Theory of Operations

### How Fargate Works

**Fargate = Serverless Container Compute**

1. **Task Launch Flow:**
   ```
   ECS Service wants 2 tasks
   ↓
   Task definition specifies: CPU 512, Memory 1024
   ↓
   AWS allocates physical resources (vCPU, RAM) from shared pool
   ↓
   Task runs: Docker container starts on port 3000
   ↓
   ALB health check hits http://task:3000/
   ↓
   If healthy → ALB routes traffic to task
   ↓
   If unhealthy → Task stopped, new one started
   ```

2. **Load Balancing:**
   - ALB distributes incoming traffic across 2 tasks
   - Health checks every 30 seconds
   - Failed task removed from target group within 30-60 seconds
   - New task auto-started by ECS service

3. **Scaling:**
   - Manual: Update `DesiredCount` in ECS service
   - Auto: CloudWatch alarm → Auto Scaling Group (not configured)

4. **Deployment:**
   - Update task definition or image tag
   - `force-new-deployment` → ECS launches new tasks with new image
   - Old tasks shut down after new ones pass health checks
   - Zero-downtime rolling update

### Architecture Benefits

| Feature | Benefit |
|---------|---------|
| **Fargate** | No EC2 instance management, auto-scaling hardware |
| **Multi-AZ (2 tasks)** | High availability, fault tolerance |
| **ALB** | Layer 7 routing, health checks, SSL termination (future) |
| **CloudWatch Logs** | Centralized logging, searchable, retained indefinitely |
| **Auto-restart** | Failed task detected → new task launched within 60s |

## Usage Instructions

### Viewing Deployment Status

```bash
# Check service status
aws ecs describe-services \
  --cluster reillydesignstudio \
  --services reillydesignstudio-service \
  --region us-east-1 \
  --query 'services[0].{RunningCount:runningCount,PendingCount:pendingCount,DesiredCount:desiredCount,Status:status}'

# Output:
# {
#   "RunningCount": 2,
#   "PendingCount": 0,
#   "DesiredCount": 2,
#   "Status": "ACTIVE"
# }
```

### Viewing Task Details

```bash
# List running tasks
aws ecs list-tasks \
  --cluster reillydesignstudio \
  --service-name reillydesignstudio-service \
  --desired-status RUNNING \
  --region us-east-1

# Describe specific task
aws ecs describe-tasks \
  --cluster reillydesignstudio \
  --tasks <TASK_ARN> \
  --region us-east-1
```

### Viewing Logs

```bash
# Get latest 50 log lines
aws logs tail /ecs/reillydesignstudio --follow

# Or via CloudWatch console:
# 1. Go to CloudWatch → Log Groups
# 2. Select `/ecs/reillydesignstudio`
# 3. View log streams for each task
```

### Deploying New Code

**Option 1: Update Docker Image**
```bash
# 1. Build locally
docker build -t 053677584823.dkr.ecr.us-east-1.amazonaws.com/reillydesignstudio:latest .

# 2. Push to ECR
docker push 053677584823.dkr.ecr.us-east-1.amazonaws.com/reillydesignstudio:latest

# 3. Force redeploy (ECS pulls new image automatically)
aws ecs update-service \
  --cluster reillydesignstudio \
  --service reillydesignstudio-service \
  --force-new-deployment \
  --region us-east-1

# 4. Monitor rollout
aws ecs describe-services \
  --cluster reillydesignstudio \
  --services reillydesignstudio-service \
  --region us-east-1 \
  --watch  # (not available in CLI, use console instead)
```

**Option 2: Scale Tasks**
```bash
# Increase to 4 tasks (for high traffic)
aws ecs update-service \
  --cluster reillydesignstudio \
  --service reillydesignstudio-service \
  --desired-count 4 \
  --region us-east-1

# Decrease to 1 task (for cost reduction)
aws ecs update-service \
  --cluster reillydesignstudio \
  --service reillydesignstudio-service \
  --desired-count 1 \
  --region us-east-1
```

### Testing the Endpoint

```bash
# Get ALB DNS name
ALB_DNS="reillydesignstudio-alb-1622578256.us-east-1.elb.amazonaws.com"

# Test HTTP response
curl -I http://$ALB_DNS/

# Test full page load
curl http://$ALB_DNS/ | head -50

# Test API endpoint
curl http://$ALB_DNS/api/health
```

### Monitoring Task Health

```bash
# Check target group health
aws elbv2 describe-target-health \
  --target-group-arn arn:aws:elasticloadbalancing:us-east-1:053677584823:targetgroup/reillydesignstudio-tg/c20559cebfcc66b9 \
  --region us-east-1 \
  --query 'TargetHealthDescriptions[*].{TargetId:Target.Id,Health:TargetHealth.State,Reason:TargetHealth.Reason}'

# Output example:
# [
#   {
#     "TargetId": "10.0.1.100:3000",
#     "Health": "healthy",
#     "Reason": "N/A"
#   },
#   {
#     "TargetId": "10.0.2.50:3000",
#     "Health": "healthy",
#     "Reason": "N/A"
#   }
# ]
```

## Troubleshooting

### Problem: Tasks Stuck in PENDING

**Symptoms:**
```
RunningCount: 0
PendingCount: 2
Status: ACTIVE
```

**Common Causes:**

1. **Image Pull Failed**
   - Check ECR image exists with correct platform (linux/amd64)
   - Verify ecsTaskExecutionRole has ECR read permissions
   - Logs: `CannotPullContainerError: image not found` or platform mismatch

2. **Insufficient Resources**
   - Check AWS account has Fargate capacity
   - Check CloudWatch metrics: CPU, memory available
   - Try reducing CPU/memory in task definition

3. **Security Group Blocking**
   - Verify security group allows outbound to ECR, internet

**Solution:**
```bash
# Check service events (shows detailed error)
aws ecs describe-services \
  --cluster reillydesignstudio \
  --services reillydesignstudio-service \
  --region us-east-1 \
  --query 'services[0].events[0:5]'

# Force redeploy to trigger pull
aws ecs update-service \
  --cluster reillydesignstudio \
  --service reillydesignstudio-service \
  --force-new-deployment \
  --region us-east-1
```

### Problem: ALB Returning 502 Bad Gateway

**Causes:**
1. Task health check failing (app not responding on port 3000)
2. Task exited due to OOM or crash
3. Security group blocking port 3000

**Solution:**
```bash
# 1. Check target health
aws elbv2 describe-target-health \
  --target-group-arn <TG_ARN> \
  --region us-east-1

# 2. Check task logs
aws logs tail /ecs/reillydesignstudio --follow

# 3. Check task details (CPU/memory limits)
aws ecs describe-tasks \
  --cluster reillydesignstudio \
  --tasks <TASK_ARN> \
  --region us-east-1
```

### Problem: High Latency / Slow Response

**Solutions:**
1. **Scale up:** Increase desired count (load distribute across more tasks)
2. **Increase resources:** Update task CPU/memory (512MB → 1024MB)
3. **Check metrics:** CloudWatch → ECS cluster metrics (CPU %, memory %)

```bash
# Increase to 4 tasks
aws ecs update-service \
  --cluster reillydesignstudio \
  --service reillydesignstudio-service \
  --desired-count 4 \
  --region us-east-1
```

### Problem: Service Deployment Stuck

**Symptoms:**
- Deployment shows `IN_PROGRESS` for >10 minutes
- No new tasks launching

**Causes:**
1. Task definition syntax error
2. Image pull failing (tasks can't start)
3. Health check failing (tasks can't become healthy)

**Solution:**
```bash
# Check for deployment issues
aws ecs describe-services \
  --cluster reillydesignstudio \
  --services reillydesignstudio-service \
  --region us-east-1 \
  --query 'services[0].deployments'

# If stuck, stop deployment and revert
aws ecs update-service \
  --cluster reillydesignstudio \
  --service reillydesignstudio-service \
  --task-definition reillydesignstudio:1 \
  --region us-east-1
```

## Cost Analysis

### Monthly Estimate (2 tasks, 24/7)

| Component | Usage | Cost |
|-----------|-------|------|
| **Fargate CPU** | 2 vCPU × 720h | $0.0456/h = ~$33/mo |
| **Fargate Memory** | 2 GB × 720h | $0.0050/h = ~$7/mo |
| **ALB** | Fixed hourly + requests | ~$16/mo base + $0.006/million req |
| **CloudWatch Logs** | ~1 GB/day ingested | ~$5/mo |
| **Data Transfer** | Egress to internet | $0.09/GB |
| **Total (Est.)** | | **~$60-80/mo** |

**Comparison:**
- **Vercel:** $20/month (Next.js optimized, includes edge functions)
- **Fargate 2 tasks:** $60-80/month (more flexible, full control)
- **EC2 t3.small:** $10-20/month (manual management, no auto-restart)

## Maintenance

### Regular Checks

- **Weekly:** Monitor CloudWatch logs, ALB target health
- **Monthly:** Review CloudWatch metrics (CPU, memory utilization)
- **Quarterly:** Update Docker base image (security patches)

### Database Migrations

If ReillyDesignStudio uses a database (e.g., PostgreSQL):
1. **Before deployment:** Run migrations on separate container or command
2. **Method:** Use ECS one-off task

```bash
# Run migration task
aws ecs run-task \
  --cluster reillydesignstudio \
  --task-definition reillydesignstudio:1 \
  --launch-type FARGATE \
  --network-configuration "awsvpcConfiguration={subnets=[subnet-046cdaffcad3a505d],securityGroups=[sg-004abd844221c22dc]}" \
  --overrides '{"containerOverrides":[{"name":"reillydesignstudio","command":["npm","run","migrate"]}]}' \
  --region us-east-1
```

## Next Steps

### To Enable HTTPS/SSL:

1. **Request ACM Certificate**
   ```bash
   aws acm request-certificate \
     --domain-name reillydesignstudio.com \
     --validation-method DNS \
     --region us-east-1
   ```

2. **Add HTTPS Listener to ALB**
   ```bash
   aws elbv2 create-listener \
     --load-balancer-arn <ALB_ARN> \
     --protocol HTTPS \
     --port 443 \
     --certificates CertificateArn=<ACM_CERT_ARN> \
     --default-actions Type=forward,TargetGroupArn=<TG_ARN>
   ```

3. **Redirect HTTP→HTTPS**
   ```bash
   aws elbv2 modify-listener \
     --listener-arn <HTTP_LISTENER_ARN> \
     --default-actions Type=redirect,RedirectConfig="{Protocol=HTTPS,Port=443,StatusCode=HTTP_301}"
   ```

### To Enable Auto Scaling:

1. **Create Auto Scaling Target**
   ```bash
   aws application-autoscaling register-scalable-target \
     --service-namespace ecs \
     --resource-id service/reillydesignstudio/reillydesignstudio-service \
     --scalable-dimension ecs:service:DesiredCount \
     --min-capacity 2 \
     --max-capacity 10 \
     --region us-east-1
   ```

2. **Create Scaling Policy**
   ```bash
   aws application-autoscaling put-scaling-policy \
     --policy-name cpu-scaling \
     --service-namespace ecs \
     --resource-id service/reillydesignstudio/reillydesignstudio-service \
     --scalable-dimension ecs:service:DesiredCount \
     --policy-type TargetTrackingScaling \
     --target-tracking-scaling-policy-configuration \
       "TargetValue=70.0,PredefinedMetricSpecification={PredefinedMetricType=ECSServiceAverageCPUUtilization}" \
     --region us-east-1
   ```

## Related Documentation

- [AWS ECS Fargate Documentation](https://docs.aws.amazon.com/ecs/)
- [ALB Documentation](https://docs.aws.amazon.com/elasticloadbalancing/)
- [ECR Documentation](https://docs.aws.amazon.com/ecr/)
- [CloudWatch Logs](https://docs.aws.amazon.com/cloudwatch/latest/logs/)

---

**Created:** March 15, 2026  
**Last Updated:** March 15, 2026  
**Author:** Momotaro (Claude OpenClaw Assistant)
