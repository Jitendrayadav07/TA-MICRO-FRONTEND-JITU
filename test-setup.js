#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🧪 Testing TrueArmor Microfrontend Setup');
console.log('==========================================');

// Test 1: Check if all required directories exist
console.log('\n📁 Checking project structure...');
const requiredDirs = [
  'src/shell',
  'src/integriti', 
  'src/vigil',
  'src/clarity',
  'src/watchdog',
  'src/company',
  'src/finance'
];

let structureValid = true;
requiredDirs.forEach(dir => {
  if (fs.existsSync(dir)) {
    console.log(`✅ ${dir} exists`);
  } else {
    console.log(`❌ ${dir} missing`);
    structureValid = false;
  }
});

// Test 2: Check if package.json files exist
console.log('\n📦 Checking package.json files...');
const packageFiles = [
  'package.json',
  'src/shell/package.json',
  'src/integriti/package.json',
  'src/vigil/package.json',
  'src/clarity/package.json',
  'src/watchdog/package.json',
  'src/company/package.json',
  'src/finance/package.json'
];

let packagesValid = true;
packageFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file} exists`);
  } else {
    console.log(`❌ ${file} missing`);
    packagesValid = false;
  }
});

// Test 3: Check if webpack configs exist
console.log('\n⚙️ Checking webpack configurations...');
const webpackFiles = [
  'src/shell/webpack.config.js',
  'src/integriti/webpack.config.js',
  'src/vigil/webpack.config.js',
  'src/clarity/webpack.config.js',
  'src/watchdog/webpack.config.js',
  'src/company/webpack.config.js',
  'src/finance/webpack.config.js'
];

let webpackValid = true;
webpackFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file} exists`);
  } else {
    console.log(`❌ ${file} missing`);
    webpackValid = false;
  }
});

// Test 4: Check if main App files exist
console.log('\n🚀 Checking main application files...');
const appFiles = [
  'src/shell/App.jsx',
  'src/integriti/App.jsx',
  'src/vigil/App.jsx',
  'src/clarity/App.jsx',
  'src/watchdog/App.jsx',
  'src/company/App.jsx',
  'src/finance/App.jsx'
];

let appsValid = true;
appFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file} exists`);
  } else {
    console.log(`❌ ${file} missing`);
    appsValid = false;
  }
});

// Test 5: Check if startup script exists
console.log('\n🔧 Checking startup scripts...');
const scripts = [
  'start-dev.sh',
  'README.md',
  'DEVELOPMENT.md'
];

let scriptsValid = true;
scripts.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file} exists`);
  } else {
    console.log(`❌ ${file} missing`);
    scriptsValid = false;
  }
});

// Summary
console.log('\n📊 Test Summary');
console.log('================');
console.log(`Project Structure: ${structureValid ? '✅ PASS' : '❌ FAIL'}`);
console.log(`Package Files: ${packagesValid ? '✅ PASS' : '❌ FAIL'}`);
console.log(`Webpack Configs: ${webpackValid ? '✅ PASS' : '❌ FAIL'}`);
console.log(`App Files: ${appsValid ? '✅ PASS' : '❌ FAIL'}`);
console.log(`Scripts: ${scriptsValid ? '✅ PASS' : '❌ FAIL'}`);

const allValid = structureValid && packagesValid && webpackValid && appsValid && scriptsValid;

if (allValid) {
  console.log('\n🎉 All tests passed! The microfrontend setup is ready.');
  console.log('\n🚀 Next steps:');
  console.log('1. Run: npm run install:all');
  console.log('2. Run: ./start-dev.sh');
  console.log('3. Open: http://localhost:3000');
} else {
  console.log('\n❌ Some tests failed. Please check the missing files.');
  process.exit(1);
}
