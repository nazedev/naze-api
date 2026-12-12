const fs = require('fs');
const path = require('path');

const backupDir = path.join(__dirname, '.json');
const backupFile = path.join(backupDir, 'swagger-backup.json');
const activeFile = path.join(__dirname, 'swagger-active.json');

if (!fs.existsSync(backupDir)) {
  fs.mkdirSync(backupDir);
}

async function main() {
  try {
    const { getSpec } = require('../server/core/swagger.js');
    const express = require('../server/node_modules/express');
    const app = express();
    const { loadModules } = require('../server/core/loader.js');
    loadModules(app, { modulesDir: path.join(__dirname, '../server/modules') });
    
    const json = getSpec(true);

    json.servers = [
      {
        url: 'https://naze.dev/api/v1',
        description: 'Public API',
      },
      {
        url: 'http://localhost:3000',
        description: 'Local Development',
      },
    ];
    
    try {
      const tiktokTypeParam = json.paths['/search/tiktok']['get'].parameters.find(p => p.name === 'type');
      if (tiktokTypeParam && tiktokTypeParam.schema && tiktokTypeParam.schema.enum) {
        delete tiktokTypeParam.schema.enum;
      }
    } catch (e) {}

    fs.writeFileSync(activeFile, JSON.stringify(json, null, 2));
    fs.writeFileSync(backupFile, JSON.stringify(json, null, 2));
    
    console.log('Successfully generated schema from local source.');
  } catch (error) {
    console.warn(`Failed to generate schema from local source: ${error.message}`);
    
    if (fs.existsSync(backupFile)) {
      fs.copyFileSync(backupFile, activeFile);
      console.log('Successfully loaded schema from backup.');
    } else {
      console.error('CRITICAL ERROR: Fetch failed and no local backup exists!');
      process.exit(1);
    }
  }
}

main();
