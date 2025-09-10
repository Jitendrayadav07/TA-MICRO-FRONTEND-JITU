{
  "name": "truearmor-microfrontend",
  "version": "1.0.0",
  "description": "True Microfrontend Architecture with Module Federation",
  "private": true,
  "scripts": {
    "dev": "npm run start:shell",
    "start:shell": "cd shell && npm start",
    "start:integriti": "cd integriti && npm start",
    "start:vigil": "cd vigil && npm start", 
    "start:clarity": "cd clarity && npm start",
    "start:watchdog": "cd watchdog && npm start",
    "start:company": "cd company && npm start",
    "start:finance": "cd finance && npm start",
    "install:all": "npm run install:shell && npm run install:modules",
    "install:shell": "cd shell && npm install",
    "install:modules": "cd integriti && npm install && cd ../vigil && npm install && cd ../clarity && npm install && cd ../watchdog && npm install && cd ../company && npm install && cd ../finance && npm install",
    "build:all": "npm run build:modules && npm run build:shell",
    "build:shell": "cd shell && npm run build",
    "build:modules": "cd integriti && npm run build && cd ../vigil && npm run build && cd ../clarity && npm run build && cd ../watchdog && npm run build && cd ../company && npm run build && cd ../finance && npm run build"
  },
  "devDependencies": {
    "concurrently": "^8.2.0"
  },
  "workspaces": [
    "shell",
    "integriti",
    "vigil",
    "clarity", 
    "watchdog",
    "company",
    "finance"
  ]
}