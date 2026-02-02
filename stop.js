#!/usr/bin/env node

const { execSync } = require('child_process');

try {
  // Check if running as root
  if (process.getuid() !== 0) {
    console.error('❌ Please run with root privileges (sudo persistent-browser-sdk stop)');
    process.exit(1);
  }

  console.log('🛑 Stopping Persistent Browser Service...');
  execSync('systemctl stop persistent-browser', { stdio: 'inherit' });
  console.log('✅ Service stopped successfully');

} catch (error) {
  console.error('❌ Failed to stop service:', error.message);
  process.exit(1);
}
