# Persistent Browser SDK

## Overview
A persistent browser SDK for Linux environments with remote desktop access and DevTools protocol support.

## Features
- 🚀 Background Chromium browser with persistent session
- 📱 Web-based remote desktop access via noVNC
- 🔧 DevTools Protocol support for browser automation
- 🔄 Auto-restart on crash or system reboot
- 📦 Easy installation via npm
- 🎯 One-command installation and management

## Quick Start

### Installation
```bash
sudo npm install -g persistent-browser-sdk
```

### Start Service
```bash
sudo persistent-browser-sdk start
```

### Access Remote Desktop
```
http://<your-server-ip>:6080/vnc.html
```

### Stop Service
```bash
sudo persistent-browser-sdk stop
```

### Check Status
```bash
sudo persistent-browser-sdk status
```

### Uninstall
```bash
sudo npm uninstall -g persistent-browser-sdk
```

## Usage

### Web Remote Desktop
1. Open your browser and navigate to: `http://<server-ip>:6080/vnc.html`
2. Click "Connect" to access the virtual desktop
3. Operate the Chromium browser and log in to websites
4. Session state is automatically persisted across reboots

### DevTools Protocol
For browser automation or agent control:
- Get session list: `http://localhost:9222/devtools/json`
- Use WebSocket URL to connect and control the browser

## Configuration

### Default Ports
- **VNC Web Port**: 6080 (access via browser)
- **DevTools Protocol Port**: 9222 (agent/automation access)
- **VNC Server Port**: 5901 (local only)

### Data Storage
- Chromium user data (cookies, history, login state): `/root/chromium-data/`
- Service logs: Use `journalctl -u persistent-browser`
- PID files: `/var/run/persistent-browser.*.pid`

## System Requirements
- Linux distribution (Debian/Ubuntu recommended)
- Node.js 14 or higher
- Root privileges for installation
- Minimum 2GB RAM recommended
- Network access for package installation

## Troubleshooting

### Connection Issues
1. **Port Open Check**: Ensure port 6080 is open in firewall/security group
2. **IP Address**: Verify you're using the correct server IP
3. **Service Status**: Check if service is running with `persistent-browser-sdk status`
4. **Firewall**: Temporarily disable firewall to test connectivity

### Service Not Starting
1. **Logs**: Check systemd logs with `journalctl -u persistent-browser -f`
2. **Dependencies**: Ensure all required packages are installed
3. **Permissions**: Verify start script has executable permissions

### Browser Issues
1. **Cache Clearing**: Clear browser cache or use incognito mode
2. **Compatibility**: Use Chrome, Firefox, or Edge browser for best experience
3. **Restart**: Restart service with `persistent-browser-sdk restart`

## Security Considerations
- 🚨 **Firewall**: Always use firewall rules to restrict access to trusted IPs
- 🚨 **Security Groups**: In cloud environments, restrict port access via security groups
- 🚨 **Data**: User data is stored in `/root/chromium-data/` - protect this directory
- 🚨 **Access**: Regularly review who has access to the remote desktop

## Advanced Configuration

### Custom Port Configuration
Modify the start script at `/root/persistent-browser-start.sh` to change ports:
```bash
# Change VNC web port (default: 6080)
websockify --web=/usr/share/novnc/ 6081 localhost:5901 &

# Change DevTools port (default: 9222)
chromium --no-sandbox --remote-debugging-port=9223 ...
```

### Custom Resolution
```bash
# Change to 1366x768 resolution
Xvfb :1 -screen 0 1366x768x24 -ac -nolisten tcp &
```

## License
MIT License - feel free to use, modify, and distribute

## Contributing
Contributions are welcome! Please submit issues and pull requests on GitHub.

## Support
For support, please open an issue on the GitHub repository or contact the maintainers.
