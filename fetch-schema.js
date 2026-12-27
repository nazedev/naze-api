const fs = require('fs');
const path = require('path');

const backupDir = path.join(__dirname, '.json');
const backupFile = path.join(backupDir, 'swagger-backup.json');
const activeFile = path.join(__dirname, 'swagger-active.json');
const pkg = require('./package.json');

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
    json.info = {
      ...(json.info || {}),
      title: 'Naze API',
      version: pkg.version || '2.3.0',
      description: 'Official Naze API OpenAPI 3.0 Specification (https://naze.dev)',
    };

    json.servers = [
      {
        url: 'https://naze.dev/api/v1',
        description: 'Public API',
      },
      {
        url: 'https://nazedev-api.hf.space',
        description: 'Fallback Origin (HuggingFace Space)',
      },
      {
        url: 'http://localhost:3000',
        description: 'Local Development',
      },
    ];

    // Align OpenAPI response models with enterprise server/core/utils/response.js contract
    json.components = json.components || {};
    json.components.schemas = {
      ...(json.components.schemas || {}),
      SuccessResponse: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: true },
          code: { type: 'number', example: 200 },
          result: { nullable: true },
          data: { nullable: true },
          meta: {
            type: 'object',
            properties: {
              timestamp: { type: 'string' },
              requestId: { type: 'string' },
              path: { type: 'string' },
              executionTime: { type: 'string' },
            },
          },
        },
      },
      ErrorResponse: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: false },
          code: { type: 'number', example: 400 },
          message: { type: 'string' },
          error: {
            type: 'object',
            properties: {
              code: { type: 'string' },
              target: { type: 'string', nullable: true },
              details: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    field: { type: 'string' },
                    issue: { type: 'string' },
                    message: { type: 'string' },
                  },
                },
              },
            },
          },
          meta: {
            type: 'object',
            properties: {
              timestamp: { type: 'string' },
              requestId: { type: 'string' },
              path: { type: 'string' },
            },
          },
        },
      },
    };

    try {
      const tiktokTypeParam = json.paths['/search/tiktok']?.['get']?.parameters?.find((p) => p.name === 'type');
      if (tiktokTypeParam && tiktokTypeParam.schema && tiktokTypeParam.schema.enum) {
        delete tiktokTypeParam.schema.enum;
      }
    } catch (_) {}

    fs.writeFileSync(activeFile, JSON.stringify(json, null, 2));
    fs.writeFileSync(backupFile, JSON.stringify(json, null, 2));

    console.log(`Successfully generated schema from local source (${Object.keys(json.paths || {}).length} paths).`);
    process.exit(0);
  } catch (error) {
    console.warn(`Failed to generate schema from local source: ${error.message}`);

    if (fs.existsSync(backupFile)) {
      fs.copyFileSync(backupFile, activeFile);
      console.log('Successfully loaded schema from backup.');
      process.exit(0);
    } else {
      console.error('CRITICAL ERROR: Fetch failed and no local backup exists!');
      process.exit(1);
    }
  }
}

main();
