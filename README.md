# localhost-n8n-python
A full implementation of n8n with python and external libraries. 

# n8n Automation Setup

A Docker-based n8n workflow automation environment with custom task runners and AI-powered content generation templates.

## 📋 Overview

This repository contains a complete n8n setup featuring:
- **n8n Core**: Workflow automation platform running on port 5678
- **Custom Task Runners**: JavaScript and Python execution environments with extended libraries
- **Content Generation Pipeline**: AI-powered templates for data analytics content creation
- **Easy Management**: Windows batch scripts for quick start/stop/update operations

## 🚀 Quick Start

### Prerequisites
- Docker Desktop (Windows)
- Docker Compose
- PowerShell or Command Prompt

### Starting the Environment

Steps:
1. Start Docker Desktop
2. Run start-n8n.bat
3. Open your browser and navigate to `http://localhost:5678

This will:
1. Build the custom runners Docker image
2. Start n8n service on `http://localhost:5678`
3. Start the task runners container
4. Create persistent storage for n8n data

### Stopping the Environment

Run stop-n8n.bat or close Docker Desktop

Gracefully stops all running containers while preserving data volumes.

### Updating n8n

Run update-n8n.bat

Pulls the latest n8n version and task runner images, then restarts the services.

## 📁 Project Structure

```
├── docker-compose.yml              # Main container orchestration config
├── start-n8n.bat                   # Startup script
├── stop-n8n.bat                    # Shutdown script
├── update-n8n.bat                  # Update script
├── config/
│   └── n8n-task-runners.json       # Task runner configuration
├── runners/
│   ├── Dockerfile                  # Custom runners image definition
│   └── requirements.txt             # Python dependencies
└── Templates/
    └── linkedin_job_search/
        └── My workflow.json # n8n workflow template

```

## 🔧 Configuration

### Docker Compose Setup

The `docker-compose.yml` defines two services:

**n8n Service**:
- Image: `docker.n8n.io/n8nio/n8n:2.4.6`
- Port: `5678`
- External task runners enabled
- Broker listening on port `5679`
- Timezone: Asia/Kolkata

**Runners Service**:
- Built from custom Dockerfile
- Connects to n8n broker
- JavaScript and Python task execution
- Health check ports: 5681 (JS), 5682 (Python)

### Task Runners Configuration

The `n8n-task-runners.json` defines two execution environments:

#### JavaScript Runner
- Command: `/usr/local/bin/node`
- Security flags: `--disallow-code-generation-from-strings --disable-proto=delete`
- Pre-installed modules: `moment`, `uuid`
- Health check port: 5681

#### Python Runner
- Command: Python 3 via virtual environment
- Pre-installed packages: `requests`, `pandas`, `numpy`
- Health check port: 5682
- Python path configured for runner modules

### Environment Variables

Key configuration variables in `docker-compose.yml`:

```yaml
GENERIC_TIMEZONE: "change this to your time zone"
TZ: "change this to your time zone"
N8N_BASIC_AUTH_USER: "set your n8n user name"
N8N_BASIC_AUTH_PASSWORD: "set your n8n password"
N8N_RUNNERS_AUTH_TOKEN: "change-this-to-a-long-random-secret"  # ⚠️ can remove this row if its not production
N8N_RUNNERS_TASK_BROKER_URI: "http://n8n:5679"
```

**⚠️ Security Note**: Change the `N8N_RUNNERS_AUTH_TOKEN` to a strong random secret before deploying to production.


## 🔌 Adding Custom Dependencies

### Python Packages

Edit `runners/requirements.txt` and add your packages:

```
requests
pandas
numpy
openpyxl
your-package-name
```

Then rebuild the runners image:
Run update-n8n.bat

### JavaScript Packages

Edit the Dockerfile to add npm packages:

```dockerfile
RUN cd /opt/runners/task-runner-javascript && pnpm add your-package-name
```
Then rebuild:
Run update-n8n.bat

**Last Updated**: Apr 30, 2026  
**n8n Version**: 2.4.6
