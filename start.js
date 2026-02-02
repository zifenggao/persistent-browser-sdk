#!/usr/bin/env node

const { execSync } = require('child_process');

try {
  // Check if running as root
  if (process.getuid() !== 0) {
    console.error('❌ Please run with root privileges (sudo persistent-browser-sdk start)');
    process.exit(1);
  }

  console.log('🚀 Starting Persistent Browser Service...');
  execSync('systemctl start persistent-browser', { stdio: 'inherit' });

  console.log('🔍 Checking service status...');
  execSync('systemctl status persistent-browser', { stdio: 'inherit' });

  // Get server IP
  const serverIp = execSync('hostname -I | cut -d\' \' -f1').toString().trim();
  console.log('\n📱 Web Remote Desktop: http://' + serverIp + ':6080/vnc.html');
  console.log('🔧 DevTools Protocol: http://localhost:9222/devtools/json');

} catch (error) {
  console.error('❌ Failed to start service:', error.message);
  process.exit(1);
}
