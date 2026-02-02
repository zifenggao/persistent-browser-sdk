#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');

console.log('🗑️ Uninstalling Persistent Browser SDK...');

try {
  // Check if running as root
  if (process.getuid() !== 0) {
    console.error('❌ Please run with root privileges (sudo npm uninstall -g persistent-browser-sdk)');
    process.exit(1);
  }

  // Stop service
  console.log('🛑 Stopping service...');
  execSync('systemctl stop persistent-browser', { stdio: 'ignore' });
  execSync('systemctl disable persistent-browser', { stdio: 'ignore' });

  // Remove service files
  console.log('🗑️ Removing service files...');
  const servicePath = '/etc/systemd/system/persistent-browser.service';
  if (fs.existsSync(servicePath)) {
    fs.unlinkSync(servicePath);
  }

  // Reload systemd
  execSync('systemctl daemon-reload', { stdio: 'ignore' });

  // Remove start script
  const startScriptPath = '/root/persistent-browser-start.sh';
  if (fs.existsSync(startScriptPath)) {
    fs.unlinkSync(startScriptPath);
  }

  // Remove readme
  const readmePath = '/root/PERSISTENT_BROWSER_README.md';
  if (fs.existsSync(readmePath)) {
    fs.unlinkSync(readmePath);
  }

  // Remove Pid files
  const pidFiles = [
    '/var/run/persistent-browser.xvfb.pid',
    '/var/run/persistent-browser.chromium.pid',
    '/var/run/persistent-browser.websockify.pid'
  ];

  pidFiles.forEach(file => {
    if (fs.existsSync(file)) {
      fs.unlinkSync(file);
    }
  });

  // Optionally remove user data
  console.log('\n⚠️  Note: User data directory /root/chromium-data/ was not removed');
  console.log('   To remove it permanently, run: rm -rf /root/chromium-data/');

  console.log('✅ Uninstallation completed successfully');

} catch (error) {
  console.error('❌ Uninstallation failed:', error.message);
  process.exit(1);
}
