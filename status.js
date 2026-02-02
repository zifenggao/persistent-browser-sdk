#!/usr/bin/env node

const { execSync } = require('child_process');

try {
  console.log('🔍 Checking Persistent Browser Service Status...');
  execSync('systemctl status persistent-browser', { stdio: 'inherit' });

  // Get server IP
  const serverIp = execSync('hostname -I | cut -d\' \' -f1').toString().trim();
  console.log('\n📱 Web Remote Desktop: http://' + serverIp + ':6080/vnc.html');
  console.log('🔧 DevTools Protocol: http://localhost:9222/devtools/json');

} catch (error) {
  console.error('❌ Failed to check status:', error.message);
  process.exit(1);
}
