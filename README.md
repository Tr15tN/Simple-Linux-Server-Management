# Server Sorcery 101 - Docker DevOps Infrastructure

## 🐳 Project Overview

**Server Sorcery 101** is a comprehensive DevOps infrastructure project built with Docker containers. This project demonstrates modern containerization practices, security hardening, load balancing, and monitoring in a production-like environment.

## 🏗️ Architecture

### Container Infrastructure
- **Load Balancer**: HAProxy for traffic distribution
- **Application Server**: Node.js API server with security hardening
- **Web Server 1**: Nginx serving static content and proxying API
- **Web Server 2**: Nginx serving static content and proxying API
- **Monitoring**: Netdata for real-time system monitoring
- **VPN Server**: WireGuard for secure remote access
- **Security Scanner**: Trivy for container vulnerability scanning
- **Intrusion Prevention**: Fail2Ban for automated threat protection

### Technology Stack
- **Containerization**: Docker + Docker Compose
- **Load Balancer**: HAProxy 2.8
- **Web Servers**: Nginx 1.25
- **Application**: Node.js 18 + Express.js
- **Monitoring**: Netdata
- **VPN**: WireGuard
- **Security**: Trivy, Fail2Ban, security headers, rate limiting

## 📊 Current Status

**✅ All Systems Operational**
- **Load Balancer**: Healthy (HAProxy with stats page)
- **Application Server**: Healthy (Node.js 22 LTS)
- **Web Servers**: Healthy (Nginx with health endpoints)
- **Monitoring**: Healthy (Netdata dashboard)
- **VPN Server**: Running (WireGuard configured)
- **Security Scanner**: Working (Trivy vulnerability reports)
- **Intrusion Prevention**: Active (Fail2Ban monitoring)

## 🚀 Quick Start

### Prerequisites
- **Docker Desktop** (Windows/Mac) or **Docker Engine** (Linux)
- **Docker Compose** (included with Docker Desktop)
- **Git** for cloning the repository
- **8GB+ RAM** recommended
- **20GB+ free disk space**

### Installation Steps

1. **Clone the Repository**
   ```bash
   git clone <your-repository-url>
   cd server-sorcery-101
   ```

2. **Start the Infrastructure**
   ```bash
   docker-compose up -d
   ```

3. **Verify Setup**
   ```bash
   # Check container status
   docker-compose ps
   
   # Test load balancer
   curl http://localhost:8080
   
   # Test application server
   curl http://localhost:3000/api/status
   ```

4. **Access Services**
   - **Load Balancer**: http://localhost:8080
   - **Application Server**: http://localhost:3000
   - **Web Server 1**: http://localhost:8081
   - **Web Server 2**: http://localhost:8082
   - **Monitoring**: http://localhost:19999
   - **HAProxy Stats**: http://localhost:8404/stats

## 📊 Container Specifications

| Service | Image | Ports | Resources | Purpose |
|---------|-------|-------|-----------|---------|
| Load Balancer | haproxy:2.8-alpine | 8080:80, 8443:443 | 512MB RAM | Traffic distribution |
| App Server | Custom Node.js | 3000:3000 | 1GB RAM | API server |
| Web Server 1 | nginx:1.25-alpine | 8081:80 | 256MB RAM | Static content |
| Web Server 2 | nginx:1.25-alpine | 8082:80 | 256MB RAM | Static content |
| Monitoring | netdata/netdata | 19999:19999 | 512MB RAM | System monitoring |
| VPN Server | linuxserver/wireguard | 51820:51820/udp | 256MB RAM | Secure access |

## 🔒 Security Features

### Container Security
- ✅ Non-root user execution
- ✅ Security headers (HSTS, CSP, X-Frame-Options)
- ✅ Rate limiting and DDoS protection
- ✅ Container vulnerability scanning
- ✅ Health checks and monitoring
- ✅ Structured logging

### Network Security
- ✅ Custom Docker network isolation
- ✅ VPN server for secure access
- ✅ Firewall rules and access control
- ✅ SSL/TLS termination
- ✅ Request validation and sanitization

## 🛠️ Development Workflow

### Local Development
```bash
# Start development environment
docker-compose up -d

# View logs
docker-compose logs -f

# Restart specific service
docker-compose restart app-server

# Scale web servers
docker-compose up -d --scale web-server-1=2 --scale web-server-2=2
```

### Testing and Validation
```bash
# Run network tests
./scripts/test-network.sh

# Run security tests
./scripts/test-security.sh

# Run performance tests
./scripts/test-performance.sh
```

### Monitoring and Debugging
```bash
# Check container health
docker-compose ps

# View container logs
docker-compose logs [service-name]

# Execute commands in container
docker-compose exec app-server bash

# Monitor resource usage
docker stats
```

## 📁 Project Structure

```
server-sorcery-101/
├── docker-compose.yml          # Main orchestration file
├── README.md                   # Project overview and setup
├── docker/                     # Container definitions
│   └── app-server/             # Application server
│       ├── Dockerfile         # Container definition
│       ├── package.json        # Node.js dependencies
│       └── server.js          # Express.js application
├── configs/                    # Configuration files
│   ├── haproxy/               # Load balancer config
│   ├── nginx/                 # Web server configs
│   └── monitoring/             # Monitoring configs
├── web-content/               # Static web content
├── logs/                      # Application logs
├── scripts/                   # Automation scripts
└── docs/                      # Documentation
    ├── DOCKER_CHEAT_SHEET.md  # Docker commands reference
    ├── TROUBLESHOOTING_LOG.md # Issue tracking and solutions
    └── TECHNICAL_DECISIONS.md # Decision records and rationale
```

## 🔧 Configuration

### Environment Variables
```bash
# Application server
NODE_ENV=production
PORT=3000

# Database (if needed)
DB_HOST=localhost
DB_PORT=5432
DB_NAME=server_sorcery
DB_USER=devops
DB_PASS=secure_password

# Monitoring
NETDATA_ENABLED=true
NETDATA_PORT=19999
```

### Custom Configuration
- **HAProxy**: `configs/haproxy/haproxy.cfg`
- **Nginx**: `configs/nginx/nginx1.conf`, `configs/nginx/nginx2.conf`
- **Application**: `docker/app-server/server.js`
- **Monitoring**: `configs/monitoring/netdata.conf`

## 📈 Monitoring and Observability

### Built-in Monitoring
- **Netdata**: Real-time system metrics
- **HAProxy Stats**: Load balancer performance
- **Container Health**: Docker health checks
- **Application Logs**: Structured logging

### Key Metrics
- Container CPU and memory usage
- Network traffic and latency
- Application response times
- Error rates and availability
- Security events and alerts

## 🚀 Bonus Features

### 1. VPN Server (WireGuard)
```bash
# Access VPN configuration
docker-compose exec vpn-server cat /config/wg0.conf
```

### 2. Security Scanning
```bash
# Run vulnerability scan
docker-compose run security-scanner

# View scan results
cat logs/security/scan-results.json
```

### 3. Monitoring Dashboard
- Access Netdata at http://localhost:19999
- Real-time metrics and alerts
- Custom dashboards and charts
- Historical data and trends

## 🧪 Testing

### Automated Tests
```bash
# Run all tests
./scripts/run-tests.sh

# Network connectivity tests
./scripts/test-network.sh

# Security validation tests
./scripts/test-security.sh

# Performance tests
./scripts/test-performance.sh
```

### Manual Testing
```bash
# Test load balancing
curl -H "Host: localhost" http://localhost:8080/api/status

# Test health checks
curl http://localhost:8080/health

# Test monitoring
curl http://localhost:19999/api/v1/info
```

## 🔧 Troubleshooting

### Common Issues

1. **Containers won't start**
   ```bash
   # Check Docker status
   docker --version
   docker-compose --version
   
   # Check logs
   docker-compose logs
   ```

2. **Port conflicts**
   ```bash
   # Check port usage
   netstat -tulpn | grep :8080
   
   # Change ports in docker-compose.yml
   ```

3. **Memory issues**
   ```bash
   # Check Docker resources
   docker system df
   docker system prune
   ```

### Debug Commands
```bash
# Container status
docker-compose ps

# Resource usage
docker stats

# Network connectivity
docker-compose exec load-balancer ping app-server

# Log analysis
docker-compose logs --tail=100 app-server
```

## 📚 Documentation

### Project Documentation
- **[Docker Cheat Sheet](docs/DOCKER_CHEAT_SHEET.md)** - Complete Docker commands reference
- **[Troubleshooting Log](docs/TROUBLESHOOTING_LOG.md)** - Issues we fixed (with humor) 😅
- **[Technical Decisions](docs/TECHNICAL_DECISIONS.md)** - Why we made questionable choices 🤷‍♂️
- **[Testing Guide](docs/TESTING_GUIDE.md)** - Comprehensive testing instructions for reviewers
- **[Reviewer Q&A](docs/REVIEWER_QA.md)** - Common questions and answers for reviewers

### Learning Resources

#### Docker Concepts
- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Reference](https://docs.docker.com/compose/)
- [Container Security Best Practices](https://docs.docker.com/engine/security/)

#### DevOps Practices
- [Infrastructure as Code](https://www.terraform.io/docs/)
- [Container Orchestration](https://kubernetes.io/docs/)
- [Monitoring and Observability](https://prometheus.io/docs/)

## 🎯 Success Criteria

- [ ] All containers start and communicate successfully
- [ ] Load balancer distributes traffic correctly
- [ ] Application server responds to API requests
- [ ] Web servers serve static content
- [ ] Monitoring dashboard is accessible
- [ ] Security features are properly configured
- [ ] All tests pass successfully

## 🏆 Next Steps

1. **Explore the Infrastructure**
   - Access all services and endpoints
   - Review configuration files
   - Understand the architecture

2. **Customize and Extend**
   - Add new services
   - Implement additional security measures
   - Create custom monitoring dashboards

3. **Learn Advanced Concepts**
   - Container orchestration with Kubernetes
   - CI/CD pipeline integration
   - Advanced security practices

## 🤝 Contributing

This is a learning project! Feel free to:
- Experiment with configurations
- Add new features
- Improve security measures
- Share your learnings

## 📄 License

MIT License - Feel free to use for learning and development.

---

**Ready to dive into modern DevOps with Docker? Let's build something amazing! 🚀**