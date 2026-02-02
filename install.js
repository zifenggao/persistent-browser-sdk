#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Installing Persistent Browser SDK...');

// Define paths
const serviceFilePath = '/etc/systemd/system/persistent-browser.service';
const startScriptPath = '/root/persistent-browser-start.sh';
const readmePath = '/root/PERSISTENT_BROWSER_README.md';

try {
  // Check if running as root
  if (process.getuid() !== 0) {
    console.error('❌ Please run with root privileges (sudo npm install -g persistent-browser-sdk)');
    process.exit(1);
  }

  // Install required packages
  console.log('📦 Installing required system packages...');
  execSync('apt update && apt install -y chromium xvfb novnc websockify', { stdio: 'inherit' });

  // Create start script
  console.log('📝 Creating start script...');
  const startScriptContent = `#!/bin/bash

# Set display
DISPLAY=:1
export DISPLAY

# Kill existing processes
pkill -f Xvfb
pkill -f chromium
pkill -f websockify

# Start Xvfb virtual display
Xvfb :1 -screen 0 1920x1080x24 -ac -nolisten tcp &
sleep 2

# Start Chromium browser
chromium --no-sandbox --remote-debugging-port=9222 --remote-debugging-host=0.0.0.0 --allow-remote-debugging-origins=* --user-data-dir=/root/chromium-data --start-maximized --disable-dev-shm-usage &
sleep 3

# Start noVNC server
websockify --web=/usr/share/novnc/ 6080 localhost:5901 &

# Wait for all processes to start
sleep 2

# Store PIDs
pgrep Xvfb > /var/run/persistent-browser.xvfb.pid
pgrep chromium > /var/run/persistent-browser.chromium.pid
pgrep websockify > /var/run/persistent-browser.websockify.pid

echo "✅ Persistent Browser started successfully"
echo "📱 Web Remote Desktop: http://\$(hostname -I | cut -d' ' -f1):6080/vnc.html"
echo "🔧 DevTools Protocol: http://localhost:9222/devtools/json"
`;

  fs.writeFileSync(startScriptPath, startScriptContent);
  fs.chmodSync(startScriptPath, 0o755);

  // Create systemd service
  console.log('⚙️  Creating systemd service...');
  const serviceContent = `[Unit]
Description=Persistent Browser Service
After=network.target

[Service]
Type=forking
ExecStart=/root/persistent-browser-start.sh
Restart=always
RestartSec=5
User=root

[Install]
WantedBy=multi-user.target
`;

  fs.writeFileSync(serviceFilePath, serviceContent);

  // Reload systemd daemon
  execSync('systemctl daemon-reload', { stdio: 'inherit' });

  // Enable service on boot
  execSync('systemctl enable persistent-browser', { stdio: 'inherit' });

  // Create README
  console.log('📚 Creating README file...');
  const readmeContent = `# Persistent Browser SDK

## Overview
A persistent browser solution for Linux environments with remote desktop access and DevTools protocol support.

## Features
- 🚀 Background Chromium browser with persistent session
- 📱 Web-based remote desktop access via noVNC
- 🔧 DevTools Protocol support for browser automation
- 🔄 Auto-restart on crash or system reboot
- 📦 Easy installation via npm

## Installation
```bash
sudo npm install -g persistent-browser-sdk
```

## Usage
```bash
# Start the service
sudo persistent-browser-sdk start

# Stop the service
sudo persistent-browser-sdk stop

# Check status
sudo persistent-browser-sdk status

# Uninstall
sudo npm uninstall -g persistent-browser-sdk
```

## Access Methods

### 1. Web Remote Desktop
Access address: `http://<server-ip>:6080/vnc.html`
- Click "Connect" to access the virtual desktop
- Operate Chromium browser and log in to websites
- Session state is persisted automatically

### 2. DevTools Protocol
Local access: `http://localhost:9222/devtools/json`
- Use WebSocket URL to control browser via automation tools
- Ideal for agents and automated testing

## Configuration

### Port Configuration
- VNC Web Port: 6080
- DevTools Protocol Port: 9222
- VNC Server Port: 5901 (local only)

### Data Storage
- Chromium user data: `/root/chromium-data/`
- Service logs: Use `journalctl -u persistent-browser`

## System Requirements
- Linux distribution (Debian/Ubuntu recommended)
- Node.js 14+
- Root privileges for installation
- Minimum 2GB RAM recommended

## Troubleshooting

### Connection Issues
1. Check if port 6080 is open in firewall
2. Verify cloud security group settings
3. Check service status with `persistent-browser-sdk status`

### Service Not Starting
1. Check systemd logs: `journalctl -u persistent-browser -f`
2. Ensure all dependencies are installed
3. Verify start script permissions

## License
MIT
`;

  fs.writeFileSync(readmePath, readmeContent);

  // Start the service
  console.log('🎯 Starting persistent browser service...');
  execSync('systemctl start persistent-browser', { stdio: 'inherit' });

  // Get server IP
  const serverIp = execSync('hostname -I | cut -d\' \' -f1').toString().trim();

  console.log('\n🎉 Persistent Browser SDK installed successfully!');
  console.log('\n📱 Web Remote Desktop: http://' + serverIp + ':6080/vnc.html');
  console.log('🔧 DevTools Protocol: http://localhost:9222/devtools/json');
  console.log('\n📚 For more information, see: /root/PERSISTENT_BROWSER_README.md');

} catch (error) {
  console.error('❌ Installation failed:', error.message);
  process.exit(1);
}
`; fs.writeFileSync('/root/persistent-browser-sdk/install.js', startScriptContent);


 fs.chmodSync('/root/persistent-browser-sdk/install.js', 0o755);