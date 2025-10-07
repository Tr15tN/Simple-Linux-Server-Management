#!/usr/bin/env node

/**
 * Server Sorcery 101 - Application Server
 * Express.js server with security hardening and monitoring
 */

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true
  }
}));

// CORS configuration
app.use(cors({
  origin: process.env.NODE_ENV === 'production' ? ['http://localhost:8080'] : true,
  credentials: true
}));

// Compression middleware
app.use(compression());

// Logging middleware
app.use(morgan('combined'));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health check endpoint
app.get('/health', (req, res) => {
  const healthCheck = {
    uptime: process.uptime(),
    message: 'OK',
    timestamp: new Date().toISOString(),
    service: 'app-server',
    version: process.env.npm_package_version || '1.0.0',
    environment: process.env.NODE_ENV || 'development'
  };
  
  try {
    res.status(200).json(healthCheck);
  } catch (error) {
    healthCheck.message = 'ERROR';
    res.status(503).json(healthCheck);
  }
});

// API routes
app.get('/api/status', (req, res) => {
  res.json({
    status: 'running',
    service: 'app-server',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    version: process.env.npm_package_version || '1.0.0'
  });
});

app.get('/api/info', (req, res) => {
  res.json({
    service: 'Server Sorcery 101 - Application Server',
    description: 'A secure, containerized application server',
    features: [
      'Express.js framework',
      'Security hardening with Helmet',
      'CORS protection',
      'Request compression',
      'Health monitoring',
      'Structured logging'
    ],
    endpoints: [
      'GET /health - Health check',
      'GET /api/status - Service status',
      'GET /api/info - Service information',
      'GET /api/data - Sample data endpoint'
    ]
  });
});

app.get('/api/data', (req, res) => {
  const sampleData = {
    message: 'Hello from Server Sorcery 101!',
    timestamp: new Date().toISOString(),
    data: {
      users: [
        { id: 1, name: 'DevOps Engineer', role: 'Infrastructure' },
        { id: 2, name: 'System Administrator', role: 'Operations' },
        { id: 3, name: 'Security Specialist', role: 'Security' }
      ],
      services: [
        { name: 'load-balancer', status: 'healthy', port: 8080 },
        { name: 'app-server', status: 'healthy', port: 3000 },
        { name: 'web-server-1', status: 'healthy', port: 8081 },
        { name: 'web-server-2', status: 'healthy', port: 8082 }
      ],
      metrics: {
        uptime: process.uptime(),
        memory: process.memoryUsage(),
        cpu: process.cpuUsage()
      }
    }
  };
  
  res.json(sampleData);
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Server Sorcery 101!',
    service: 'Application Server',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      status: '/api/status',
      info: '/api/info',
      data: '/api/data'
    },
    documentation: 'https://github.com/your-repo/server-sorcery-101'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong',
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: 'The requested resource was not found',
    timestamp: new Date().toISOString()
  });
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully');
  process.exit(0);
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server Sorcery 101 - App Server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`📈 Status: http://localhost:${PORT}/api/status`);
  console.log(`ℹ️  Info: http://localhost:${PORT}/api/info`);
});

module.exports = app;
